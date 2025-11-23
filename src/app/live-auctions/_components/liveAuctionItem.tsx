import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { formatUnits, getAddress } from "ethers";

import { PlusJakartaSans } from "@/fonts";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { getTokenMetadata } from "@/services/auctionService";
import { TokenImage } from "@/components/tokenImage";
import {
  getCurrentTimeInEpoch,
  getTimeElapsedPercentage,
  getTimeRemaining,
} from "@/utils/helpers";

interface LiveAuctionItemProps {
  collectionAddress: string;
  tokenId: string;
  currentPrice: string;
  endTime: string;
  startTime: string;
  metadataURI: string;
}

export const LiveAuctionItem = (props: LiveAuctionItemProps) => {
  const {
    collectionAddress,
    tokenId,
    currentPrice,
    startTime,
    endTime,
    metadataURI,
  } = props;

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

  const renderAuctionStatus = () => {
    if (parseInt(startTime) > parseInt(getCurrentTimeInEpoch())) {
      return "AUCTION TO START SOON";
    }

    return "AUCTION IN PROGRESS";
  };

  const renderProgressBar = () => {
    if (parseInt(endTime) > parseInt(getCurrentTimeInEpoch())) {
      return (
        <div className="mt-[19px] w-full h-[18px] bg-transparent border border-bgColor14 overflow-hidden relative rounded-lg" style={{
          boxShadow: `inset 0 0 8px #00D2C9,  /* inner glow */
                      0 0 8px #00D2C9,        /* outer tight glow */
                      0 0 4px #00D2C9`}}>
          <div
            className={`h-full bg-bgColor14 progress-bar-stripes relative flex items-center justify-center text-[10px] text-fontColor1 rounded-sm`}
            style={{
              backgroundSize: "30px 30px",
              width: getTimeElapsedPercentage(
                parseInt(startTime),
                parseInt(endTime)
              ),
            }}
          >
            <div className="text-fontColor12 ml-6">
              {getTimeElapsedPercentage(parseInt(startTime), parseInt(endTime))}
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="w-[932px] max-w-[95%] mx-auto grid grid-cols-[446px_minmax(0,_1fr)] gap-12 max-[900px]:grid-cols-[350px_minmax(0,_1fr)] max-[800px]:grid-cols-[300px_minmax(0,_1fr)] max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center">
      <div className="w-full h-[446px] rounded-[22px] relative max-[900px]:w-[350px] max-[900px]:h-[350px] max-[800px]:w-[300px] max-[800px]:h-[300px] max-[400px]:w-[250px] max-[400px]:h-[250px]">
        <TokenImage
          collectionAddress={collectionAddress}
          tokenId={tokenId}
          alt="asset"
          showDescription={false}
          showVisitBtn={false}
          className="[&]:max-[900px]:w-[350px] [&]:max-[900px]:h-[350px] [&]:max-[800px]:w-[300px] [&]:max-[800px]:h-[300px] [&]:max-[400px]:w-[250px] [&]:max-[400px]:h-[250px]"
          metadataURI={metadataURI}
        />
      </div>
      <div>
        {/* <h3
          className={`${PlusJakartaSans.className} text-fontColor2 text-[10px] font-normal`}
        >
          by <span className="inline-block ml-1 font-bold">User Name</span>
        </h3> */}

        <h1
          className={`${PlusJakartaSans.className} text-[64px] text-fontColor2 font-bold whitespace-nowrap overflow-hidden text-ellipsis max-[900px]:text-2xl`}
        >
          {tokenMetadata?.name}
        </h1>

        <div className="mt-[15px]">
          <h3
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium leading-[18px]`}
          >
            Current Price
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px] text-fontColor2 font-bold`}
          >
            ${formatUnits(currentPrice, 6)}
          </h1>

          {/* <p
            className={`${PlusJakartaSans.className} text-sm text-fontColor4 font-medium`}
          >
            Last sale price ~ 5.93 ETH
          </p> */}
        </div>

        <div className="mt-8 w-[236px] h-[45px]">
          <Link
            href={`/nft/${getAddress(collectionAddress)}/${tokenId}`}
            prefetch={false}
          >
            <PrimaryBtnGreen
              btnText="BID&nbsp;NOW"
              className="[&]:text-[15px] [&]:font-bold [&]:tracking-[4.8px]"
              active={true}
            />
          </Link>
        </div>

        <div className="mt-7">
          <p
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium leading-[18px]`}
          >
            Current Status
          </p>
        </div>

        <div className="mt-[19px]">
          <h1
            className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium leading-[18px]`}
          >
            {renderAuctionStatus()}
          </h1>
        </div>

        {renderProgressBar()}

        <div className="mt-[19px]">
          <p
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium leading-[18px]`}
          >
            Auction End Time
          </p>
        </div>

        <div className="mt-[19px]">
          <h1
            className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium leading-[18px]`}
          >
            {getTimeRemaining(endTime)}
          </h1>
        </div>

        <div className="mt-[19px]">
          <p
            className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium leading-[18px]`}
          >
            Auction Result
          </p>
        </div>

        <div className="mt-[19px]">
          <h1
            className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium leading-[18px]`}
          >
            -
          </h1>
        </div>
      </div>
    </div>
  );
};
