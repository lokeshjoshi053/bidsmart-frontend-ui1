"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import BigNumber from "bignumber.js";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import {
  formatUserAddress,
  getCurrentTimeInEpoch,
  getMonthAndYear,
  getResetTime,
} from "@/utils/helpers";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import {
  getRedeemableBonuses,
  getReferredUsers,
  getUserProfile,
  getUserRegistered,
} from "@/services/userService";
import { CustomModal } from "@/components/customModal";
import { ENROLLMENT_TYPES, PROFILE_MODALS } from "@/types/types";
import {
  getCurrentDay,
  getDeploymentTime,
} from "@/utils/contracts/userManager";
import { getPurchasedPackages } from "@/services/auctionService";
import { checkRewardsGivenForPackage } from "@/services/utils";
import { ClaimBonus } from "./_components/claimBonus";
import { PerformanceBonusMilestone } from "./_components/performanceBonusMilestone";
import { FirstReferral } from "./_components/firstReferral";
import { SecondReferral } from "./_components/SecondReferral";
import { ThirdReferral } from "./_components/thirdReferral";
import { MonthlyFee } from "./_components/monthlyFee";
import { getValues } from "@/utils/constant";
import { Icon } from "@iconify/react";
import { ProfileKPI } from "@/components/profile/profileKPI";

const ProfileLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const router = useRouter();
  const { user } = usePrivy();
  const { wallets } = useWallets();

  const { accessToken, packageIndex } = useSelector(
    (state: RootState) => state.user
  );

  const [modalStatus, setModalStatus] = useState<PROFILE_MODALS>(
    PROFILE_MODALS.CLOSED
  );

  const [referralNumber, setReferralNumber] = useState(0);
  const [isBuilderStarFilled, setIsBuilderStarFilled] = useState(false);
  const [isFastStartRewardStarFilled, setIsFastStartRewardStarFilled] = useState(false);



  const handleCloseModal = () => {
    setModalStatus(PROFILE_MODALS.CLOSED);
  };

  const { data: userRegistered } = useQuery({
    queryFn: async () =>
      await getUserRegistered({ id: user?.wallet?.address! }),
    queryKey: ["userRegistered", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  const { data: currentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: deploymentTime } = useQuery({
    queryFn: async () => await getDeploymentTime(user, wallets),
    queryKey: ["deploymentTime", user?.wallet?.address],
    initialData: "0",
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

  const { data: referredUsers } = useQuery({
    queryFn: async () =>
      await getReferredUsers({
        address: user?.wallet?.address?.toLowerCase()!,
      }),
    queryKey: ["referredUsers", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(user?.wallet?.address),
    initialData: [],
  });

    const countReferredBuilder = () => {
      const total = referredUsers[0]?.referredCount;
      console.log("TOTAL REFERRALS", total);
      setReferralNumber(total || 0);
      setIsBuilderStarFilled(total >= 3);    
      setIsFastStartRewardStarFilled(total >= 9);
    };

  useEffect(() => {
    countReferredBuilder();
  }, [referredUsers.length]);

  const { data: areAllRewardsGiven } = useQuery({
    queryFn: async () =>
      checkRewardsGivenForPackage(
        purchasedPackages[packageIndex],
        Number(currentDay)
      ),
    queryKey: ["allRewardsGiven", user?.wallet?.address, packageIndex],
    enabled:
      Boolean(user?.wallet?.address) && Boolean(purchasedPackages.length),
  });

  const { data: redeemableBonuses, refetch: refetchRedeemableBonuses } =
    useQuery({
      queryFn: async () =>
        await getRedeemableBonuses({
          currentDay: currentDay,
          packageId: purchasedPackages[packageIndex]?.id,
        }),
      queryKey: ["redeemableBonuses", user?.wallet?.address, packageIndex],
      initialData: [],
      enabled:
        Boolean(user?.wallet?.address) &&
        Boolean(currentDay) &&
        Boolean(purchasedPackages.length) &&
        Boolean(areAllRewardsGiven),
    });

  useEffect(() => {
    if (purchasedPackages.length) {
      const monthlyFeesTime =
        purchasedPackages[packageIndex]?.monthlyFeesTime || "0";

      const hasSeen = localStorage.getItem(
        `hasSeen-monthlyFee-${packageIndex}-${monthlyFeesTime}`
      );

      if (!hasSeen) {
        if (parseInt(getCurrentTimeInEpoch()) >= parseInt(monthlyFeesTime)) {
          setModalStatus(PROFILE_MODALS.MONTHLY_FEES);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [purchasedPackages.length, modalStatus, packageIndex]);

  useEffect(() => {
    if (redeemableBonuses.length) {
      if (
        !redeemableBonuses[0].redeemed &&
        modalStatus === PROFILE_MODALS.CLOSED
      ) {
        const hasSeen = localStorage.getItem(
          `hasSeen-${redeemableBonuses[0].transactionHash}`
        );

        if (!hasSeen && areAllRewardsGiven) {
          setModalStatus(PROFILE_MODALS.CLAIM_PERFORMANCE_BONUS);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [redeemableBonuses.length, modalStatus, areAllRewardsGiven]);

  useEffect(() => {
    const currentPerformanceBonus =
      purchasedPackages[packageIndex]?.currentPerformanceBonus || "0";

    const isGreaterThanOrEqualto100 = new BigNumber(
      currentPerformanceBonus
    ).gte(getValues().PERFORMANCE_PRIMARY_MILESTONE);

    const isGreaterThanOrEqualto500 = new BigNumber(
      currentPerformanceBonus
    ).gte(getValues().PERFORMANCE_SECONDARY_MILESTONE);

    const hasSeen100 = localStorage.getItem(
      `hasSeen-100milestone-${currentDay}-${packageIndex}`
    );

    const hasSeen500 = localStorage.getItem(
      `hasSeen-500milestone-${currentDay}-${packageIndex}`
    );

    if (isGreaterThanOrEqualto100) {
      if (!hasSeen100 && modalStatus === PROFILE_MODALS.CLOSED) {
        setModalStatus(PROFILE_MODALS.MILESTONE);
      }
    }

    if (isGreaterThanOrEqualto500) {
      if (!hasSeen500 && modalStatus === PROFILE_MODALS.CLOSED) {
        setModalStatus(PROFILE_MODALS.MILESTONE);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [purchasedPackages.length, modalStatus, currentDay, packageIndex]);

  useEffect(() => {
    if (referredUsers.length) {
      const total = referredUsers[0]?.referredCount || 0;

      if (total === 1) {
        const hasSeen = localStorage.getItem(`hasSeen-FirstReferral`);

        if (!hasSeen) {
          setModalStatus(PROFILE_MODALS.FIRST_REFERRAL);
        }
      } else if (total === 2) {
        const hasSeen = localStorage.getItem(`hasSeen-SecondReferral`);

        if (!hasSeen) {
          setModalStatus(PROFILE_MODALS.SECOND_REFERRAL);
        }
      } else {
        const hasSeen = localStorage.getItem(`hasSeen-ThirdReferral`);

        if (!hasSeen) {
          setModalStatus(PROFILE_MODALS.THIRD_REFERRAL);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [referredUsers.length, modalStatus]);

  const closeClaimDailyBonusModal = () => {
    if (redeemableBonuses.length) {
      localStorage.setItem(
        `hasSeen-${redeemableBonuses[0].transactionHash}`,
        "true"
      );
    }
    refetchRedeemableBonuses();
    refetchPurchasedPackages();
    setModalStatus(PROFILE_MODALS.CLOSED);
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

  const closeFirstReferral = () => {
    localStorage.setItem(`hasSeen-FirstReferral`, "true");

    setModalStatus(PROFILE_MODALS.CLOSED);
  };

  const closeSecondReferral = () => {
    localStorage.setItem(`hasSeen-SecondReferral`, "true");

    setModalStatus(PROFILE_MODALS.CLOSED);
  };

  const closeThirdReferral = () => {
    localStorage.setItem(`hasSeen-ThirdReferral`, "true");

    setModalStatus(PROFILE_MODALS.CLOSED);
  };

  const closeMilestoneModal = (value: string) => {
    setModalStatus(PROFILE_MODALS.CLOSED);

    if (value === "100") {
      localStorage.setItem(
        `hasSeen-100milestone-${currentDay}-${packageIndex}`,
        "true"
      );
    } else {
      localStorage.setItem(
        `hasSeen-500milestone-${currentDay}-${packageIndex}`,
        "true"
      );
    }
  };

  const handleCopy = async () => {
    try {
      if (user?.wallet?.address) {
        await navigator.clipboard.writeText(user?.wallet?.address);

        toast.success("Copied");
      }
    } catch {
      toast.error("Failed to copy address");
    }
  };

  const closeMonthlyFeeModal = () => {
    setModalStatus(PROFILE_MODALS.CLOSED);
    refetchPurchasedPackages();
  };

  // const handleFundWallet = async () => {
  //   try {
  //     if (ready && authenticated) {
  //       fundWallet(user?.wallet?.address!, {
  //         chain: baseSepolia,
  //         amount: "0.01",
  //         provider: "moonpay",
  //       });
  //     } else {
  //       toast.error("Wallet not found");
  //     }
  //   } catch (err: any) {
  //     toast.error("Something went wrong", err);
  //   }
  // };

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

  console.log("REFERRAL NUMBER", referralNumber);

  return (
    <div>
      <div className="pt-28 pb-40">
        <div className="max-w-[90%] mx-auto space-y-8">
          {/* Profile KPI Component */}
          <ProfileKPI
            userProfile={userProfile}
            userRegistered={userRegistered}
            userAddress={user?.wallet?.address}
            purchasedPackages={purchasedPackages}
            packageIndex={packageIndex}
            onCopy={handleCopy}
            getTotalBidsLeftToGoal={getTotalBidsLeftToGoal}
          />

          {/* Builder Qualification Status */}
          <div className="rounded-[40px] bg-transparent backdrop-blur-[80px]">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2
                className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold tracking-[3.6px]`}
              >
                Builder Qualification Status
              </h2>
              <div className="flex items-center gap-2">
                <Icon
                  icon={isBuilderStarFilled ? "mdi:star" : "mdi:star-outline"}
                  className="text-fontColor14 text-2xl"
                />
                <span
                  className={`${PlusJakartaSans.className} text-xl text-fontColor14 font-bold`}
                >
                  Builder
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="relative w-full h-6 bg-gray-800 rounded-lg overflow-hidden border border-solid border-borderColor14 shadow-[0_0_10px_#00D2C9]">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00D2C9] to-[#00D2C9] rounded-lg"
                  style={{ width: `${referralNumber*25}%` }}
                />

                {referralNumber < 2 && (
                <div className="absolute inset-0 flex items-center justify-end pr-4">
                  <span
                    className={`${PlusJakartaSans.className} text-sm text-fontColor14 font-semibold`}
                  >
                    70 Days Left
                  </span>
                </div>
                )}
              </div>
            </div>

            {/* Milestones */}
            <div className="flex justify-between gap-4">
              {/* 1 Referral */}

              <div className="text-center">
                <h3
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold mb-2`}
                >
                  0 Referral
                </h3>
              </div>
              <div className="text-center">
                <h3
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold mb-2`}
                >
                  1 Referral
                </h3>
              </div>

              {/* 2 Referrals */}
              <div className="text-center">
                <h3
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold mb-2`}
                >
                  2 Referrals
                </h3>
              </div>

              {/* 3 Referrals */}
              <div className="text-center">
                <h3
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold mb-2`}
                >
                  3 Referrals
                </h3>
              </div>
            </div>
          </div>


          {/* Fast Start Reward  Status */}
          <div className="rounded-[40px] bg-transparent backdrop-blur-[80px]">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2
                className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold tracking-[3.6px]`}
              >
                Fast Start Reward
              </h2>
              <div className="flex items-center gap-2">
                <Icon
                  icon={isBuilderStarFilled ? "mdi:star" : "mdi:star-outline"}
                  className="text-fontColor14 text-2xl"
                />
                <span
                  className={`${PlusJakartaSans.className} text-xl text-fontColor14 font-bold`}
                >
                  Unlocked <span className="px-1.5">{Math.floor(referralNumber / 3)}</span>  Month Free
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="relative w-full h-6 bg-gray-800 rounded-lg overflow-hidden border border-solid border-borderColor14 shadow-[0_0_10px_#00D2C9]">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00D2C9] to-[#00D2C9] rounded-lg"
                  style={{ width: `${referralNumber * (100/9)}%` }}
                />

                {(referralNumber < 9) && (
                  <div className="absolute inset-0 flex items-center justify-end pr-4">
                    <span
                      className={`${PlusJakartaSans.className} text-sm text-fontColor14 font-semibold`}
                    >
                      70 Days Left
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Milestones */}
            <div className="flex justify-between gap-4">
              {/* 1 Referral */}

              <div className="text-center">
                <h3
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold mb-2`}
                >
                  0 Referral
                </h3>
              </div>
              <div className="text-center">
                <h3
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold mb-2`}
                >
                  3 Referral
                </h3>
              </div>

              {/* 2 Referrals */}
              <div className="text-center">
                <h3
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold mb-2`}
                >
                  6 Referrals
                </h3>
              </div>

              {/* 3 Referrals */}
              <div className="text-center">
                <h3
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold mb-2`}
                >
                  9 Referrals
                </h3>
              </div>
            </div>
          </div>

          {children}
        </div>
      </div>

      <AnimatePresence>
        {modalStatus === PROFILE_MODALS.CLAIM_PERFORMANCE_BONUS && (
          <CustomModal
            open={modalStatus === PROFILE_MODALS.CLAIM_PERFORMANCE_BONUS}
            handleClose={closeClaimDailyBonusModal}
            showCloseIcon={false}
          >
            <ClaimBonus
              handleCloseModal={closeClaimDailyBonusModal}
              packageId={purchasedPackages[packageIndex]?.id}
            />
          </CustomModal>
        )}

        {modalStatus === PROFILE_MODALS.MILESTONE && (
          <CustomModal
            open={modalStatus === PROFILE_MODALS.MILESTONE}
            handleClose={handleCloseModal}
            showCloseIcon={false}
          >
            <PerformanceBonusMilestone
              handleCloseModal={closeMilestoneModal}
              currentPerformanceBonus={
                purchasedPackages[packageIndex]?.currentPerformanceBonus
              }
            />
          </CustomModal>
        )}

        {modalStatus === PROFILE_MODALS.FIRST_REFERRAL && (
          <CustomModal
            open={modalStatus === PROFILE_MODALS.FIRST_REFERRAL}
            handleClose={closeFirstReferral}
            showCloseIcon={true}
          >
            <FirstReferral handleContinue={closeFirstReferral} />
          </CustomModal>
        )}

        {modalStatus === PROFILE_MODALS.SECOND_REFERRAL && (
          <CustomModal
            open={modalStatus === PROFILE_MODALS.SECOND_REFERRAL}
            handleClose={closeSecondReferral}
            showCloseIcon={true}
          >
            <SecondReferral handleContinue={closeSecondReferral} />
          </CustomModal>
        )}

        {modalStatus === PROFILE_MODALS.THIRD_REFERRAL && (
          <CustomModal
            open={modalStatus === PROFILE_MODALS.THIRD_REFERRAL}
            handleClose={closeThirdReferral}
            showCloseIcon={true}
          >
            <ThirdReferral handleContinue={closeThirdReferral} />
          </CustomModal>
        )}

        {modalStatus === PROFILE_MODALS.MONTHLY_FEES && (
          <CustomModal
            open={modalStatus === PROFILE_MODALS.MONTHLY_FEES}
            handleClose={closeMonthlyFeeModal}
            showCloseIcon={false}
          >
            <MonthlyFee handleClose={closeMonthlyFeeModal} />
          </CustomModal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileLayout;
