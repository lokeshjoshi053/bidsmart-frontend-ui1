"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import BigNumber from "bignumber.js";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { formatUnits } from "ethers/utils";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { USER_MANAGER_CONTRACT_ADDRESS } from "@/config";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { WalletInfo } from "@/components/walletInfo";
import Popup from "@/components/popup/popup";
import {
  ENROLLMENT_TYPES,
  ONBOARDING_STEPS,
  OnboardingCheckoutProps,
} from "@/types/types";
import {
  getUsdcWriteContract,
  getUserManagerWriteContract,
} from "@/blockchain/contracts";
import { useQuery } from "@tanstack/react-query";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { checkUserName, saveUserName } from "@/services/userService";
import { getValues } from "@/utils/constant";
import { checkReferralCode } from "@/utils/contracts/referralManager";

interface CheckoutInitialValues {
  username: string;
}

const schema = Yup.object().shape({
  username: Yup.string()
    .required("Username is required")
    .min(3, "Username should be atleast 3 characters long")
    .max(15, "Username cannot be longer than 15 characters"),
});

const initialValues: CheckoutInitialValues = {
  username: "",
};

export const OnboardingCheckout = (props: OnboardingCheckoutProps) => {
  const {
    handleOnboardingStep,
    closeModal,
    packageId,
    packagePrice,
    enrollmentType,
    referralCode,
    handlePackagePurchaseSuccess,
    referredByAddress,
  } = props;

  const [loading, setLoading] = useState(false);

  const { authenticated, ready, user } = usePrivy();

  const { wallets } = useWallets();

  const { data: usdcBalance } = useQuery({
    queryFn: async () => await getUsdcBalance(user, wallets),
    queryKey: ["usdcBalance", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(wallets.length) && Boolean(user?.wallet?.address),
    initialData: "0",
  });

  const handleSaveUserName = async (username: string) => {
    try {
      const response = await checkUserName(username);

      if (response?.data?.data?.exists === false) {
        await saveUserName({ username, walletAddress: user?.wallet?.address });
      }
    } catch {}
  };

  const handleBuyPackageSuccess = (username: string) => {
    handlePackagePurchaseSuccess();

    handleOnboardingStep(ONBOARDING_STEPS.SUCCESS);
    closeModal();

    handleSaveUserName(username);
  };

  const getUserType = () => {
    return enrollmentType === ENROLLMENT_TYPES.PARTICIPANT ? 1 : 0;
  };

  const getReferralCode = () => {
    return referralCode || "0x";
  };

  const approveUsdc = async (username: string) => {
    try {
      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      const isSufficientBalance = new BigNumber(packagePrice)
        .add(getValues().PACKAGE_FEE)
        .lte(usdcBalance);

      if (!isSufficientBalance) {
        toast.error("Insufficient balance");
        return;
      }

      setLoading(true);

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const total = new BigNumber(packagePrice)
        .add(getValues().PACKAGE_FEE)
        .toFixed(0);

      const response = await getUsdcWriteContract(signer).approve(
        USER_MANAGER_CONTRACT_ADDRESS,
        total
      );

      const tx = await response.getTransaction();

      await tx.wait();

      buyPackage(username);
    } catch {
      toast.error("Approval failed! Please try again.");
      setLoading(false);
    }
  };

  const buyPackage = async (username: string) => {
    try {
      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      setLoading(true);

      const provider = await wallets[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(
        signer
      ).purchasePackage(getUserType(), packageId, false, getReferralCode());

      const tx = await response.getTransaction();

      await tx.wait();

      handleBuyPackageSuccess(username);
    } catch {
      toast.error("Payment failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const renderTotal = () => {
    const total = new BigNumber(packagePrice)
      .add(getValues().PACKAGE_FEE)
      .toFixed(0);

    return formatUnits(total, 6);
  };

  const handleSubmit = async (values: CheckoutInitialValues) => {
    try {
      setLoading(true);

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      const isValid = await checkReferralCode(
        user,
        wallets,
        getReferralCode(),
        referredByAddress
      );

      if (isValid) {
        const { username } = values;

        approveUsdc(username);
      } else {
        toast.error("Invalid referral code");
      }

      setLoading(false);
    } catch {
      toast.error("Invalid referral code");
      setLoading(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={schema}
    >
      {({ values }) => {
        return (
          <Form>
            <Popup>
              <h1
                className={`${PlusJakartaSans.className} text-[15px] text-fontColor2 font-medium leading-[30px] text-center`}
              >
                PACKAGE CHECKOUT
              </h1>

              <div className="mt-4">
                <WalletInfo />
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3
                    className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-medium`}
                  >
                    USDC Balance
                  </h3>
                  <p
                    className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-medium`}
                  >
                    ${formatUnits(usdcBalance, 6)}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <h3
                    className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-medium`}
                  >
                    Package Price
                  </h3>
                  <p
                    className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-medium`}
                  >
                    ${formatUnits(packagePrice, 6)}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <h3
                    className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-medium`}
                  >
                    Fee
                  </h3>
                  <p
                    className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-medium`}
                  >
                    ${formatUnits(getValues().PACKAGE_FEE, 6)}
                  </p>
                </div>

                <div className="pt-3 border-t border-fontColor2/30 flex items-center justify-between">
                  <h3
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-bold`}
                  >
                    TOTAL
                  </h3>
                  <p
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-bold`}
                  >
                    ${renderTotal()}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Field
                  name="username"
                  id="username"
                  className="w-full h-[45px] px-4 bg-bgColor16 rounded-[20px] !outline-none text-white placeholder:text-gray-400 placeholder:text-center focus:border focus:border-solid focus:border-fontColor2"
                  placeholder="ENTER USERNAME"
                  value={values.username}
                  style={{ border: 'none' }}
                />
              </div>

              <div className="mt-2">
                <ErrorMessage 
                  name="username" 
                  component="div"
                  className="text-red-500 text-xs text-center"
                />
              </div>

              <div className="mt-6 mx-auto w-[220px] h-[45px]">
                <PrimaryBtnGreen
                  active={true}
                  btnText="CHECKOUT"
                  className="[&&]:text-lg [&]:font-semibold"
                  loading={loading}
                  type="submit"
                />
              </div>
            </Popup>
          </Form>
        );
      }}
    </Formik>
  );
};
