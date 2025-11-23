"use client";
import { Auction } from "@/types/types";
import Image from "next/image";
import { useState } from "react";
import { TokenImage } from "./tokenImage";

interface SliderProps {
  auctions: Auction[];
  showDescription: boolean;
  showVisitBtn: boolean;
}

export const Slider = (props: SliderProps) => {
  const { auctions, showDescription, showVisitBtn } = props;

  const [currentIndex, setCurrentIndex] = useState(0);
  const slideCount = auctions.length;

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slideCount - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slideCount - 1 ? 0 : prevIndex + 1
    );
  };

  // Helper to get the indices of the previous and next slides
  const getPrevIndex = () =>
    currentIndex === 0 ? slideCount - 1 : currentIndex - 1;
  const getNextIndex = () =>
    currentIndex === slideCount - 1 ? 0 : currentIndex + 1;

  return (
    <div className="relative w-full">
      {/* Slider Container with Preview Images */}
      <div className="relative flex justify-center items-center overflow-hidden">
        {/* Preview Image on the Left (Behind the Main Slide) */}
        <div className="absolute left-[-216px] z-0 max-[800px]:left-[-340px]">
          <div className="w-[446px] max-[1200px]:w-[350px] max-[850px]:w-[330px] max-[400px]:w-[250px]">
            <TokenImage
              collectionAddress={auctions[getPrevIndex()]?.nftContract}
              tokenId={auctions[getPrevIndex()]?.tokenId}
              alt={`Previous slide preview`}
              showDescription={showDescription}
              showVisitBtn={showVisitBtn}
              className="[&]:max-[1200px]:w-[350px] [&]:max-[1200px]:h-[350px] [&]:max-[850px]:w-[330px] [&]:max-[850px]:h-[330px] [&]:max-[400px]:w-[250px] [&]:max-[400px]:h-[250px]"
              metadataURI={auctions[getPrevIndex()]?.nftDetail?.metadataURI}
            />
          </div>
        </div>

        {/* Main Slide */}
        <div className="relative z-10">
          <div className="w-[446px] max-[1200px]:w-[350px] max-[850px]:w-[330px] max-[400px]:w-[250px]">
            <TokenImage
              collectionAddress={auctions[currentIndex]?.nftContract}
              tokenId={auctions[currentIndex]?.tokenId}
              alt={`Slide ${currentIndex + 1}`}
              showDescription={showDescription}
              showVisitBtn={showVisitBtn}
              className="[&]:max-[1200px]:w-[350px] [&]:max-[1200px]:h-[350px] [&]:max-[850px]:w-[330px] [&]:max-[850px]:h-[330px] [&]:max-[400px]:w-[250px] [&]:max-[400px]:h-[250px]"
              metadataURI={auctions[currentIndex]?.nftDetail?.metadataURI}
            />
          </div>

          <button
            className="w-[46px] h-[91px] bg-fontColor14 rounded-full absolute top-[50%] translate-y-[-50%] left-[-131px] flex items-center justify-center max-[1300px]:left-[-70px] max-[550px]:w-[23px] max-[500px]:left-[-40px]"
            onClick={prevSlide}
          >
            <div className="w-[11px] h-[15px] relative">
              <Image
                src={"/left-black-arrow.svg"}
                className="object-cover"
                fill
                alt="arrow"
              />
            </div>
          </button>
          <button
            className="w-[46px] h-[91px] bg-fontColor14 rounded-full absolute top-[50%] translate-y-[-50%] right-[-131px] flex items-center justify-center max-[1300px]:right-[-70px] max-[550px]:w-[23px] max-[500px]:right-[-40px]"
            onClick={nextSlide}
          >
            <div className="w-[11px] h-[15px] relative">
              <Image
                src={"/right-black-arrow.svg"}
                className="object-cover"
                fill
                alt="arrow"
              />
            </div>
          </button>
        </div>

        {/* Preview Image on the Right (Behind the Main Slide) */}
        <div className="absolute right-[-216px] z-0 max-[800px]:right-[-340px]">
          <div className="w-[446px] max-[1200px]:w-[350px] max-[850px]:w-[330px] max-[400px]:w-[250px]">
            <TokenImage
              collectionAddress={auctions[getNextIndex()]?.nftContract}
              tokenId={auctions[getNextIndex()]?.tokenId}
              alt={`Next slide preview`}
              showDescription={showDescription}
              showVisitBtn={showVisitBtn}
              className="[&]:max-[1200px]:w-[350px] [&]:max-[1200px]:h-[350px] [&]:max-[850px]:w-[330px] [&]:max-[850px]:h-[330px] [&]:max-[400px]:w-[250px] [&]:max-[400px]:h-[250px]"
              metadataURI={auctions[getNextIndex()]?.nftDetail?.metadataURI}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
