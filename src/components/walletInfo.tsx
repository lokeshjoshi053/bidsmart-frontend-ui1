"use client";

import Image from "next/image";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { PlusJakartaSans } from "@/fonts";
import { formatUserAddress } from "@/utils/helpers";

export const WalletInfo = () => {
  const { authenticated, ready, user } = usePrivy();

  const { wallets } = useWallets();

  const getWalletMeta = () => {
    const walletSelected = wallets.filter(
      (v) => v.address === user?.wallet?.address
    );

    if (walletSelected.length) {
      return walletSelected[0].meta;
    }

    return null;
  };

  const renderConnect = () => {
    if (authenticated && ready) {
      return (
        <div className="w-full h-[36px] rounded-[30px] bg-bgColor10 flex items-center justify-center">
        
          <p
            className={`${PlusJakartaSans.className} text-xs text-fontColor2 font-medium`}
          >
            Connected
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="w-full p-px mt-[47px] rounded-[20px] bg-bgColor16">
      <div className="py-[15px] px-5 bg-bgColor16 rounded-[19px] grid grid-cols-[30px_minmax(0,_1fr)_86px] items-center gap-1 max-[450px]:flex max-[450px]:flex-col max-[450px]:items-center">
        <div className="w-full h-[30px] relative max-[450px]:w-[30px]">
          <Image
            src={getWalletMeta()?.icon || "/user.svg"}
            alt="wallet"
            className="object-cover"
            fill
          />
        </div>
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-xs text-fontColor2 font-bold`}
          >
            {formatUserAddress(user?.wallet?.address)}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-xs text-fontColor2 font-medium max-[450px]:text-center`}
          >
            {getWalletMeta()?.name}
          </p>
        </div>
        <div className="max-[450px]:w-[86px]">{renderConnect()}</div>
      </div>
    </div>
  );
};
