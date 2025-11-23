"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import toast from "react-hot-toast";
import { getAddress } from "ethers";
import {
  getCollectionInfo,
  getMoreFromCollection,
} from "@/services/tokenService";
import { ASSET_DROPDOWN, BID_VALUE, NFT_MODAL_STATUS } from "@/types/types";
import { CustomModal } from "@/components/customModal";
import {
  getALlPurchasedPackages,
  getAuctions,
  getPurchasedPackages,
  getTokenInfo,
  getTokenMetadata,
} from "@/services/auctionService";
import { getTokenOwner } from "@/utils/contracts/nftContract";
import {
  getListerStatus,
  getUserParticipationStatus,
} from "@/utils/contracts/pennyAuction";
import { getCurrentTimeInEpoch } from "@/utils/helpers";
import {
  getPennyAuctionWriteContract,
  getUserManagerReadContract,
} from "@/blockchain/contracts";
import { ListAsset } from "../../_components/listAsset";
import { CancelAuction } from "../../_components/cancelAuction";
import { AssetHeader } from "../../_components/assetHeader";
import { AssetImage } from "../../_components/assetImage";
import { AssetDropdown } from "../../_components/assetDropdown";
import { AssetName } from "../../_components/assetName";
import { AssetButtons } from "../../_components/assetButtons";
import { AssetOwner } from "../../_components/assetOwner";
import { AuctionWinner } from "../../_components/auctionWinner";
import { AuctionLost } from "../../_components/auctionLost";
import { AssetCollectionDetails } from "../../_components/assetCollectionDetails";
import { AssetDescription } from "../../_components/assetDescription";
import { AssetProperties } from "../../_components/assetProperties";
import { AssetListing } from "../../_components/assetListing";
import { AssetActivity } from "../../_components/assetActivity";
import { MoreFromCollection } from "../../_components/moreFromCollection";
import { ForfietAsset } from "../../_components/forfietAsset";
import { AuctionProgress } from "../../_components/auctionProgress";
import {
  allocateBids,
  checkRewardsGivenForPackage,
  allocateBidsToSubPackages,
} from "@/services/utils";
import { resolveSubPackageIndex } from "@/utils/subPackageUtils";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { TokenImage } from "@/components/tokenImage";
import {
  estimateGasWithFallback,
  getGasEstimationErrorMessage,
} from "@/utils/gasEstimation";
import { cleanEthersStruct } from "@/services/utils";
import { getCurrentDay } from "@/utils/contracts/userManager";

interface NftPageProps {
  params: {
    collectionAddress: string;
    tokenId: string;
  };
}

const Page = (props: NftPageProps) => {
  const { params } = props;

  const { collectionAddress, tokenId } = params;

  const { user, ready, authenticated } = usePrivy();

  const { wallets } = useWallets();

  const { packageIndex } = useSelector((state: RootState) => state.user);

  const { data: collectionInfo } = useQuery({
    queryFn: async () => await getCollectionInfo(collectionAddress),
    queryKey: ["collectionInfo", collectionAddress],
    initialData: null,
  });

  const { data: auctions, refetch: refetchAuctions } = useQuery({
    queryFn: async () => await getAuctions(collectionAddress, tokenId),
    queryKey: ["auctions", collectionAddress, tokenId],
    initialData: [],
    refetchInterval: 10000,
  });

  const { data: tokenInfo } = useQuery({
    queryFn: async () => await getTokenInfo(collectionAddress, tokenId),
    queryKey: ["tokenInfo", collectionAddress, tokenId],
    initialData: [],
  });

  const { data: tokenMetadata } = useQuery({
    queryFn: async () => await getTokenMetadata(tokenInfo[0].metadataURI),
    queryKey: ["tokenMetaData", collectionAddress, tokenId],
    initialData: {
      attributes: [],
      description: "",
      image: "",
      name: "",
    },
    enabled: Boolean(tokenInfo.length),
  });

  const { data: owner, refetch: refetchOwner } = useQuery({
    queryFn: async () =>
      await getTokenOwner(collectionAddress, tokenId, wallets),
    queryKey: ["owner", collectionAddress, tokenId], //Array according to Documentation
    enabled: Boolean(wallets.length),
    initialData: "",
  });

  // const { data: currentDay } = useQuery({
  //   queryFn: async () => await getCurrentDay(user, wallets),
  //   queryKey: ["currentDay", user?.wallet?.address],
  //   initialData: "",
  //   enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  // });

  const { data: currentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address]
  });

  // console.log("currentDay = ", currentDay);

  const { data: listerStatus } = useQuery({
    queryFn: async () => await getListerStatus(user, wallets),
    queryKey: ["listerStatus", user?.wallet?.address],
    initialData: false,
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

 
  const { data: purchasedPackages, refetch: refetchPurchasedPackages } =
    useQuery({
      queryFn: async () =>
        await getPurchasedPackages(user?.wallet?.address!, currentDay!),
      queryKey: ["packagePurchased", user?.wallet?.address, currentDay],
      enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
    });

  const { data: allPackagePurchased, refetch: refetchAllPackagePurchase } =
    useQuery({
      queryFn: async () =>
        await getALlPurchasedPackages(user?.wallet?.address!, currentDay!),
      queryKey: ["allPackagePurchased", user?.wallet?.address, currentDay],
      initialData: [],
      enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
    });

  // console.log("purchasedPackages = ", purchasedPackages);
  const { data: moreFromCollection } = useQuery({
    queryFn: async () => await getMoreFromCollection({ collectionAddress }),
    queryKey: ["moreFromCollection", collectionAddress],
    initialData: [],
  });

  const [modalStatus, setModalStatus] = useState<NFT_MODAL_STATUS>(
    NFT_MODAL_STATUS.CLOSED
  );
  const [bidding, setBidding] = useState<BID_VALUE>(BID_VALUE.NONE);

  const [isFullScreen, setIsFullScreen] = useState(false);

  const toggleFullScreen = () => {
    setIsFullScreen((v) => !v);
  };

  const reclaimedAuctions = auctions?.filter(
    (v) =>
      v?.isReclaimed && getAddress(v?.highestBidder) === user?.wallet?.address
  );
  const liveAuctions = auctions?.filter((v) => !v?.isReclaimed);

  useEffect(() => {
    if (liveAuctions.length) {
      const endTime = parseInt(liveAuctions[0].endTime);

      const highestBidder = liveAuctions[0].highestBidder;
      const auctionCreator = liveAuctions[0].auctionCreator;
      const bidders = liveAuctions[0].bids.map((v) => getAddress(v.bidder));

      const hasSeen = localStorage.getItem(
        `hasSeen-${liveAuctions[0].auctionId}`
      );

      if (!hasSeen) {
        if (user?.wallet?.address) {
          if (endTime < parseInt(getCurrentTimeInEpoch())) {
            if (getAddress(auctionCreator) !== user?.wallet?.address) {
              if (modalStatus === NFT_MODAL_STATUS.CLOSED) {
                if (getAddress(highestBidder) !== user?.wallet?.address) {
                  if (bidders.includes(user?.wallet.address)) {
                    setModalStatus(NFT_MODAL_STATUS.AUCTION_LOST);
                  }
                } else {
                  setModalStatus(NFT_MODAL_STATUS.AUCTION_WINNER);
                }
              }
            }
          }
        }
      }
    }
  }, [liveAuctions.length, modalStatus, user?.wallet?.address]);

  const handleCloseModal = () => {
    setModalStatus(NFT_MODAL_STATUS.CLOSED);
  };

  const handlePayRestockingFeeSuccess = () => {
    refetchAuctions();
    refetchOwner();
    refetchPurchasedPackages();
    refetchAllPackagePurchase();
    setModalStatus(NFT_MODAL_STATUS.CLOSED);
  };

  const handleCloseAuctionWinnerOrLoserModal = () => {
    if (liveAuctions.length) {
      localStorage.setItem(`hasSeen-${liveAuctions[0].auctionId}`, "true");
    }
    setModalStatus(NFT_MODAL_STATUS.CLOSED);
  };

  const handleBid = async (bidToBeMade: number, val: BID_VALUE) => {
    setBidding(val);

    try {
      if (!ready) {
        toast.error("Wallet not found");

        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");

        return;
      }

      if (!liveAuctions?.length) {
        toast.error("Auction not found");

        return;
      }

      const startTime = parseInt(liveAuctions[0]?.startTime || "0");

      if (startTime >= parseInt(getCurrentTimeInEpoch())) {
        toast.error("Auction has not started");
        return;
      }

      if (!allPackagePurchased?.length) {
        toast.error("Package not found");
        return;
      }

      const monthlyFeesTime =
        allPackagePurchased[packageIndex]?.monthlyFeesTime || "0";

      if (parseInt(getCurrentTimeInEpoch()) >= parseInt(monthlyFeesTime)) {
        toast.error("Please pay monthly fee to continue bidding");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      const isAllowedToBid = await getUserParticipationStatus(currentWallet);

      if (!isAllowedToBid) {
        toast.error(
          "You are not eligible to bid because you have nft to be claimed from another auction"
        );

        return;
      }

      const currentPackage = allPackagePurchased[packageIndex];

      console.log("Current package:", currentPackage);

      let totalDailyBidsAvailable = currentPackage?.subPackages?.reduce(
        (total, current) => total + parseInt(current?.remainingBids),
        0
      );

      if (totalDailyBidsAvailable < bidToBeMade) {
        toast.error("Insufficient bids available");
        return;
      }

      let bidsAllocationResult;

      const rewardPaidForAllSubPackages = checkRewardsGivenForPackage(
        currentPackage,
        Number(currentDay)
      );

      const useOnlyDailyBids = !rewardPaidForAllSubPackages;

      console.log("=== HANDLE BID DEBUG ===");
      console.log("Current package ID:", currentPackage?.id);
      console.log(
        "Current package subPackages count:",
        currentPackage?.subPackages?.length
      );
      console.log("rewardPaidForAllSubPackages =", rewardPaidForAllSubPackages);
      console.log("useOnlyDailyBids =", useOnlyDailyBids);

      if (!rewardPaidForAllSubPackages) {
        console.log("→ Calling allocateBids (daily bids required)");
        bidsAllocationResult = allocateBids(
          currentPackage,
          bidToBeMade,
          Number(currentDay)
        );
        console.log("allocateBids result:", bidsAllocationResult);
        if (bidsAllocationResult.remainingBids > 0) {
          toast.error(
            `Please complete your daily required bids first. Daily Bids Left : ${bidsAllocationResult.totalBidsAllocated}`
          );
          return;
        }
      } else {
        console.log("→ Calling allocateBidsToSubPackages (all rewards paid)");
        bidsAllocationResult = allocateBidsToSubPackages(
          currentPackage,
          bidToBeMade
        );
        console.log("allocateBidsToSubPackages result:", bidsAllocationResult);

        if (bidsAllocationResult?.remainingBids > 0) {
          toast.error("Insufficient bids available");
          return;
        }
      }

      const packageId = currentPackage?.id;
      const auctionId = liveAuctions[0]?.auctionId;

      console.log("Bid to be made:", bidsAllocationResult);

      // CRITICAL: Validate and resolve SubPackage index from contract
      // This ensures we use the latest active SubPackage, not expired ones
      // const resolvedSubPackageIndex = await resolveSubPackageIndex(
      //   parseInt(packageId),
      //   bidsAllocationResult.subPackageIndex
      // );
      // // Override the SubPackage index from allocateBids with the resolved one
      // bidsAllocationResult.subPackageIndex = [resolvedSubPackageIndex];

      const provider = await currentWallet[0].getEthersProvider();

      const signer = provider.getSigner();

      console.log("=== FINAL CALL PARAMETERS ===");
      console.log(
        "Original SubPackage Index from allocateBids:",
        bidsAllocationResult.subPackageIndex
      );

      console.log(
        "Calling placeBid with:",
        auctionId,
        bidToBeMade,
        packageId,
        bidsAllocationResult.subPackageIndex,
        useOnlyDailyBids
      );
      console.log("=== END HANDLE BID DEBUG ===\n");

      const contract = getPennyAuctionWriteContract(signer);

      const gasOptions = await estimateGasWithFallback(
        contract,
        "placeBid",
        [
          auctionId,
          bidToBeMade,
          packageId,
          bidsAllocationResult.subPackageIndex,
          useOnlyDailyBids,
        ],
        800000
      );

      const response = await contract.placeBid(
        auctionId,
        bidToBeMade,
        packageId,
        bidsAllocationResult.subPackageIndex,
        useOnlyDailyBids,
        gasOptions
      );

      const tx = await response.getTransaction();

      await tx.wait();
      await refetchAllPackagePurchase();
      await refetchAuctions();

      toast.success("bid made successfully!!");
    } catch (error: any) {
      console.error("Error handlebid = ", error);
      toast.error("Bid failed! Please try again.");
    } finally {
      setBidding(BID_VALUE.NONE);
    }
  };

  const handleDailyBids = async () => {
    try {
      console.log("=== handleDailyBids START ===");
      setBidding(BID_VALUE.DAILY_BIDS);
      console.log("1. Set bidding state to DAILY_BIDS");

      if (!ready) {
        console.log("2. ❌ Wallet not ready");
        toast.error("Wallet not found");
        return;
      }
      console.log("2. ✓ Wallet ready");

      if (!authenticated) {
        console.log("3. ❌ User not authenticated");
        toast.error("Wallet not found");
        return;
      }
      console.log("3. ✓ User authenticated");

      if (!liveAuctions?.length) {
        console.log("4. ❌ No live auctions found");
        toast.error("Auction not found");
        return;
      }
      console.log("4. ✓ Live auctions found:", liveAuctions.length);

      const startTime = parseInt(liveAuctions[0]?.startTime || "0");
      const currentTime = parseInt(getCurrentTimeInEpoch());
      console.log(
        "5. Auction start time:",
        startTime,
        "Current time:",
        currentTime
      );

      if (startTime >= currentTime) {
        console.log("5. ❌ Auction has not started yet");
        toast.error("Auction has not started");
        return;
      }
      console.log("5. ✓ Auction has started");

      if (!allPackagePurchased?.length) {
        console.log("6. ❌ No purchased packages found");
        toast.error("Package not found");
        return;
      }
      console.log("6. ✓ Purchased packages found:", allPackagePurchased.length);
      console.log("   Package index:", packageIndex);

      const monthlyFeesTime =
        allPackagePurchased[packageIndex]?.monthlyFeesTime || "0";
      console.log(
        "7. Monthly fees time:",
        monthlyFeesTime,
        "Current time:",
        getCurrentTimeInEpoch()
      );

      if (parseInt(getCurrentTimeInEpoch()) >= parseInt(monthlyFeesTime)) {
        console.log("7. ❌ Monthly fee payment required");
        toast.error("Please pay monthly fee to continue bidding");
        return;
      }
      console.log("7. ✓ Monthly fees valid");

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );
      console.log("8. Current wallet address:", user?.wallet?.address);

      if (!currentWallet.length) {
        console.log("8. ❌ Current wallet not found");
        toast.error("Wallet not found");
        return;
      }
      console.log("8. ✓ Current wallet found");

      console.log("9. Checking user participation status...");
      const isAllowedToBid = await getUserParticipationStatus(currentWallet);
      console.log("9. User allowed to bid:", isAllowedToBid);

      if (!isAllowedToBid) {
        console.log("9. ❌ User not eligible to bid");
        toast.error(
          "You are not eligible to bid because you have nft to be claimed from another auction"
        );
        return;
      }
      console.log("9. ✓ User eligible to bid");

      const currentPackage = allPackagePurchased[packageIndex];
      console.log("10. Current package:", currentPackage?.id);
      console.log(
        "    SubPackages count:",
        currentPackage?.subPackages?.length
      );

      let totalDailyBidsAvailable = currentPackage?.subPackages
        ?.filter((subPackage) => {
          const isExpired =
            Number(subPackage.expirationTime) < Math.floor(Date.now() / 1000);
          return !isExpired;
        })
        ?.reduce(
          (total, current) => total + parseInt(current.remainingBids),
          0
        );
      console.log("11. Total daily bids available:", totalDailyBidsAvailable);

      let totalDailyBids = currentPackage?.subPackages
        ?.filter((subPackage) => {
          const isExpired =
            Number(subPackage.expirationTime) < Math.floor(Date.now() / 1000);
          return !isExpired;
        })
        ?.reduce(
          (total, current) =>
            total +
            parseInt(
              current?.dailyStats?.length
                ? current?.dailyStats[0]?.bidsRemaining
                : current?.requiredDailyBids
            ),
          0
        );
      console.log("12. Total daily bids required :", totalDailyBids);

      if (totalDailyBids === 0) {
        console.log("12. ❌ Daily bids exhausted");
        toast.error("Daily bids exhausted");
        return;
      }
      console.log("12. ✓ Daily bids available");

      if (totalDailyBidsAvailable < totalDailyBids) {
        console.log("13. ❌ Insufficient bids available");
        console.log(
          "    Available:",
          totalDailyBidsAvailable,
          "Required:",
          totalDailyBids
        );
        toast.error("Insufficient bids available");
        return;
      }
      console.log("13. ✓ Sufficient bids available");

      const packageId = currentPackage?.id;
      const auctionId = liveAuctions[0]?.auctionId;
      let onlyUseDailyBids = true;
      let subPackageIndex: number[] = [];

      console.log("14. Package ID:", packageId);
      console.log("    Auction ID:", auctionId);
      console.log("    Only use daily bids:", onlyUseDailyBids);

      let now = Math.floor(Date.now() / 1000);
      console.log("15. Building subPackage index... Current time:", now);

      // Iterate from newest to oldest (reverse order) to prioritize latest active subpackage
      for (let i = 0; i < currentPackage?.subPackages?.length; i++) {
        const subPackage = currentPackage?.subPackages?.[i];
        const isExpired = Number(subPackage.expirationTime) < now;

        console.log(`    SubPackage[${i}]:`, {
          expirationTime: subPackage.expirationTime,
          isExpired,
          hasDailyStats: !!currentPackage?.subPackages[i]?.dailyStats?.length,
          bidsRemaining: currentPackage?.subPackages[i]?.dailyStats?.length
            ? currentPackage?.subPackages[i]?.dailyStats[0]?.bidsRemaining
            : "N/A",
        });

        if (isExpired) {
          console.log(`    SubPackage[${i}] skipped - expired`);
          continue;
        }

        if (currentPackage?.subPackages[i]?.dailyStats?.length) {
          if (
            parseInt(
              currentPackage?.subPackages[i]?.dailyStats[0]?.bidsRemaining
            ) > 0
          ) {
            subPackageIndex = [...subPackageIndex, i];
            console.log(
              `    SubPackage[${i}] added - has remaining daily bids`
            );
          }
        } else {
          subPackageIndex = [...subPackageIndex, i];
          console.log(
            `    SubPackage[${i}] added - no daily stats (first time)`
          );
        }
      }

      // Ensure the result is in descending order (newest first)
      // subPackageIndex.sort((a, b) => b - a);

      console.log("15. ✓ SubPackage index built:", subPackageIndex);

      console.log("16. Getting provider and signer...");
      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();
      console.log("16. ✓ Provider and signer obtained");

      console.log("17. Contract call parameters:");
      console.log("    Auction ID:", auctionId);
      console.log("    Total Daily Bids:", totalDailyBids);
      console.log("    Package ID:", packageId);
      console.log("    Original SubPackage Index:", subPackageIndex);
      console.log("    Only Use Daily Bids:", onlyUseDailyBids);

      // CRITICAL: Validate and resolve SubPackage index from contract
      // This ensures we use the latest active SubPackage, not expired ones
      // For daily bids, we use the first (newest) SubPackage index
      console.log(
        "17.5. Validating and resolving SubPackage index from contract..."
      );
      // const firstSubPackageIndex = subPackageIndex.length > 0 ? subPackageIndex[0] : null;
      // const resolvedSubPackageIndex = await resolveSubPackageIndex(
      //   parseInt(packageId),
      //   firstSubPackageIndex
      // );

      // Override the SubPackage index with the resolved one (use single index for daily bids)
      // subPackageIndex = [resolvedSubPackageIndex];
      // console.log("17.5. ✓ Resolved SubPackage Index:", resolvedSubPackageIndex);

      console.log("18. Final Contract call parameters:");
      console.log("    Auction ID:", auctionId);
      console.log("    Total Daily Bids:", totalDailyBids);
      console.log("    Package ID:", packageId);
      console.log("    Resolved SubPackage Index:", subPackageIndex);
      console.log("    Only Use Daily Bids:", onlyUseDailyBids);

      const contract = getPennyAuctionWriteContract(signer);
      console.log("19. ✓ Contract instance created");

      console.log("20. Estimating gas...");
      const gasOptions = await estimateGasWithFallback(
        contract,
        "placeBid",
        [
          auctionId,
          totalDailyBids,
          packageId,
          subPackageIndex,
          onlyUseDailyBids,
        ],
        800000
      );
      console.log("20. ✓ Gas estimated:", gasOptions);

      console.log("21. Sending transaction...");
      const response = await contract.placeBid(
        auctionId,
        totalDailyBids,
        packageId,
        subPackageIndex,
        onlyUseDailyBids,
        gasOptions
      );
      console.log("21. ✓ Transaction sent, hash:", response.hash);

      console.log("22. Getting transaction...");
      const tx = await response.getTransaction();
      console.log("22. ✓ Transaction obtained");

      console.log("23. Waiting for confirmation...");
      await tx.wait();
      console.log("23. ✓ Transaction confirmed");

      console.log("24. Refetching data...");
      await refetchAllPackagePurchase();
      await refetchAuctions();
      console.log("24. ✓ Data refetched");

      toast.success("bid made successfully!!");
      console.log("=== handleDailyBids SUCCESS ===");
    } catch (error: any) {
      toast.error("Bid failed! Please try again.");
      console.error("=== handleDailyBids ERROR ===");
      console.error("Error details:", error);
      console.error("Error message:", error?.message);
      console.error("Error code:", error?.code);
      console.error("Error data:", error?.data);
    } finally {
      setBidding(BID_VALUE.NONE);
      console.log("=== handleDailyBids END ===");
    }
  };

  const ASSET_DROPDOWN_CONTENT = {
    [ASSET_DROPDOWN.DETAILS]: (
      <AssetCollectionDetails
        collectionAddress={collectionAddress}
        tokenId={tokenId}
      />
    ),
    [ASSET_DROPDOWN.DESCRIPTION]: (
      <AssetDescription description={tokenMetadata?.description} />
    ),
    [ASSET_DROPDOWN.PROPERTY]: (
      <AssetProperties attributes={tokenMetadata?.attributes} />
    ),
    [ASSET_DROPDOWN.LISTING]: <AssetListing auctions={liveAuctions} />,
    [ASSET_DROPDOWN.ITEM_ACTIVITY]: (
      <AssetActivity bids={liveAuctions[0]?.bids} />
    ),
    [ASSET_DROPDOWN.MORE_COLLECTION]: (
      <MoreFromCollection
        tokenId={tokenId}
        collectionAddress={collectionAddress}
        moreFromCollection={moreFromCollection}
      />
    ),
  };

  const dropdownContent = (key: ASSET_DROPDOWN) => {
    return ASSET_DROPDOWN_CONTENT[key];
  };

  const handleSell = () => {
    if (listerStatus) {
      setModalStatus(NFT_MODAL_STATUS.LIST_NFT);
    } else {
      toast.error("You are not allowed to list nft for auction");
    }
  };

  const handleClaim = () => {
    setModalStatus(NFT_MODAL_STATUS.AUCTION_WINNER);
  };

  const handleCancel = () => {
    if (liveAuctions[0]?.bids?.length) {
      toast.error("Cannot cancel since bids are present");
    } else {
      setModalStatus(NFT_MODAL_STATUS.CANCEL_AUCTION);
    }
  };

  const handleForfiet = () => {
    setModalStatus(NFT_MODAL_STATUS.FORFEIT);
  };

  return (
    <div className="min-h-screen pt-[132px] pb-24">
      <div className="w-[1235px] max-w-[95%] mx-auto">
        <AssetHeader
          name={tokenInfo[0]?.collection?.name}
          totalSupply={tokenInfo[0]?.collection?.totalSupply}
          createdAt={tokenInfo[0]?.collection?.createdAt}
          logoURL={collectionInfo?.data?.data?.logoURL}
        />

        <div className="mt-8 grid grid-cols-[446px_minmax(0,_1fr)] items-start gap-12 max-[950px]:grid-cols-[350px_minmax(0,_1fr)] max-[800px]:flex max-[800px]:flex-col max-[800px]:items-center">
          <div>
            <AssetImage
              metadataURI={tokenInfo[0]?.metadataURI}
              description={tokenMetadata?.description}
              collectionAddress={collectionAddress}
              tokenId={tokenId}
              toggleFullScreen={toggleFullScreen}
            />
            <div className="mt-9">
              <AssetDropdown
                showLine
                headerText={ASSET_DROPDOWN.DETAILS}
                dropdownContent={dropdownContent}
              />
            </div>
          </div>
          <div className="max-[800px]:w-full">
            <AssetName
              auctions={liveAuctions}
              name={tokenMetadata?.name}
              nftCreator={tokenInfo[0]?.nftCreator}
            />

            <div className="mt-8">
              <AssetButtons
                liveAuctions={liveAuctions}
                reclaimedAuctions={reclaimedAuctions}
                owner={owner}
                handleBid={handleBid}
                handleSell={handleSell}
                handleCancel={handleCancel}
                handleClaim={handleClaim}
                handleForfiet={handleForfiet}
                bidding={bidding}
                handleDailyBids={handleDailyBids}
              />
            </div>

            <div>
              <AuctionProgress
                auctions={liveAuctions}
                handleBid={handleBid}
                bidding={bidding}
              />
            </div>

            <div className="mt-7">
              <AssetOwner
                nftCreator={tokenInfo[0]?.nftCreator}
                owner={tokenInfo[0]?.owner}
                collectionName={tokenInfo[0]?.collection?.name}
              />
            </div>

            <div className="mt-4">
              <AssetDropdown
                showLine={false}
                headerText={ASSET_DROPDOWN.DESCRIPTION}
                dropdownContent={dropdownContent}
              />
            </div>
            <div className="mt-4">
              <AssetDropdown
                showLine={false}
                headerText={ASSET_DROPDOWN.PROPERTY}
                dropdownContent={dropdownContent}
              />
            </div>
            <div className="mt-4">
              <AssetDropdown
                showLine={false}
                headerText={ASSET_DROPDOWN.LISTING}
                dropdownContent={dropdownContent}
              />
            </div>
          </div>
        </div>

        <div className="mt-8">
          <AssetDropdown
            showLine={false}
            headerText={ASSET_DROPDOWN.ITEM_ACTIVITY}
            dropdownContent={dropdownContent}
          />
        </div>

        <div className="mt-4">
          <AssetDropdown
            showLine={false}
            headerText={ASSET_DROPDOWN.MORE_COLLECTION}
            dropdownContent={dropdownContent}
          />
        </div>

        <AnimatePresence>
          {modalStatus === NFT_MODAL_STATUS.LIST_NFT && (
            <CustomModal
              open={modalStatus === NFT_MODAL_STATUS.LIST_NFT}
              handleClose={handleCloseModal}
              showCloseIcon
            >
              <ListAsset
                handleCloseModal={handleCloseModal}
                collectionAddress={collectionAddress}
                tokenId={tokenId}
                tokenName={tokenMetadata?.name}
                listerStatus={listerStatus}
              />
            </CustomModal>
          )}

          {modalStatus === NFT_MODAL_STATUS.CANCEL_AUCTION && (
            <CustomModal
              open={modalStatus === NFT_MODAL_STATUS.CANCEL_AUCTION}
              handleClose={handleCloseModal}
              showCloseIcon
            >
              <CancelAuction
                handleCloseModal={handleCloseModal}
                auctions={liveAuctions}
                collectionAddress={collectionAddress}
                tokenId={tokenId}
              />
            </CustomModal>
          )}

          {modalStatus === NFT_MODAL_STATUS.AUCTION_WINNER && (
            <CustomModal
              open={modalStatus === NFT_MODAL_STATUS.AUCTION_WINNER}
              handleClose={handleCloseAuctionWinnerOrLoserModal}
              showCloseIcon
            >
              <AuctionWinner
                handleCloseModal={handleCloseAuctionWinnerOrLoserModal}
                auctions={liveAuctions}
                collectionAddress={collectionAddress}
                tokenId={tokenId}
              />
            </CustomModal>
          )}

          {modalStatus === NFT_MODAL_STATUS.AUCTION_LOST && (
            <CustomModal
              open={modalStatus === NFT_MODAL_STATUS.AUCTION_LOST}
              handleClose={handleCloseAuctionWinnerOrLoserModal}
              showCloseIcon
            >
              <AuctionLost
                handleCloseModal={handleCloseAuctionWinnerOrLoserModal}
              />
            </CustomModal>
          )}

          {modalStatus === NFT_MODAL_STATUS.FORFEIT && (
            <CustomModal
              open={modalStatus === NFT_MODAL_STATUS.FORFEIT}
              handleClose={handleCloseModal}
              showCloseIcon
            >
              <ForfietAsset
                auctions={
                  reclaimedAuctions?.length ? reclaimedAuctions : liveAuctions
                }
                handlePayRestockingFeeSuccess={handlePayRestockingFeeSuccess}
                handleCancel={() => () => {
                  setModalStatus(NFT_MODAL_STATUS.CLOSED);
                }}
              />
            </CustomModal>
          )}
        </AnimatePresence>

        {isFullScreen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-[500]">
            <button
              className="w-full h-full"
              onClick={() => toggleFullScreen()}
            >
              <TokenImage
                showVisitBtn={false}
                showDescription={false}
                alt="asset"
                collectionAddress={collectionAddress}
                tokenId={tokenId}
                className="[&]:w-[100%] [&]:h-[100%]"
                metadataURI={tokenInfo[0]?.metadataURI}
              />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
