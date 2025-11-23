import { PlusJakartaSans } from "@/fonts";
import { AssetUserCard } from "./assetUserCard";

interface AssetOwnerProps {
  nftCreator: string;
  owner: string;
  collectionName: string;
}

export const AssetOwner = (props: AssetOwnerProps) => {
  const { nftCreator, owner, collectionName } = props;

  return (
    <div>
      <div className="flex items-center gap-[10px]">
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-normal`}
          >
            Creator
          </h1>

          <div className="mt-[10px]">
            <AssetUserCard userAddress={nftCreator} />
          </div>
        </div>
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-normal`}
          >
            Current Owner
          </h1>
          <div className="mt-[10px]">
            <AssetUserCard userAddress={owner} />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h1
          className={`${PlusJakartaSans.className} text-sm text-fontColor2 font-normal`}
        >
          Collection
        </h1>
        <p
          className={`mt-1 ${PlusJakartaSans.className} text-[10px] text-fontColor2 font-bold`}
        >
          {collectionName}
        </p>
      </div>
    </div>
  );
};
