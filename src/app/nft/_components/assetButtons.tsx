"use client";

import { usePrivy } from "@privy-io/react-auth";
import { PrimaryBtn } from "@/components/buttons";
import { Auction, BID_VALUE } from "@/types/types";
import { getAddress } from "ethers";
import { getCurrentTimeInEpoch } from "@/utils/helpers";
import Image from "next/image";

interface AssetButtonsProps {
  liveAuctions: Auction[];
  reclaimedAuctions: Auction[];
  owner: string;
  handleBid: (value: number, val: BID_VALUE) => void;
  handleSell: () => void;
  handleCancel: () => void;
  handleClaim: () => void;
  handleForfiet: () => void;
  bidding: BID_VALUE;
  handleDailyBids: () => void;
}

export const AssetButtons = (props: AssetButtonsProps) => {
  const {
    handleSell,
    handleCancel,
    handleClaim,
    liveAuctions,
    reclaimedAuctions,
    owner,
    handleBid,
    handleForfiet,
    handleDailyBids,
    bidding,
  } = props;

  const { user } = usePrivy();

  const renderButtons = () => {
    if (reclaimedAuctions.length) {
      return (
        <div className="w-[236px] h-[45px]">
          <PrimaryBtn
            btnText="FORFIET"
            className="[&&]:text-xs [&&]:font-semibold"
            onClick={() => handleForfiet()}
          />
        </div>
      );
    }

    if (liveAuctions.length) {
      const { auctionCreator, endTime } = liveAuctions[0];

      if (getAddress(auctionCreator) === user?.wallet?.address) {
        return (
          <div className="w-[236px] h-[45px]">
            <PrimaryBtn
              btnText="CANCEL"
              className="[&&]:text-xs [&&]:font-semibold"
              onClick={() => handleCancel()}
            />
          </div>
        );
      } else {
        if (parseInt(endTime) > parseInt(getCurrentTimeInEpoch())) {
          return (
            <div className="flex items-center gap-[13px]">
              <div className="w-[56px] h-[48px]">
                <PrimaryBtn
                  btnText=""
                  className="[&&]:text-xs [&&]:font-semibold"
                  onClick={() => handleBid(1, BID_VALUE.SINGLE_BID)}
                  loading={bidding === BID_VALUE.SINGLE_BID}
                  isDisabled={bidding !== BID_VALUE.NONE}
                >
                  <div className="w-[24px] h-[29px] relative">
                    <Image src={"/single-bid-icon.svg"} alt="bids" fill />
                  </div>
                </PrimaryBtn>
              </div>
              <div className="w-[56px] h-[48px]">
                <PrimaryBtn
                  btnText=""
                  className="[&&]:text-xs [&&]:font-semibold"
                  onClick={() => handleBid(10, BID_VALUE.TEN_BIDS)}
                  loading={bidding === BID_VALUE.TEN_BIDS}
                  isDisabled={bidding !== BID_VALUE.NONE}
                >
                  <div className="w-[26px] h-[29px] relative">
                    <Image src={"/ten-bids-icon.svg"} alt="bids" fill />
                  </div>
                </PrimaryBtn>
              </div>
              <div className="w-[56px] h-[48px]">
                <PrimaryBtn
                  btnText=""
                  className="[&&]:text-xs [&&]:font-semibold"
                  onClick={() => handleBid(100, BID_VALUE.HUNDRED_BIDS)}
                  loading={bidding === BID_VALUE.HUNDRED_BIDS}
                  isDisabled={bidding !== BID_VALUE.NONE}
                >
                  <div className="w-[38px] h-[29px] relative">
                    <Image src={"/hundred-bids-icon.svg"} alt="bids" fill />
                  </div>
                </PrimaryBtn>
              </div>
              <div className="w-[56px] h-[48px]">
                <PrimaryBtn
                  btnText="USE DAILY BIDS"
                  className="[&&]:text-xs [&&]:font-semibold"
                  onClick={() => handleDailyBids()}
                  loading={bidding === BID_VALUE.DAILY_BIDS}
                  isDisabled={bidding !== BID_VALUE.NONE}
                >
                  <div className="w-[46px] h-[29px] relative">
                    <Image src={"/daily-bids-icon.svg"} alt="bids" fill />
                  </div>
                </PrimaryBtn>
              </div>
            </div>
          );
        } else {
          if (
            getAddress(liveAuctions[0].highestBidder) === user?.wallet?.address
          ) {
            return (
              <div className="flex items-center gap-[13px]">
                <div className="w-[236px] h-[45px]">
                  <PrimaryBtn
                    btnText="CLAIM"
                    className="[&&]:text-xs [&&]:font-semibold"
                    onClick={() => handleClaim()}
                  />
                </div>
                <div className="w-[236px] h-[45px]">
                  <PrimaryBtn
                    btnText="FORFIET"
                    className="[&&]:text-xs [&&]:font-semibold"
                    onClick={() => handleForfiet()}
                  />
                </div>
              </div>
            );
          } else {
            return null;
          }
        }
      }
    } else {
      if (owner === user?.wallet?.address) {
        return (
          <div className="w-[236px] h-[45px]">
            <PrimaryBtn
              btnText="LIST FOR AUCTION"
              className="[&&]:text-xs [&&]:font-semibold"
              onClick={() => {
                handleSell();
              }}
            />
          </div>
        );
      }

      return null;
    }
  };

  return <div>{renderButtons()}</div>;
};
