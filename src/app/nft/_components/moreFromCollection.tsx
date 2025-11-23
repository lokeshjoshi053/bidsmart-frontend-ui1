"use client";

import { getAddress } from "ethers";
import { RobotoFont } from "@/fonts";
import { AssetCard } from "@/components/assetCard";
import { MoreFromCollectionType } from "@/types/package";

interface MoreFromCollectionProps {
  collectionAddress: string;
  tokenId: string;
  moreFromCollection: MoreFromCollectionType[];
}

export const MoreFromCollection = (props: MoreFromCollectionProps) => {
  const { moreFromCollection, tokenId, collectionAddress } = props;

  const renderMore = () => {
    const nfts = moreFromCollection.filter((v) => v.tokenId !== tokenId);

    if (nfts.length) {
      return (
        <div className="grid grid-cols-[repeat(auto-fill,_minmax(276px,_1fr))] gap-6 max-[500px]:grid-cols-[repeat(auto-fill,_1fr)]">
          {nfts.map((v) => (
            <AssetCard
              key={v.id}
              tokenId={v.tokenId}
              collectionAddress={getAddress(collectionAddress)}
              metadataURI={v.metadataURI}
              showTag={false}
            />
          ))}
        </div>
      );
    }

    return (
      <div>
        <h1
          className={`${RobotoFont.className} text-base text-fontColor1 font-semibold text-center`}
        >
          Nft not found
        </h1>
      </div>
    );
  };

  return <div className="mt-[2px] mb-[14px]">{renderMore()}</div>;
};
