"use client";

import { useState } from "react";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import { formatUnits } from "ethers/utils";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import BigNumber from "bignumber.js";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { getCurrentDay, getMonthlyFee } from "@/utils/contracts/userManager";
import { getPurchasedPackages } from "@/services/auctionService";
import { PrimaryBtn } from "@/components/buttons";
import { getReferralBonus } from "@/services/userService";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { formatter } from "@/utils/helpers";
import { RootState } from "@/redux/store";
import { PAY_MONTHLY_FEE } from "@/types/types";

import {
  getUsdcWriteContract,
  getUserManagerWriteContract,
} from "@/blockchain/contracts";
import { USER_MANAGER_CONTRACT_ADDRESS } from "@/config";

interface MonthlyFeePaymentProps {
  handleClose: () => void;
}

export const MonthlyFeePayment = (props: MonthlyFeePaymentProps) => {
  const { handleClose } = props;

  const { user, ready, authenticated } = usePrivy();

  const { wallets } = useWallets();

  const { packageIndex } = useSelector((state: RootState) => state.user);

  const [loading, setLoading] = useState<PAY_MONTHLY_FEE>(PAY_MONTHLY_FEE.IDLE);

  const { data: currentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: purchasedPackages, refetch: refetchPurchasedPackages } =
    useQuery({
      queryFn: async () =>
        await getPurchasedPackages(user?.wallet?.address!, currentDay),
      queryKey: ["packagePurchased", user?.wallet?.address],
      initialData: [],
      enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
    });

  const { data: referralBonus, refetch: refetchReferralBonus } = useQuery({
    queryFn: async () =>
      await getReferralBonus({
        id: user?.wallet?.address!,
      }),
    queryKey: ["referralBonus", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  const { data: usdcBalance, refetch: refetchUsdcBalance } = useQuery({
    queryFn: async () => await getUsdcBalance(user, wallets),
    queryKey: ["usdcBalance", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(wallets.length) && Boolean(user?.wallet?.address),
    initialData: "0",
  });

  const { data: monthlyFee, refetch: refetchMonthlyFee } = useQuery({
    queryFn: async () =>
      await getMonthlyFee(
        user,
        wallets,
        purchasedPackages[packageIndex]?.id || "0"
      ),
    queryKey: ["monthlyFee", user?.wallet?.address], //Array according to Documentation
    enabled:
      Boolean(wallets.length) &&
      Boolean(user?.wallet?.address) &&
      Boolean(purchasedPackages[packageIndex]?.id),
    initialData: "0",
  });

  const handlePaymentSuccess = () => {
    try {
      const monthlyFeesTime =
        purchasedPackages[packageIndex]?.monthlyFeesTime || "0";

      localStorage.setItem(
        `hasSeen-monthlyFee-${packageIndex}-${monthlyFeesTime}`,
        "true"
      );

      refetchMonthlyFee();
      refetchUsdcBalance();
      refetchReferralBonus();
      refetchPurchasedPackages();

      handleClose();

      toast.success("Monthly fees paid successfully");
    } catch {}
  };

  const handlePayment = async (paymentMethod: PAY_MONTHLY_FEE) => {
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

      if (!purchasedPackages.length) {
        toast.error("Package not found");
        return;
      }

      if (!purchasedPackages[packageIndex]?.id) {
        toast.error("Package not found");
        return;
      }

      if (monthlyFee === "0") {
        toast.error("Monthly fee is zero");
        return 0;
      }

      if (paymentMethod === PAY_MONTHLY_FEE.USING_USDC) {
        approveUsdc();
      } else if (paymentMethod === PAY_MONTHLY_FEE.USING_PERFORMANCE_BONUS) {
        payUsingPerformanceBonus();
      } else if (paymentMethod === PAY_MONTHLY_FEE.USING_REFERRAL) {
        payUsingReferralBonus();
      } else {
        toast.error("Invalid payment method");
      }
    } catch {
      toast.error("Payment failed! Please try again.");

      setLoading(PAY_MONTHLY_FEE.IDLE);
    }
  };

  const approveUsdc = async () => {
    try {
      const isFeeGraterThanUsdcBalance = new BigNumber(monthlyFee).gt(
        usdcBalance
      );

      if (isFeeGraterThanUsdcBalance) {
        toast.error("Insufficient usdc balance");
        return;
      }

      setLoading(PAY_MONTHLY_FEE.USING_USDC);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUsdcWriteContract(signer).approve(
        USER_MANAGER_CONTRACT_ADDRESS,
        monthlyFee
      );

      const tx = await response.getTransaction();

      await tx.wait();

      payMonthlyFeeUsingUsdc();
    } catch {
      toast.error("Approval failed! Please try again.");
      setLoading(PAY_MONTHLY_FEE.IDLE);
    }
  };

  const payMonthlyFeeUsingUsdc = async () => {
    try {
      setLoading(PAY_MONTHLY_FEE.USING_USDC);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).payMonthlyFees(
        purchasedPackages[packageIndex]?.id,
        [],
        false,
        true
      );

      const tx = await response.getTransaction();

      await tx.wait();

      handlePaymentSuccess();
    } catch {
      toast.error("Payment failed! Please try again.");
      setLoading(PAY_MONTHLY_FEE.IDLE);
    } finally {
      setLoading(PAY_MONTHLY_FEE.IDLE);
    }
  };

  const payUsingReferralBonus = async () => {
    try {
      const isFeeGraterThanReferralBonus = new BigNumber(monthlyFee).gt(
        referralBonus[0]?.amount || "0"
      );

      if (isFeeGraterThanReferralBonus) {
        toast.error("Insufficient referral bonus");
        return;
      }

      setLoading(PAY_MONTHLY_FEE.USING_REFERRAL);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).payMonthlyFees(
        purchasedPackages[packageIndex]?.id,
        [],
        true,
        false
      );

      const tx = await response.getTransaction();

      await tx.wait();

      handlePaymentSuccess();
    } catch {
      toast.error("Payment failed! Please try again.");
      setLoading(PAY_MONTHLY_FEE.IDLE);
    } finally {
      setLoading(PAY_MONTHLY_FEE.IDLE);
    }
  };

  const payUsingPerformanceBonus = async () => {
    try {
      const isFeeGraterThanPerformanceBonus = new BigNumber(monthlyFee).gt(
        purchasedPackages[packageIndex]?.currentPerformanceBonus || "0"
      );

      if (isFeeGraterThanPerformanceBonus) {
        toast.error("Insufficient performance bonus");
        return;
      }

      setLoading(PAY_MONTHLY_FEE.USING_PERFORMANCE_BONUS);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).payMonthlyFees(
        purchasedPackages[packageIndex]?.id,
        [purchasedPackages[packageIndex]?.id],
        false,
        false
      );

      const tx = await response.getTransaction();

      await tx.wait();

      handlePaymentSuccess();
    } catch {
      toast.error("Payment failed! Please try again.");
      setLoading(PAY_MONTHLY_FEE.IDLE);
    } finally {
      setLoading(PAY_MONTHLY_FEE.IDLE);
    }
  };

  return (
    <div className="w-full text-white">
      <h1
        className={`${PlusJakartaSans.className} text-xl font-medium text-center`}
      >
        PAYMENT METHOD
      </h1>

      <p
        className={`mt-[22px] ${PlusJakartaSans.className} text-xs font-semibold text-center`}
      >
        You need to pay the monthly fee for if you want to continue bidding
      </p>

      <div className="w-[75%] mx-auto mt-[17px] flex items-center justify-between">
        <h1
          className={`${SourceSans3.className} text-sm font-normal`}
        >
          Fee
        </h1>

        <p
          className={`${SourceSans3.className} text-sm font-normal`}
        >
          ${formatUnits(monthlyFee || "0", 6)}
        </p>
      </div>

      <div className="w-[484px] mt-[30px] mx-auto grid grid-cols-2 gap-16 max-[700px]:w-full max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center max-[700px]:gap-3">
        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base font-medium text-center`}
          >
            BONUS
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px] font-medium text-center`}
          >
            $
            {formatUnits(
              purchasedPackages[packageIndex]?.currentPerformanceBonus || "0",
              6
            )}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px] font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[35px] mt-[30px] max-[700px]:mt-3">
            <PrimaryBtn
              btnText="PAY NOW"
              className="[&]:text-base [&]:font-semibold [&]:tracking-[3px]"
              onClick={() => {
                handlePayment(PAY_MONTHLY_FEE.USING_PERFORMANCE_BONUS);
              }}
              loading={loading === PAY_MONTHLY_FEE.USING_PERFORMANCE_BONUS}
              isDisabled={loading !== PAY_MONTHLY_FEE.IDLE}
            />
          </div>
        </div>

        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base font-medium text-center`}
          >
            COMMISSIONS
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px] font-medium text-center`}
          >
            ${formatUnits(referralBonus[0]?.amount || "0", 6)}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px] font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[35px] mt-[30px] max-[700px]:mt-3">
            <PrimaryBtn
              btnText="PAY NOW"
              className="[&]:text-base [&]:font-semibold [&]:tracking-[3px]"
              onClick={() => {
                handlePayment(PAY_MONTHLY_FEE.USING_REFERRAL);
              }}
              loading={loading === PAY_MONTHLY_FEE.USING_REFERRAL}
              isDisabled={loading !== PAY_MONTHLY_FEE.IDLE}
            />
          </div>
        </div>
      </div>

      <div className="w-[484px] mt-[30px] mx-auto grid grid-cols-2 gap-16 max-[700px]:w-full max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center max-[700px]:gap-3">
        <div className="max-[700px]:hidden">
          <div className="h-[63px]"></div>
          <h3
            className={`${PlusJakartaSans.className} text-base font-medium text-center`}
          >
            CANCEL
          </h3>

          <div className="w-full h-[35px] mt-[30px] max-[700px]:mt-3">
            <PrimaryBtn
              btnText="CANCEL"
              className="[&]:text-base [&]:font-semibold [&]:tracking-[3px]"
              onClick={() => {
                toast.error("Cannot continue without paying monthly fee");
              }}
              isDisabled={loading !== PAY_MONTHLY_FEE.IDLE}
            />
          </div>
        </div>

        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base font-medium text-center`}
          >
            WALLET(USDC)
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px] font-medium text-center`}
          >
            ${formatter.renderPriceInShort(formatUnits(usdcBalance, 6))}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px] font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[35px] mt-[30px] max-[700px]:mt-3">
            <PrimaryBtn
              btnText="PAY NOW"
              className="[&]:text-base [&]:font-semibold [&]:tracking-[3px]"
              onClick={() => {
                handlePayment(PAY_MONTHLY_FEE.USING_USDC);
              }}
              loading={loading === PAY_MONTHLY_FEE.USING_USDC}
              isDisabled={loading !== PAY_MONTHLY_FEE.IDLE}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
