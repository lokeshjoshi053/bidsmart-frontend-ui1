"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import BigNumber from "bignumber.js";
import { formatUnits } from "ethers/utils";
import { useQuery } from "@tanstack/react-query";
import { PlusJakartaSans } from "@/fonts";
import { USER_MANAGER_CONTRACT_ADDRESS } from "@/config";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { LEVEL_UP_PACKAGE, UpgradePackageCheckout } from "@/types/types";
import {
  getUsdcWriteContract,
  getUserManagerWriteContract,
} from "@/blockchain/contracts";
import { formatter } from "@/utils/helpers";
import { getCurrentDay } from "@/utils/contracts/userManager";
import { getPurchasedPackages } from "@/services/auctionService";
import { getReferralBonus } from "@/services/userService";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { getValues } from "@/utils/constant";
import popup from "@/components/popup/popup";
import Popup from "@/components/popup/popup";

export const Checkout = (props: UpgradePackageCheckout) => {
  const {
    closeModal,
    packageId,
    packagePrice,
    handlePackagePurchaseSuccess,
    openSuccessModal,
  } = props;

  const [loading, setLoading] = useState<LEVEL_UP_PACKAGE>(
    LEVEL_UP_PACKAGE.NOT_LEVEL_UP
  );

  const { authenticated, ready, user } = usePrivy();

  const { wallets } = useWallets();

  const { packageIndex } = useSelector((state: RootState) => state.user);

  const { data: usdcBalance, refetch: refetchUsdcBalance } = useQuery({
    queryFn: async () => await getUsdcBalance(user, wallets),
    queryKey: ["usdcBalance", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(wallets.length) && Boolean(user?.wallet?.address),
    initialData: "0",
  });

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

  const handleBuyPackageSuccess = () => {
    refetchReferralBonus();
    refetchPurchasedPackages();
    refetchUsdcBalance();
    handlePackagePurchaseSuccess();
    openSuccessModal();
  };

  const approveUsdc = async () => {
    try {
      setLoading(LEVEL_UP_PACKAGE.USING_USDC);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const totalValue = new BigNumber(packagePrice)
        .add(getValues().PACKAGE_FEE)
        .toFixed(0);

      const sufficientUsdcBalance = new BigNumber(packagePrice)
        .add(getValues().PACKAGE_FEE)
        .lte(usdcBalance);

      if (!sufficientUsdcBalance) {
        toast.error("Insufficient usdc balance");
        setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
        return;
      }

      const response = await getUsdcWriteContract(signer).approve(
        USER_MANAGER_CONTRACT_ADDRESS,
        totalValue
      );

      const tx = await response.getTransaction();

      await tx.wait();

      buyPackageUsingUsdc();
    } catch {
      toast.error("USDC approval failed! Please try again.");
      setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
    }
  };

  const buyPackageUsingUsdc = async () => {
    try {
      setLoading(LEVEL_UP_PACKAGE.USING_USDC);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      let isPayingWithReferralBonus = false;
      let isPayingWithCrypto = true;
      let isPayingWithETH = false;

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).increaseLevel([
        packageId,
        [],
        isPayingWithReferralBonus,
        isPayingWithCrypto,
        isPayingWithETH,
      ]);

      const tx = await response.getTransaction();

      await tx.wait();

      toast.success("Level up successful");

      handleBuyPackageSuccess();
    } catch {
      toast.error("Level up failed! Please try again.");
    } finally {
      setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
    }
  };

  const payUsingPerformanceBonus = async () => {
    try {
      setLoading(LEVEL_UP_PACKAGE.USING_PERFORMANCE_BONUS);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      const performanceBonus =
        purchasedPackages[packageIndex]?.currentPerformanceBonus || "0";

      if (performanceBonus === "0") {
        toast.error("Bonus is 0");
        setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
        return;
      }

      const isFeeGreaterThanBonus = new BigNumber(packagePrice).gt(
        performanceBonus
      );

      if (isFeeGreaterThanBonus) {
        toast.error("Package price is greater than performance bonus");
        setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
        return;
      }

      let isPayingWithReferralBonus = false;
      let isPayingWithCrypto = false;
      let isPayingWithETH = false;

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).increaseLevel([
        packageId,
        [purchasedPackages[packageIndex]?.id],
        isPayingWithReferralBonus,
        isPayingWithCrypto,
        isPayingWithETH,
      ]);

      const tx = await response.getTransaction();

      await tx.wait();

      toast.success("Level up successful");

      handleBuyPackageSuccess();
    } catch {
      toast.error("Level up failed! Please try again.");
    } finally {
      setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
    }
  };

  const payUsingReferralBonus = async () => {
    try {
      setLoading(LEVEL_UP_PACKAGE.USING_REFERRAL);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      const referralBonusAmt = referralBonus[0]?.amount || "0";

      if (referralBonusAmt === "0") {
        toast.error("Referral Bonus is 0");
        setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
        return;
      }

      const isFeeGreaterThanBonus = new BigNumber(packagePrice).gt(
        referralBonusAmt
      );

      if (isFeeGreaterThanBonus) {
        toast.error("Package price is greater than referral bonus");
        setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
        return;
      }

      let isPayingWithReferralBonus = true;
      let isPayingWithCrypto = false;
      let isPayingWithETH = false;

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).increaseLevel([
        packageId,
        [],
        isPayingWithReferralBonus,
        isPayingWithCrypto,
        isPayingWithETH,
      ]);

      const tx = await response.getTransaction();

      await tx.wait();

      toast.success("Package upgrade successful");

      handleBuyPackageSuccess();
    } catch {
      toast.error("Package upgrade failed! Please try again.");
    } finally {
      setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
    }
  };

  const handleUpgrade = (levelUp: LEVEL_UP_PACKAGE) => {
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

      if (levelUp === LEVEL_UP_PACKAGE.USING_USDC) {
        approveUsdc();
      } else if (levelUp === LEVEL_UP_PACKAGE.USING_PERFORMANCE_BONUS) {
        payUsingPerformanceBonus();
      } else if (levelUp === LEVEL_UP_PACKAGE.USING_REFERRAL) {
        payUsingReferralBonus();
      }
    } catch {
      toast.error("Level up failed! Please try again.");

      setLoading(LEVEL_UP_PACKAGE.NOT_LEVEL_UP);
    }
  };

  return (
   <Popup>
    <h1
        className={`${PlusJakartaSans.className} text-[15px] text-fontColor2 font-medium leading-[30px] text-center`}
      >
        PAYMENT METHOD
      </h1>

      <div className="w-[484px] mt-[30px] mx-auto grid grid-cols-2 gap-16 max-[700px]:w-full max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center max-[700px]:gap-3">
        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium text-center`}
          >
            BONUS
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px] text-fontColor2 font-medium text-center`}
          >
            $
            {formatUnits(
              purchasedPackages[packageIndex]?.currentPerformanceBonus || "0",
              6
            )}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[30px] mt-[30px]">
            <PrimaryBtnGreen
            active={true}
              btnText="PAY&nbsp;NOW"
              className="[&]:text-xs [&]:font-semibold [&]:tracking-[3.6px]"
              onClick={() => {
                handleUpgrade(LEVEL_UP_PACKAGE.USING_PERFORMANCE_BONUS);
              }}
              loading={loading === LEVEL_UP_PACKAGE.USING_PERFORMANCE_BONUS}
              isDisabled={loading !== LEVEL_UP_PACKAGE.NOT_LEVEL_UP}
            />
          </div>
        </div>

        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium text-center`}
          >
            COMMISSIONS
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px] text-fontColor2 font-medium text-center`}
          >
            ${formatUnits(referralBonus[0]?.amount || "0", 6)}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[30px] mt-[30px]">
            <PrimaryBtnGreen
            active={true}
              btnText="PAY&nbsp;NOW"
              className="[&]:text-xs [&]:font-semibold [&]:tracking-[3.6px]"
              onClick={() => {
                handleUpgrade(LEVEL_UP_PACKAGE.USING_REFERRAL);
              }}
              loading={loading === LEVEL_UP_PACKAGE.USING_REFERRAL}
              isDisabled={loading !== LEVEL_UP_PACKAGE.NOT_LEVEL_UP}
            />
          </div>
        </div>
      </div>

      <div className="w-[484px] mt-[30px] mx-auto grid grid-cols-2 gap-16 max-[700px]:w-full max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center max-[700px]:gap-3">
        <div className="max-[700px]:hidden">
          <div className="h-[63px]"></div>
          <h3
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium text-center`}
          >
            CANCEL
          </h3>

          <div className="w-full h-[30px] mt-[30px]">
            <PrimaryBtnGreen
            active={true}
              btnText="CANCEL"
              className="[&]:text-xs [&]:font-semibold [&]:tracking-[3.6px]"
              onClick={() => {
                closeModal();
              }}
              isDisabled={loading !== LEVEL_UP_PACKAGE.NOT_LEVEL_UP}
            />
          </div>
        </div>

        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium text-center`}
          >
            WALLET(USDC)
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px] text-fontColor2 font-medium text-center`}
          >
            ${formatter.renderPriceInShort(formatUnits(usdcBalance, 6))}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[30px] mt-[30px]">
            <PrimaryBtnGreen
            active={true}
              btnText="PAY&nbsp;NOW"
              className="[&]:text-xs [&]:font-semibold [&]:tracking-[3.6px]"
              onClick={() => {
                handleUpgrade(LEVEL_UP_PACKAGE.USING_USDC);
              }}
              loading={loading === LEVEL_UP_PACKAGE.USING_USDC}
              isDisabled={loading !== LEVEL_UP_PACKAGE.NOT_LEVEL_UP}
            />
          </div>
        </div>
      </div>
   </Popup>
  );
};
