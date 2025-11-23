import {
  AuctionBody,
  HistoricalPackagePurchaseReq,
  MoreFromCollectionReq,
  PurchasePackageRequest,
  TokenRequestBody,
} from "@/types/package";
import { getCurrentTimeInEpoch } from "./helpers";
import {
  AnalyticsReq,
  GetAuctionsParticipatedReq,
  GetNftsInAuctionReq,
  GetNftsInProfileReq,
  GetOwnedNftRequestBody,
  GetRedeemableBonusesRequest,
  GetReferredUserReq,
  GetRefferalBonusReq,
  GetUserRegisteredReq,
} from "@/types/types";
import { getValues } from "./constant";

export const GET_PARTICIPANT_ONBOARDING_PACKAGES = `
    query GetPackages {
        packages(
            where: {
                userType: 1,
                packagePrice_gte: ${
                  getValues().PARTICIPANT_PACKAGE_START_PRICE
                }, 
                packagePrice_lte: ${getValues().PARTICIPANT_PACKAGE_END_PRICE}
            }
            ,orderBy: packagePrice
        ) {
            active
            id
            packagePrice
            transactionHash
            packageId
        }
    }
`;

export const GET_BUILDER_ONBOARDING_PACKAGES = `
    query GetPackages {
        packages(
            where: {userType: 0, packagePrice_gte: ${
              getValues().BUILDER_PACKAGE_START_PRICE
            }, packagePrice_lte: ${
  getValues().BUILDER_PACKAGE_END_PRICE
}},orderBy: packagePrice
        ) {
            active
            id
            packagePrice
            transactionHash
            packageId
        }
    }
`;

export const GET_ALL_PARTICIPANT_PACKAGES = `
    query GetPackages {
        packages(
            where: {
                userType: 1,
            },
            orderBy: packagePrice
        ) {
            active
            id
            packagePrice
            transactionHash
            packageId
        }
    }
`;

export const GET_ALL_BUILDER_PACKAGES = `
    query GetPackages {
        packages(
            where: {userType: 0},orderBy: packagePrice
        ) {
            active
            id
            packagePrice
            transactionHash
            packageId
        }
    }
`;

export const GET_AUCTION = (auction: AuctionBody) => `
    query GetAuction {
        auctions(
            where: {nftContract: "${auction.collectionAddress}", tokenId: "${auction.tokenId}", isCancelled: false,isCompleted: false}
        ) {
            auctionId
            createdAt
            currentPrice
            isCancelled
            auctionCreator
            endTime
            startTime
            isReclaimed
            bids(orderBy: timestamp, orderDirection: desc, first: 10) {
                bidder
                bidsPlaced
                id
                transactionHash
                timestamp
                newPrice
            }
            highestBidder
        }
    }
`;

export const GET_PURCHASED_PACKAGES = (req: PurchasePackageRequest) => `
    query GetPurchasedPackages {
        packagePurchaseds(orderBy: createdAtTimeStamp,orderDirection: asc,where: {user: "${
          req.walletAddress
        }"}) {
            user
            id
            currentPerformanceBonus
            userPurchasedPackageId
            currentTotalPackageValue
            monthlyFeesTime
            subPackages(orderBy: createdAtTimeStamp, orderDirection: asc, where: {
                expirationTime_gt: "${getCurrentTimeInEpoch()}"
            }) {
                id
                packageAmount
                packageId
                remainingBids
                requiredDailyBids
                expirationTime
                dailyStats(where: {currentDay: "${req.currentDay}"}) {
                    bidsMade
                    bidsRemaining
                    currentDay
                    rewardGiven
                }
            }
        }
    }
`;

export const GET_ALL_PURCHASED_PACKAGES = (req: PurchasePackageRequest) => `
    query GetPurchasedPackages {
        packagePurchaseds(orderBy: createdAtTimeStamp,orderDirection: asc,where: {user: "${req.walletAddress}"}) {
            user
            id
            currentPerformanceBonus
            userPurchasedPackageId
            currentTotalPackageValue
            monthlyFeesTime
            subPackages(first: 1000, orderBy: createdAtTimeStamp, orderDirection: asc) {
                id
                packageAmount
                packageId
                remainingBids
                requiredDailyBids
                expirationTime
                dailyStats(where: {currentDay: "${req.currentDay}"}) {
                    bidsMade
                    bidsRemaining
                    currentDay
                    rewardGiven
                }
            }
        }
    }
`;

export const GET_TOKEN_INFO = (tokenRequest: TokenRequestBody) => `
    query TokenInfo {
        nfts (where: {
            collection: "${tokenRequest.collectionAddress}",
            tokenId: "${tokenRequest.tokenId}"
        }) {
            id
            owner
            tokenId
            metadataURI
            nftCreator
            collection {
                name
                totalSupply
                createdAt
            }
        }
    }
`;

export const GET_LIVE_AUCTION = () => `
    query GetAuction {
        auctions(
            where: {
                isCancelled: false,
                startTime_lte:${getCurrentTimeInEpoch()}, 
                endTime_gte:${getCurrentTimeInEpoch()}
            }
        ){
            auctionId
            createdAt
            currentPrice
            isCancelled
            auctionCreator
            nftContract
            tokenId
            endTime
            startTime
            nftDetail {
                metadataURI
                nftCreator
                owner
            }
        }
    }
`;

export const GET_RECENTLY_CLOSED = `
    query GetAuction {
        auctions(
            where: {
                endTime_lt: ${getCurrentTimeInEpoch()}
            }
        ){
            auctionId
            createdAt
            currentPrice
            isCancelled
            auctionCreator
            nftContract
            tokenId
            endTime
            startTime
            nftDetail {
                metadataURI
                nftCreator
                owner
            }
        }
    }
`;

export const GET_UPCOMING_AUCTIONS = `
    query GetAuction {
        auctions(
            where: {
                startTime_gt: ${getCurrentTimeInEpoch()}
                isCancelled: false
            }
        ){
            auctionId
            createdAt
            currentPrice
            isCancelled
            auctionCreator
            nftContract
            tokenId
            endTime
            startTime
            nftDetail {
                nftCreator
                owner
                metadataURI
            }
        }
    }
`;

export const GET_TRENDING_NFTS = `
    query GetAuction {
        auctions(
            where: {
                startTime_lte:${getCurrentTimeInEpoch()}, 
                endTime_gte:${getCurrentTimeInEpoch()}
                isCancelled: false
            },
            orderBy: bidsCount
            orderDirection: desc
            first: 1
        ){
            auctionId
            createdAt
            currentPrice
            isCancelled
            auctionCreator
            nftContract
            tokenId
            endTime
            startTime
            bidsCount
            nftDetail {
                nftCreator
                owner
                metadataURI
            }
        }
    }
`;

export const GET_OWNED_NFTS = (req: GetOwnedNftRequestBody) => `
    query MyQuery {
        nfts(where: {owner: "${req.owner}"}) {
            id
            tokenId
            collection {
                id
            }
            metadataURI
        }
    }
`;

export const GET_REDEEMABLE_BONUSES = (req: GetRedeemableBonusesRequest) => `
    query MyQuery {
        redeemableBonuses(where:{rewardedDay:${req.currentDay},userPurchasedPackage_:{id:${req.packageId}}}){
            id
            userPurchasedPackage{
                id
                user
            }
            amount
            totalAwardedAmount
            redeemed
            rewardedDay
            transactionHash
        }
    }
`;

export const GET_REFERRED_USERS = (req: GetReferredUserReq) => `
    query MyQuery {
        referrers(where: {id:"${req.address}"}) {
            id
            referredCount
            referredUsers {
                id
                userType
            }
        }
    }
`;

export const MORE_FROM_COLLECTION = (tokenRequest: MoreFromCollectionReq) => `
    query TokenInfo {
        nfts (first: 20,where: {
            collection: "${tokenRequest.collectionAddress}",
        }) {
            id
            owner
            tokenId
            metadataURI
            nftCreator
        }
    }
`;

export const GET_TOTAL_BIDS_DONE = (req: AnalyticsReq) => `
    query MyQuery {
        userGlobalAnalytics_collection(
            where: {id: "${req.id}"}
        ) {
            totalBidsUsed
            id
            totalTier1BonusEarned
            totalTier2BonusEarned
            totalReferralBonusClaimed
            totalPerformanceBonusClaimed
        }
    }
`;

export const GET_HISTORICAL_PACKAGES_PURCHASE = (
  req: HistoricalPackagePurchaseReq
) => `
    query GetPurchasedPackages {
        packagePurchaseds(orderBy: createdAtTimeStamp,orderDirection: asc,where: {user: "${req.walletAddress}"}) {
            user
            id
            currentPerformanceBonus
            userPurchasedPackageId
            subPackages {
                id
                packageAmount
                packageId
                remainingBids
                requiredDailyBids
                expirationTime
            }
        }
    }
`;

export const GET_REFERRAL_BONUSES = (req: GetRefferalBonusReq) => `
    query MyQuery {
        referralBonuses(where: {id: "${req.id}"}) {
            amount
            id
            blockNumber
            lastUpdatedAtTimestamp
            transactionHash
        }
    }
`;

export const GET_USER_REGISTERED = (req: GetUserRegisteredReq) => `
    query UserRegistereds {
        userRegistereds(where: {id: "${req.id}"}) {
            userType
            registrationTime
            lastMonthlyFeesPaidTime
            currentPackageLevel
            id
        }
    }
`;

export const GET_NFTS_IN_AUCTIONS = (req: GetNftsInAuctionReq) => `
    query MyQuery {
        auctions(
            where: {auctionCreator: "${req.auctionCreator}", isCompleted: false, isCancelled: false, nftClaimed: false}
        ) {
            id
            nftDetail {
                tokenId
                collection {
                    id
                }
                metadataURI
            }
        }
    }
`;

export const GET_AUCTIONS_PARTICIPATED = (req: GetAuctionsParticipatedReq) => `
    query MyQuery {
        userParticipatedAuctions(
            where: {id: "${req.id}"}
        ) {
            id
            participatedAuctions(where: {isCompleted: false, isCancelled: false}) {
                id
                isCancelled
                isCompleted
                nftDetail {
                    tokenId
                    collection {
                        id    
                    }
                    metadataURI
                }
            }
        }
    }
`;

export const GET_NFTS_IN_PROFILE = (req: GetNftsInProfileReq) => `
    query MyQuery {
        userParticipatedAuctions(
            where: {id: "${req.address}"}
        ) {
            id
            participatedAuctions(where: {isCompleted: false, isCancelled: false}) {
                id
                isCancelled
                isCompleted
                nftDetail {
                    tokenId
                    collection {
                        id    
                    }
                    metadataURI
                }
                highestBidder
            }
        }

        auctions(
            where: {auctionCreator: "${req.address}", isCompleted: false, isCancelled: false, nftClaimed: false}
        ) {
            id
            nftDetail {
                tokenId
                collection {
                    id
                }
                metadataURI
            }
        }

        nfts(where: {owner: "${req.address}"}) {
            id
            tokenId
            collection {
                id
            }
            metadataURI
        }
    }
`;
