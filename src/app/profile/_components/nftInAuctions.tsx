import { getAddress } from "ethers/address";

import { AssetCard } from "@/components/assetCard";
import { PageLoading } from "@/components/loaders/btnLoader";
import { NotFound } from "@/components/notFound";
import { NftsInAuction } from "@/types/types";

interface NftInAuctionProps {
  nftInAuctions: NftsInAuction[];
  isFetchingAuctions: boolean;
}

export const NftInAuction = (props: NftInAuctionProps) => {
  const { nftInAuctions, isFetchingAuctions } = props;

  const renderNfts = () => {
    if (isFetchingAuctions) {
      return <PageLoading />;
    } else if (nftInAuctions?.length) {
      return (
        <div className="grid grid-cols-[repeat(auto-fill,_minmax(276px,_1fr))] gap-9">
          {nftInAuctions.map((v) => (
            <AssetCard
              key={v.id}
              tokenId={v.nftDetail.tokenId}
              collectionAddress={getAddress(v.nftDetail.collection.id)}
              metadataURI={v.nftDetail.metadataURI}
              showTag={false}
            />
          ))}
        </div>
      );
    } else {
      return <NotFound text="No nfts found" />;
    }
  };

  return <div>{renderNfts()}</div>;
};
