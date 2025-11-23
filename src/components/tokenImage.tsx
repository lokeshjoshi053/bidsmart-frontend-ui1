"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getTokenMetadata } from "@/services/auctionService";
import { PrimaryBtn } from "./buttons";
import { PlusJakartaSans } from "@/fonts";
import { PINATA_URL } from "@/config";
import { resolveIPFSToGateway } from "@/utils/helpers";

interface TokenImageProps {
  collectionAddress: string;
  tokenId: string;
  alt: string;
  showVisitBtn: boolean;
  showDescription: boolean;
  className?: string;
  metadataURI: string;
}

export const TokenImage = (props: TokenImageProps) => {
  const {
    collectionAddress,
    tokenId,
    alt,
    showDescription,
    showVisitBtn,
    className,
    metadataURI,
  } = props;

  const [loading, setLoading] = useState(true);

  const { data: tokenMetadata } = useQuery({
    queryFn: async () => await getTokenMetadata(metadataURI),
    queryKey: ["tokenMetaData", collectionAddress, tokenId],
    initialData: {
      attributes: [],
      description: "",
      image: "",
      name: "",
    },
    enabled: Boolean(metadataURI),
  });

  const [imgSrc, setImgSrc] = useState("");

  useEffect(() => {
    if (tokenMetadata?.image) {
      setImgSrc(`${PINATA_URL}${resolveIPFSToGateway(tokenMetadata.image)}`);
    }
  }, [tokenMetadata?.image]);

  const renderLoader = () => {
    if (tokenMetadata?.image === "" || loading) {
      return (
        <div
          className="absolute inset-0 bg-nftImageLoader rounded-[22px] shimmer-animation"
          style={{ backgroundSize: "200% 200%" }}
        ></div>
      );
    }

    return null;
  };

  const renderVisitBtn = () => {
    if (showVisitBtn) {
      return (
        <div className="mt-[31px] w-[236px] h-[45px]">
          <Link href={`/nft/${collectionAddress}/${tokenId}`} prefetch={false}>
            <PrimaryBtn btnText="VISIT NOW" />
          </Link>
        </div>
      );
    }

    return null;
  };

  const renderDescription = () => {
    if (showDescription) {
      return (
        <div className="mt-[31px]">
          <p
            className={`${PlusJakartaSans.className} text-fontColor2 text-xs font-normal line-clamp-3`}
          >
            {tokenMetadata?.description}
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="h-full">
      <div className={`w-[446px] h-[446px] relative ${className}`}>
        <Link href={`/nft/${collectionAddress}/${tokenId}`} prefetch={false}>
          {tokenMetadata?.image && (
            <Image
              src={`${PINATA_URL}${resolveIPFSToGateway(tokenMetadata?.image)}`}
              alt={alt}
              className="object-cover rounded-[22px]"
              fill
              onLoad={() => setLoading(false)}
              onError={() => {
                setImgSrc("/nft-example2.png");
              }}
              key={imgSrc}
            />
          )}

          {renderLoader()}
        </Link>
      </div>

      <div>
        {renderVisitBtn()}
        {renderDescription()}
      </div>
    </div>
  );
};
