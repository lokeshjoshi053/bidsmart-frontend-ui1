"use client";

import { useQuery } from "@tanstack/react-query";
import { SourceSans3 } from "@/fonts";
import { getTokenMetadata } from "@/services/auctionService";
import { TokenImage } from "./tokenImage";
import { usePrivy } from "@privy-io/react-auth";
import { getAddress } from "ethers";

interface Props {
  tokenId: string;
  collectionAddress: string;
  metadataURI: string;
  showTag: boolean;
  highestBidder?: string;
}

export const AssetCard = (props: Props) => {
  const { tokenId, collectionAddress, metadataURI, showTag, highestBidder } =
    props;

  const { data: tokenMetadata } = useQuery({
    queryFn: async () => await getTokenMetadata(metadataURI),
    queryKey: ["tokenMetaData", collectionAddress, tokenId],
    initialData: {
      attributes: [],
      description: "",
      image: "",
      name: "",
    },
  });

  const { user } = usePrivy();

  const renderTag = () => {
    if (showTag && highestBidder) {
      if (getAddress(highestBidder) === user?.wallet?.address) {
        return (
          <div className="w-[40px] h-[40px] rounded-full absolute top-2 right-2 bg-green-400 flex items-center justify-center">
            <h1
              className={`${SourceSans3.className} text-base text-fontColor2 font-bold`}
            >
              W
            </h1>
          </div>
        );
      } else {
        return (
          <div className="w-[40px] h-[40px] rounded-full absolute top-2 right-2 bg-red-400 flex items-center justify-center">
            <h1
              className={`${SourceSans3.className} text-base text-fontColor2 font-bold`}
            >
              L
            </h1>
          </div>
        );
      }
    }

    return null;
  };

  return (
    <div className="w-full h-[276px] rounded-md relative">
      <TokenImage
        tokenId={tokenId}
        collectionAddress={collectionAddress}
        alt="asset"
        showDescription={false}
        showVisitBtn={false}
        className="[&]:w-full [&]:h-full"
        metadataURI={metadataURI}
      />

      {renderTag()}

      <div className="w-full h-[80px] pt-7 px-[14px] rounded-b-[10px] absolute bottom-0 left-0 right-0 bg-greenGradient">
        <div>
          <h1
            className={`h-[15px] ${SourceSans3.className} text-[10px] text-[rgba(255,255,255,0.6)] font-normal truncate`}
          >
            {tokenMetadata.description}
          </h1>
          <h1
            className={`h-6 ${SourceSans3.className} text-base text-fontColor2 font-bold truncate`}
          >
            {tokenMetadata.name}
          </h1>
        </div>
      </div>
    </div>
  );
};
