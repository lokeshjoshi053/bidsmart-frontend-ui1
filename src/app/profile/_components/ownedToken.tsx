import { AssetCard } from "@/components/assetCard";
import { PageLoading } from "@/components/loaders/btnLoader";
import { NotFound } from "@/components/notFound";
import { OwnedNfts } from "@/types/types";
import { getAddress } from "ethers/address";

interface OwnedNftProps {
  ownedNfts: OwnedNfts[];
  isFetching: boolean;
}

export const OwnedToken = (props: OwnedNftProps) => {
  const { ownedNfts, isFetching } = props;

  const renderOwnedNfts = () => {
    if (isFetching) {
      return <PageLoading />;
    } else if (ownedNfts?.length) {
      return (
        <div className="grid grid-cols-[repeat(auto-fill,_minmax(276px,_1fr))] gap-9">
          {ownedNfts.map((v) => (
            <AssetCard
              key={v.id}
              tokenId={v.tokenId}
              collectionAddress={getAddress(v.collection.id)}
              metadataURI={v.metadataURI}
              showTag={false}
            />
          ))}
        </div>
      );
    } else {
      return <NotFound text="No nfts found" />;
    }
  };

  return <div>{renderOwnedNfts()}</div>;
};
