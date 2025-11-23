"use client";

import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import {
  formatUserAddress,
  getMonthAndYear,
  getResetTime,
} from "@/utils/helpers";
import {
  getHistoricalPackagePurchase,
  getPurchasedPackages,
} from "@/services/auctionService";
import { getBuilderOnboardingPackages } from "@/services/packageService";
import {
  getReferralBonus,
  getReferredUsers,
  getUserProfile,
  getUserRegistered,
} from "@/services/userService";

import { ENROLLMENT_TYPES, LEVEL_UP_MODALS } from "@/types/types";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { getCurrentDay, getDeploymentTime } from "@/utils/contracts/userManager";
import { AnimatePresence } from "framer-motion";
import { CustomModal } from "@/components/customModal";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { formatUnits } from "ethers";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { CircularCheckBox } from "@/components/circularCheckbox";
import { daysPassedFromTimestamp } from "@/utils/helpers";
import { Checkout } from "./_components/checkout";
import BigNumber from "bignumber.js";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { getValues } from "@/utils/constant";
import { LevelUpSuccess } from "./_components/levelUpSuccess";
import Link from "next/link";
import { ProfileKPI } from "@/components/profile/profileKPI";

const Page = () => {
  const { data: builderAllPackages } = useQuery({
    queryFn: async () => await getBuilderOnboardingPackages(),
    queryKey: ["builderAllPackages"],
    initialData: [],
  });

  const { wallets } = useWallets();

  const { user } = usePrivy();
  const { accessToken, packageIndex } = useSelector(
    (state: RootState) => state.user
  );
  const { data: userRegistered } = useQuery({
    queryFn: async () =>
      await getUserRegistered({ id: user?.wallet?.address! }),
    queryKey: ["userRegistered", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  const { data: referredUsers } = useQuery({
    queryFn: async () =>
      await getReferredUsers({
        address: user?.wallet?.address?.toLowerCase()!,
      }),
    queryKey: ["referredUsers", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(user?.wallet?.address),
    initialData: [],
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

  const { data: packagesHistory, refetch: refetchPackageHistory } = useQuery({
    queryFn: async () =>
      await getHistoricalPackagePurchase(user?.wallet?.address!),
    queryKey: ["packagesHistory", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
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

  const [modalStatus, setModalStatus] = useState<LEVEL_UP_MODALS>(
    LEVEL_UP_MODALS.CLOSED
  );

  const [packageIdSelected, setPackageIdSelected] = useState("0");

  const closeModal = () => {
    setModalStatus(LEVEL_UP_MODALS.CLOSED);
  };

  const handlePackagePurchaseSuccess = () => {
    refetchUsdcBalance();
    refetchPackageHistory();
    refetchPurchasedPackages();
    refetchReferralBonus();
  };

  const getPackagePrice = () => {
    const selectedPackage = builderAllPackages.filter(
      (v) => v.packageId === packageIdSelected
    );

    return selectedPackage.length ? selectedPackage[0].packagePrice : "0";
  };

  const handleProceed = () => {
    if (!userRegistered?.length) {
      toast.error("User not found");
    }

    if (userRegistered[0]?.userType !== ENROLLMENT_TYPES.BUILDER) {
      toast.error("Only builders can level up");
    }

    if (!purchasedPackages?.length) {
      toast.error("Package not found");
    }

    if (userRegistered[0]?.currentPackageLevel === "1") {
      const packageValue =
        purchasedPackages[0]?.currentTotalPackageValue || "0";

      const isGreaterThanTenThousand = new BigNumber(packageValue).gte(
        getValues().MAX_PACKAGE_VALUE
      );

      if (!isGreaterThanTenThousand) {
        toast.error("Package value must be greater than 10,000");
        return;
      }

      if (
        referredUsers[0]?.referredCount >= 6 &&
        daysPassedFromTimestamp(
          parseInt(userRegistered[0]?.registrationTime)
        ) >= 30
      ) {
        toast.success("All checks passed");

        setModalStatus(LEVEL_UP_MODALS.CHECKOUT);
      } else {
        toast.error("Please refer at least 6 users and wait for 30 days");
      }
    } else if (userRegistered[0]?.currentPackageLevel === "2") {
      if (purchasedPackages?.length < 2) {
        toast.error("Unable to find packages");
        return;
      }

      const firstPackageValue =
        purchasedPackages[0]?.currentTotalPackageValue || "0";
      const secondPackageValue =
        purchasedPackages[1]?.currentTotalPackageValue || "0";

      const isFirstPackageEligible = new BigNumber(firstPackageValue).gte(
        getValues().MAX_PACKAGE_VALUE
      );
      const isSecondPackageEligible = new BigNumber(secondPackageValue).gte(
        getValues().MAX_PACKAGE_VALUE
      );

      if (!isFirstPackageEligible) {
        toast.error("Package value must be greater than 10,000");

        return;
      }

      if (!isSecondPackageEligible) {
        toast.error("Package value must be greater than 10,000");

        return;
      }

      if (
        referredUsers[0]?.referredCount >= 9 &&
        daysPassedFromTimestamp(
          parseInt(userRegistered[0]?.registrationTime)
        ) >= 60
      ) {
        setModalStatus(LEVEL_UP_MODALS.CHECKOUT);
      } else {
        toast.error("Please refer at least 9 users and wait for 60 days");
      }
    } else {
      toast.error("Max level increased");
    }
  };

  const renderPackagesLeft = () => {
    const mid = Math.ceil(builderAllPackages.length / 2);

    if (builderAllPackages.length) {
      return builderAllPackages.slice(0, mid).map((v, k) => {
        const className =
          k % 2 === 0
            ? "block w-[234px] h-[83px] relative mb-5"
            : "block w-[234px] h-[83px] relative ml-[95px] mb-5";

        return (
          <button
            className={className}
            key={v.packageId}
            onClick={() => setPackageIdSelected(v.packageId)}
          >
            <Image
              src={"/package-container-green.svg"}
              alt="package"
              className="object-cover"
              fill
            />

            <div className="absolute inset-0 pl-7 flex items-center justify-start gap-8">
              <div className="w-[30px] h-[30px]">
                <CircularCheckBox
                  selected={packageIdSelected === v.packageId}
                  isGreen={true}
                />
              </div>

              <h1
                className={`${SourceSans3.className} text-[26px] text-fontColor2 font-bold tracking-[3.9px] leading-[30px]`}
              >
                ${formatUnits(v.packagePrice, 6).split(".")[0]}
              </h1>
            </div>
          </button>
        );
      });
    }
  };

  const renderPackagesRight = () => {
    const mid = Math.ceil(builderAllPackages.length / 2);

    if (builderAllPackages.length) {
      return builderAllPackages.slice(mid).map((v, k) => {
        const className =
          k % 2 === 0
            ? "block w-[234px] h-[83px] relative mb-5"
            : "block w-[234px] h-[83px] relative ml-[95px] mb-5";

        return (
          <button
            className={className}
            key={v.packageId}
            onClick={() => setPackageIdSelected(v.packageId)}
          >
            <Image
              src={"/package-container-green.svg"}
              alt="package"
              className="object-cover"
              fill
            />

            <div className="absolute inset-0 pl-7 flex items-center justify-start gap-8">
              <div className="w-[30px] h-[30px]">
                <CircularCheckBox
                  selected={packageIdSelected === v.packageId}
                  isGreen={true}
                />
              </div>

              <h1
                className={`${SourceSans3.className} text-[26px] text-fontColor2 font-bold tracking-[3.9px] leading-[30px]`}
              >
                ${formatUnits(v.packagePrice, 6).split(".")[0]}
              </h1>
            </div>
          </button>
        );
      });
    }
  };

  const renderPackagesForMobile = () => {
    if (builderAllPackages.length) {
      return builderAllPackages.map((v, k) => {
        const className =
          k % 2 === 0
            ? "block w-[234px] h-[83px] relative mb-5"
            : "block w-[234px] h-[83px] relative ml-[95px] mb-5";

        return (
          <button
            className={className}
            key={v.packageId}
            onClick={() => setPackageIdSelected(v.packageId)}
          >
            <Image
              src={"/package-container-green.svg"}
              alt="package"
              className="object-cover"
              fill
            />

            <div className="absolute inset-0 pl-7 flex items-center justify-start gap-8">
              <div className="w-[30px] h-[30px]">
                <CircularCheckBox
                  selected={packageIdSelected === v.packageId}
                  isGreen={true}
                />
              </div>

              <h1
                className={`${SourceSans3.className} text-[26px] text-fontColor2 font-bold tracking-[3.9px] leading-[30px]`}
              >
                ${formatUnits(v.packagePrice, 6).split(".")[0]}
              </h1>
            </div>
          </button>
        );
      });
    }
  };
  const { data: userProfile } = useQuery({
    queryFn: async () => await getUserProfile(),
    queryKey: ["userProfile", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(user?.wallet?.address) && Boolean(accessToken),
    initialData: {
      name: "",
      username: "",
      email: "",
      bio: "",
      profileImage: "",
      referralCode: null,
    },
  });

  const { data: deploymentTime } = useQuery({
    queryFn: async () => await getDeploymentTime(user, wallets),
    queryKey: ["deploymentTime", user?.wallet?.address],
    initialData: "0",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });
  const handleCopy = async () => {
    try {
      if (user?.wallet?.address) {
        await navigator.clipboard.writeText(user?.wallet?.address);

        toast.success("Copied");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };
  const getTotalBidsLeftToGoal = () => {
    const totalBidsLeftToHitGoal = purchasedPackages[
      packageIndex
    ]?.subPackages?.reduce(
      (total, subPackage) =>
        total + (Number(subPackage?.requiredDailyBids) || 0),
      0
    );

    const totalCurrentBids = purchasedPackages[
      packageIndex
    ]?.subPackages?.reduce(
      (total, subPackage) =>
        total + (Number(subPackage?.dailyStats[0]?.bidsMade) || 0),
      0
    );

    const bidsLeftToHitGoal = totalBidsLeftToHitGoal - totalCurrentBids;

    return bidsLeftToHitGoal > 0 ? bidsLeftToHitGoal : 0;
  };
  return (
    <div className="w-full">
      <div className="absolute top-0 right-0">
        <div className="relative">
          {/* Image */}
          <Image
            src="/hero-honeycomb-pattern.png"
            className="object-cover"
            width={800}
            height={800}
            alt="popular"
          />

          {/* Black gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/80" />

        </div>
      </div>

      <div className="pt-28 pb-40">
        <div className="max-w-[90%] mx-auto space-y-16">

          <ProfileKPI
            userProfile={userProfile}
            userRegistered={userRegistered}
            userAddress={user?.wallet?.address}
            purchasedPackages={purchasedPackages}
            packageIndex={packageIndex}
            onCopy={handleCopy}
            getTotalBidsLeftToGoal={getTotalBidsLeftToGoal}
          />
      
        <div className="mx-auto grid grid-cols-1  lg:grid-cols-[182px_704px] gap-[100px] items-center justify-center ">
          {/* Sidebar */}
          <div>
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center`}
            >
              REFERAL <br />
              COMMISSIONS
            </h1>
            <div
              className={`mt-5 ${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center`}
            >
              ${formatUnits(referralBonus[0]?.amount || "0", 6)}
            </div>

            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center mt-8`}
            >
              PERFORMANCE <br />
              BONUS
            </h1>
            <div
              className={`mt-5 ${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center`}
            >
              $
              {formatUnits(
                purchasedPackages[0]?.currentPerformanceBonus || "0",
                6
              )}
            </div>
          </div>

          {/* Main content */}
          <div>
            <h1
              className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold text-center`}
            >
              SELECT PACKAGE
            </h1>

            <div className="mt-[70px] w-full grid grid-cols-2 gap-8 max-[1100px]:hidden">
              <div>{renderPackagesLeft()}</div>
              <div>{renderPackagesRight()}</div>
            </div>

            <div className="mt-[70px] hidden max-[1100px]:block max-[1100px]:mx-auto">
              {renderPackagesForMobile()}
            </div>

            <div className="mt-[100px] ml-auto w-[193px] h-[39px] max-[1100px]:mx-auto">
              <PrimaryBtnGreen
                btnText="PROCEED"
                active={true}
                onClick={() => setModalStatus(LEVEL_UP_MODALS.CHECKOUT)}
              />
            </div>
          </div>
        </div>
        </div>
      </div>


      {/* Modals */}
      <AnimatePresence>
        {modalStatus === LEVEL_UP_MODALS.CHECKOUT && (
          <CustomModal
            open={modalStatus === LEVEL_UP_MODALS.CHECKOUT}
            handleClose={() => setModalStatus(LEVEL_UP_MODALS.CLOSED)}
            showCloseIcon={true}
          >
            <Checkout
              closeModal={closeModal}
              packageId={packageIdSelected}
              packagePrice={getPackagePrice()}
              usdcBalance={usdcBalance}
              handlePackagePurchaseSuccess={handlePackagePurchaseSuccess}
              packagesHistory={packagesHistory}
              openSuccessModal={() => setModalStatus(LEVEL_UP_MODALS.SUCCESS)}
            />
          </CustomModal>
        )}

        {modalStatus === LEVEL_UP_MODALS.SUCCESS && (
          <CustomModal
            open={modalStatus === LEVEL_UP_MODALS.SUCCESS}
            handleClose={() => setModalStatus(LEVEL_UP_MODALS.CLOSED)}
            showCloseIcon={true}
          >
            <LevelUpSuccess
              handleContinue={() => setModalStatus(LEVEL_UP_MODALS.CLOSED)}
              level={userRegistered[0]?.currentPackageLevel || "1"}
            />
          </CustomModal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;
