import { getAddress } from "ethers/address";

import { AssetCard } from "@/components/assetCard";
import { PageLoading } from "@/components/loaders/btnLoader";
import { NotFound } from "@/components/notFound";
import { GetAuctionsParticipatedRes } from "@/types/types";

interface ParticipatedAuctionsProps {
  userParticipatedAuctions: GetAuctionsParticipatedRes[];
  isFetchingParticipatedAuctions: boolean;
}

export const ParticipatedAuctions = (props: ParticipatedAuctionsProps) => {
  const { userParticipatedAuctions, isFetchingParticipatedAuctions } = props;

  const renderNfts = () => {
    if (isFetchingParticipatedAuctions) {
      return <PageLoading />;
    } else if (
      userParticipatedAuctions?.length &&
      userParticipatedAuctions[0]?.participatedAuctions?.length
    ) {
      return (
        <div className="grid grid-cols-[repeat(auto-fill,_minmax(276px,_1fr))] gap-9">
          {userParticipatedAuctions[0].participatedAuctions.map((v) => (
            <AssetCard
              key={v.id}
              tokenId={v.nftDetail.tokenId}
              collectionAddress={getAddress(v.nftDetail.collection.id)}
              metadataURI={v.nftDetail.metadataURI}
              showTag={true}
              highestBidder={v?.highestBidder}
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
