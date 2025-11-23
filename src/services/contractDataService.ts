/**
 * Direct Contract Data Service
 * Replaces subgraph queries with direct contract calls
 * Use this temporarily while subgraph is being updated for new contract
 */

import { ethers } from "ethers";
import { USER_MANAGER_ABI } from "@/blockchain/abis/userManager";
import { PurchasedPackages, SubPackages, DailyStats } from "@/types/types";

const USER_MANAGER_ADDRESS = process.env.NEXT_PUBLIC_USER_MANAGER_ADDRESS || "0x526d166cbc3d21D3C3275e52250a40a27ebc9Fc7";
const RPC_URL = "https://base-mainnet.infura.io/v3/da1cd77c6b724b85b68c7058568a9de8";

/**
 * Get UserManager contract instance
 */
function getContract(provider?: ethers.Provider) {
  const prov = provider || new ethers.JsonRpcProvider(RPC_URL);
  return new ethers.Contract(USER_MANAGER_ADDRESS, USER_MANAGER_ABI, prov);
}

/**
 * Get current day from contract
 */
export async function getCurrentDay(user: any, wallets: any[]): Promise<string> {
  const contract = getContract();
  const currentDay = await contract.getCurrentDay();
  return currentDay.toString();
}

/**
 * Fetch purchased packages with all details (replaces subgraph GET_PURCHASED_PACKAGES)
 */
export async function getPurchasedPackages(
  userAddress: string,
  currentDay: string
): Promise<PurchasedPackages[]> {
  if (!userAddress || !currentDay) return [];

  const contract = getContract();
  const currentDayNum = parseInt(currentDay);
  
  try {
    // Get user's package IDs
    const packageIds = await contract.getUserPackageIds(userAddress);
    
    // console.log("packageIds = " , packageIds);
    
    if (packageIds.length === 0) {
      return [];
    }

    // console.log("packageIds 2 = " , packageIds);
    
    // Fetch each package with subpackages and daily stats
    const packages = await Promise.all(
      packageIds.map(async (pkgId : any) => {

        // console.log("pkgid = " , pkgId);
        
        const pkgDetails = await contract.getUserPackageDetails(pkgId);

        // console.log("pkgDetails = " , pkgDetails);
        
        const [referralRewards, performanceBonus] = await contract.getTotalRewards(pkgId);

        // console.log("referralRewards = " , referralRewards);
        // console.log("performanceBonus = " , performanceBonus);
        
        
        // Enrich subpackages with daily stats for current day
        const subPackages: SubPackages[] = await Promise.all(
          pkgDetails.subPackages.map(async (subPkg: any) => {
            // Get package definition for requiredDailyBids
            // console.log("subPkg = " , subPkg);
            
            const pkgDef = await contract.getPackage(subPkg.packageId);

            // console.log("pkgDef = " , pkgDef);
            
            const requiredDailyBids = Number(pkgDef.bidsRequireForPB);
            
            // Fetch current day stats only (for bidding)
            const bidsMade = await contract.getBidsForDay(subPkg.subPackageId, currentDayNum);

            // console.log("bidsMade = " , bidsMade);
            
            const [rewardGiven] = await contract.getDailyPerformanceBonusDetails(pkgId, currentDayNum);

            // console.log("rewardGiven = " , rewardGiven);
            
            
            const bidsMadeNum = Number(bidsMade);
            // console.log("bidsMadeNum = " , bidsMadeNum);
            
            const bidsRemaining = Math.max(0, requiredDailyBids - bidsMadeNum);

            // console.log("bidsRemaining = " , bidsRemaining);
            
            
            const dailyStats: DailyStats[] = bidsMadeNum > 0 ? [{
              bidsMade: bidsMade.toString(),
              bidsRemaining: bidsRemaining.toString(),
              currentDay: currentDay,
              rewardGiven
            }] : [];

            // console.log("dailyStats = " , dailyStats);
            
            return {
              id: subPkg.subPackageId.toString(),
              packageId: subPkg.packageId.toString(),
              remainingBids: subPkg.remainingBids.toString(),
              requiredDailyBids: requiredDailyBids.toString(),
              dailyStats,
              packageAmount: subPkg.packageAmount.toString(),
              expirationTime: subPkg.expirationTime.toString()
            };
          })
        );
        
        return {
          user: pkgDetails.userAddress,
          id: pkgDetails.userPackageId.toString(),
          userPurchasedPackageId: pkgDetails.userPackageId.toString(),
          currentPerformanceBonus: performanceBonus.toString(),
          currentReferralBonus: referralRewards.toString(),
          currentTotalPackageValue: pkgDetails.currentTotalPackageValue.toString(),
          monthlyFeesTime: pkgDetails.monthlyFeesTime.toString(),
          subPackages
        };
      })
    );
    
    return packages;
  } catch (error) {
    console.error("Error fetching packages from contract:", error);
    return [];
  }
}

/**
 * Get redeemable bonuses for a specific package
 */
export async function getRedeemableBonuses(params: {
  currentDay: string;
  packageId: string;
}): Promise<{ day: string; amount: string }[]> {
  if (!params.currentDay || !params.packageId) return [];
  
  const contract = getContract();
  const currentDayNum = parseInt(params.currentDay);
  const redeemables = [];
  
  // Check last 30 days for redeemable rewards
  for (let day = Math.max(0, currentDayNum - 30); day <= currentDayNum; day++) {
    try {
      const [earned, bonusAmount] = await contract.getDailyPerformanceBonusDetails(
        params.packageId,
        day
      );
      
      if (Number(bonusAmount) > 0) {
        redeemables.push({
          day: day.toString(),
          amount: bonusAmount.toString()
        });
      }
    } catch (error) {
      // Day doesn't exist, skip
    }
  }
  
  return redeemables;
}

/**
 * Get user registration details
 */
export async function getUserRegistration(userAddress: string) {
  const contract = getContract();
  
  try {
    const reg = await contract.getUserRegistrationDetails(userAddress);
    return {
      registrationTime: reg.registrationTime.toString(),
      currentPackageLevel: reg.currentPackageLevel.toString(),
      userType: reg.userType // 0 = Participant, 1 = Builder
    };
  } catch (error) {
    console.error("Error fetching user registration:", error);
    return null;
  }
}

/**
 * Get user's total rewards across all packages
 */
export async function getUserTotalRewards(userAddress: string) {
  const contract = getContract();
  
  try {
    const packageIds = await contract.getUserPackageIds(userAddress);
    
    let totalPerformance = BigInt(0);
    let totalReferral = BigInt(0);
    
    for (const pkgId of packageIds) {
      const [referral, performance] = await contract.getTotalRewards(pkgId);
      totalPerformance += performance;
      totalReferral += referral;
    }
    
    return {
      totalPerformanceBonus: totalPerformance.toString(),
      totalReferralRewards: totalReferral.toString()
    };
  } catch (error) {
    console.error("Error fetching total rewards:", error);
    return {
      totalPerformanceBonus: "0",
      totalReferralRewards: "0"
    };
  }
}

/**
 * Get package status (probation, overdue, etc.)
 */
export async function getPackageStatus(userPackageId: string) {
  const contract = getContract();
  
  try {
    const [inProbation, forfeited] = await contract.getUserPackageStatus(userPackageId);
    const daysOverdue = await contract.getOverdueDays(userPackageId);
    const [feesAmount, monthsPassed] = await contract.getMonthlyFees(userPackageId);
    
    return {
      inProbation,
      forfeited, // Always false in new contract
      daysOverdue: Number(daysOverdue),
      feesAmount: feesAmount.toString(),
      monthsPassed: Number(monthsPassed),
      canReactivate: true // Always true in new contract
    };
  } catch (error) {
    console.error("Error fetching package status:", error);
    return null;
  }
}

/**
 * Get referral bonus info
 */
export async function getReferralBonus(params: { id: string }) {
  const contract = getContract();
  
  try {
    const [receiverPkgId, amount] = await contract.getReferralRecieverPackageAndReferralRewards(params.id);
    
    return {
      receiverPackageId: receiverPkgId.toString(),
      claimableAmount: amount.toString()
    };
  } catch (error) {
    console.error("Error fetching referral bonus:", error);
    return {
      receiverPackageId: "0",
      claimableAmount: "0"
    };
  }
}

/**
 * Get total bids done (calculate from daily stats)
 */
export async function getTotalBidsDone(params: { id: string }) {
  const contract = getContract();
  
  try {
    const packageIds = await contract.getUserPackageIds(params.id);
    const currentDay = Number(await contract.getCurrentDay());
    
    let totalBids = 0;
    
    for (const pkgId of packageIds) {
      const pkgDetails = await contract.getUserPackageDetails(pkgId);
      
      // Sum bids from all subpackages
      for (const subPkg of pkgDetails.subPackages) {
        // Get total bids used (original bids - remaining)
        const packageDef = await contract.getPackage(subPkg.packageId);
        const originalBids = Number(packageDef.bids);
        const remainingBids = Number(subPkg.remainingBids);
        const bidsUsed = originalBids - remainingBids;
        
        totalBids += bidsUsed;
      }
    }
    
    return {
      totalBids: totalBids.toString(),
      lastUpdated: Date.now()
    };
  } catch (error) {
    console.error("Error calculating total bids:", error);
    return {
      totalBids: "0",
      lastUpdated: Date.now()
    };
  }
}

/**
 * Batch fetch to optimize multiple contract calls
 */
export async function batchFetchPackageData(
  userAddress: string,
  currentDay: number,
  provider?: ethers.Provider
) {
  const contract = getContract(provider);
  
  try {
    // Fetch all in parallel
    const [
      packageIds,
      registration,
      [receiverPkgId, referralAmount]
    ] = await Promise.all([
      contract.getUserPackageIds(userAddress),
      contract.getUserRegistrationDetails(userAddress),
      contract.getReferralRecieverPackageAndReferralRewards(userAddress)
    ]);
    
    // Then fetch package details
    const packages = await getPurchasedPackages(userAddress, currentDay.toString());
    
    return {
      packages,
      registration: {
        registrationTime: registration.registrationTime.toString(),
        currentPackageLevel: registration.currentPackageLevel.toString(),
        userType: registration.userType
      },
      referral: {
        receiverPackageId: receiverPkgId.toString(),
        claimableAmount: referralAmount.toString()
      }
    };
  } catch (error) {
    console.error("Error in batch fetch:", error);
    throw error;
  }
}

/**
 * Helper: Check if user can bid (for daily bids feature)
 */
export async function checkCanBidToday(
  userPackageId: string,
  currentDay: number
): Promise<{ canBid: boolean; availableDailyBids: number }> {
  const contract = getContract();
  
  try {
    const pkgDetails = await contract.getUserPackageDetails(userPackageId);
    let totalAvailableDailyBids = 0;
    
    for (const subPkg of pkgDetails.subPackages) {
      // Check if expired
      if (Number(subPkg.expirationTime) <= Math.floor(Date.now() / 1000)) {
        continue; // Skip expired
      }
      
      // Get package definition
      const pkgDef = await contract.getPackage(subPkg.packageId);
      const requiredDailyBids = Number(pkgDef.bidsRequireForPB);
      
      // Get bids already made today
      const bidsMade = await contract.getBidsForDay(subPkg.subPackageId, currentDay);
      const bidsMadeNum = Number(bidsMade);
      
      // Calculate remaining for today
      const dailyRemaining = Math.max(0, requiredDailyBids - bidsMadeNum);
      const actualRemaining = Math.min(dailyRemaining, Number(subPkg.remainingBids));
      
      totalAvailableDailyBids += actualRemaining;
    }
    
    return {
      canBid: totalAvailableDailyBids > 0,
      availableDailyBids: totalAvailableDailyBids
    };
  } catch (error) {
    console.error("Error checking bid availability:", error);
    return { canBid: false, availableDailyBids: 0 };
  }
}

