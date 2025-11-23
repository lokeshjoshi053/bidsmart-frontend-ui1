"use client";

import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { getRestockingFeePercent } from "@/utils/contracts/pennyAuction";
import { formatUnits } from "ethers/utils";
import { Auction, PAY_RESTOCKING_FEE } from "@/types/types";
import BigNumber from "bignumber.js";
import toast from "react-hot-toast";
import { PENNY_AUCTIONC_CONTRACT_ADDRESS } from "@/config";
import { useState } from "react";
import {
  getPennyAuctionWriteContract,
  getUsdcWriteContract,
} from "@/blockchain/contracts";
import { getCurrentDay } from "@/utils/contracts/userManager";
import { getPurchasedPackages } from "@/services/auctionService";
import { getReferralBonus } from "@/services/userService";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { formatter } from "@/utils/helpers";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";

interface ForfietAssetProps {
  auctions: Auction[];
  handlePayRestockingFeeSuccess: () => void;
  handleCancel: () => void;
}

export const ForfietAsset = (props: ForfietAssetProps) => {
  const { auctions, handlePayRestockingFeeSuccess, handleCancel } = props;

  const { user, ready, authenticated } = usePrivy();

  const { wallets } = useWallets();

  const [loading, setLoading] = useState<PAY_RESTOCKING_FEE>(
    PAY_RESTOCKING_FEE.IDLE
  );

  const { packageIndex } = useSelector((state: RootState) => state.user);

  const { data: restockingFeePercent } = useQuery({
    queryFn: async () => await getRestockingFeePercent(user, wallets),
    queryKey: ["restockingFeePercent"],
    initialData: "0",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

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

  const { data: usdcBalance, refetch: refetchUsdcBalance } = useQuery({
    queryFn: async () => await getUsdcBalance(user, wallets),
    queryKey: ["usdcBalance", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(wallets.length) && Boolean(user?.wallet?.address),
    initialData: "0",
  });

  const resetStates = () => {
    refetchPurchasedPackages();
    refetchReferralBonus();
    refetchUsdcBalance();
    handlePayRestockingFeeSuccess();
  };

  const calcRestockingFee = () => {
    const total = new BigNumber(auctions[0]?.currentPrice || 0)
      .mul(restockingFeePercent)
      .div(10000);

    return total.toFixed();
  };

  const approveUsdc = async () => {
    try {
      const fee = calcRestockingFee();

      if (fee === "0") {
        toast.error("Invalid restocking fee");
        return;
      }

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      setLoading(PAY_RESTOCKING_FEE.USING_USDC);

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const response = await getUsdcWriteContract(signer).approve(
        PENNY_AUCTIONC_CONTRACT_ADDRESS,
        fee
      );

      const tx = await response.getTransaction();

      await tx.wait();

      payRestockingFeeUsingUsdc();
    } catch {
      toast.error("Approval failed! Please try again.");
      setLoading(PAY_RESTOCKING_FEE.IDLE);
    }
  };

  const payRestockingFeeUsingUsdc = async () => {
    try {
      const fee = calcRestockingFee();

      if (fee === "0") {
        toast.error("Invalid restocking fee");
        return;
      }

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      setLoading(PAY_RESTOCKING_FEE.USING_USDC);

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const auctionId = auctions[0].auctionId;

      const response = await getPennyAuctionWriteContract(
        signer
      ).payRestockingFees(auctionId, [], false);

      const tx = await response.getTransaction();

      await tx.wait();

      resetStates();

      toast.success("Restocking fee paid successfully");
    } catch {
      toast.error("Payment failed! Please try again.");
    } finally {
      setLoading(PAY_RESTOCKING_FEE.IDLE);
    }
  };

  const payRestockingFeeUsingPerformanceBonus = async () => {
    try {
      const fee = calcRestockingFee();

      if (fee === "0") {
        toast.error("Invalid restocking fee");
        return;
      }

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      if (!purchasedPackages.length) {
        toast.error("Package not found");
        return;
      }

      const performanceBonus =
        purchasedPackages[packageIndex]?.currentPerformanceBonus || "0";

      if (performanceBonus === "0") {
        toast.error("Bonus is 0");
        return;
      }

      const isFeeGreaterThanBonus = new BigNumber(fee).gt(performanceBonus);

      if (isFeeGreaterThanBonus) {
        toast.error("Restocking fee is greater than performance bonus");
        return;
      }

      setLoading(PAY_RESTOCKING_FEE.USING_PERFORMANCE_BONUS);

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const auctionId = auctions[0].auctionId;

      const response = await getPennyAuctionWriteContract(
        signer
      ).payRestockingFees(
        auctionId,
        [purchasedPackages[packageIndex]?.id],
        false
      );

      const tx = await response.getTransaction();

      await tx.wait();

      handlePayRestockingFeeSuccess();

      toast.success("Restocking fee paid successfully");
    } catch {
      toast.error("Payment failed! Please try again.");
    } finally {
      setLoading(PAY_RESTOCKING_FEE.IDLE);
    }
  };

  const payRestockingFeeUsingReferralBonus = async () => {
    try {
      const fee = calcRestockingFee();

      if (fee === "0") {
        toast.error("Invalid restocking fee");
        return;
      }

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet.length) {
        toast.error("Wallet not found");
        return;
      }

      const referralBonusAmt = referralBonus[0]?.amount || "0";

      if (referralBonusAmt === "0") {
        toast.error("Bonus is 0");
        return;
      }

      const isFeeGreaterThanBonus = new BigNumber(fee).gt(referralBonusAmt);

      if (isFeeGreaterThanBonus) {
        toast.error("Restocking fee is greater than referral bonus");
        return;
      }

      setLoading(PAY_RESTOCKING_FEE.USING_REFERRAL);

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const auctionId = auctions[0].auctionId;

      const response = await getPennyAuctionWriteContract(
        signer
      ).payRestockingFees(auctionId, [], true);

      const tx = await response.getTransaction();

      await tx.wait();

      resetStates();

      toast.success("Restocking fee paid successfully");
    } catch (err) {
      toast.error("Payment failed! Please try again.");
    } finally {
      setLoading(PAY_RESTOCKING_FEE.IDLE);
    }
  };

  return (
    <div
      className="w-[604px] no-scrollbar overflow-auto px-8 pt-8 pb-[30px] bg-black bg-greyGradient max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] border-[4.5px] border-borderColor9 shadow-[0_0_10px_#00D2C9] rounded-[40px] text-white  
    "
    >
      <h1
        className={`${PlusJakartaSans.className} text-xl  font-medium text-center`}
      >
        Forfeit NFT by paying restocking fees
      </h1>

      <p
        className={`mt-[22px] ${PlusJakartaSans.className} text-xs font-semibold text-center`}
      >
        You need to pay the restocking fee for if you want to continue Prepare
        to welcome your new NFT into your collection. Please proceed with the
        finalization steps. Thank you for participating!
      </p>

      <div className="w-[75%] mx-auto mt-[17px] flex items-center justify-between">
        <h1 className={`${SourceSans3.className} text-sm  font-normal`}>Fee</h1>

        <p className={`${SourceSans3.className} text-sm  font-normal`}>
          (${formatUnits(calcRestockingFee(), 6)})
        </p>
      </div>

      <div className="w-[484px] mt-[30px] mx-auto grid grid-cols-2 gap-16 max-[700px]:w-full max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center max-[700px]:gap-3">
        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base  font-medium text-center`}
          >
            BONUS
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px]  font-medium text-center`}
          >
            $
            {formatUnits(
              purchasedPackages[packageIndex]?.currentPerformanceBonus || "0",
              6
            )}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px]  font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[35px] mt-[30px] max-[700px]:mt-3">
            <PrimaryBtn
              btnText="PAY NOW"
              className="[&]:text-base [&]:font-semibold [&]:tracking-[3px]"
              onClick={() => {
                payRestockingFeeUsingPerformanceBonus();
              }}
              loading={loading === PAY_RESTOCKING_FEE.USING_PERFORMANCE_BONUS}
              isDisabled={loading !== PAY_RESTOCKING_FEE.IDLE}
            />
          </div>
        </div>

        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base  font-medium text-center`}
          >
            COMMISSIONS
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px]  font-medium text-center`}
          >
            ${formatUnits(referralBonus[0]?.amount || "0", 6)}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px]  font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[35px] mt-[30px] max-[700px]:mt-3">
            <PrimaryBtn
              btnText="PAY NOW"
              className="[&]:text-base [&]:font-semibold [&]:tracking-[3px]"
              onClick={() => {
                payRestockingFeeUsingReferralBonus();
              }}
              loading={loading === PAY_RESTOCKING_FEE.USING_REFERRAL}
              isDisabled={loading !== PAY_RESTOCKING_FEE.IDLE}
            />
          </div>
        </div>
      </div>

      <div className="w-[484px] mt-[30px] mx-auto grid grid-cols-2 gap-16 max-[700px]:w-full max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center max-[700px]:gap-3">
        <div className="max-[700px]:hidden">
          <div className="h-[63px]"></div>
          <h3
            className={`${PlusJakartaSans.className} text-base  font-medium text-center`}
          >
            CANCEL
          </h3>

          <div className="w-full h-[35px] mt-[30px] max-[700px]:mt-3">
            <PrimaryBtn
              btnText="CANCEL"
              className="[&]:text-base [&]:font-semibold [&]:tracking-[3px]"
              onClick={() => {
                handleCancel();
              }}
              isDisabled={loading !== PAY_RESTOCKING_FEE.IDLE}
            />
          </div>
        </div>

        <div className="max-[700px]:w-full">
          <h3
            className={`${PlusJakartaSans.className} text-base  font-medium text-center`}
          >
            WALLET(USDC)
          </h3>
          <h1
            className={`${PlusJakartaSans.className} text-[32px]  font-medium text-center`}
          >
            ${formatter.renderPriceInShort(formatUnits(usdcBalance, 6))}
          </h1>
          <p
            className={`${PlusJakartaSans.className} text-[10px]  font-medium text-center opacity-50`}
          >
            CURRENT BALANCE
          </p>
          <div className="w-full h-[35px] mt-[30px] max-[700px]:mt-3">
            <PrimaryBtn
              btnText="PAY NOW"
              className="[&]:text-base [&]:font-semibold [&]:tracking-[3px]"
              onClick={() => {
                approveUsdc();
              }}
              loading={loading === PAY_RESTOCKING_FEE.USING_USDC}
              isDisabled={loading !== PAY_RESTOCKING_FEE.IDLE}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
