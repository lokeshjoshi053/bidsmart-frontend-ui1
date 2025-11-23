"use client";

import { useQuery } from "@tanstack/react-query";
import { SourceSans3 } from "@/fonts";
import { getLiveAuctions } from "@/services/auctionService";
import { LiveAuctionItem } from "./_components/liveAuctionItem";
import { NotFound } from "@/components/notFound";
import { PageLoading } from "@/components/loaders/btnLoader";
import Image from "next/image";

const Page = () => {
  const { data: liveAuctions, isFetching } = useQuery({
    queryFn: async () => await getLiveAuctions(),
    queryKey: ["liveAuctions"],
    initialData: [],
  });

  const renderLiveAuctions = () => {
    if (isFetching) {
      return <PageLoading />;
    } else {
      if (liveAuctions.length) {
        return liveAuctions.map((v) => (
          <div className="mt-12" key={v.auctionId}>
            <LiveAuctionItem
              collectionAddress={v.nftContract}
              tokenId={v.tokenId}
              currentPrice={v.currentPrice}
              endTime={v.endTime.toString()}
              startTime={v.startTime.toString()}
              metadataURI={v?.nftDetail?.metadataURI}
            />
          </div>
        ));
      }

      return <NotFound text="No Live Auctions Found" />;
    }
  };

  return (
    <div className="min-h-screen pt-[145px] pb-[75px] inset-0 bg-gradient-to-l from-black via-transparent to-black">
      <div className="absolute top-0 right-0">
        <div className="relative">
          {/* Image */}
          <Image
            src="/hero-honeycomb-pattern.png"
            className="object-cover"
            width={800}
            height={800}
            alt="popular"
          />

          {/* Black gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/40" />
        </div>
      </div>
      

      <h1
        className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold text-center tracking-[8px] max-[700px]:text-xl`}
      >
        LIVE AUCTIONS
      </h1>

      {renderLiveAuctions()}
    </div>
  );
};

export default Page;
