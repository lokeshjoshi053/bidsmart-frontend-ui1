import { ethers } from "ethers";
import { ERC20_ABI } from "./abis/erc20";
import { USER_MANAGER_ABI } from "./abis/userManager";
import { ERC721_ABI } from "./abis/erc721";
import { PENNY_AUCTION_ABI } from "./abis/pennyAuction";
import {
  USDC_CONTRACT_ADDRESS,
  PENNY_AUCTIONC_CONTRACT_ADDRESS,
  USER_MANAGER_CONTRACT_ADDRESS,
  REFERRAL_SYSTEM_CONTRACT_ADDRESS,
} from "@/config";
import { REFERRAL_MANAGER_ABI } from "./abis/referralManager";

export const getUsdcReadContract = (provider: any) => {
  return new ethers.Contract(USDC_CONTRACT_ADDRESS, ERC20_ABI, provider);
};

export const getUsdcWriteContract = (signer: any) => {
  return new ethers.Contract(USDC_CONTRACT_ADDRESS, ERC20_ABI, signer);
};

export const getUserManagerReadContract = (provider: any) => {
  return new ethers.Contract(
    USER_MANAGER_CONTRACT_ADDRESS,
    USER_MANAGER_ABI,
    provider
  );
};

export const getUserManagerWriteContract = (signer: any) => {
  return new ethers.Contract(
    USER_MANAGER_CONTRACT_ADDRESS,
    USER_MANAGER_ABI,
    signer
  );
};

export const getErc721WriteContract = (
  signer: any,
  collectionAddress: string
) => {
  return new ethers.Contract(collectionAddress, ERC721_ABI, signer);
};

export const getErc721ReadContract = (
  signer: any,
  collectionAddress: string
) => {
  return new ethers.Contract(collectionAddress, ERC721_ABI, signer);
};

export const getPennyAuctionReadContract = (provider: any) => {
  return new ethers.Contract(
    PENNY_AUCTIONC_CONTRACT_ADDRESS,
    PENNY_AUCTION_ABI,
    provider
  );
};

export const getPennyAuctionWriteContract = (signer: any) => {
  return new ethers.Contract(
    PENNY_AUCTIONC_CONTRACT_ADDRESS,
    PENNY_AUCTION_ABI,
    signer
  );
};

export const getReferralManagerReadContract = (provider: any) => {
  return new ethers.Contract(
    REFERRAL_SYSTEM_CONTRACT_ADDRESS,
    REFERRAL_MANAGER_ABI,
    provider
  );
};
