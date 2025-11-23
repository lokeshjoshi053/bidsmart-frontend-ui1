"use client";

import { useQuery } from "@tanstack/react-query";
import { getAddress } from "ethers";
import { formatUnits } from "ethers/utils";
import { PlusJakartaSans } from "@/fonts";
import { Auction } from "@/types/types";
import { getProfileByAddress } from "@/services/userService";
import { formatUserAddress } from "@/utils/helpers";
import { AssetBidHistoryItem } from "./assetBidHistoryItem";

interface AssetNameProps {
  auctions: Auction[];
  name: string;
  nftCreator: string;
}

export const AssetName = (props: AssetNameProps) => {
  const { auctions, name, nftCreator } = props;

  const { data: profileByAddress } = useQuery({
    queryFn: async () => await getProfileByAddress(getAddress(nftCreator)),
    queryKey: ["profileByAddress", nftCreator],
    initialData: {
      data: {
        data: {
          profileImage: "",
          walletAddress: "",
          username: "",
        },
      },
    },
    enabled: Boolean(nftCreator),
  });

  const renderNftCreator = () => {
    if (profileByAddress?.data?.data?.username) {
      return (
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-normal`}
          >
            by{" "}
            <span className="ml-1 font-semibold">
              {profileByAddress.data.data.username}
            </span>
          </h1>
        </div>
      );
    } else if (profileByAddress?.data?.data?.walletAddress) {
      return (
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-[10px] text-fontColor2 font-normal`}
          >
            by{" "}
            <span className="ml-1 font-semibold">
              {formatUserAddress(profileByAddress.data.data.walletAddress)}
            </span>
          </h1>
        </div>
      );
    }

    return null;
  };

  const renderPrice = () => {
    if (auctions.length) {
      return (
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium`}
          >
            Current Price
          </h1>
          <h1
            className={`mt-1 ${PlusJakartaSans.className} text-3xl text-fontColor2 font-bold`}
          >
            ${formatUnits(auctions[0].currentPrice, 6)}
          </h1>
        </div>
      );
    }

    return null;
  };

  const renderBidHistory = () => {
    if (Array.isArray(auctions[0]?.bids)) {
      if (auctions[0].bids.length) {
        return (
          <div className="mt-5">
            <div className="flex items-center gap-[85px]">
              <p
                className={`${PlusJakartaSans.className} text-[13px] text-fontColor2 font-normal`}
              >
                Bid History
              </p>

              <p
                className={`${PlusJakartaSans.className} text-[13px] text-fontColor2 font-normal`}
              >
                Last Bid Price
              </p>
            </div>

            {auctions[0].bids.map((v) => (
              <AssetBidHistoryItem
                key={v.transactionHash}
                bidder={v.bidder}
                bidsPlaced={v.bidsPlaced}
              />
            ))}
          </div>
        );
      }

      return null;
    }

    return null;
  };

  return (
    <div>
      {renderNftCreator()}
      <h1
        className={`${PlusJakartaSans.className} text-6xl text-fontColor2 font-bold max-[700px]:text-2xl`}
      >
        {name}
      </h1>

      <div className="mt-4">
        {renderPrice()}

        {renderBidHistory()}
      </div>
    </div>
  );
};
