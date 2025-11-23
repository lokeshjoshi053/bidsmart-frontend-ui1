import { PlusJakartaSans } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { CheckIcon } from "@/components/checkIcon";
import { CANCEL_AUCTION_STEPS, CancelAuctionDefaultProps } from "@/types/types";

export const CancelSuccess = (props: CancelAuctionDefaultProps) => {
  const { handleCancelAuctionStep } = props;

  return (
    <div className="text-center text-fontColor2 space-y-5 font-medium">
      <CheckIcon />

      <h1 className={`${PlusJakartaSans.className} text-2xl font-bold`}>
        NFT Successfully Removed
      </h1>

      <p className={`${PlusJakartaSans.className} text-sm w-[80%] mx-auto`}>
        Your NFT has been successfully removed from the auction, and all current bids have been cancelled. The listing is no longer available in the marketplace. You can relist your NFT for auction at any time from your dashboard.
      </p>

      <div className="mx-auto w-[220px] h-[45px] max-[500px]:w-[80%]">
        <PrimaryBtn
          btnText="NFT AUCTION STATUS"
          className="[&&]:text-lg"
          onClick={() =>
            handleCancelAuctionStep(CANCEL_AUCTION_STEPS.CANCEL_SUCCESS, true)
          }
        />
      </div>
    </div>
  );
};
