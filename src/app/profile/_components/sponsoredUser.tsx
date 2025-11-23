"use client";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { RobotoFont } from "@/fonts";
import { formatUserAddress } from "@/utils/helpers";
import { getAddress } from "ethers/address";
import { getProfileByAddress } from "@/services/userService";
interface SponsoredUserProps {
  address: string;
  level: string;
}
export const SponsoredUser = (props: SponsoredUserProps) => {
  const { address, level } = props;
  const { data: profileByAddress } = useQuery({
    queryFn: async () => await getProfileByAddress(getAddress(address)),
    queryKey: ["profileByAddress", address],
    initialData: {
      data: {
        data: {
          profileImage: "",
          walletAddress: "",
          username: "",
        },
      },
    },
  });
  return (
    <div className="grid grid-cols-[35px_100px,_minmax(0,_1fr)] gap-2 items-center">
      <div className="w-[35px] h-[35px] rounded-full border border-solid border-fontColor1 relative">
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
      <div
        className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
      >
        {profileByAddress?.data?.data?.username || formatUserAddress(address)}
      </div>
      <div
        className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
      >
        {level}
      </div>
    </div>
  );
};
