import { ethers } from "ethers";
import { getUserManagerReadContract } from "@/blockchain/contracts";
import { getCurrentTimeInEpoch } from "./helpers";

// Import React hooks
import { useState, useEffect, useCallback } from "react";
/**
 * Fetch subpackages for any user
 * Supports betaRelaxed mode from environment variable
 */
export async function fetchUserSubPackages(userAddress: string) {
  try {
    // console.log(`🔍 Fetching subpackages for user: ${userAddress}`);
    
    // Connect to Base network
    const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");
    
    // Create UserManager contract instance
    const userManager = getUserManagerReadContract(provider);
    
    // Step 1: Get user's package IDs
    // console.log("📦 Getting user package IDs...");
    const userPackageIds = await userManager.getUserPackageIds(userAddress);
    // console.log("Package IDs:", userPackageIds.map((id : any) => id.toString()));
    
    if (userPackageIds.length === 0) {
      // console.log("❌ No packages found for this user");
      return {
        userAddress,
        packages: [],
        totalSubPackages: 0,
        activeSubPackages: 0,
        bestSubPackage: null
      };
    }
    
    // Step 2: Get details for each package
    // console.log("📋 Getting package details...");
    const packages = [];
    
    for (const packageId of userPackageIds) {
      try {
        const packageDetails = await userManager.getUserPackageDetails(packageId);
        
        // console.log(`Package ID ${packageId.toString()} details:`, {
        //   userAddress: packageDetails.userAddress,
        //   userPackageId: packageDetails.userPackageId.toString(),
        //   currentTotalPackageValue: packageDetails.currentTotalPackageValue.toString(),
        //   monthlyFeesTime: packageDetails.monthlyFeesTime.toString(),
        //   subPackagesCount: packageDetails.subPackages.length
        // });
        
        // Process subpackages with betaRelaxed consideration
        const processedSubPackages = packageDetails.subPackages.map((subPkg : any, index : any) => {
          const isExpired = Number(subPkg.expirationTime) <= Number(getCurrentTimeInEpoch());
          const remainingBids = Number(subPkg.remainingBids);
          
          // In betaRelaxed mode, even expired packages can be used for bidding
          const isActive = !isExpired && remainingBids > 0;
          
          return {
            index,
            packageId: subPkg.packageId.toString(),
            subPackageId: subPkg.subPackageId.toString(),
            packageAmount: subPkg.packageAmount.toString(),
            remainingBids: remainingBids,
            purchasedTime: subPkg.purchasedTime.toString(),
            expirationTime: subPkg.expirationTime.toString(),
            expiredMarked: subPkg.expiredMarked,
            isExpired,
            isActive
          };
        });
        
        packages.push({
          userPackageId: packageDetails.userPackageId.toString(),
          currentTotalPackageValue: packageDetails.currentTotalPackageValue.toString(),
          monthlyFeesTime: packageDetails.monthlyFeesTime.toString(),
          subPackages: processedSubPackages,
          activeSubPackages: processedSubPackages.filter((sp : any) => sp.isActive),
          totalSubPackages: processedSubPackages.length
        });
        
      } catch (packageError) {
        console.error(`Error fetching package ${packageId}:`, packageError);
      }
    }
    
    // Step 3: Calculate totals
    const totalSubPackages = packages.reduce((sum, pkg) => sum + pkg.totalSubPackages, 0);
    const activeSubPackages = packages.reduce((sum, pkg) => sum + pkg.activeSubPackages.length, 0);
    
    // Step 4: Find best subpackage for bidding
    const allActiveSubPackages = packages.flatMap(pkg => pkg.activeSubPackages);
    const bestSubPackage = allActiveSubPackages
      .sort((a, b) => b.remainingBids - a.remainingBids)[0];
    
    const result = {
      userAddress,
      packages,
      totalSubPackages,
      activeSubPackages,
      bestSubPackage,
      summary: {
        totalPackages: packages.length,
        totalSubPackages,
        activeSubPackages,
        bestSubPackageIndex: bestSubPackage?.index,
        bestSubPackageRemainingBids: bestSubPackage?.remainingBids || 0,
      }
    };
    
    // console.log("=== SUBPACKAGE FETCH RESULTS ===");
    // console.log("User Address:", result.userAddress);
    // console.log("Total Packages:", result.summary.totalPackages);
    // console.log("Total SubPackages:", result.summary.totalSubPackages);
    // console.log("Active SubPackages:", result.summary.activeSubPackages);
    // console.log("Best SubPackage Index:", result.summary.bestSubPackageIndex);
    // console.log("Best SubPackage Remaining Bids:", result.summary.bestSubPackageRemainingBids);
    
    return result;
    
  } catch (error) {
    console.error("Error fetching user subpackages:", error);
    throw error;
  }
}

/**
 * Get optimal subpackage index for bidding for any user
 * Supports betaRelaxed mode
 */
export async function getSubPackageIndexForBidding(userAddress: string) {
  try {
    const result = await fetchUserSubPackages(userAddress);
    
    if (!result.bestSubPackage) {
      throw new Error("No subpackages with remaining bids found for bidding");
    }
    
    return {
      subPackageIndex: result.bestSubPackage.index,
      remainingBids: result.bestSubPackage.remainingBids,
      userPackageId: result.packages[0]?.userPackageId,
      packageId: result.bestSubPackage.packageId,
    };
    
  } catch (error) {
    console.error("Error getting subpackage index:", error);
    throw error;
  }
}

/**
 * Get latest active SubPackage index for a specific package
 * Queries the contract directly to get the most recent active SubPackage
 */
export async function getLatestActiveSubPackageIndex(
  userPackageId: number
): Promise<number | null> {
  try {
    console.log(`🔍 Fetching latest active SubPackage for package ID: ${userPackageId}`);
    
    // Connect to Base network
    const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");
    
    // Create UserManager contract instance
    const userManager = getUserManagerReadContract(provider);
    
    // Get package details directly from contract
    const packageDetails = await userManager.getUserPackageDetails(userPackageId);
    
    if (!packageDetails || !packageDetails.subPackages || packageDetails.subPackages.length === 0) {
      console.warn(`No SubPackages found for package ID ${userPackageId}`);
      return null;
    }
    
    const currentTime = Math.floor(Date.now() / 1000);
    
    // CRITICAL: The contract's updateBids() function checks if the LATEST SubPackage
    // (at index subPackages.length - 1) is expired. If it is, the transaction will revert.
    const latestSubPackageIndex = packageDetails.subPackages.length - 1;
    const latestSubPackage = packageDetails.subPackages[latestSubPackageIndex];
    const latestIsExpired = Number(latestSubPackage.expirationTime) < currentTime;
    
    if (latestIsExpired) {
      console.error(
        `❌ CRITICAL: Latest SubPackage [${latestSubPackageIndex}] is EXPIRED (expires: ${latestSubPackage.expirationTime}). ` +
        `The contract's updateBids() will revert. Please remove expired SubPackages or purchase a new one.`
      );
      // Still try to find an active one, but warn that transaction will likely fail
    } else {
      console.log(
        `✅ Latest SubPackage [${latestSubPackageIndex}] is ACTIVE (expires: ${latestSubPackage.expirationTime})`
      );
    }
    
    // Iterate through SubPackages from newest to oldest (highest index to lowest)
    // SubPackages are ordered by index, with higher indices being newer
    // Take the first active one we find (which will be the newest active one)
    for (let i = packageDetails.subPackages.length - 1; i >= 0; i--) {
      const subPackage = packageDetails.subPackages[i];
      const expirationTime = Number(subPackage.expirationTime);
      const remainingBids = Number(subPackage.remainingBids);
      const isExpired = expirationTime < currentTime;
      
      console.log(
        `SubPackage[${i}]: expirationTime=${expirationTime} (${new Date(expirationTime * 1000).toISOString()}), ` +
        `currentTime=${currentTime} (${new Date(currentTime * 1000).toISOString()}), ` +
        `isExpired=${isExpired}, remainingBids=${remainingBids}`
      );
      
      // Check if this SubPackage is active (not expired and has remaining bids)
      if (!isExpired && remainingBids > 0) {
        console.log(`✅ Latest active SubPackage index: [${i}] (expires: ${expirationTime})`);
        return i;
      }
    }
    
    console.warn(`❌ No active SubPackages found for package ID ${userPackageId}`);
    return null;
  } catch (error) {
    console.error("Error fetching latest active SubPackage index:", error);
    return null;
  }
}

/**
 * Validate SubPackage index - check if it's expired or invalid
 */
export async function validateSubPackageIndex(
  userPackageId: number,
  subPackageIndex: number
): Promise<boolean> {
  try {
    console.log(`🔍 Validating SubPackage[${subPackageIndex}] for package ID: ${userPackageId}`);
    
    // Connect to Base network
    const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");
    
    // Create UserManager contract instance
    const userManager = getUserManagerReadContract(provider);
    
    // Get package details directly from contract
    const packageDetails = await userManager.getUserPackageDetails(userPackageId);
    
    if (!packageDetails || !packageDetails.subPackages || subPackageIndex >= packageDetails.subPackages.length) {
      console.warn(`❌ Invalid SubPackage index ${subPackageIndex} for package ID ${userPackageId}`);
      return false;
    }
    
    const subPackage = packageDetails.subPackages[subPackageIndex];
    const expirationTime = Number(subPackage.expirationTime);
    const remainingBids = Number(subPackage.remainingBids);
    const currentTime = Math.floor(Date.now() / 1000);
    
    const isExpired = expirationTime < currentTime;
    const hasRemainingBids = remainingBids > 0;
    
    console.log(
      `Validating SubPackage[${subPackageIndex}]: expirationTime=${expirationTime} (${new Date(expirationTime * 1000).toISOString()}), ` +
      `currentTime=${currentTime} (${new Date(currentTime * 1000).toISOString()}), ` +
      `isExpired=${isExpired}, remainingBids=${remainingBids}`
    );
    
    // SubPackage is valid if it's not expired and has remaining bids
    const isValid = !isExpired && hasRemainingBids;
    console.log(`SubPackage[${subPackageIndex}] validation: ${isValid ? "✅ VALID" : "❌ INVALID"}`);
    return isValid;
  } catch (error) {
    console.error("Error validating SubPackage index:", error);
    return false;
  }
}

/**
 * Resolve SubPackage index - validate provided index or fetch latest active
 * This ensures we always use a valid, active SubPackage for bidding
 */
export async function resolveSubPackageIndex(
  userPackageId: number,
  providedSubPackageIndex: number[] | number | null | undefined
): Promise<number> {
  console.log("=== RESOLVE SUBPACKAGE INDEX ===");
  console.log("User Package ID:", userPackageId);
  console.log("Provided SubPackage Index:", providedSubPackageIndex);
  
  // Extract first index from array if provided
  let subPackageIndex: number | null = null;
  if (Array.isArray(providedSubPackageIndex) && providedSubPackageIndex.length > 0) {
    subPackageIndex = providedSubPackageIndex[0];
  } else if (typeof providedSubPackageIndex === 'number') {
    subPackageIndex = providedSubPackageIndex;
  }
  
  // If a SubPackage index was provided, validate it
  if (subPackageIndex !== null && subPackageIndex !== undefined) {
    const isValid = await validateSubPackageIndex(userPackageId, subPackageIndex);
    if (isValid) {
      console.log(`✅ Using provided SubPackage index [${subPackageIndex}] - validated as active`);
      console.log("=== END RESOLVE SUBPACKAGE INDEX ===\n");
      return subPackageIndex;
    } else {
      console.warn(
        `⚠️ Provided SubPackage index [${subPackageIndex}] is expired or invalid. ` +
        `Fetching latest active SubPackage...`
      );
    }
  } else {
    console.log("No SubPackage index provided. Fetching latest active SubPackage...");
  }
  
  // Fetch latest active SubPackage index
  const latestActiveIndex = await getLatestActiveSubPackageIndex(userPackageId);
  
  if (latestActiveIndex === null) {
    throw new Error(
      "No active SubPackage found for bidding. Please ensure you have an active SubPackage with remaining bids."
    );
  }
  
  console.log(`✅ Using latest active SubPackage index [${latestActiveIndex}]`);
  console.log("=== END RESOLVE SUBPACKAGE INDEX ===\n");
  return latestActiveIndex;
}

/**
 * React hook for fetching subpackages for any user
 */
export function useUserSubPackages(userAddress: string) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result : any = await fetchUserSubPackages(userAddress);
      setData(result);
    } catch (err : any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userAddress]);
  
  useEffect(() => {
    if (userAddress) {
      fetchData();
    }
  }, [userAddress, fetchData]);
  
  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
}
