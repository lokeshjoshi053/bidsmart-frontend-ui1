"use client";

import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import BigNumber from "bignumber.js";
import { formatUnits } from "ethers";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { getCurrentDay } from "@/utils/contracts/userManager";
import { getPurchasedPackages } from "@/services/auctionService";
import {
  getRedeemableBonuses,
  getReferralBonus,
  getReferredUsers,
  getUserRegistered,
} from "@/services/userService";
import { getTotalBidsDone } from "@/services/statService";
import Image from "next/image";
import { ENROLLMENT_TYPES } from "@/types/types";
import {
  daysPassedFromTimestamp,
  getDaysSinceTimestamp,
} from "@/utils/helpers";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import Card from "@/components/card/Card";
import BuilderLevels from "../../_components/builderLevels";
import { desc } from "framer-motion/client";
import { useState } from "react";
import { Icon } from "@iconify/react";

const Page = () => {
  const { user } = usePrivy();

  const { wallets } = useWallets();

  const [selectedLevelName, setSelectedLevelName] =
    useState<string>("Momentum Builder");

  const levels = [
    {
      name: "Active Member",
      icon: "mdi:account",
      desc: "Join the community and start your journey.",
    },
    {
      name: "Starting Builder",
      icon: "mdi:star",
      desc: "Refer members and engage actively.",
    },
    {
      name: "Momentum Builder",
      icon: "mdi:chart-line",
      desc: "You’re on a roll! You’ve got the hang of it and hang of it and are building momentum. Your activity is starting to create real impact. Keep up the great work!",
    },
    {
      name: "Qualified Builder",
      icon: "mdi:cog",
      desc: "Achieve higher referral and activity milestones.",
    },
    {
      name: "Level 1 Builder",
      icon: "mdi:shield",
      desc: "Unlock advanced features and benefits.",
    },
    {
      name: "Level 2 Builder",
      icon: "mdi:plus",
      desc: "Expand your network and influence.",
    },
    {
      name: "Level 3 Builder",
      icon: "mdi:trophy",
      desc: "Reach the pinnacle of builder success.",
    },
  ];

  const findIndexOfSelectedLevel = levels.findIndex(
    (level) => level.name === selectedLevelName
  );

  const { packageIndex } = useSelector((state: RootState) => state.user);

  const { data: currentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: purchasedPackages } = useQuery({
    queryFn: async () =>
      await getPurchasedPackages(user?.wallet?.address!, currentDay),
    queryKey: ["packagePurchased", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
  });

  const { data: redeemableBonuses } = useQuery({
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
      Boolean(purchasedPackages.length),
  });


  const { data: stats } = useQuery({
    queryFn: async () =>
      await getTotalBidsDone({
        id: user?.wallet?.address!,
      }),
    queryKey: ["stats", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  const { data: referralBonus } = useQuery({
    queryFn: async () =>
      await getReferralBonus({
        id: user?.wallet?.address!,
      }),
    queryKey: ["referralBonus", user?.wallet?.address],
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

  console.log("referredUsers = ", referredUsers); 

  const { data: userRegistered } = useQuery({
    queryFn: async () =>
      await getUserRegistered({ id: user?.wallet?.address! }),
    queryKey: ["userRegistered", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  // console.log("userRegistered = ", userRegistered);


  const getTotalEarnings = () => {
    const total = new BigNumber(
      purchasedPackages[packageIndex]?.currentPerformanceBonus || "0"
    )
      .add(referralBonus[packageIndex]?.amount || "0")
      .toFixed(0);

    return total;
  };

  const getTodayTotalEarnings = () => {
    const total = new BigNumber(
      redeemableBonuses[0]?.totalAwardedAmount || "0"
    )
      .add(referralBonus[packageIndex]?.amount || "0")
      .toFixed(0);
    return total;
  };

  // console.log("purchase pkg = ", purchasedPackages);
  // console.log("referralBonus = ", referralBonus);
  // console.log("redeemableBonuses = ", redeemableBonuses);
  // console.log("getTodayTotalEarnings = ", getTodayTotalEarnings);
  

  const renderReferredBuilder = () => {
    const total = referredUsers[0]?.referredUsers.filter(
      (v) => v.userType === ENROLLMENT_TYPES.BUILDER
    ).length;

    return total?.toString() || "0";
  };

  console.log();
  

  const renderReferredParticipant = () => {
    const total = referredUsers[0]?.referredUsers.filter(
      (v) => v.userType === ENROLLMENT_TYPES.PARTICIPANT
    ).length;

    return total?.toString() || "0";
  };

  const getDaysLeftForNextLevel = () => {
    if (userRegistered[0]?.currentPackageLevel === "1") {
      const daysSinceJoined = daysPassedFromTimestamp(
        parseInt(userRegistered[0]?.registrationTime || "0")
      );

      const daysLeft = 30 - daysSinceJoined;

      return daysLeft > 0 ? daysLeft : 0;
    } else if (userRegistered[0]?.currentPackageLevel === "2") {
      const daysSinceJoined = daysPassedFromTimestamp(
        parseInt(userRegistered[0]?.registrationTime || "0")
      );

      const daysLeft = 60 - daysSinceJoined;

      return daysLeft > 0 ? daysLeft : 0;
    } else {
      return "0";
    }
  };

  const getReferralNeeded = () => {
    if (userRegistered[0]?.currentPackageLevel === "1") {
      const referredCount = referredUsers[0]?.referredCount || 0;

      const referralLeft = 6 - referredCount;

      return referralLeft > 0 ? referralLeft : 0;
    } else if (userRegistered[0]?.currentPackageLevel === "2") {
      const referredCount = referredUsers[0]?.referredCount || 0;

      const referralLeft = 9 - referredCount;

      return referralLeft > 0 ? referralLeft : 0;
    } else {
      return 0;
    }
  };

  const getPaidToDate = () => {
    const total = new BigNumber(stats[0]?.totalPerformanceBonusClaimed || "0")
      .add(stats[0]?.totalReferralBonusClaimed || "0")
      .toFixed(0);

    return formatUnits(total, 6);
  };

  // latest  package expiration

  

  return (
    <div className="px-12 pt-12 pb-[72px] bg-transparent max-[800px]:px-2 ">
      <div className="absolute top-0 right-0 -z-10">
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
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/5" />
        </div>
      </div>

      <div className="mb-10">
        <h1
          className={`${SourceSans3.className} mt-20 text-[24px] md:text-[40px] text-fontColor2 font-bold text-center tracking-[8px]`}
        >
          EARNINGS
        </h1>

        <div className="mt-[38px] flex items-center justify-center flex-col md:flex-row  w-[90%]  lg:w-[85] mx-auto gap-10">
          {/* Originally Daily Performance Box */}
          <Card>
            <h1
              className={`${PlusJakartaSans.className} text-md md:text-xl text-fontColor2 font-bold text-center `}
            >
              TODAY&apos;S PERFORMANCE BONUS
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-3xl md:text-4xl text-fontColor14 font-bold text-center`}
            >
              ${formatUnits(redeemableBonuses[0]?.totalAwardedAmount || "0", 6)}

            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-semibold text-center `}
            >
              {/* display date today formate like 06 OCT 2025 */}
              {new Date()
                .toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .toUpperCase()}
            </h1>
          </Card>

          {/* Originally Today's MOMEN Bonus Box */}
          {/* <Card>
            <div>
              <h1
                className={`${PlusJakartaSans.className} flex-1 text-md md:text-xl text-fontColor2 font-bold text-center `}
              >
                TODAY&apos;S <br />
                MOMEN BONUS
              </h1>
            </div>
            <div className="mt-[23px]">
              <h1
                className={`${PlusJakartaSans.className} text-xl md:text-2xl text-fontColor2 font-bold text-center`}
              >
                $
                {formatUnits(
                  redeemableBonuses[0]?.totalAwardedAmount || "0",
                  6
                )}
              </h1>
            </div>
          </Card> */}

          <Card>
            <h1
              className={`${PlusJakartaSans.className} text-md md:text-xl text-fontColor2 font-bold text-center `}
            >
              Accumulated earnings
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-3xl md:text-4xl text-fontColor14 font-bold text-center`}
            >
              ${formatUnits(getTotalEarnings() || "0", 6)}
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-semibold text-center `}
            >
              {/* registerdate - todate */}
              {
                (userRegistered[0]?.registrationTime ? new Date(Number(userRegistered[0]?.registrationTime) * 1000).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                }).toUpperCase()
                  : "N/A" )
              }

              {" - "}

              {new Date()
                .toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .toUpperCase()}
            </h1>
          </Card>
        </div>

        <div className="mt-[38px] flex items-center justify-center flex-col md:flex-row  w-[90%]  lg:w-[85] mx-auto gap-10">
          {/* Originally Daily Performance Box */}
          <Card>
            <h1
              className={`${PlusJakartaSans.className} text-md md:text-xl text-fontColor2 font-bold text-center `}
            >
             TODAY&apos;S EARNING
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-3xl md:text-4xl text-fontColor14 font-bold text-center`}
            >
              ${formatUnits(getTodayTotalEarnings() || "0", 6) }
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-semibold text-center `}
            >
              Performance Bonus + Affiliate Commission
            </h1>
          </Card>


          <Card>
            <h1
              className={`${PlusJakartaSans.className} text-md md:text-xl text-fontColor2 font-bold text-center `}
            >
              1st LEVEL COMMISSION
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-3xl md:text-4xl text-fontColor14 font-bold text-center`}
            >
              ${formatUnits(stats[0]?.totalTier1BonusEarned || "0", 6)}
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-semibold text-center `}
            >
              To Date
            </h1>
          </Card>

          <Card>
            <h1
              className={`${PlusJakartaSans.className} text-md md:text-xl text-fontColor2 font-bold text-center `}
            >
              2nd LEVEL COMMISSION
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-3xl md:text-4xl text-fontColor14 font-bold text-center`}
            >
              ${formatUnits(stats[0]?.totalTier2BonusEarned || "0", 6)}
            </h1>

            <h1
              className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-semibold text-center `}
            >
              To Date
            </h1>
          </Card>
        </div>
      </div>

      <div className="mb-10">
        <h1
          className={`${SourceSans3.className} mt-20 text-[24px] md:text-[40px] text-fontColor2 font-bold text-center tracking-[8px]`}
        >
          USER DASHBOARD
        </h1>

        {/* Dashboard Stats - Unified Card Design */}
        <div
          className={`${PlusJakartaSans.className} mt-[38px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-[90%] lg:w-[85] mx-auto `}
        >
          {/* Total Members */}
          <Card>
            <div className="flex flex-col items-center gap-3">
              <div className="w-full h-[47px] relative flex items-center justify-center">
                <Image
                  src={"/user-group.svg"}
                  alt="members"
                  className="object-cover"
                  width={50}
                  height={50}
                />
              </div>
              <p
                className={`text-2xl md:text-[40px] text-fontColor14 font-bold text-center`}
              >
                {referredUsers[0]?.referredCount || "0"}
              </p>
              <h1 className={`text-sm text-fontColor2 font-bold text-center`}>
                Total Members
              </h1>
            </div>
          </Card>

          {/* Builders */}
          <Card>
            <div className="flex flex-col items-center gap-3">
              <div className="w-full h-[47px] relative flex items-center justify-center">
                <Image
                  src={"/user-group.svg"}
                  alt="builders"
                  className="object-cover"
                  width={50}
                  height={50}
                />
              </div>
              <p
                className={`text-2xl md:text-[40px] text-fontColor14 font-bold text-center`}
              >
                {renderReferredBuilder()}
              </p>
              <h1 className={`text-sm text-fontColor2 font-bold text-center`}>
                Builders
              </h1>
            </div>
          </Card>

          {/* Participants */}
          <Card>
            <div className="flex flex-col items-center gap-3">
              <div className="w-full h-[47px] relative flex items-center justify-center">
                <Image
                  src={"/user-group.svg"}
                  alt="participants"
                  className="object-cover"
                  width={50}
                  height={50}
                />
              </div>
              <p
                className={`text-2xl md:text-[40px] text-fontColor14 font-bold text-center`}
              >
                {renderReferredParticipant()}
              </p>
              <h1 className={`text-sm text-fontColor2 font-bold text-center`}>
                Participants
              </h1>
            </div>
          </Card>

          {/* Today’s Total */}
          <Card>
            <div className="flex flex-col items-center gap-3">
              <div className="w-full h-[47px] relative flex items-center justify-center">
                <Image
                  src={"/user-group.svg"}
                  alt="participants"
                  className="object-cover"
                  width={50}
                  height={50}
                />
              </div>
              <p
                className={`text-2xl md:text-[40px] text-fontColor14 font-bold text-center`}
              >
                {/* TODO: find a Today’s Total */}${formatUnits("0")}
              </p>
              <h1 className={`text-sm text-fontColor2 font-bold text-center`}>
                Today’s Total
              </h1>
            </div>
          </Card>

          {/* Tier 1 */}
          <Card>
            <div className="flex flex-col items-center gap-3">
              <div className="w-full h-[47px] relative flex items-center justify-center">
                <Image
                  src={"/user-group.svg"}
                  alt="tier1"
                  className="object-cover"
                  width={50}
                  height={50}
                />
              </div>
              <p
                className={`text-2xl md:text-[40px] text-fontColor14 font-bold text-center`}
              >
                ${formatUnits(stats[0]?.totalTier1BonusEarned || "0", 6)}
              </p>
              <h1 className={`text-sm text-fontColor2 font-bold text-center`}>
                Level 1 Commission
              </h1>
            </div>
          </Card>

          {/* Tier 2 */}
          <Card>
            <div className="flex flex-col items-center gap-3">
              <div className="w-full h-[47px] relative flex items-center justify-center">
                <Image
                  src={"/user-group.svg"}
                  alt="tier2"
                  className="object-cover"
                  width={50}
                  height={50}
                />
              </div>
              <p
                className={`text-2xl md:text-[40px] text-fontColor14 font-bold text-center`}
              >
                ${formatUnits(stats[0]?.totalTier2BonusEarned || "0", 6)}
              </p>
              <h1 className={`text-sm text-fontColor2 font-bold text-center`}>
                Level2 Commissions
              </h1>
            </div>
          </Card>
        </div>
      </div>

      {/* YOUR PROGRESSION PATH */}
      {/* <div className="mb-10">
        <h1
          className={`${SourceSans3.className} mt-20 text-[24px] md:text-[40px] text-fontColor2 font-bold text-center tracking-[8px]`}
        >
          YOUR PROGRESSION PATH
        </h1>

        <div
          className={`${PlusJakartaSans.className} mt-[38px] flex flex-col lg:flex-row w-[90%] lg:w-[85] mx-auto gap-10 divide-x-0 lg:divide-x divide-[#30363E] divide-solid`}
        >
          <div className="w-full mx-auto">
            <BuilderLevels currentLevel="Momentum Builder" levels={levels} />
          </div>
          <div className="w-full mx-auto flex justify-center items-center ">
          
            <div className="w-[80%] mx-auto space-y-2">
              <div
                className={` text-fontColor14 font-bold flex items-center gap-5 `}
              >
                <Icon
                  icon={levels[findIndexOfSelectedLevel]?.icon}
                  className="text-fontColor14"
                  height={25}
                  width={25}
                />
                <h3 className="text-3xl">
                  {" "}
                  {levels[findIndexOfSelectedLevel]?.name}
                </h3>
              </div>

      
              <p className="text-sm text-gray-400">
                {levels[findIndexOfSelectedLevel]?.desc}
              </p>
            </div>
          </div>
        </div>
      </div> */}

      <div className="mt-20">
        <h1
          className={`${SourceSans3.className} mt-20 text-[24px] md:text-[40px] text-fontColor2 font-bold text-center tracking-[8px]`}
        >
          USER LEVEL
        </h1>

        {/* Grid Layout for Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10">
          {/* Left Card - Current Level */}
          <Card>
            <div className="flex flex-col items-center justify-center text-center p-6">
              <h1
                className={`${PlusJakartaSans.className} text-xl md:text-xl text-fontColor2 font-bold mb-10`}
              >
                User&nbsp;Current&nbsp;Level
              </h1>
              <p
                className={`${PlusJakartaSans.className} text-[40px] md:text-[40px] text-fontColor14 font-bold mt-4`}
              >
                LEVEL <br />{" "}
                <span className="text-fontColor2">
                  {userRegistered[0]?.currentPackageLevel || "0"}
                </span>
              </p>
            </div>
          </Card>

          {/* Right Card - Level Stats */}
          {userRegistered[0]?.userType === ENROLLMENT_TYPES.BUILDER && (
            <Card>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 p-6">
                {/* Max Packages Limit */}
                <div className="flex flex-col items-center text-center">
                  <h1
                    className={`${PlusJakartaSans.className} text-lg md:text-2xl text-fontColor2 font-bold`}
                  >
                    LEVEL MAX PACKAGES LIMIT
                  </h1>
                  <p
                    className={`${PlusJakartaSans.className} text-[28px] md:text-[32px] text-fontColor2 font-bold mt-3`}
                  >
                    $10,000
                  </p>
                </div>

                {/* Referrals Needed */}
                <div className="flex flex-col items-center text-center">
                  <h1
                    className={`${PlusJakartaSans.className} text-lg md:text-2xl text-fontColor2 font-bold`}
                  >
                    REFERRALS NEEDED <br /> ON CURRENT LEVEL
                  </h1>
                  <p
                    className={`${PlusJakartaSans.className} text-[28px] md:text-[32px] text-fontColor2 font-bold mt-3`}
                  >
                    {getReferralNeeded()} REFERRALS
                  </p>
                </div>

                {/* Days Left */}
                <div className="flex flex-col items-center text-center">
                  <h1
                    className={`${PlusJakartaSans.className} text-lg md:text-2xl text-fontColor2 font-bold`}
                  >
                    DAYS LEFT FOR NEXT LEVEL UPGRADE
                  </h1>
                  <p
                    className={`${PlusJakartaSans.className} text-[28px] md:text-[32px] text-fontColor2 font-bold mt-3`}
                  >
                    {getDaysLeftForNextLevel()} DAYS
                  </p>
                </div>

                {/* Current Referred Users */}
                <div className="flex flex-col items-center text-center">
                  <h1
                    className={`${PlusJakartaSans.className} text-lg md:text-2xl text-fontColor2 font-bold`}
                  >
                    CURRENT REFERRED USERS
                  </h1>
                  <p
                    className={`${PlusJakartaSans.className} text-[28px] md:text-[32px] text-fontColor2 font-bold mt-3`}
                  >
                    {referredUsers[0]?.referredCount || "0"}
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      <div className="w-[300px] h-[300px] md:w-[700px] md:h-[700px] mx-auto mt-20">
        <Image
          src={"/stairs.png"}
          alt="Levels"
          width={684}
          height={684}
          className="object-cover"
        />
      </div>
      {/* <div className="mt-[55px]">
        <h1
          className={`${SourceSans3.className} text-2xl text-fontColor2 font-bold text-center max-[1100px]:text-xl`}
        >
          PAID TO DATE
        </h1>

        <div className="w-[47px] h-[45px] mx-auto mt-5 relative">
          <Image
            src={"/dollar-icon.svg"}
            alt="dollar"
            fill
            className="object-cover"
          />
        </div>

        <div className="mt-2">
          <p
            className={`${SourceSans3.className} text-2xl text-fontColor2 font-normal text-center max-[1100px]:text-base`}
          >
            ${getPaidToDate()}
          </p>
        </div>
      </div>
      <div className="mt-5">
        <h1
          className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-bold text-right max-[1100px]:text-xl max-[1100px]:text-center`}
        >
          DAYS SINCE SIGNED UP
        </h1>

        <div>
          <p
            className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-bold text-right max-[1100px]:text-base max-[1100px]:text-center`}
          >
            {getDaysSinceTimestamp(
              parseInt(userRegistered[0]?.registrationTime || "0")
            )}
          </p>
        </div> */}
      {/* </div> */}
    </div>
  );
};

export default Page;
