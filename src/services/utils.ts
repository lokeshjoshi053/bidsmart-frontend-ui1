import { PurchasedPackages } from "@/types/types";

export function checkRewardsGivenForPackage(
  packagePurchased: PurchasedPackages,
  currentDay: number
): boolean {
  // Flatten all subPackages from the package
  const allSubPackages = packagePurchased?.subPackages;

  // console.log("allSubPackages = " , allSubPackages);
  
  return allSubPackages.every((subPackage) => {
    const remainingBids = parseInt(subPackage.remainingBids);

    // If no daily stats, check if required daily bids is 0
    if (subPackage?.dailyStats?.length === 0) {
      return remainingBids === 0;
    }

    // Find daily stats for the current day
    const dailyStats = subPackage?.dailyStats?.find(
      (stats) => stats?.currentDay === currentDay?.toString()
    );

    // If no stats for current day, check if remaining bids is 0
    if (remainingBids === 0) {
      return true;
    }

    // Scenario 2: Has remaining bids and no daily stats for current day
    if (remainingBids > 0 && !dailyStats) {
      return false;
    }

    // Scenario 4: Has remaining bids, has daily stats, and bidsRemaining is zero
    if (remainingBids > 0 && dailyStats?.bidsRemaining === "0") {
      return true;
    }

    // Scenario 4: Has remaining bids, has daily stats, and bidsRemaining is zero
    if (remainingBids > 0 && dailyStats?.bidsRemaining !== "0") {
      return false;
    }
  });
}

export function allocateBids(
  packagePurchased: PurchasedPackages,
  desiredBids: number,
  currentDay: number
): {
  subPackageIndex: number[];
  totalBidsAllocated: number;
  remainingBids: number;
} {

  console.log("=== ALLOCATE BIDS DEBUG ===");
  console.log("desiredBids = ", desiredBids);
  console.log("currentDay = ", currentDay);
  
  const subPackages = packagePurchased.subPackages;
  
  let now = Math.floor(Date.now() / 1000);
  console.log("Current epoch time:", now, "=>", new Date(now * 1000).toISOString());
  console.log("Total subPackages:", subPackages.length);
  
  const subPackageIndex: number[] = [];
  let totalBidsAllocated = 0;

  // Log all subPackages info BEFORE iteration


  // Iterate from newest to oldest (reverse order) to prioritize latest active subpackage
  // console.log("\nIterating BACKWARDS from index", subPackages.length - 1, "to 0:");
  for (let i = 0; i < subPackages.length; i++) {
    const subPackage = subPackages[i];
    const isExpired = Number(subPackage.expirationTime) < now;
    
    console.log(`  Checking SubPackage[${i}]: expired=${isExpired}, remainingBids=${subPackage.remainingBids}`);
    
    if (isExpired) {
      console.log(`    → SKIP: Expired`);
      continue;
    }
    
   
    // Check if remaining bids is greater than 0
    if (parseInt(subPackage.remainingBids) <= 0) {
      console.log(`    → SKIP: No remaining bids`);
      continue;
    }

    // Check daily stats for the current day
    const dailyStats = subPackage.dailyStats.find(
      (stats) => stats.currentDay === currentDay.toString()
    );

    let availableBids;
    if (!dailyStats) {
      // No daily stats for this day, use full requiredDailyBids
      availableBids = Math.min(
        parseInt(subPackage.requiredDailyBids),
        parseInt(subPackage.remainingBids)
      );
    } else {
      // Calculate remaining bids for the day
      availableBids = Math.min(
        parseInt(dailyStats.bidsRemaining),
        parseInt(subPackage.remainingBids)
      );
    }

    // Allocate bids
    const bidsToAllocate = Math.min(availableBids, desiredBids);
    console.log(`    → availableBids=${availableBids}, bidsToAllocate=${bidsToAllocate}`);

    if (bidsToAllocate > 0) {
      subPackageIndex.push(i);
      totalBidsAllocated += Number(bidsToAllocate);
      console.log(`    ✓ SELECTED! Added to index. Current subPackageIndex: ${JSON.stringify(subPackageIndex)}`);

      desiredBids -= bidsToAllocate;
    }

    // Stop if all desired bids are allocated
    if (desiredBids <= 0) {
      console.log("    → Desired bids allocated, stopping");
      break;
    }
  }

  // Ensure the result is in descending order (newest first)
  console.log("\nBefore sort:", subPackageIndex);
  subPackageIndex.sort((a, b) => b - a);
  console.log("After sort:", subPackageIndex);
  console.log("=== END ALLOCATE BIDS DEBUG ===\n");

  return { subPackageIndex, totalBidsAllocated, remainingBids: desiredBids };
}


export function cleanEthersStruct(struct: any): any {
  if (Array.isArray(struct)) {
    return struct.map((v) => cleanEthersStruct(v));
  } else if (struct && typeof struct === "object" && "_isBigInt" in struct === false) {
    const obj: { [key: string]: any } = {};
    for (const key of Object.keys(struct)) {
      if (!/^\d+$/.test(key)) {
        obj[key] = cleanEthersStruct(struct[key]);
      }
    }
    return obj;
  } else if (typeof struct === "bigint") {
    // Only convert to number if safe
    return struct <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(struct) : struct.toString();
  } else {
    return struct;
  }
}


export function allocateBidsToSubPackages(
  packagePurchased: PurchasedPackages,
  bidsToBeMade: number
): {
  subPackageIndex: number[];
  totalBidsAllocated: number;
  remainingBids: number;
} {

  console.log("=== ALLOCATE BIDS TO SUB PACKAGES DEBUG ===");
  console.log("bidsToBeMade =", bidsToBeMade);

  const subPackages = packagePurchased.subPackages;
  const subPackageIndex: number[] = [];
  let remainingBidsToAllocate = bidsToBeMade;
  const now = Math.floor(Date.now() / 1000);
  
  console.log("Current epoch time:", now, "=>", new Date(now * 1000).toISOString());
  console.log("Total subPackages:", subPackages.length);
  
  // Log all subPackages info BEFORE iteration
  // console.log("SubPackages INFO:");
  // subPackages.forEach((sp, idx) => {
  //   const expTime = Number(sp.expirationTime);
  //   const isExp = expTime < now;
  //   console.log(`  [${idx}]: expirationTime=${expTime} (${new Date(expTime * 1000).toISOString()}), isExpired=${isExp}, remainingBids=${sp.remainingBids}`);
  // });
  
  // Iterate from newest to oldest (reverse order) to prioritize latest active subpackage
  // console.log("\nIterating BACKWARDS from index", subPackages.length - 1, "to 0:");
  for (let i = 0; i < subPackages.length; i++) {
    const subPackage = subPackages[i];
    const isExpired = Number(subPackage.expirationTime) < now;

    console.log(`  Checking SubPackage[${i}]: expired=${isExpired}, remainingBids=${subPackage.remainingBids}`);

    // Skip expired sub-packages
    if (isExpired) {
      console.log(`    → SKIP: Expired`);
      continue;
    }

    // Skip sub-packages with no remaining bids
    if (parseInt(subPackage.remainingBids) <= 0) {
      console.log(`    → SKIP: No remaining bids`);
      continue;
    }

    // Determine how many bids can be allocated from this sub-package
    const bidsToAllocateFromSubPackage = Math.min(
      parseInt(subPackage.remainingBids),
      remainingBidsToAllocate
    );

    // If we can allocate bids from this sub-package
    if (bidsToAllocateFromSubPackage > 0) {
      subPackageIndex.push(i);
      remainingBidsToAllocate -= bidsToAllocateFromSubPackage;
      console.log(`    ✓ SELECTED! Allocated ${bidsToAllocateFromSubPackage} bids. Current subPackageIndex: ${JSON.stringify(subPackageIndex)}`);
    }

    // If we've allocated all required bids, stop
    if (remainingBidsToAllocate <= 0) {
      console.log("    → All bids allocated, stopping");
      break;
    }
  }

  // Ensure the result is in descending order (newest first)
  console.log("\nBefore sort:", subPackageIndex);
  subPackageIndex.sort((a, b) => b - a);
  console.log("After sort:", subPackageIndex);
  console.log("=== END ALLOCATE BIDS TO SUB PACKAGES DEBUG ===\n");

  return {
    subPackageIndex,
    totalBidsAllocated: bidsToBeMade - remainingBidsToAllocate,
    remainingBids: remainingBidsToAllocate,
  };
}
