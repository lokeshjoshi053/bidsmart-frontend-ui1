import { ConnectedWallet } from "@privy-io/react-auth";
import { Packages } from "./package";

export enum ONBOARDING_STEPS {
  BIDSMART_DESCRIPTION = "BIDSMART_DESCRIPTION",
  CONNECT_WALLET = "CONNECT_WALLET",
  ENROLLMENT_TYPE = "ENROLLMENT_TYPE",
  PARTICIPANT_PACKAGE = "PARTICIPANT_PACKAGE",
  BUILDER_PACKAGE = "BUILDER_PACKAGE",
  SELECT_PAYMENT = "SELECT_PAYMENT",
  SUCCESS = "SUCCESS",
}

export enum ENROLLMENT_TYPES {
  BUILDER,
  PARTICIPANT,
}

export interface OnboardingDefaultProps {
  handleOnboardingStep: (val: ONBOARDING_STEPS) => void;
}

export interface OnboardingConnectProps extends OnboardingDefaultProps {
  referralCode: string;
  handleReferralCode: (val: string) => void;
  handleReferredByAddress: (val: string) => void;
  referredBy: string;
}

export interface OnboardingEnrollmentProps {
  handleOnboardingStep: (val: ONBOARDING_STEPS) => void;
  enrollmentType: ENROLLMENT_TYPES;
  handleEnrollmentType: (val: ENROLLMENT_TYPES) => void;
}

export interface OnboardingParticipantProps {
  openAcceptTermsModal: () => void;
  handlePackageId: (packageId: string) => void;
  participantPackages: Packages[];
  packageIdSelected: string;
}

export interface OnboardingBuilderProps {
  openAcceptTermsModal: () => void;
  handlePackageId: (packageId: string) => void;
  builderOnboardingPackages: Packages[];
  packageIdSelected: string;
}

export interface OnboardingTermsProps {
  handleRejectTerms: () => void;
  handleAcceptTerms: () => void;
}

export interface OnboardingSelectPaymentProps {
  openModal: (val: ONBOARDING_MODALS) => void;
}

export interface OnboardingCheckoutProps extends OnboardingDefaultProps {
  closeModal: () => void;
  packageId: string;
  packagePrice: string;
  enrollmentType: ENROLLMENT_TYPES;
  referralCode: string;
  usdcBalance: string;
  handlePackagePurchaseSuccess: () => void;
  referredByAddress: string;
}

export interface OnboardingComponents {
  [key: string]: JSX.Element;
}

export interface ListAssetComponents {
  [key: string]: JSX.Element;
}

export enum NFT_MODAL_STATUS {
  CLOSED = 0,
  LIST_NFT = 1,
  CANCEL_AUCTION = 2,
  PLACE_BID = 3,
  CANCEL_BID = 4,
  AUCTION_WINNER = 5,
  AUCTION_LOST = 6,
  FORFEIT = 7,
  AUCTION_CONCLUDED = 8,
}

export interface CustomModalProps {
  open: boolean;
  handleClose: () => void;
  children: React.ReactNode;
  showCloseIcon: boolean;
}

export interface ListAssetProps {
  handleCloseModal: () => void;
  collectionAddress: string;
  tokenId: string;
  tokenName: string;
  listerStatus: boolean;
}

export enum LIST_ASSET_STEPS {
  LIST_ASSET_CONFIRMATION = "LIST_ASSET_CONFIRMATION",
  LIST_ASSET_FORM = "LIST_ASSET_FORM",
  LIST_ASSET_SUCCESS = "LIST_ASSET_SUCCESS",
}

export interface ListAssetStepDefaultProps {
  handleListAssetStep: (val: LIST_ASSET_STEPS, closeModal?: boolean) => void;
  tokenName: string;
}

export interface ListAssetFormProps {
  approveTokenForSale: (price: string, time: string) => void;
  loading: boolean;
}

export interface ListAssetSuccessProps extends ListAssetStepDefaultProps {
  auctionPrice: string;
  auctionStartTime: string;
}

export interface CancelAuctionComponents {
  [key: string]: JSX.Element;
}

export interface CancelAuctionProps {
  handleCloseModal: () => void;
  auctions: Auction[];
  collectionAddress: string;
  tokenId: string;
}

export enum CANCEL_AUCTION_STEPS {
  CANCEL_CONFIRM = "CANCEL_CONFIRM",
  CANCEL_SUCCESS = "CANCEL_SUCCESS",
}

export interface CancelAuctionDefaultProps {
  handleCancelAuctionStep: (
    val: CANCEL_AUCTION_STEPS,
    closeModal?: boolean
  ) => void;
}

export interface CancelAuctionConfirmProps {
  cancelAuction: () => void;
  loading: boolean;
}

export interface PlaceBidProps {
  handleCloseModal: () => void;
  auctions: Auction[];
  purchasedPackages: PurchasedPackages[];
  collectionAddress: string;
  tokenId: string;
}

export enum PLACE_BID_STEPS {
  PLACE_BID_CONFIRM = "PLACE_BID_CONFIRM",
  PLACE_BID_SUCCESS = "PLACE_BID_SUCCESS",
}

export interface PlaceBidComponents {
  [key: string]: JSX.Element;
}

export interface PlaceBidDefaultProps {
  handlePlaceBidStep: (val: PLACE_BID_STEPS, closeModal?: boolean) => void;
}

export interface PlaceBidConfirmProps {
  handlePlaceBid: () => void;
}

export interface CancelBidProps {
  handleCloseModal: () => void;
}

export interface ReadContractData {
  wallets: ConnectedWallet[];
}

export enum ONBOARDING_MODALS {
  CLOSED,
  ONBOARDING_TERMS,
  CHECKOUT,
}

export enum UPGRADE_PACKAGE_MODALS {
  CLOSED,
  CHECKOUT,
}

export enum WITHDRAW_MODALS {
  CLOSED,
  CLAIM_DAILY,
  CLAIM_PERFORMANCE,
}

export enum PROFILE_MODALS {
  CLOSED,
  CLAIM_PERFORMANCE_BONUS,
  MILESTONE,
  FIRST_REFERRAL,
  SECOND_REFERRAL,
  THIRD_REFERRAL,
  MONTHLY_FEES,
}

export interface AuctionBids {
  bidder: string;
  bidsPlaced: string;
  id: string;
  transactionHash: string;
  timestamp: string;
  newPrice: string;
}

export interface Auction {
  auctionId: string;
  createdAt: string;
  currentPrice: string;
  auctionCreator: string;
  nftContract: string;
  tokenId: string;
  endTime: string;
  startTime: string;
  bids: AuctionBids[];
  highestBidder: string;
  isReclaimed: boolean;
  nftDetail: {
    nftCreator: string;
    owner: string;
    metadataURI: string;
  };
}

export interface UpcomingAuction extends Auction {
  nftDetail: {
    nftCreator: string;
    owner: string;
    metadataURI: string;
  };
}

export interface DailyStats {
  bidsMade: string;
  bidsRemaining: string;
  currentDay: string;
  rewardGiven: boolean;
}

export interface SubPackages {
  id: string;
  packageId: string;
  remainingBids: string;
  requiredDailyBids: string;
  dailyStats: DailyStats[];
  packageAmount: string;
  expirationTime: string;
}

export interface PurchasedPackages {
  user: string;
  id: string;
  packageId: string;
  userPurchasedPackageId: string;
  subPackages: SubPackages[];
  currentPerformanceBonus: string;
  currentTotalPackageValue: string;
  monthlyFeesTime: string;
}

export interface AuctionWinnerProps {
  handleCloseModal: () => void;
  auctions: Auction[];
  collectionAddress: string;
  tokenId: string;
}

export interface ClaimBonusProps {
  handleCloseModal: () => void;
  packageId: string;
}

export interface ClaimPerformanceBonusProps {
  handleCloseModal: (val: string) => void;
  currentPerformanceBonus: string;
}

export interface ListAssetFormInitialValues {
  price: string;
  duration: string;
}

export interface CollectionInfo {
  name: string;
  totalSupply: string;
  createdAt: string;
}

export interface TokenInfo {
  id: string;
  metadataURI: string;
  owner: string;
  tokenId: string;
  nftCreator: string;
  collection: CollectionInfo;
}

export interface TokenAttributes {
  trait_type: string;
  value: string;
}

export interface TokenMetaData {
  attributes: TokenAttributes[];
  description: string;
  image: string;
  name: string;
}

export interface GetOwnedNftRequestBody {
  owner: string;
}

export interface OwnedNftCollection {
  id: string;
}

export interface OwnedNfts {
  id: string;
  tokenId: string;
  collection: OwnedNftCollection;
  metadataURI: string;
}

export interface NftsInAuction {
  id: string;
  nftDetail: {
    tokenId: string;
    metadataURI: string;
    collection: {
      id: string;
    };
  };
}

export interface UserProfile {
  name: string;
  username: string;
  email: string;
  bio: string;
  profileImage: string;
  referralCode: string | null;
}

export interface EditProfileValues extends UserProfile {
  profileImageFile: FileList | null;
}

export interface UserPatchRequest {
  name: string;
  username: string;
  email?: string;
  bio: string;
  profileImage?: string;
  walletAddress: string | undefined;
}

export interface PresignedUrlRequest {
  fileName: string;
  fileType: string;
}

export interface CreateReferralCodeBody {
  referralCode: string;
}

export enum ASSET_DROPDOWN {
  DETAILS = "Details",
  DESCRIPTION = "Description",
  PROPERTY = "Properties",
  LISTING = "Listing",
  ITEM_ACTIVITY = "Item Activity",
  MORE_COLLECTION = "More From This Collection",
}

export interface GetRedeemableBonusesRequest {
  currentDay: string;
  packageId: string;
}

export interface RedeemableBonuses {
  amount: string;
  totalAwardedAmount: string;
  redeemed: boolean;
  transactionHash: string;
}

export interface GetReferredUserReq {
  address: string;
}

export interface ReferredUserSecondLevel {
  id: string;
  userType: ENROLLMENT_TYPES;
}

export interface ReferredUser {
  id: string;
  referredCount: number;
  referredUsers: ReferredUserSecondLevel[];
}

export interface AnalyticsReq {
  id: string;
}

export interface AnalyticsResponse {
  totalBidsUsed: string;
  id: string;
  totalTier1BonusEarned: string;
  totalTier2BonusEarned: string;
  totalReferralBonusClaimed: string;
  totalPerformanceBonusClaimed: string;
}

export interface UpgradePackageCheckout {
  closeModal: () => void;
  openSuccessModal: () => void;
  packageId: string;
  packagePrice: string;
  packagesHistory: PurchasedPackages[];
  usdcBalance: string;
  handlePackagePurchaseSuccess: () => void;
}

export interface BuyPackageCheckout {
  closeModal: () => void;
  packageId: string;
  packagePrice: string;
  packagesHistory: PurchasedPackages[];
  usdcBalance: string;
  handlePackagePurchaseSuccess: () => void;
}

export interface GetRefferalBonusReq {
  id: string;
}

export interface GetReferralBonusRes {
  amount: string;
  id: string;
  blockNumber: string;
  lastUpdatedAtTimestamp: string;
  transactionHash: string;
}

export enum WITHDRAW_PROCESS {
  NONE,
  CLAIM_PERFORMANCE,
  CLAIM_REFERRAL,
}

export interface GetUserRegisteredReq {
  id: string;
}

export interface GetUserRegisteredRes {
  userType: ENROLLMENT_TYPES;
  registrationTime: string;
  lastMonthlyFeesPaidTime: string;
  currentPackageLevel: string;
  id: string;
}

export interface AssetHeaderProps {
  name: string;
  totalSupply: string;
  createdAt: string;
  logoURL: string | null | undefined;
}

export enum BID_VALUE {
  NONE,
  SINGLE_BID,
  TEN_BIDS,
  HUNDRED_BIDS,
  DAILY_BIDS,
  SIXTY_BIDS,
}

export interface UsernamePatchRequest {
  username: string;
  walletAddress: string | undefined;
}

export enum LEVEL_UP_MODALS {
  CLOSED,
  CHECKOUT,
  SUCCESS,
}

export enum LEVEL_UP_PACKAGE {
  NOT_LEVEL_UP,
  USING_USDC,
  USING_PERFORMANCE_BONUS,
  USING_REFERRAL,
}

export enum UPGRADE_PACKAGE {
  NOT_LEVEL_UP,
  USING_USDC,
  USING_PERFORMANCE_BONUS,
  USING_REFERRAL,
}

export enum PAY_RESTOCKING_FEE {
  IDLE,
  USING_USDC,
  USING_PERFORMANCE_BONUS,
  USING_REFERRAL,
}

export enum PROFILE_TABS {
  OWNED,
  AUCTIONS,
  PARTICIPATED,
}

export interface GetNftsInAuctionReq {
  auctionCreator: string;
}

export interface GetAuctionsParticipatedReq {
  id: string;
}

interface ParticipatedAuctions {
  id: string;
  isCancelled: boolean;
  isCompleted: boolean;
  nftDetail: {
    tokenId: string;
    collection: {
      id: string;
    };
    metadataURI: string;
  };
  highestBidder: string;
}

export interface GetAuctionsParticipatedRes {
  id: string;
  participatedAuctions: ParticipatedAuctions[];
}

export interface GetNftsInProfileReq {
  address: string;
}

export interface GetNftsInProfileRes {
  userParticipatedAuctions: GetAuctionsParticipatedRes[];
  auctions: NftsInAuction[];
  nfts: OwnedNfts[];
}

export interface Notifications {
  id: string;
  description: string;
  title: string;
  data: {
    tokenId: string;
    contractAddress: string;
    bidPrice: string;
  };
  type: string;
}

export enum REFERRAL_MODAL {
  CLOSED,
  SELECT_PACKAGE,
}

export enum PAY_MONTHLY_FEE {
  IDLE,
  USING_USDC,
  USING_PERFORMANCE_BONUS,
  USING_REFERRAL,
}

export enum PAYEE_MODALS {
  CLOSED,
  ADD_PAYEE,
  CREATE_OFF_RAMP_TX,
}

export const CHAIN_IDS = {
  baseSepolia: 84532,
};

export enum WITHDRAW_TABS {
  WALLET,
  SWAP,
  OFF_RAMP,
}
