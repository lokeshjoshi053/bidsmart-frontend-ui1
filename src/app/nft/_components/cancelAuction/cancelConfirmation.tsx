import { PlusJakartaSans, PromptFont } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { CancelAuctionConfirmProps } from "@/types/types";

export const CancelConfirmation = (props: CancelAuctionConfirmProps) => {
  const { cancelAuction, loading } = props;

  return (
    <div className="text-center text-fontColor2 space-y-5 font-medium">
      <h1 className={`${PlusJakartaSans.className} text-2xl mt-2 `}>
        Remove NFT from Auction
      </h1>

      <h1 className={`${PromptFont.className} text-4xl  uppercase`}>
        Attention:
      </h1>

      <p
        className={`${PlusJakartaSans.className} text-sm  text-center w-[80%] mx-auto`}
      >
        You&apos;re about to remove your NFT from the auction. This
        action will cancel any current bids and withdraw the listing from the marketplace. Please confirm if you wish to proceed with removing your NFT from the auction
      </p>

      <div className="mx-auto w-[220px] h-[45px] max-[500px]:w-[80%]">
        <PrimaryBtn
          btnText="CONFIRM"
          className="[&&]:text-lg"
          onClick={() => cancelAuction()}
          loading={loading}
        />
      </div>
    </div>
  );
};
