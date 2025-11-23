import Image from "next/image";

import { PrimaryBtn } from "@/components/buttons";
import { NULL_ADDRESS } from "@/config";
import { PlusJakartaSans } from "@/fonts";
import { Auction, BID_VALUE } from "@/types/types";
import {
  formatUserAddress,
  getCurrentTimeInEpoch,
  getTimeElapsedPercentage,
  getTimeRemaining,
} from "@/utils/helpers";
import { usePrivy } from "@privy-io/react-auth";
import { getAddress } from "ethers";
import { TopBidder } from "./topBidder";

interface AuctionProgressProps {
  auctions: Auction[];
  handleBid: (value: number, val: BID_VALUE) => void;
  bidding: BID_VALUE;
}

export const AuctionProgress = (props: AuctionProgressProps) => {
  const { auctions, handleBid, bidding } = props;

  const { user } = usePrivy();

  const renderBidButton = () => {
    if (auctions.length) {
      const { auctionCreator, endTime } = auctions[0];

      if (getAddress(auctionCreator) !== user?.wallet?.address) {
        if (parseInt(endTime) > parseInt(getCurrentTimeInEpoch())) {
          return (
            <div>
              <h1
                className={`${PlusJakartaSans.className} text-fontColor2 text-[32px] font-semibold`}
              >
                Add 60 Seconds
              </h1>

              <div className="mt-[30px]">
                <div className="flex items-center gap-[13px]">
                  <div className="w-[56px] h-[48px]">
                    <PrimaryBtn
                      btnText=""
                      className="[&&]:text-xs [&&]:font-semibold"
                      onClick={() => handleBid(60, BID_VALUE.SIXTY_BIDS)}
                      loading={bidding === BID_VALUE.SIXTY_BIDS}
                      isDisabled={bidding !== BID_VALUE.NONE}
                    >
                      <div className="w-[24px] h-[29px] relative">
                        <Image src={"/ten-bids-icon.svg"} alt="bids" fill />
                      </div>
                    </PrimaryBtn>
                  </div>
                </div>
              </div>
            </div>
          );
        }
      }
    }
  };

  const renderAuctionStatus = (startTime: number) => {
    if (startTime > parseInt(getCurrentTimeInEpoch())) {
      return "AUCTION TO START SOON";
    }

    return "AUCTION IN PROGRESS";
  };

  const renderProgressBar = (startTime: number, endTime: number) => {
    if (endTime > parseInt(getCurrentTimeInEpoch())) {
      return (
        <div className="mt-[19px] w-full h-[18px] bg-bgColor14 overflow-hidden relative rounded-lg">
          <div
            className={`h-full bg-bgColor14 progress-bar-stripes relative flex items-center justify-center text-[10px] text-fontColor1 rounded-sm`}
            style={{
              backgroundSize: "30px 30px",
              width: getTimeElapsedPercentage(startTime, endTime),
            }}
          >
            {getTimeElapsedPercentage(startTime, endTime)}
          </div>
        </div>
      );
    }

    return null;
  };

  const renderAuctionProgress = () => {
    if (auctions.length) {
      const startTime = parseInt(auctions[0].startTime);
      const endTime = parseInt(auctions[0].endTime);
      const currentTime = parseInt(getCurrentTimeInEpoch());

      const { highestBidder } = auctions[0];

      if (startTime < currentTime && endTime > currentTime) {
        return (
          <div className="py-[30px] w-[317px]">
            <div>{renderBidButton()}</div>

            <div className="mt-[30px]">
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
                {renderAuctionStatus(startTime)}
              </h1>
            </div>

            {renderProgressBar(startTime, endTime)}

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
                {getTimeRemaining(endTime.toString())}
              </h1>
            </div>

            <div className="mt-[19px]">
              <p
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium leading-[18px]`}
              >
                Auction Result
              </p>
            </div>

            {getAddress(highestBidder) !== NULL_ADDRESS && (
              <TopBidder userAddress={highestBidder} />
            )}
          </div>
        );
      }

      return null;
    }

    return null;
  };

  const renderAuctionStartTime = () => {
    if (!auctions.length) {
      return null;
    }

    const startTime = parseInt(auctions[0].startTime);

    if (startTime > parseInt(getCurrentTimeInEpoch())) {
      return (
        <div>
          <div className="mt-[19px]">
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-medium leading-[18px]`}
            >
              Auction Start Time
            </p>
          </div>

          <div className="mt-[19px]">
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium leading-[18px]`}
            >
              {getTimeRemaining(startTime.toString())}
            </h1>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div>
      {renderAuctionStartTime()}
      {renderAuctionProgress()}
    </div>
  );
};
