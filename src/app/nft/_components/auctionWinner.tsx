"use client";

import { useEffect, useState } from "react";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQueryClient } from "@tanstack/react-query";
import { PlusJakartaSans, PromptFont } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import {
  getPennyAuctionWriteContract,
  getUsdcWriteContract,
} from "@/blockchain/contracts";
import { AuctionWinnerProps } from "@/types/types";
import { PENNY_AUCTIONC_CONTRACT_ADDRESS } from "@/config";
import toast from "react-hot-toast";
import { fireHeartConfetti } from "@/utils/helpers";

export const AuctionWinner = (props: AuctionWinnerProps) => {
  useEffect(() => {
    fireHeartConfetti();

    const audio = new Audio("/cha-ching.mp3");
    audio.play().catch((error) => console.error("Audio play failed", error));

    return () => {
      audio.pause();
      audio.currentTime = 0; // Reset the audio on unmount
    };
  }, []);

  const { authenticated, ready } = usePrivy();

  const { wallets } = useWallets();

  const queryClient = useQueryClient();

  const [loading, setLoading] = useState(false);

  const { handleCloseModal, auctions, collectionAddress, tokenId } = props;

  const handleClaim = () => {
    approveUsdc();
  };

  const approveUsdc = async () => {
    try {
      if (ready && authenticated && auctions.length) {
        setLoading(true);

        const provider = await wallets[0].getEthersProvider();
        const signer = provider.getSigner();

        const currentPrice = auctions[0].currentPrice;

        const response = await getUsdcWriteContract(signer).approve(
          PENNY_AUCTIONC_CONTRACT_ADDRESS,
          currentPrice
        );

        const tx = await response.getTransaction();

        await tx.wait();

        claimNftToken();
      }
    } catch (err) {
      setLoading(false);
      toast.error("Approval failed! Please try again.");
    }
  };

  const claimNftToken = async () => {
    try {
      if (ready && authenticated && auctions.length) {
        setLoading(true);

        const provider = await wallets[0].getEthersProvider();
        const signer = provider.getSigner();

        const auctionId = auctions[0].auctionId;

        const response = await getPennyAuctionWriteContract(signer).claim(
          auctionId
        );

        const tx = await response.getTransaction();

        await tx.wait();

        queryClient.invalidateQueries({
          queryKey: ["auctions", collectionAddress, tokenId],
        });

        queryClient.invalidateQueries({
          queryKey: ["owner", collectionAddress, tokenId],
        });

        toast.success("Nft claimed!");

        handleCloseModal();
      }
    } catch {
      toast.error("Claim failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="w-[604px] no-scrollbar overflow-auto px-8 pt-8 pb-[30px] bg-black bg-greyGradient max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] border-[4.5px] border-borderColor9 shadow-[0_0_10px_#00D2C9] rounded-[40px] text-white text-center space-y-5 font-medium
    "
    >
      <h1 className={`${PlusJakartaSans.className} text-2xl mt-2 `}>
        NFT Bid Result
      </h1>

      <h1 className={`${PromptFont.className} text-4xl  uppercase`}>
        AUCTION WON!
      </h1>

      <p
        className={`${PlusJakartaSans.className} text-sm  text-center w-[80%] mx-auto`}
      >
        Congratulations! 🎉 The auction has concluded, and you&apos;re the
        winner! Prepare to welcome your new NFT into your collection. Please
        proceed with the finalization steps. Thank you for participating!
      </p>

      <div className="mx-auto w-[220px] h-[45px] max-[500px]:w-[80%]">
        <PrimaryBtn
          btnText="CLAIM"
          className="[&&]:text-lg"
          onClick={() => {
            handleClaim();
          }}
          loading={loading}
        />
      </div>
    </div>
  );
};
