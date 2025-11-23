import { formatUnits } from "ethers/utils";
import { PlusJakartaSans } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { LIST_ASSET_STEPS, ListAssetSuccessProps } from "@/types/types";
import { CheckIcon } from "@/components/checkIcon";
import { convertEpochToLocalTime } from "@/utils/helpers";

export const ListAssetSuccess = (props: ListAssetSuccessProps) => {
  const { handleListAssetStep, auctionPrice, auctionStartTime } = props;

  return (
    <div className="space-y-5 text-fontColor2 text-center">
      <CheckIcon />
      <h1
        className={`mt-2 ${PlusJakartaSans.className} text-xl font-bold text-center `}
      >
        NFT Listed Successfully
      </h1>

      <p
        className={`${PlusJakartaSans.className} text-xs  font-medium text-center`}
      >
        Success! Your NFT has been listed for auction. Here are the details
        you&apos;ve set:
      </p>

      <div className="">
        <p
          className={`${PlusJakartaSans.className} text-xs  font-medium text-center`}
        >
          Start Price: {formatUnits(auctionPrice, 6)}
        </p>
        <p
          className={`${PlusJakartaSans.className} text-xs  font-medium text-center`}
        >
          Start Time: {convertEpochToLocalTime(parseInt(auctionStartTime))}
        </p>
      </div>

      <p
        className={`${PlusJakartaSans.className} text-xs  font-medium text-center`}
      >
        Your digital asset is now visible to potential buyers. Keep an eye on
        your auction, <br /> and good luck! You can view and manage your listing
        from your dashboard at any <br /> time
      </p>

      <div className="mx-auto w-[260px] h-[45px] max-[500px]:w-[80%]">
        <PrimaryBtn
          btnText="NFT AUCTION STATUS"
          className="[&&]:text-lg"
          onClick={() =>
            handleListAssetStep(LIST_ASSET_STEPS.LIST_ASSET_SUCCESS, true)
          }
        />
      </div>
    </div>
  );
};
