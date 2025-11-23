import { Contract } from "ethers";

/**
 * Enhanced gas estimation with fallback mechanism
 * @param contract The contract instance
 * @param methodName The method name to estimate gas for
 * @param params Array of parameters for the method
 * @param fallbackGasLimit Fallback gas limit if estimation fails
 * @returns Gas options object with gasLimit
 */
export async function estimateGasWithFallback(
  contract: Contract,
  methodName: string,
  params: any[],
  fallbackGasLimit: number = 800000
): Promise<{ gasLimit: number }> {
  try {
    // First try to estimate gas normally
    const estimatedGas = await contract[methodName].estimateGas(...params);
    // console.log(`${methodName}: estimated gas`, estimatedGas.toString());
    
    // Add 20% buffer to estimated gas
    const gasLimit = (estimatedGas * BigInt(120)) / BigInt(100);
    return { gasLimit: Number(gasLimit) };
  } catch (gasError: any) {
    console.warn(`${methodName}: gas estimation failed, using manual limit`, gasError);
    
    // Log the specific error for debugging
    if (gasError?.reason) {
      console.error(`${methodName}: gas estimation error reason:`, gasError.reason);
    }
    if (gasError?.data) {
      console.error(`${methodName}: gas estimation error data:`, gasError.data);
    }
    
    // Fallback to manual gas limit
    return { gasLimit: fallbackGasLimit };
  }
}

/**
 * Check if an error is related to gas estimation failure
 * @param error The error object
 * @returns boolean indicating if it's a gas estimation error
 */
export function isGasEstimationError(error: any): boolean {
  return (
    error?.code === "UNPREDICTABLE_GAS_LIMIT" ||
    error?.message?.includes("cannot estimate gas") ||
    error?.message?.includes("execution reverted")
  );
}

/**
 * Get user-friendly error message for gas estimation failures
 * @param error The error object
 * @returns User-friendly error message
 */
export function getGasEstimationErrorMessage(error: any): string {
  if (error?.reason) {
    // Contract-specific error messages
    if (error.reason.includes("CancelledAuction")) {
      return "This auction has been cancelled";
    } else if (error.reason.includes("AuctionAlreadyEnded")) {
      return "This auction has already ended";
    } else if (error.reason.includes("AuctionNotStartedYet")) {
      return "This auction has not started yet";
    } else if (error.reason.includes("InvalidNumberOfBids")) {
      return "Invalid number of bids";
    } else if (error.reason.includes("UnAuthorizedPackageId")) {
      return "You don't have permission to use this package";
    } else if (error.reason.includes("PendingNFTClaimOrLimitExceed")) {
      return "You have pending NFT claims or exceeded auction limit";
    } else if (error.reason.includes("PackageExpired")) {
      return "Your package has expired";
    } else if (error.reason.includes("AdminApprovalRequired")) {
      return "Admin approval required for this package";
    } else if (error.reason.includes("PerformanceBonusLimit")) {
      return "Performance bonus limit reached";
    } else {
      return `Contract error: ${error.reason}`;
    }
  } else if (error?.data) {
    return "Transaction would fail - please check your bid parameters";
  } else {
    return "Transaction failed - please try again or contact support";
  }
}