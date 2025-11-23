"use client";

import Image from "next/image";
import Link from "next/link";
import { formatUnits, getAddress } from "ethers";
import { useQuery } from "@tanstack/react-query";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { AssetOwner } from "@/app/nft/_components/assetOwner";
import { UpcomingAuction } from "@/types/types";
import { TokenImage } from "@/components/tokenImage";
import { getTokenMetadata } from "@/services/auctionService";
import { formatUserAddress } from "@/utils/helpers";
import { getProfileByAddress } from "@/services/userService";

interface TrendingNftProps {
  auction: UpcomingAuction;
}

export const TrendingNft = (props: TrendingNftProps) => {
  const { auction } = props;

  const { nftContract: collectionAddress, tokenId, nftDetail } = auction;

  const { data: tokenMetadata } = useQuery({
    queryFn: async () => await getTokenMetadata(nftDetail.metadataURI),
    queryKey: ["tokenMetaData", collectionAddress, tokenId],
    initialData: {
      attributes: [],
      description: "",
      image: "",
      name: "",
    },
  });

  const { data: profileByAddress } = useQuery({
    queryFn: async () =>
      await getProfileByAddress(getAddress(auction?.nftDetail?.nftCreator)),
    queryKey: ["profileByAddress", auction?.nftDetail?.nftCreator],
    initialData: {
      data: {
        data: {
          profileImage: "",
          walletAddress: "",
          username: "",
        },
      },
    },
    enabled: Boolean(auction?.nftDetail?.nftCreator),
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

  return (
    <div>
      <div className="flex items-center justify-center gap-10">
        <h1
          className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold tracking-[8px] max-[800px]:text-2xl max-[400px]:text-xl`}
        >
          TRENDING NFTS
        </h1>
        <div className="w-[36px] h-[72px] relative max-[400px]:w-[18px] max-[400px]:h-[36px]">
          <Image
            src={"/trending-icon.svg"}
            className="object-cover"
            fill
            alt="popular"
          />
        </div>
      </div>

      <div className="w-[932px] max-w-[95%] mx-auto mt-12">
        <div className="grid grid-cols-[446px_minmax(0,_1fr)] gap-5 items-start max-[1000px]:grid-cols-[350px_minmax(0,_1fr)] max-[800px]:flex max-[800px]:flex-col max-[800px]:items-center">
          <div className="w-full h-[446px] relative max-[1000px]:h-[350px] max-[800px]:w-[330px] max-[800px]:h-[330px] max-[400px]:w-[250px] max-[400px]:h-[250px]">
            <TokenImage
              collectionAddress={auction.nftContract}
              tokenId={auction.tokenId}
              alt="trending"
              showVisitBtn={false}
              showDescription={false}
              className="[&]:max-[1000px]:w-[350px] [&]:max-[1000px]:h-[350px] [&]:max-[800px]:w-[330px] [&]:max-[800px]:h-[330px] [&]:max-[400px]:w-[250px] [&]:max-[400px]:h-[250px]"
              metadataURI={nftDetail?.metadataURI}
            />
          </div>
          <div className="max-[800px]:w-[330px] max-[400px]:w-full">
            {renderNftCreator()}
            <h1
              className={`${PlusJakartaSans.className} text-6xl text-fontColor2 font-bold max-[1000px]:text-3xl`}
            >
              {tokenMetadata?.name}
            </h1>

            <div className="mt-4">
              <h1
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium`}
              >
                Current Price
              </h1>
              <h1
                className={`mt-1 ${PlusJakartaSans.className} text-3xl text-fontColor2 font-bold`}
              >
                ${formatUnits(auction.currentPrice, 6)}
              </h1>
            </div>

            <div className="mt-8 w-[236px] h-[45px]">
              <Link
                href={`/nft/${auction.nftContract}/${auction.tokenId}`}
                prefetch={false}
              >
                <PrimaryBtn
                  btnText="VISIT NOW"
                  className="[&&]:text-xs [&&]:font-semibold"
                />
              </Link>
            </div>

            <div className="mt-5">
              <AssetOwner
                owner={auction?.nftDetail?.owner}
                nftCreator={auction?.nftDetail?.nftCreator}
                collectionName=""
              />
            </div>

            <div className="mt-4">
              <p
                className={`${PlusJakartaSans.className} text-fontColor2 text-sm font-normal`}
              >
                {tokenMetadata?.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
