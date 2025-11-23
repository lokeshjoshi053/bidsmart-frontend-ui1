# Quick Reference: Using Contract Data Service

## For Developers Working on BidSmart Frontend

### Overview
We've migrated from The Graph subgraph to direct contract calls. **You don't need to change your existing code!** The service layer handles everything.

---

## Getting Data

### 1. Get Purchased Packages

```typescript
import { getPurchasedPackages } from "@/services/auctionService";

const { data: packages } = useQuery({
  queryFn: async () => 
    await getPurchasedPackages(userAddress, currentDay),
  queryKey: ["packages", userAddress, currentDay],
  enabled: Boolean(userAddress) && Boolean(currentDay),
});
```

### 2. Get Current Day

```typescript
import { getCurrentDay } from "@/services/auctionService";

const { data: currentDay } = useQuery({
  queryFn: async () => await getCurrentDay(user, wallets),
  queryKey: ["currentDay", user?.wallet?.address],
});
```

### 3. Get Total Bids Done

```typescript
import { getTotalBidsDone } from "@/services/statService";

const { data: stats } = useQuery({
  queryFn: async () => await getTotalBidsDone({ id: userAddress }),
  queryKey: ["stats", userAddress],
});
```

### 4. Get Redeemable Bonuses

```typescript
import { getRedeemableBonuses } from "@/services/userService";

const { data: bonuses } = useQuery({
  queryFn: async () => await getRedeemableBonuses({
    currentDay,
    packageId: currentPackage.id,
  }),
  queryKey: ["bonuses", packageId, currentDay],
});
```

### 5. Get Referral Bonus

```typescript
import { getReferralBonus } from "@/services/userService";

const { data: referral } = useQuery({
  queryFn: async () => await getReferralBonus({ id: userAddress }),
  queryKey: ["referral", userAddress],
});
```

---

## Advanced Usage: Direct Contract Calls

If you need to call the contract directly (rare):

```typescript
import {
  getPurchasedPackages,
  getCurrentDay,
  checkCanBidToday,
  getPackageStatus,
  batchFetchPackageData,
} from "@/services/contractDataService";

// Check if user can bid today
const { canBid, availableDailyBids } = await checkCanBidToday(
  packageId,
  currentDayNumber
);

// Get package status (probation, overdue, etc.)
const status = await getPackageStatus(packageId);

// Batch fetch multiple data points at once
const data = await batchFetchPackageData(
  userAddress,
  currentDay,
  provider // optional
);
```

---

## React Query Configuration

### Recommended Settings

```typescript
const { data } = useQuery({
  queryFn: async () => await getPurchasedPackages(userAddress, currentDay),
  queryKey: ["packages", userAddress, currentDay],
  
  // Cache for 30 seconds
  staleTime: 30000,
  
  // Auto-refresh every minute
  refetchInterval: 60000,
  
  // Only run when we have required data
  enabled: Boolean(userAddress) && Boolean(currentDay),
  
  // Don't retry on failure (contract might not have data)
  retry: false,
});
```

---

## Common Patterns

### Pattern 1: Wait for Current Day Before Fetching Packages

```typescript
// First get current day
const { data: currentDay } = useQuery({
  queryFn: async () => await getCurrentDay(user, wallets),
  queryKey: ["currentDay", user?.wallet?.address],
});

// Then fetch packages (only when currentDay is ready)
const { data: packages } = useQuery({
  queryFn: async () => 
    await getPurchasedPackages(user?.wallet?.address!, currentDay!),
  queryKey: ["packages", user?.wallet?.address, currentDay],
  enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
});
```

### Pattern 2: Using Package Index from Redux

```typescript
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const packageIndex = useSelector(
  (state: RootState) => state.package.packageIndex
);

const currentPackage = packages?.[packageIndex];
```

### Pattern 3: Get Daily Bid Stats

```typescript
// Daily stats are included in package data
const dailyStats = currentPackage?.subPackages?.[0]?.dailyStats?.[0];

const bidsMade = dailyStats?.bidsMade || "0";
const bidsRemaining = dailyStats?.bidsRemaining || "0";
const rewardEarned = dailyStats?.rewardGiven || false;
```

---

## Data Structures

### PurchasedPackages
```typescript
{
  id: string;
  user: string;
  userPurchasedPackageId: string;
  currentPerformanceBonus: string;
  currentReferralBonus: string;
  currentTotalPackageValue: string;
  monthlyFeesTime: string;
  subPackages: SubPackages[];
}
```

### SubPackages
```typescript
{
  id: string; // subPackageId
  packageId: string;
  remainingBids: string;
  requiredDailyBids: string;
  packageAmount: string;
  expirationTime: string;
  dailyStats: DailyStats[];
}
```

### DailyStats
```typescript
{
  bidsMade: string;
  bidsRemaining: string;
  currentDay: string;
  rewardGiven: boolean;
}
```

---

## Troubleshooting

### Issue: Data not loading
**Solution**: Check that `NEXT_PUBLIC_RPC_URL` is set in your `.env` file

### Issue: "User not registered" error
**Solution**: User hasn't purchased any packages yet (expected behavior)

### Issue: Empty packages array
**Solution**: User may not have any packages, or currentDay is not set

### Issue: Slow loading
**Solution**: 
1. Check RPC provider rate limits
2. Add React Query caching (staleTime, refetchInterval)
3. Use `batchFetchPackageData()` for multiple calls

---

## Performance Tips

### ✅ DO:
- Use React Query caching
- Batch multiple calls with `Promise.all()`
- Enable queries only when data is available
- Use `staleTime` to avoid redundant calls

### ❌ DON'T:
- Make contract calls in loops
- Call without checking if user has packages
- Ignore loading states
- Forget to handle errors

---

## Examples in Codebase

See these files for reference:
- `src/app/nft/[collectionAddress]/[tokenId]/page.tsx` - Bidding with packages
- `src/app/profile/layout.tsx` - User stats display
- `src/app/profile/me/dashboard/page.tsx` - Dashboard with bonuses
- `src/app/buy-packages/page.tsx` - Package purchase flow

---

## Need Help?

1. Check `MIGRATION_SUMMARY.md` for full migration details
2. Review `src/services/contractDataService.ts` for all available functions
3. Look at working examples in the app files above

**Happy Coding! 🚀**
