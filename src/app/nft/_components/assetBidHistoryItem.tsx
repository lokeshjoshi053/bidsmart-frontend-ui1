"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { getAddress } from "ethers";

import { PlusJakartaSans } from "@/fonts";
import { getProfileByAddress } from "@/services/userService";
import { formatUserAddress } from "@/utils/helpers";

interface AssetBidHistoryItemProps {
  bidder: string;
  bidsPlaced: string;
}

export const AssetBidHistoryItem = (props: AssetBidHistoryItemProps) => {
  const { bidder, bidsPlaced } = props;

  const { data: profileByAddress } = useQuery({
    queryFn: async () => await getProfileByAddress(getAddress(bidder)),
    queryKey: ["profileByAddress", bidder],
    initialData: {
      data: {
        data: {
          profileImage: "",
          walletAddress: "",
          username: "",
        },
      },
    },
    enabled: Boolean(bidder),
  });

  const renderBidsPlaced = () => {
    if (parseInt(bidsPlaced) < 100) {
      return (
        <p
          className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-bold`}
        >
          {bidsPlaced} Cents
        </p>
      );
    } else {
      return (
        <p
          className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-bold`}
        >
          ${(parseInt(bidsPlaced) / 100).toFixed(0)}
        </p>
      );
    }
  };

  return (
    <div className="mt-[10px] grid grid-cols-[21px_112px_minmax(0,_1fr)] gap-[10px] items-center">
      <div className="w-full h-[21px] relative">
        <Image
          fill
          alt="profile"
          src={
            profileByAddress?.data?.data?.profileImage ||
            "/profile-pic-example.svg"
          }
          className="object-cover rounded-full"
          key={
            profileByAddress?.data?.data?.profileImage ||
            "/profile-pic-example.svg"
          }
        />
      </div>
      <div>
        <p
          className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-bold`}
        >
          {profileByAddress?.data?.data?.username || formatUserAddress(bidder)}
        </p>
      </div>
      <div>
        <div>{renderBidsPlaced()}</div>
      </div>
    </div>
  );
};
