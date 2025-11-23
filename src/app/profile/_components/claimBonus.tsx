"use client";

import { getUserManagerWriteContract } from "@/blockchain/contracts";
import { PrimaryBtn } from "@/components/buttons";
import { PlusJakartaSans } from "@/fonts";
import { ClaimBonusProps } from "@/types/types";
import { fireHeartConfetti } from "@/utils/helpers";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export const ClaimBonus = (props: ClaimBonusProps) => {
  const { handleCloseModal, packageId } = props;

  useEffect(() => {
    fireHeartConfetti();

    const audio = new Audio("/cha-ching.mp3");
    audio.play().catch((error) => console.error("Audio play failed", error));

    return () => {
      audio.pause();
      audio.currentTime = 0; // Reset the audio on unmount
    };
  }, []);

  const [loading, setLoading] = useState(false);

  const { authenticated, ready, user } = usePrivy();

  const { wallets } = useWallets();

  const handleClaimBonus = async () => {
    try {
      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (ready && authenticated && packageId) {
        setLoading(true);

        const provider = await currentWallet[0].getEthersProvider();
        const signer = provider.getSigner();

        const response = await getUserManagerWriteContract(
          signer
        ).redeemPerformanceBonus(packageId);

        const tx = await response.getTransaction();

        await tx.wait();

        toast.success("Bonus claimed");

        handleCloseModal();
      } else {
        toast.error("Wallet not found");
      }
    } catch {
      toast.error("Claiming bonus failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="w-[656px] bg-popupGradient backdrop-blur-[400px] rounded-[40px] max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] bg-black text-fontColor2 space-y-3 p-5"
      style={{
        border: "4.5px solid #00D2C9",
        boxShadow: `
          0px 0px 3px 0px #00D2C9,
          0px 0px 7px 0px #00D2C9,
          0px 0px 15px 0px #00D2C9,
          0px 0px 30px 0px #00D2C9,
          0px 0px 60px 0px #00D2C9,
          0px 0px 120px 0px #00D2C9
        `,
      }}
    >
      <h1
        className={`${PlusJakartaSans.className} text-3xl font-medium text-center`}
      >
        DAILY BONUS PERFORMANCE
      </h1>
      <p
        className={`${PlusJakartaSans.className} text-xl font-medium text-center uppercase leading-8`}
      >
        YOU HAVE A PERFORMANCE BONUS <br /> TO BE CLAIMED
      </p>
      <p
        className={`py-2 ${PlusJakartaSans.className} text-sm text-fontColor2 font-medium text-center px-3`}
      >
        “Remind that if this bonus is not claimed in the next 24h it will be gone..”
      </p>
      <div className="w-[150px] h-[30px] mt-6 mx-auto">
        <PrimaryBtn
          btnText="CLAIM NOW"
          className="[&]:tracking-[0.1em] [&]:text-xs [&]:font-bold"
          onClick={() => handleClaimBonus()}
          loading={loading}
        />
      </div>
    </div>
  );
};
