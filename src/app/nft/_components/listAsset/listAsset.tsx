"use client";

import { useState } from "react";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { PENNY_AUCTIONC_CONTRACT_ADDRESS } from "@/config";
import {
  LIST_ASSET_STEPS,
  ListAssetComponents,
  ListAssetProps,
} from "@/types/types";
import {
  getErc721WriteContract,
  getPennyAuctionWriteContract,
} from "@/blockchain/contracts";
import { isTokenApproved } from "@/utils/contracts/nftContract";
import { ListAssetConfirmation } from "./listAssetConfirmation";
import { ListAssetForm } from "./listAssetForm";
import { ListAssetSuccess } from "./listAssetSuccess";

export const ListAsset = (props: ListAssetProps) => {
  const {
    handleCloseModal,
    collectionAddress,
    tokenId,
    tokenName,
    listerStatus,
  } = props;

  const { ready, authenticated } = usePrivy();

  const { wallets } = useWallets();

  const { user } = usePrivy();

  const queryClient = useQueryClient();

  const [step, setStep] = useState<LIST_ASSET_STEPS>(
    LIST_ASSET_STEPS.LIST_ASSET_CONFIRMATION
  );

  const [loading, setLoading] = useState(false);

  const [auctionPrice, setAuctionPrice] = useState("0");
  const [auctionStartTime, setAuctionStartTime] = useState("0");

  const handleListAssetStep = (val: LIST_ASSET_STEPS, closeModal?: boolean) => {
    if (closeModal) {
      queryClient.invalidateQueries({
        queryKey: ["auctions", collectionAddress, tokenId],
      });

      handleCloseModal();
    } else {
      setStep(val);
    }
  };

  const listTokenForSale = async (price: string, time: string) => {
    try {
      setLoading(true);
      setAuctionPrice(price);
      setAuctionStartTime(time);

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      if (!listerStatus) {
        toast.error("You are not allowed to list nft for auction");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getPennyAuctionWriteContract(signer).createAuction(
        collectionAddress,
        tokenId,
        price,
        time
      );

      const tx = await response.getTransaction();

      await tx.wait();

      queryClient.invalidateQueries({
        queryKey: ["auctions", collectionAddress, tokenId],
      });

      handleListAssetStep(LIST_ASSET_STEPS.LIST_ASSET_SUCCESS);
    } catch {
      toast.error("Listing failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const approveTokenForSale = async (price: string, time: string) => {
    try {
      setLoading(true);

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      if (!listerStatus) {
        toast.error("Not eligible to list the nft");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const isApproved = await isTokenApproved(
        collectionAddress,
        wallets,
        user
      );

      if (isApproved) {
        listTokenForSale(price, time);
      } else {
        const response = await getErc721WriteContract(
          signer,
          collectionAddress
        ).setApprovalForAll(PENNY_AUCTIONC_CONTRACT_ADDRESS, true);

        const tx = await response.getTransaction();

        await tx.wait();

        listTokenForSale(price, time);
      }
    } catch {
      toast.error("Listing failed! Please try again.");
      setLoading(false);
    }
  };

  const LIST_ASSET_COMPONENTS: ListAssetComponents = {
    [LIST_ASSET_STEPS.LIST_ASSET_CONFIRMATION]: (
      <ListAssetConfirmation
        handleListAssetStep={handleListAssetStep}
        tokenName={tokenName}
      />
    ),
    [LIST_ASSET_STEPS.LIST_ASSET_FORM]: (
      <ListAssetForm
        approveTokenForSale={approveTokenForSale}
        loading={loading}
      />
    ),
    [LIST_ASSET_STEPS.LIST_ASSET_SUCCESS]: (
      <ListAssetSuccess
        handleListAssetStep={handleListAssetStep}
        tokenName={tokenName}
        auctionPrice={auctionPrice}
        auctionStartTime={auctionStartTime}
      />
    ),
  };

  const renderSteps = () => {
    return (
      LIST_ASSET_COMPONENTS[step] ?? (
        <ListAssetConfirmation
          handleListAssetStep={handleListAssetStep}
          tokenName={tokenName}
        />
      )
    );
  };

  return (
    <div
      className="w-[604px] no-scrollbar overflow-auto px-8 pt-8 pb-[30px] bg-black bg-greyGradient max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] border-[4.5px] border-borderColor9 shadow-[0_0_10px_#00D2C9] rounded-[40px]
    "
    >
      {renderSteps()}
    </div>
  );
};
