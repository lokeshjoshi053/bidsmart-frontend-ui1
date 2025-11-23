export interface Packages {
  active: boolean;
  id: string;
  packageId: string;
  packagePrice: string;
  transactionHash: string;
}

export interface GetPackagesResponse {
  data: {
    packages: Packages[];
  };
}

export interface PackagesBody {
  variables: any;
}

export interface AuctionBody {
  collectionAddress: string;
  tokenId: string;
}

export interface PurchasePackageRequest {
  walletAddress: string;
  currentDay: string;
}

export interface TokenRequestBody {
  collectionAddress: string;
  tokenId: string;
}

export interface MoreFromCollectionReq {
  collectionAddress: string;
}

export interface MoreFromCollectionType {
  id: string;
  owner: string;
  tokenId: string;
  metadataURI: string;
  nftCreator: string;
}

export interface HistoricalPackagePurchaseReq {
  walletAddress: string;
}
