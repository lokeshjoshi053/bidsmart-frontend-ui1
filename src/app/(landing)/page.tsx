"use client";

import { useQuery } from "@tanstack/react-query";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { motion } from "framer-motion";
import { Slider } from "@/components/slider";
import { SourceSans3 } from "@/fonts";
import {
  getRecentlyClosedAuctions,
  getUpcomingAuctions,
  getTrendingNFT,
  getPurchasedPackages,
} from "@/services/auctionService";
import { getCurrentDay } from "@/utils/contracts/userManager";
import { Banner } from "./_components/banner";
import { TrendingNft } from "./_components/trendingNft";
import Image from "next/image";

const Page = () => {
  const { wallets } = useWallets();

  const { user } = usePrivy();

  const { data: recentlyClosed } = useQuery({
    queryFn: async () => await getRecentlyClosedAuctions(),
    queryKey: ["recentlyClosed"],
    initialData: [],
  });

  const { data: upcomingAuctions } = useQuery({
    queryFn: async () => await getUpcomingAuctions(),
    queryKey: ["upcomingAuctions"],
    initialData: [],
  });

  const { data: trendingNfts } = useQuery({
    queryFn: async () => await getTrendingNFT(),
    queryKey: ["trendingNfts"],
    initialData: [],
  });

  const { data: currentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: purchasedPackages } = useQuery({
    queryFn: async () =>
      await getPurchasedPackages(user?.wallet?.address!, currentDay),
    queryKey: ["packagePurchased", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
  });

  const renderUpcomingAuctions = () => {
    if (upcomingAuctions.length) {
      return (
        <div className="w-[95%] max-w-[1440px] mt-[120px] mx-auto">
          <h1
            className={`${SourceSans3.className} text-fontColor2 text-[40px] font-bold text-center tracking-[8px] leading-[78px] max-[800px]:text-2xl`}
          >
            UPCOMING AUCTIONS
          </h1>
          <div className="mt-32">
            <Slider
              auctions={upcomingAuctions}
              showVisitBtn={true}
              showDescription={true}
            />
          </div>
        </div>
      );
    }

    return null;
  };

  const renderTrendingAuctions = () => {
    if (trendingNfts.length) {
      return (
        <div className="w-[1112px] max-w-[95%] mx-auto">
          <div className="mt-24 max-[900px]:mt-48">
            <TrendingNft auction={trendingNfts[0]} />
          </div>
        </div>
      );
    }

    return null;
  };

  const renderRecentlyClosed = () => {
    if (recentlyClosed.length) {
      return (
        <div className="w-[95%] max-w-[1440px] mt-[120px] mx-auto">
          <h1
            className={`${SourceSans3.className} text-fontColor2 text-[40px] font-bold text-center tracking-[8px] leading-[78px] max-[800px]:text-2xl`}
          >
            RECENTLY CLOSED AUCTIONS
          </h1>
          <div className="mt-8">
            <Slider
              auctions={recentlyClosed}
              showVisitBtn={false}
              showDescription={true}
            />
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="">
      {/* Banner Section as Hero */}
      <div className="bg-greenGradient w-full min-h-screen flex items-center justify-center">
        <div className="w-[1112px] max-w-[95%] mx-auto">
          <Banner purchasedPackages={purchasedPackages} />
        </div>
      </div>

      {/* Content Sections below banner */}
      <div className=" inset-0 bg-blackToGreen">
        <div className="relative z-10">
          {renderUpcomingAuctions()}
          {renderTrendingAuctions()}
          {renderRecentlyClosed()}
        </div>
      </div>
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
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/5" />
        </div>
      </div>
    </div>
  );
};

export default Page;
