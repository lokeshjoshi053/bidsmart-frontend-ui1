import Image from "next/image";
import { PrimaryBtn } from "@/components/buttons";
import { PageLoading } from "@/components/loaders/btnLoader";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { getPurchasedPackages } from "@/services/auctionService";
import {
  getCurrentDay,
  getReferralRecieverPackage,
} from "@/utils/contracts/userManager";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import { formatUnits } from "ethers/utils";
import { NotFound } from "@/components/notFound";
import { useState } from "react";
import { getUserManagerWriteContract } from "@/blockchain/contracts";
import toast from "react-hot-toast";

interface SelectPackageProps {
  handleClose: () => void;
}

export const SelectPackage = (props: SelectPackageProps) => {
  const { handleClose } = props;

  const { user, ready, authenticated } = usePrivy();

  const { wallets } = useWallets();

  const [loading, setLoading] = useState("");

  const {
    data: referralRecieverPackage,
    refetch: refetchReferralReceiverPackage,
  } = useQuery({
    queryFn: async () => await getReferralRecieverPackage(user, wallets),
    queryKey: ["referralRecieverPackage", user?.wallet?.address],
    initialData: "-1",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: currentDay, isFetching: isFetchingCurrentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: purchasedPackages, isFetching } = useQuery({
    queryFn: async () =>
      await getPurchasedPackages(user?.wallet?.address!, currentDay),
    queryKey: ["packagePurchased", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
  });

  const handleSelectReferralPackage = async (packageId: string) => {
    setLoading(packageId);

    try {
      if (ready && authenticated) {
        const currentWallet = wallets.filter(
          (v) => v.address === user?.wallet?.address
        );

        if (currentWallet.length) {
          const provider = await currentWallet[0].getEthersProvider();

          const signer = provider.getSigner();

          const response = await getUserManagerWriteContract(
            signer
          ).setReferralRecieverPackage(packageId);

          const tx = await response.getTransaction();

          await tx.wait();

          toast.success("Package selected to get referral rewards");

          refetchReferralReceiverPackage();

          handleClose();
        } else {
          toast.error("Wallet not found");
        }
      } else {
        toast.error("Wallet not found");
      }
    } catch {
      toast.error("Selecting package failed! Please try again.");
    } finally {
      setLoading("");
    }
  };

  const renderSelectBtn = (id: string) => {
    if (referralRecieverPackage === id) {
      return (
        <div className="w-full h-[45px] max-[700px]:w-[300px] max-[500px]:w-full">
          <PrimaryBtn 
            btnText="Selected" 
            className="[&]:text-base [&]:font-semibold"
          />
        </div>
      );
    } else {
      return (
        <div className="w-full h-[45px] max-[700px]:w-[300px] max-[500px]:w-full">
          <PrimaryBtn
            btnText="Select to get Referral Rewards"
            onClick={() => handleSelectReferralPackage(id)}
            isDisabled={loading !== ""}
            loading={loading === id}
            className="[&]:text-base [&]:font-semibold"
          />
        </div>
      );
    }
  };

  const renderPackages = () => {
    if (isFetchingCurrentDay || isFetching) {
      return <PageLoading />;
    } else {
      if (Array.isArray(purchasedPackages)) {
        if (purchasedPackages.length) {
          return purchasedPackages.map((v) => (
            <div
              key={v.id}
              className="mt-5 p-4 grid grid-cols-[64px_minmax(0,_1fr)_200px] gap-4 bg-bgColor16 rounded-[20px] items-center max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center max-[700px]:p-5"
            >
              <div className="w-full h-16 relative max-[700px]:w-16 rounded-lg overflow-hidden">
                <Image
                  src={"/nft-example2.png"}
                  fill
                  alt="collection"
                  className="object-cover"
                />
              </div>

              <div className="max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center">
                <h1
                  className={`${SourceSans3.className} text-base text-white font-bold`}
                >
                  Package ID: {v.id}
                </h1>

                <div>
                  <p
                    className={`${SourceSans3.className} text-base text-fontColor2 font-bold`}
                  >
                    $ {formatUnits(v.currentTotalPackageValue, 6)}
                  </p>
                </div>
              </div>

              <div className="max-[500px]:w-full">{renderSelectBtn(v.id)}</div>
            </div>
          ));
        }

        return <NotFound />;
      }

      return <NotFound />;
    }
  };

  return (
    <div className="w-[656px] p-8 no-scrollbar overflow-auto bg-black bg-greyGradient rounded-[40px] border-[4.5px] border-borderColor9 shadow-[0_0_10px_#00D2C9] text-white max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px]">
      <h1
        className={`${PlusJakartaSans.className} text-xl text-fontColor2 font-medium text-center`}
      >
        SELECT PACKAGE
      </h1>

      <div className="mt-5">{renderPackages()}</div>
    </div>
  );
};
