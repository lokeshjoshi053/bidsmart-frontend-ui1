"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import BigNumber from "bignumber.js";
import { PrimaryBtn } from "@/components/buttons";
import { PlusJakartaSans } from "@/fonts";
import { ClaimPerformanceBonusProps } from "@/types/types";
import { useEffect } from "react";
import { fireHeartConfetti } from "@/utils/helpers";

export const PerformanceBonusMilestone = (
  props: ClaimPerformanceBonusProps
) => {
  const { handleCloseModal, currentPerformanceBonus } = props;

  useEffect(() => {
    fireHeartConfetti();

    const audio = new Audio("/cha-ching.mp3");
    audio.play().catch((error) => console.error("Audio play failed", error));

    return () => {
      audio.pause();
      audio.currentTime = 0; // Reset the audio on unmount
    };
  }, []);

  const router = useRouter();

  const renderPerformanceBonus = () => {
    const isGreaterThan500 = new BigNumber(currentPerformanceBonus || "0").gte(
      "500000000"
    );

    return isGreaterThan500 ? "500" : "100";
  };

  const handlebuy = () => {
    router.push("/buy-packages");
    handleCloseModal(renderPerformanceBonus());
  };

  const handleWithdraw = () => {
    router.push("/profile/me/withdraw");
    handleCloseModal(renderPerformanceBonus());
  };

  return (
    <div
      className="w-[656px] bg-popupGradient backdrop-blur-[400px] rounded-[40px] max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] no-scrollbar bg-black text-fontColor2 space-y-3 p-5 relative"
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
      <button
        className="w-4 h-4 absolute top-5 right-5 flex items-center justify-center"
        onClick={() => handleCloseModal(renderPerformanceBonus())}
      >
        <Image
          src={"/cross-icon.svg"}
          alt="close"
          className="object-cover"
          width={16}
          height={16}
        />
      </button>
      {/* Trophy Image */}
      <div className="flex justify-center">
        <Image
          src={"/trophy.png"}
          alt="trophy"
          width={100}
          height={100}
          className="object-contain"
        />
      </div>
      <h1
        className={`${PlusJakartaSans.className} text-3xl font-medium text-center`}
      >
        WAY TO GO!
      </h1>
      <p
        className={`${PlusJakartaSans.className} text-xl font-medium text-center uppercase leading-8`}
      >
        YOU HIT THE FIRST MILESTONE OF
      </p>
      <h1
        className={`${PlusJakartaSans.className} text-[96px] font-bold text-center max-[700px]:text-[48px]`}
      >
        <span className="bg-gradient-to-r from-bgColor12 to-bgColor14 inline-block text-transparent bg-clip-text font-bold">
          ${renderPerformanceBonus()}
        </span>
      </h1>
      <p
        className={`py-2 ${PlusJakartaSans.className} text-sm text-fontColor2 font-medium text-center px-3`}
      >
        IN PERFORMANCE BONUSES
      </p>
      <p
        className={`${PlusJakartaSans.className} text-xs text-fontColor7 font-medium text-center`}
      >
        Congratulations! 🎉 You qualify now to:
      </p>
      <div className="mt-[25px] px-4 flex items-center gap-5 max-[700px]:flex-col max-[700px]:px-0">
        <div className="w-full h-[45px] max-[500px]:h-[45px]">
          <PrimaryBtn
            btnText={`BUY ${renderPerformanceBonus()} DOLLAR BID PACKAGE`}
            className="[&&]:text-lg"
            onClick={() => handlebuy()}
          />
        </div>
        <div className="w-full h-[45px] max-[500px]:h-[45px]">
          <PrimaryBtn
            btnText="WITHDRAW THE FUNDS"
            className="[&&]:text-lg"
            onClick={() => handleWithdraw()}
          />
        </div>
      </div>
    </div>
  );
};
