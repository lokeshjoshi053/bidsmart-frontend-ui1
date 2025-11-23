"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import BigNumber from "bignumber.js";
import { formatUnits, parseUnits } from "ethers/utils";

import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { USER_MANAGER_CONTRACT_ADDRESS } from "@/config";
import { PrimaryBtnGreen } from "@/components/buttons";
import { WalletInfo } from "@/components/walletInfo";
import {
  UPGRADE_PACKAGE,
  BuyPackageCheckout,
  ENROLLMENT_TYPES,
} from "@/types/types";
import {
  getUsdcWriteContract,
  getUserManagerWriteContract,
} from "@/blockchain/contracts";
import { formatter, getCurrentTimeInEpoch, isActivePackage } from "@/utils/helpers";
import { useQuery } from "@tanstack/react-query";
import { getCurrentDay } from "@/utils/contracts/userManager";
import { getALlPurchasedPackages, getPurchasedPackages } from "@/services/auctionService";
import { getReferralBonus, getUserRegistered } from "@/services/userService";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { getValues } from "@/utils/constant";
import popup from "@/components/popup/popup";
import Popup from "@/components/popup/popup";

export const Checkout = (props: BuyPackageCheckout) => {
  const {
    closeModal,
    packageId,
    packagePrice,
    packagesHistory,
    handlePackagePurchaseSuccess,
  } = props;

  // console.log("Props = ", props);

  const [loading, setLoading] = useState<UPGRADE_PACKAGE>(
    UPGRADE_PACKAGE.NOT_LEVEL_UP
  );

  const router = useRouter();

  const { authenticated, ready, user } = usePrivy();

  const { wallets } = useWallets();

  const { packageIndex } = useSelector((state: RootState) => state.user);

  const { data: userRegistered } = useQuery({
    queryFn: async () =>
      await getUserRegistered({ id: user?.wallet?.address! }),
    queryKey: ["userRegistered", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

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

  // console.log("Current Day checkout = ", currentDay);

  const { data: purchasedPackages, refetch: refetchPurchasedPackages } =
    useQuery({
      queryFn: async () =>
        await getPurchasedPackages(user?.wallet?.address!, currentDay),
      queryKey: ["packagePurchased", user?.wallet?.address],
      initialData: [],
      enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
    });

  // const { data: purchasedPackages , refetch: refetchPurchasedPackages } = useQuery({
  //   queryFn: async () => await getPurchasedPackages(user?.wallet?.address!, currentDay!),
  //   queryKey: ["packagePurchased", user?.wallet?.address, currentDay],
  //   enabled: Boolean(user?.wallet?.address) && Boolean(currentDay)
  // });

  // console.log("Purchased Packages in checkout = ", purchasedPackages);

  const { data: referralBonus, refetch: refetchReferralBonus } = useQuery({
    queryFn: async () =>
      await getReferralBonus({
        id: user?.wallet?.address!,
      }),
    queryKey: ["referralBonus", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  const { data: allPackagePurchased, refetch: refetchAllPackagePurchase } =
    useQuery({
      queryFn: async () =>
        await getALlPurchasedPackages(user?.wallet?.address!, currentDay),
      queryKey: ["allPackagePurchased", user?.wallet?.address],
      initialData: [],
      enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
    });

  const isPerformanceBonusPurchaseOnly = () => {
    // Check allPackagePurchased length
    // console.log("user address: ", user?.wallet?.address);
    // console.log("Length of allPackagePurchased: ", allPackagePurchased?.length);
    if (!allPackagePurchased?.length) return true;
    // console.log("allPackagePurchased: ", allPackagePurchased);
    // console.log("You have allPackagePurchased packages.");

    // Determine user type from userRegistered
    const userType = userRegistered.length ? userRegistered[0].userType : null;

    // console.log("User Type: ", userType);
    // console.log(
    //   "ENROLLMENT_TYPES.PARTICIPANT : ",
    //   ENROLLMENT_TYPES.PARTICIPANT
    // );
    // console.log("ENROLLMENT_TYPES.BUILDER : ", ENROLLMENT_TYPES.BUILDER);

    // Validation for different user types
    if (userType === ENROLLMENT_TYPES.PARTICIPANT) {
      // Participant can only buy if total active sub package value is less than 10000
      console.log("User a Participant");
      let totalActivePackageValue = 0;

      if (Array.isArray(allPackagePurchased)) {
        if (allPackagePurchased.length) {
          allPackagePurchased.forEach((pkg) => {
            pkg.subPackages.forEach((subPkg) => {
              if (isActivePackage(subPkg.expirationTime)) {
                totalActivePackageValue += parseFloat(
                  formatUnits(subPkg.packageAmount, 6)
                );
              }
            });
          });
        }
      }

      console.log(
        "Total Active Package Value: ",
        parseFloat(totalActivePackageValue.toString())
      );
      console.log("pkg price : ", parseFloat(formatUnits(packagePrice, 6)));
      console.log("10,000 in USDC units: ", 10000);
      console.log(
        "return value: ",
        parseFloat(totalActivePackageValue.toString()) +
          parseFloat(formatUnits(packagePrice, 6)) >
          10000
      );
      // changed logic to count only active subpkg values
      return (
        parseFloat(totalActivePackageValue.toString()) +
          parseFloat(formatUnits(packagePrice, 6)) >
        10000
      );
    } else if (userType === ENROLLMENT_TYPES.BUILDER) {
      // Builder can only buy if total active sub package value is less than 10000
      let totalActivePackageValue = 0;

      if (Array.isArray(allPackagePurchased)) {
        if (allPackagePurchased.length) {
          allPackagePurchased.forEach((pkg) => {
            pkg.subPackages.forEach((subPkg) => {
              if (isActivePackage(subPkg.expirationTime)) {
                totalActivePackageValue += parseFloat(
                  formatUnits(subPkg.packageAmount, 6)
                );
              }
            });
          });
        }
      }

      console.log(
        "Total Active Package Value: ",
        parseFloat(totalActivePackageValue.toString())
      );
      console.log("pkg price : ", parseFloat(formatUnits(packagePrice, 6)));
      console.log("10,000 in USDC units: ", 10000);
      console.log(
        "added value: ",
        parseFloat(totalActivePackageValue.toString()) +
          parseFloat(formatUnits(packagePrice, 6))
      );
      console.log(
        "return value: ",
        parseFloat(totalActivePackageValue.toString()) +
          parseFloat(formatUnits(packagePrice, 6)) >
          10000
      );

      return (
        parseFloat(totalActivePackageValue.toString()) +
          parseFloat(formatUnits(packagePrice, 6)) >
        10000
      );

    }

    // Default to true if user type is not determined
    console.log("User type not determined or not eligible.", false);
    return false;
  };

  const handleBuyPackageSuccess = () => {
    refetchReferralBonus();
    refetchPurchasedPackages();
    refetchUsdcBalance();
    handlePackagePurchaseSuccess();
    closeModal();
    router.push("/profile/me/packages");
  };

  const approveUsdc = async () => {
    try {
      setLoading(UPGRADE_PACKAGE.USING_USDC);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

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

      buyPackage();
    } catch {
      toast.error("Approval failed! Please try again.");
      setLoading(UPGRADE_PACKAGE.NOT_LEVEL_UP);
    }
  };

  const buyPackage = async () => {
    try {
      setLoading(UPGRADE_PACKAGE.USING_USDC);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      const userPackageId = packagesHistory[packageIndex].id;

      let expiredSubPackageIndexes: number[] = [];

      for (
        let i = 0;
        i < packagesHistory[packageIndex].subPackages.length;
        i++
      ) {
        const subPackageExpirationTime = parseInt(
          packagesHistory[packageIndex].subPackages[i].expirationTime
        );

        if (subPackageExpirationTime <= parseInt(getCurrentTimeInEpoch())) {
          expiredSubPackageIndexes = [...expiredSubPackageIndexes, i];
        }
      }

      let isPayingWithReferralBonus = false;
      let isPayingWithCrypto = true;
      let isPayingWithETH = false;

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).upgradePackage(
        [
          userPackageId,
          packageId,
          expiredSubPackageIndexes,
          [],
          isPayingWithReferralBonus,
          isPayingWithCrypto,
          isPayingWithETH,
        ]
      );

      const tx = await response.getTransaction();

      await tx.wait();

      toast.success("Package upgrade successful");

      handleBuyPackageSuccess();
    } catch {
      toast.error("Buy package failed! Please try again.");
    } finally {
      setLoading(UPGRADE_PACKAGE.NOT_LEVEL_UP);
    }
  };

  const renderTotal = () => {
    const total = new BigNumber(packagePrice)
      .add(getValues().PACKAGE_FEE)
      .toFixed(0);

    return formatUnits(total, 6);
  };

  const payUsingPerformanceBonus = async () => {
    try {
      setLoading(UPGRADE_PACKAGE.USING_PERFORMANCE_BONUS);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!purchasedPackages?.length) {
        toast.error("Package not found");
        return;
      }

      const performanceBonus =
        purchasedPackages[packageIndex]?.currentPerformanceBonus || "0";

      if (performanceBonus === "0") {
        toast.error("Bonus is 0");
        return;
      }

      const isFeeGreaterThanBonus = new BigNumber(packagePrice).gt(
        performanceBonus
      );

      if (isFeeGreaterThanBonus) {
        toast.error("Package price is greater than performance bonus");
        return;
      }

      const userPackageId = packagesHistory[packageIndex].id;

      let expiredSubPackageIndexes: number[] = [];

      for (
        let i = 0;
        i < packagesHistory[packageIndex].subPackages.length;
        i++
      ) {
        const subPackageExpirationTime = parseInt(
          packagesHistory[packageIndex].subPackages[i].expirationTime
        );

        if (subPackageExpirationTime <= parseInt(getCurrentTimeInEpoch())) {
          expiredSubPackageIndexes = [...expiredSubPackageIndexes, i];
        }
      }

      let isPayingWithReferralBonus = false;
      let isPayingWithCrypto = false;
      let isPayingWithETH = false;

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).upgradePackage(
        [
          userPackageId,
          packageId,
          expiredSubPackageIndexes,
          [purchasedPackages[packageIndex].id],
          isPayingWithReferralBonus,
          isPayingWithCrypto,
          isPayingWithETH,
        ]
      );

      const tx = await response.getTransaction();

      await tx.wait();

      toast.success("Package upgrade successful");

      handleBuyPackageSuccess();
    } catch {
      toast.error("Payment failed! Please try again.");
    } finally {
      setLoading(UPGRADE_PACKAGE.NOT_LEVEL_UP);
    }
  };

  const payUsingReferralBonus = async () => {
    try {
      setLoading(UPGRADE_PACKAGE.USING_REFERRAL);

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!purchasedPackages?.length) {
        toast.error("Package not found");
        return;
      }

      const referralBonusAmt = referralBonus[0]?.amount || "0";

      if (referralBonusAmt === "0") {
        toast.error("Bonus is 0");
        return;
      }

      const isFeeGreaterThanBonus = new BigNumber(packagePrice).gt(
        referralBonusAmt
      );

      if (isFeeGreaterThanBonus) {
        toast.error("Package price is greater than referral bonus");
        return;
      }

      const userPackageId = packagesHistory[packageIndex].id;

      let expiredSubPackageIndexes: number[] = [];

      for (
        let i = 0;
        i < packagesHistory[packageIndex].subPackages.length;
        i++
      ) {
        const subPackageExpirationTime = parseInt(
          packagesHistory[packageIndex].subPackages[i].expirationTime
        );

        if (subPackageExpirationTime <= parseInt(getCurrentTimeInEpoch())) {
          expiredSubPackageIndexes = [...expiredSubPackageIndexes, i];
        }
      }

      let isPayingWithReferralBonus = true;
      let isPayingWithCrypto = false;
      let isPayingWithETH = false;

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUserManagerWriteContract(signer).upgradePackage(
        [
          userPackageId,
          packageId,
          expiredSubPackageIndexes,
          [],
          isPayingWithReferralBonus,
          isPayingWithCrypto,
          isPayingWithETH,
        ]
      );

      const tx = await response.getTransaction();

      await tx.wait();

      toast.success("Package upgrade successful");

      handleBuyPackageSuccess();
    } catch {
      toast.error("Payment failed! Please try again.");
    } finally {
      setLoading(UPGRADE_PACKAGE.NOT_LEVEL_UP);
    }
  };

  const handleUpgrade = async (upgrade: UPGRADE_PACKAGE) => {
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

      // If performanceBonusPurchaseOnly is true, only allow performance bonus payment
      if (
        isPerformanceBonusPurchaseOnly() &&
        upgrade !== UPGRADE_PACKAGE.USING_PERFORMANCE_BONUS
      ) {
        toast.error("Only performance bonus payment is allowed");
        return;
      }

      if (upgrade === UPGRADE_PACKAGE.USING_USDC) {
        approveUsdc();
      } else if (upgrade === UPGRADE_PACKAGE.USING_PERFORMANCE_BONUS) {
        payUsingPerformanceBonus();
      } else if (upgrade === UPGRADE_PACKAGE.USING_REFERRAL) {
        payUsingReferralBonus();
      } else {
        toast.error("Payment failed! Please try again.");
      }
    } catch {
      toast.error("Payment failed! Please try again.");

      setLoading(UPGRADE_PACKAGE.NOT_LEVEL_UP);
    }
  };

  return (
    <Popup>
      <h1
        className={`${PlusJakartaSans.className} text-xl text-fontColor2 font-medium leading-[30px]`}
      >
        PACKAGE CHECKOUT
      </h1>

      <WalletInfo />

      <div className="mt-[39px]">
        <div className="flex items-center justify-between">
          <h1
            className={`${SourceSans3.className} text-sm text-fontColor2 font-normal`}
          >
            Package Name
          </h1>

          <p
            className={`${SourceSans3.className} text-sm text-fontColor2 font-normal`}
          >
            ${formatUnits(packagePrice, 6)}
          </p>
        </div>

        <div className="mt-[17px] flex items-center justify-between">
          <h1
            className={`${SourceSans3.className} text-sm text-fontColor2 font-normal`}
          >
            Fee{" "}
            <span className="font-semibold">
              (Applicable only if you pay using USDC)
            </span>
          </h1>

          <p
            className={`${SourceSans3.className} text-sm text-fontColor2 font-normal`}
          >
            (${formatUnits(getValues().PACKAGE_FEE, 6)})
          </p>
        </div>

        <div className="mt-[17px] flex items-center justify-between">
          <h1
            className={`${SourceSans3.className} text-sm text-fontColor2 font-bold`}
          >
            TOTAL
          </h1>

          <p
            className={`${SourceSans3.className} text-sm text-fontColor2 font-bold`}
          >
            ${renderTotal()}
          </p>
        </div>
      </div>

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
          <div className="w-full h-[30px] mt-[30px]  max-[700px]:mt-3">
            <PrimaryBtnGreen active={true}
              btnText="PAY&nbsp;NOW"
              className="[&]:text-xs [&]:font-semibold [&]:tracking-[3.6px]"
              onClick={() => {
                handleUpgrade(UPGRADE_PACKAGE.USING_PERFORMANCE_BONUS);
              }}
              loading={loading === UPGRADE_PACKAGE.USING_PERFORMANCE_BONUS}
              isDisabled={loading !== UPGRADE_PACKAGE.NOT_LEVEL_UP}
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
          <div className="w-full h-[30px] mt-[30px]  max-[700px]:mt-3">
            <PrimaryBtnGreen active={true}
              btnText="PAY&nbsp;NOW"
              className="[&]:text-xs [&]:font-semibold [&]:tracking-[3.6px]"
              onClick={() => {
                handleUpgrade(UPGRADE_PACKAGE.USING_REFERRAL);
              }}
              loading={loading === UPGRADE_PACKAGE.USING_REFERRAL}
              isDisabled={loading !== UPGRADE_PACKAGE.NOT_LEVEL_UP}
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
            <PrimaryBtnGreen active={true}
              btnText="CANCEL"
              className="[&]:text-xs [&]:font-semibold [&]:tracking-[3.6px]"
              onClick={() => {
                closeModal();
              }}
              isDisabled={loading !== UPGRADE_PACKAGE.NOT_LEVEL_UP}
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
          <div className="w-full h-[30px] mt-[30px]  max-[700px]:mt-3">
            <PrimaryBtnGreen active={true}
              btnText="PAY&nbsp;NOW"
              className="[&]:text-xs [&]:font-semibold [&]:tracking-[3.6px]"
              onClick={() => {
                handleUpgrade(UPGRADE_PACKAGE.USING_USDC);
              }}
              loading={loading === UPGRADE_PACKAGE.USING_USDC}
              isDisabled={loading !== UPGRADE_PACKAGE.NOT_LEVEL_UP}
            />
          </div>
        </div>
      </div>

    </Popup>
  );
};
