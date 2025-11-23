// Temporarily disabled - using direct contract calls instead
export const SUBGRAPH_URL = process.env.NEXT_PUBLIC_SUBGRAPH_URL || "";
export const SUBGRAPH_API_KEY = process.env.NEXT_PUBLIC_SUBGRAPH_API_KEY || "";
export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL!;
export const PINATA_URL = process.env.NEXT_PUBLIC_PINATA_URL!;

export const USDC_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_USDC_ADDRESS!;
export const PENNY_AUCTIONC_CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_PENNY_AUCTION_ADDRESS!;
export const USER_MANAGER_CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_USER_MANAGER_ADDRESS!;
export const REFERRAL_SYSTEM_CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_REFERRAL_SYSTEM!;
export const BASE_1INCH_CONTRACT = process.env.NEXT_PUBLIC_BASE_1INCH_CONTRACT!;
export const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || "https://mainnet.base.org";

export const SUPPORTED_FORMATS = [
  "image/jpg",
  "image/jpeg",
  "image/gif",
  "image/png",
];

export const NULL_ADDRESS = "0x0000000000000000000000000000000000000000";

export const SWAP_URL = process.env.NEXT_PUBLIC_SWAP_URL!;
export const SWAP_API_KEY = process.env.NEXT_PUBLIC_SWAP_API_KEY!;
export const SWAP_CLIENT_ID = process.env.NEXT_PUBLIC_SWAP_CLIENT_ID!;

export const PRIVY_APP_ID = process.env.NEXT_PUBLIC_PRIVY_APP_ID!;
export const MOONPAY_API_KEY = process.env.NEXT_PUBLIC_MOONPAY_API_KEY!;

export const BASE_CHAIN_ID = parseInt(
  process.env.NEXT_PUBLIC_BASE_CHAIN_ID || "84532"
);

export const BASE_EXPLORER_URL =
  process.env.NEXT_PUBLIC_BASE_EXPLORER_URL || "https://sepolia.basescan.org";

export const ENV_TYPE = process.env.NEXT_PUBLIC_ENV_TYPE || "testnet";
