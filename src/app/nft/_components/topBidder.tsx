"use client";

import Image from "next/image";
import { PlusJakartaSans } from "@/fonts";
import { getProfileByAddress } from "@/services/userService";
import { formatUserAddress } from "@/utils/helpers";
import { useQuery } from "@tanstack/react-query";
import { getAddress } from "ethers";

interface TopBidderProps {
  userAddress: string;
}

export const TopBidder = (props: TopBidderProps) => {
  const { userAddress } = props;

  const { data: profileByAddress } = useQuery({
    queryFn: async () => await getProfileByAddress(getAddress(userAddress)),
    queryKey: ["profileByAddress", userAddress],
    initialData: {
      data: {
        data: {
          profileImage: "",
          walletAddress: "",
          username: "",
        },
      },
    },
    enabled: Boolean(userAddress),
  });

  return (
    <div className="mt-[19px]">
      <div className="w-full grid grid-cols-[44px_,minmax(0,_1fr)] gap-[10px] items-center">
        <div className="w-full h-[44px] rounded-full relative">
          <Image
            src={
              profileByAddress?.data?.data?.profileImage ||
              "/profile-pic-example.svg"
            }
            fill
            alt="profile"
            className="object-cover rounded-full"
          />
        </div>
        <h1
          className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium leading-[18px]`}
        >
          {profileByAddress?.data?.data?.username ||
            formatUserAddress(userAddress)}
        </h1>
      </div>
    </div>
  );
};
