import Image from "next/image";

import { PlusJakartaSans } from "@/fonts";
import { formatUserAddress } from "@/utils/helpers";
import { useQuery } from "@tanstack/react-query";
import { getProfileByAddress } from "@/services/userService";
import { getAddress } from "ethers";

interface AssetUserCardProps {
  userAddress: string;
}

export const AssetUserCard = (props: AssetUserCardProps) => {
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
    <div className="w-full grid grid-cols-[22px_,minmax(0,_1fr)] gap-[10px] items-center">
      <div className="w-full h-[22px] rounded-full relative">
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
      <p
        className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-bold`}
      >
        {profileByAddress?.data?.data?.username ||
          formatUserAddress(userAddress)}
      </p>
    </div>
  );
};
