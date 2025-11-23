import axios from "axios";
import { PINATA_URL } from "@/config";
import {
  Auction,
  PurchasedPackages,
  TokenInfo,
  TokenMetaData,
  UpcomingAuction,
} from "@/types/types";
import {
  GET_AUCTION,
  GET_HISTORICAL_PACKAGES_PURCHASE,
  GET_LIVE_AUCTION,
  GET_PURCHASED_PACKAGES,
  GET_RECENTLY_CLOSED,
  GET_TOKEN_INFO,
  GET_UPCOMING_AUCTIONS,
  GET_TRENDING_NFTS,
  GET_ALL_PURCHASED_PACKAGES,
} from "@/utils/queries";
import { resolveIPFSToGateway } from "@/utils/helpers";
import graphQueryApi from "@/utils/graphQueryApi";

export const getAuctions = async (
  collectionAddress: string,
  tokenId: string
): Promise<Auction[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_AUCTION({
      collectionAddress: collectionAddress,
      tokenId: tokenId,
    }),
  });

  return response?.data?.data?.auctions;
};

export const getPurchasedPackages = async (
  walletAddress: string,
  currentDay: string
): Promise<PurchasedPackages[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_PURCHASED_PACKAGES({
      walletAddress,
      currentDay,
    }),
  });

  return response?.data?.data?.packagePurchaseds;
};

export const getALlPurchasedPackages = async (
  walletAddress: string,
  currentDay: string
): Promise<PurchasedPackages[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_ALL_PURCHASED_PACKAGES({
      walletAddress,
      currentDay,
    }),
  });

  return response?.data?.data?.packagePurchaseds;
};

export const getTokenInfo = async (
  collectionAddress: string,
  tokenId: string
): Promise<TokenInfo[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_TOKEN_INFO({
      collectionAddress: collectionAddress,
      tokenId: tokenId,
    }),
  });

  return response?.data?.data?.nfts;
};

export const getTokenMetadata = async (
  metadataURI: string
): Promise<TokenMetaData> => {
  const response = await axios.get(
    `${PINATA_URL}${resolveIPFSToGateway(metadataURI)}`
  );

  return response?.data;
};

export const getLiveAuctions = async (): Promise<Auction[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_LIVE_AUCTION(),
  });

  return response?.data?.data?.auctions;
};

export const getRecentlyClosedAuctions = async (): Promise<Auction[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_RECENTLY_CLOSED,
  });

  return response?.data?.data?.auctions;
};

export const getUpcomingAuctions = async (): Promise<UpcomingAuction[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_UPCOMING_AUCTIONS,
  });

  return response?.data?.data?.auctions;
};

export const getTrendingNFT = async (): Promise<UpcomingAuction[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_TRENDING_NFTS,
  });

  return response?.data?.data?.auctions;
};

export const getHistoricalPackagePurchase = async (
  walletAddress: string
): Promise<PurchasedPackages[]> => {
  const response = await graphQueryApi.post("", {
    query: GET_HISTORICAL_PACKAGES_PURCHASE({
      walletAddress,
    }),
  });

  return response?.data?.data?.packagePurchaseds;
};
