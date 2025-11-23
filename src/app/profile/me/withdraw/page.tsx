"use client";

import { useState } from "react";
import { formatUnits } from "ethers";
import toast from "react-hot-toast";
import BigNumber from "bignumber.js";
import { useQuery } from "@tanstack/react-query";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { getCurrentDay } from "@/utils/contracts/userManager";
import { getPurchasedPackages } from "@/services/auctionService";
import { getReferralBonus } from "@/services/userService";
import { getUserManagerWriteContract } from "@/blockchain/contracts";
import { WITHDRAW_PROCESS, WITHDRAW_TABS } from "@/types/types";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import { getValues } from "@/utils/constant";
import Link from "next/link";

const WithdrawToWallet = () => {
  const { user, authenticated, ready } = usePrivy();
  const { wallets } = useWallets();

  const [process, setProcess] = useState<WITHDRAW_PROCESS>(
    WITHDRAW_PROCESS.NONE
  );

  const { packageIndex } = useSelector((state: RootState) => state.user);

  const { data: currentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: purchasedPackages, refetch: refetchPurchasedPackages } =
    useQuery({
      queryFn: async () =>
        await getPurchasedPackages(user?.wallet?.address!, currentDay),
      queryKey: ["packagePurchased", user?.wallet?.address],
      initialData: [],
      enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
    });

  const { data: referralBonus, refetch: refetchReferralBonus } = useQuery({
    queryFn: async () =>
      await getReferralBonus({
        id: user?.wallet?.address!,
      }),
    queryKey: ["referralBonus", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  const handleWithdrawPerformanceBonus = async () => {
    try {
      setProcess(WITHDRAW_PROCESS.CLAIM_PERFORMANCE);

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      if (!purchasedPackages?.length) {
        toast.error("No active package found");
        return;
      }

      const currentPerformanceBonus = new BigNumber(
        purchasedPackages[packageIndex]?.currentPerformanceBonus || "0"
      );

      if (
        !currentPerformanceBonus.gte(getValues().WITHDRAW_PERFORMANCE_LIMIT)
      ) {
        toast.error("Cannot claim since performance bonus is less than $100");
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

      const response = await getUserManagerWriteContract(
        signer
      ).claimPerformanceRewards(purchasedPackages[packageIndex]?.id);

      const tx = await response.getTransaction();

      await tx.wait();

      toast.success("Performance bonus claimed");

      refetchPurchasedPackages();
    } catch {
      toast.error("Performance bonus claim failed! Please try again.");
    } finally {
      setProcess(WITHDRAW_PROCESS.NONE);
    }
  };

  const handleWithdrawReferralBonus = async () => {
    try {
      setProcess(WITHDRAW_PROCESS.CLAIM_REFERRAL);

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      if (!referralBonus.length) {
        toast.error("No Referral bonus found");
        return;
      }

      const currentReferralBonus = new BigNumber(
        referralBonus[0]?.amount || "0"
      );

      if (!currentReferralBonus.gt("0")) {
        toast.error("Cannot claim since referral bonus is $0");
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

      const response = await getUserManagerWriteContract(
        signer
      ).claimReferralBonus();

      const tx = await response.getTransaction();

      await tx.wait();

      toast.success("Referral bonus claimed");

      refetchReferralBonus();
    } catch {
      toast.error("Referral bonus claim failed! Please try again.");
    } finally {
      setProcess(WITHDRAW_PROCESS.NONE);
    }
  };

  return (
    <div className="">
      <h1
        className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold text-center tracking-[8px] max-[1100px]:text-2xl max-[700px]:text-base`}
      >
        WITHDRAWABLE BALANCE
      </h1>

      <div className="mt-[27px] flex items-center justify-center gap-20 max-[700px]:flex-col max-[700px]:gap-3 max-[700px]:mt-3">
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center max-[1100px]:text-xl max-[700px]:text-base`}
          >
            PERFORMANCE <br />
            BONUS
          </h1>

          <div className="mt-[17px]">
            <p
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center max-[1100px]:text-xl max-[700px]:text-base`}
            >
              ${" "}
              {formatUnits(
                purchasedPackages[packageIndex]?.currentPerformanceBonus || "0",
                6
              )}
            </p>
          </div>
        </div>
        <div className="w-[267px] h-[39px] max-[400px]:w-full">
          <PrimaryBtn
            btnText="WITHDRAW"
            onClick={() => handleWithdrawPerformanceBonus()}
            loading={process === WITHDRAW_PROCESS.CLAIM_PERFORMANCE}
            isDisabled={process !== WITHDRAW_PROCESS.NONE}
          />
        </div>
      </div>

      <div className="mt-16 flex items-center justify-center gap-20 max-[700px]:flex-col max-[700px]:gap-3 max-[700px]:mt-3">
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center max-[1100px]:text-xl max-[700px]:text-base`}
          >
            REFERAL <br />
            COMMISSIONS
          </h1>

          <div className="mt-[17px]">
            <p
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center max-[1100px]:text-xl max-[700px]:text-base`}
            >
              ${formatUnits(referralBonus[0]?.amount || "0", 6)}
            </p>
          </div>
        </div>
        <div className="w-[267px] h-[39px] max-[400px]:w-full">
          <PrimaryBtn
            btnText="WITHDRAW"
            onClick={() => handleWithdrawReferralBonus()}
            loading={process === WITHDRAW_PROCESS.CLAIM_REFERRAL}
            isDisabled={process !== WITHDRAW_PROCESS.NONE}
          />
        </div>
      </div>
    </div>
  );
};

const SwapComponent = () => {
  return (
    <div>
      <div className="mt-6 flex items-center justify-center">
        <div
          style={{
            width: "600px",
            height: "600px",
            display: "inline-block",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <iframe
            src="https://app.uniswap.org/#/swap?exactField=input&exactAmount=10"
            style={{
              width: "100%",
              height: "100%",
            }}
            title="uniswap"
          />
        </div>
      </div>
    </div>
  );
};

const OffRampComponent = () => {
  return (
    <div className="h-[300px] flex items-center justify-center">
      <Link href={"/off-ramp/login"} prefetch={false}>
        <div className="w-[267px] h-[39px] max-[400px]:w-full">
          <PrimaryBtn btnText="OFF RAMP" />
        </div>
      </Link>
    </div>
  );
};

const Page = () => {
  const [activeTab, setActiveTab] = useState<WITHDRAW_TABS>(
    WITHDRAW_TABS.WALLET
  );

  const renderContent = () => {
    switch (activeTab) {
      case WITHDRAW_TABS.SWAP:
        return <SwapComponent />;

      case WITHDRAW_TABS.OFF_RAMP:
        return <OffRampComponent />;

      case WITHDRAW_TABS.WALLET:
      default:
        return <WithdrawToWallet />;
    }
  };

  return (
    <div className="px-12 pt-12 pb-[72px] bg-transparent  max-[700px]:p-3">
      <div className="grid grid-cols-3 border border-borderColor14 rounded-xl">
        <button
          className={`p-4 ${
            PlusJakartaSans.className
          } text-lg  font-semibold rounded-xl border-1 border-borderColor14  ${
            activeTab === WITHDRAW_TABS.WALLET
              ? "bg-bgColor14 text-fontColor15"
              : "bg-transparent text-fontColor2"
          }`}
          onClick={() => setActiveTab(WITHDRAW_TABS.WALLET)}
        >
          DEPOSIT TO WALLET
        </button>
        <button
          className={`p-4 ${
            PlusJakartaSans.className
          } text-lg font-semibold rounded-xl  ${
            activeTab === WITHDRAW_TABS.SWAP
               ? "bg-bgColor14 text-fontColor15"
              : "bg-transparent text-fontColor2"
          }`}
          onClick={() => setActiveTab(WITHDRAW_TABS.SWAP)}
        >
          SWAP
        </button>
        <button
          className={`p-4 ${
            PlusJakartaSans.className
          } text-lg  font-semibold rounded-xl ${
            activeTab === WITHDRAW_TABS.OFF_RAMP
               ? "bg-bgColor14 text-fontColor15"
              : "bg-transparent text-fontColor2"
          }`}
          onClick={() => setActiveTab(WITHDRAW_TABS.OFF_RAMP)}
        >
          OFF RAMP
        </button>
      </div>
      <div className="pt-12"> {renderContent()}</div>
    </div>
  );
};

export default Page;
