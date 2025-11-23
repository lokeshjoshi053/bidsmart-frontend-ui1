"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtnGreen } from "@/components/buttons";
import {
  formatUserAddress,
  getMonthAndYear,
} from "@/utils/helpers";

interface SubPackage {
  requiredDailyBids?: string;
  dailyStats?: Array<{ bidsMade?: string }>;
  remainingBids?: string;
}

interface PurchasedPackage {
  subPackages?: SubPackage[];
}

interface UserProfile {
  username?: string;
  profileImage?: string;
  bio?: string;
}

interface UserRegistered {
  registrationTime?: string;
}

interface ProfileKPIProps {
  userProfile: UserProfile;
  userRegistered: UserRegistered[];
  userAddress?: string;
  purchasedPackages: PurchasedPackage[];
  packageIndex: number;
  onCopy: () => void;
  getTotalBidsLeftToGoal: () => number;
}

export const ProfileKPI = ({
  userProfile,
  userRegistered,
  userAddress,
  purchasedPackages,
  packageIndex,
  onCopy,
  getTotalBidsLeftToGoal,
}: ProfileKPIProps) => {
  const [showFullBio, setShowFullBio] = useState(false);

  const toggleBio = () => {
    setShowFullBio(!showFullBio);
  };

  const getTotalRequiredBids = () => {
    return (
      purchasedPackages[packageIndex]?.subPackages?.reduce(
        (t, s) => t + (Number(s?.requiredDailyBids) || 0),
        0
      ) || 0
    );
  };

  const getTotalCurrentBids = () => {
    return (
      purchasedPackages[packageIndex]?.subPackages?.reduce(
        (t, s) => t + (Number(s?.dailyStats?.[0]?.bidsMade) || 0),
        0
      ) || 0
    );
  };

  const getTotalRemainingBids = () => {
    return (
      purchasedPackages[packageIndex]?.subPackages?.reduce(
        (t, s) => t + (Number(s?.remainingBids) || 0),
        0
      ) || 0
    );
  };

  return (
    <div
      className="p-8 grid grid-cols-1 lg:grid-cols-[30%_40%_30%] gap-10 items-start border-solid border-[3px] border-borderColor14 
        rounded-[40px] relative overflow-hidden mx-auto bg-popupGradient backdrop-blur-[80px]"
    >
      {/* Left Column - Profile + Info */}
      <div className="flex flex-col md:flex-row items-center lg:items-start text-center lg:text-left gap-4 mx-auto">
        {/* Profile Picture */}
        <div className="w-[90px] h-[90px] border border-solid border-borderColor4 rounded-full relative">
          <Image
            fill
            alt="profile"
            src={userProfile?.profileImage || "/profile-pic-example.svg"}
            className="object-cover rounded-full"
            key={userProfile?.profileImage || "user-profile"}
          />
        </div>

        {/* User Info */}
        <div className="space-y-2">
          <h1
            className={`${SourceSans3.className} text-2xl text-fontColor14 font-bold`}
          >
            {userProfile?.username || "n/a"}
          </h1>

          <p
            className={`${SourceSans3.className} text-base text-primaryFontColor font-semibold`}
          >
            Joined{" "}
            {getMonthAndYear(userRegistered[0]?.registrationTime || "")}
          </p>

          <div className="flex items-center justify-center lg:justify-start gap-2">
            <p
              className={`${SourceSans3.className} text-base text-fontColor5 font-normal`}
            >
              {formatUserAddress(userAddress)}
            </p>
            <button
              className="w-[15px] h-[15px] relative"
              onClick={onCopy}
            >
              <Image
                fill
                alt="copy"
                src={"/copy-icon.svg"}
                className="object-cover"
              />
            </button>
          </div>

          <p
            className={`${SourceSans3.className} text-base text-fontColor5 font-normal`}
          >
            Valhalla is a crypto native brand for gamers.
          </p>

          <div className="flex items-center justify-center lg:justify-start gap-2">
            <p
              className={`${SourceSans3.className} text-base text-fontColor5 font-normal`}
            >
              see more
            </p>
            <button onClick={toggleBio}>
              <Icon
                icon={showFullBio ? "mingcute:up-line" : "mingcute:down-line"}
                className="text-fontColor5 text-2xl"
              />
            </button>
          </div>

          {showFullBio && userProfile?.bio && (
            <p
              className={`${SourceSans3.className} text-sm text-fontColor6 font-normal mt-3`}
            >
              {userProfile.bio}
            </p>
          )}
        </div>
      </div>

      {/* Middle Column - Stats */}
      <div className="grid grid-cols-1 gap-[100px] lg:grid-cols-1 mx-auto">
        <div className="space-y-5">
          <h1
            className={`${PlusJakartaSans.className} text-3xl text-fontColor2 font-bold tracking-[3.6px]`}
          >
            USER STATS
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 w-full">
            {/* Daily Goal */}
            <div className="border border-solid border-borderColor14 rounded-[20px] p-4 bg-transparent text-center space-y-2 shadow-[0_0_10px_#00D2C9] lg:col-span-2">
              <h1
                className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold`}
              >
                {getTotalRequiredBids()} BIDS
              </h1>
              <p
                className={`${PlusJakartaSans.className} text-lg text-fontColor2 font-bold whitespace-nowrap`}
              >
                DAILY GOAL
              </p>
            </div>

            {/* Left to Hit Goal */}
            <div className="border border-solid border-borderColor14 rounded-[20px] p-4 bg-transparent text-center space-y-2 shadow-[0_0_10px_#00D2C9] lg:col-span-2">
              <h1
                className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold`}
              >
                {getTotalBidsLeftToGoal()} BIDS
              </h1>
              <p
                className={`${PlusJakartaSans.className} text-lg text-fontColor2 font-bold whitespace-nowrap`}
              >
                LEFT TO HIT GOAL
              </p>
            </div>

            {/* Current Bids */}
            <div className="border border-solid border-borderColor14 rounded-[20px] p-4 bg-transparent text-center space-y-2 shadow-[0_0_10px_#00D2C9] lg:col-span-2">
              <h1
                className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold`}
              >
                {getTotalCurrentBids()} BIDS
              </h1>
              <p
                className={`${PlusJakartaSans.className} text-lg text-fontColor2 font-bold whitespace-nowrap`}
              >
                CURRENT BIDS
              </p>
            </div>

            {/* Initial PKG - Half width on lg (3 out of 6 columns) */}
            <div className="border border-solid border-borderColor14 rounded-[20px] p-4 bg-transparent text-center space-y-2 shadow-[0_0_10px_#00D2C9] lg:col-span-3">
              <h1
                className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold`}
              >
                {getTotalRemainingBids()} BIDS
              </h1>
              <p
                className={`${PlusJakartaSans.className} text-lg text-fontColor2 font-bold whitespace-nowrap`}
              >
                Initial PKG
              </p>
            </div>

            {/* Active PKG - Half width on lg (3 out of 6 columns) */}
            <div className="border border-solid border-borderColor14 rounded-[20px] p-4 bg-transparent text-center space-y-2 shadow-[0_0_10px_#00D2C9] lg:col-span-3">
              <h1
                className={`${PlusJakartaSans.className} text-2xl text-fontColor14 font-bold`}
              >
                {getTotalRemainingBids()} BIDS
              </h1>
              <p
                className={`${PlusJakartaSans.className} text-lg text-fontColor2 font-bold whitespace-nowrap`}
              >
                Active PKG
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Buttons */}
      <div
        className={`${SourceSans3.className} flex flex-col gap-4 justify-center items-center mx-auto`}
      >
        <Link href={"/live-auctions"}>
          <PrimaryBtnGreen
            btnText="PLACE BIDS"
            active
            className="whitespace-nowrap text-[18px]"
          />
        </Link>
        <Link href={"/buy-packages"}>
          <PrimaryBtnGreen
            btnText="BUY PACKAGES"
            active
            className="whitespace-nowrap text-[18px]"
          />
        </Link>
        <Link href={"/profile/me/dashboard"}>
          <PrimaryBtnGreen
            btnText="DASHBOARD"
            active
            className="whitespace-nowrap text-[18px]"
          />
        </Link>
        <Link href={"/profile/me/dashboard"}>
          <PrimaryBtnGreen
            btnText="BONUS PACKAGES"
            active
            className="whitespace-nowrap text-[18px]"
          />
        </Link>
      </div>
    </div>
  );
};
