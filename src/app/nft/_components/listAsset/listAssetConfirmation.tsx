import { PlusJakartaSans, PromptFont } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { LIST_ASSET_STEPS, ListAssetStepDefaultProps } from "@/types/types";

export const ListAssetConfirmation = (props: ListAssetStepDefaultProps) => {
  const { handleListAssetStep, tokenName } = props;

  return (
    <div className="text-center text-fontColor2 space-y-5 font-medium">
      <h1 className={`${PlusJakartaSans.className} text-2xl mt-2`}>
        List NFT for Auction
      </h1>

      <h1 className={`${PromptFont.className} text-4xl uppercase`}>
        Attention:
      </h1>

      <p className={`${PlusJakartaSans.className} text-sm text-center w-[80%] mx-auto`}>
        You&apos;re about to list <span className="">“{tokenName}”</span> for auction. This action will make your digital asset available to potential buyers worldwide. Please confirm the auction details like start price, duration, and reserve price before proceeding.
      </p>

      <div className="mx-auto w-[220px] h-[45px] max-[500px]:w-[80%]">
        <PrimaryBtn
          btnText="CONFIRM"
          className="[&&]:text-lg"
          onClick={() => handleListAssetStep(LIST_ASSET_STEPS.LIST_ASSET_FORM)}
        />
      </div>
    </div>
  );
};
