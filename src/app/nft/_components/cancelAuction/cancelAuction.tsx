"use client";

import { useState } from "react";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQueryClient } from "@tanstack/react-query";
import {
  CANCEL_AUCTION_STEPS,
  CancelAuctionComponents,
  CancelAuctionProps,
} from "@/types/types";
import { getPennyAuctionWriteContract } from "@/blockchain/contracts";
import { CancelConfirmation } from "./cancelConfirmation";
import { CancelSuccess } from "./cancelSuccess";
import toast from "react-hot-toast";

export const CancelAuction = (props: CancelAuctionProps) => {
  const { handleCloseModal, auctions, collectionAddress, tokenId } = props;

  const { ready, authenticated } = usePrivy();

  const { wallets } = useWallets();

  const queryClient = useQueryClient();

  const [step, setStep] = useState<CANCEL_AUCTION_STEPS>(
    CANCEL_AUCTION_STEPS.CANCEL_CONFIRM
  );

  const [loading, setLoading] = useState(false);

  const handleInvalidateQueries = () => {
    queryClient.invalidateQueries({
      queryKey: ["auctions", collectionAddress, tokenId],
    });

    queryClient.invalidateQueries({
      queryKey: ["owner", collectionAddress, tokenId],
    });
  };

  const handleCancelAuctionStep = (
    val: CANCEL_AUCTION_STEPS,
    closeModal?: boolean
  ) => {
    if (closeModal) {
      handleInvalidateQueries();

      handleCloseModal();
    } else {
      setStep(val);
    }
  };

  const cancelAuction = async () => {
    if (ready && authenticated && auctions.length) {
      try {
        setLoading(true);

        const auctionId = auctions[0].auctionId;

        const provider = await wallets[0].getEthersProvider();
        const signer = provider.getSigner();

        const response = await getPennyAuctionWriteContract(
          signer
        ).cancelAuction(auctionId);

        const tx = await response.getTransaction();

        await tx.wait();

        handleInvalidateQueries();

        handleCancelAuctionStep(CANCEL_AUCTION_STEPS.CANCEL_SUCCESS);
      } catch (err: any) {
        toast.error("Cancel auction failed! Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  const LIST_ASSET_COMPONENTS: CancelAuctionComponents = {
    [CANCEL_AUCTION_STEPS.CANCEL_CONFIRM]: (
      <CancelConfirmation cancelAuction={cancelAuction} loading={loading} />
    ),
    [CANCEL_AUCTION_STEPS.CANCEL_SUCCESS]: (
      <CancelSuccess handleCancelAuctionStep={handleCancelAuctionStep} />
    ),
  };

  const renderSteps = () => {
    return (
      LIST_ASSET_COMPONENTS[step] ?? (
        <CancelConfirmation cancelAuction={cancelAuction} loading={loading} />
      )
    );
  };

  return (
    <div
      className="w-[636px] no-scrollbar overflow-auto p-5 bg-black bg-greyGradient  max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] border-[4.5px] border-borderColor9 shadow-[0_0_10px_#00D2C9] rounded-[40px]
    "
    >
      
      {renderSteps()}
    </div>
  );
};
