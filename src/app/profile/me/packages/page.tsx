"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import toast from "react-hot-toast";
import { formatUnits } from "ethers/utils";
import { SourceSans3 } from "@/fonts";
import {
  getCurrentDay,
  getReferralRecieverPackage,
} from "@/utils/contracts/userManager";
import {
  getALlPurchasedPackages,
  getPurchasedPackages,
} from "@/services/auctionService";
import { getTimeRemaining } from "@/utils/helpers";
import { NotFound } from "@/components/notFound";
import { PageLoading } from "@/components/loaders/btnLoader";
import { PrimaryBtn } from "@/components/buttons";
import { getUserManagerWriteContract } from "@/blockchain/contracts";
import { useState } from "react";
import Link from "next/link";
import { getUserRegistered } from "@/services/userService";
import { ENROLLMENT_TYPES, SubPackages } from "@/types/types";

const Page = () => {
  const { wallets } = useWallets();

  const { user, ready, authenticated } = usePrivy();

  const [loading, setLoading] = useState("");

  const { data: currentDay, isFetching: isFetchingCurrentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const {
    data: referralRecieverPackage,
    refetch: refetchReferralReceiverPackage,
  } = useQuery({
    queryFn: async () => await getReferralRecieverPackage(user, wallets),
    queryKey: ["referralRecieverPackage", user?.wallet?.address],
    initialData: "-1",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const {
    data: purchasedPackages,
    isFetching,
    refetch: refetchPurchasedPackages,
  } = useQuery({
    queryFn: async () =>
      await getPurchasedPackages(user?.wallet?.address!, currentDay),
    queryKey: ["packagePurchased", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
  });

  const { data: allPackagePurchased, refetch: refetchAllPackagePurchase } =
    useQuery({
      queryFn: async () =>
        await getALlPurchasedPackages(user?.wallet?.address!, currentDay),
      queryKey: ["allPackagePurchased", user?.wallet?.address],
      initialData: [],
      enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
    });

  const { data: userRegistered } = useQuery({
    queryFn: async () =>
      await getUserRegistered({ id: user?.wallet?.address! }),
    queryKey: ["userRegistered", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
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

  const renderPackages = () => {
    if (isFetchingCurrentDay || isFetching) {
      return <PageLoading />;
    } else {
      if (Array.isArray(allPackagePurchased)) {
        if (allPackagePurchased.length) {
          return allPackagePurchased.map((v) => (
            <div
              key={v.id}
              className="mt-5 grid grid-cols-[64px_minmax(0,_1fr)_200px] gap-2 max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center"
            >
              <div className="w-full h-16 relative max-[700px]:w-16">
                <Image
                  src={"/nft-example2.png"}
                  fill
                  alt="collection"
                  className="object-cover"
                />
              </div>

              <div className="max-[700px]:flex max-[700px]:flex-col max-[700px]:items-center">
                <h1
                  className={`${SourceSans3.className} text-base text-fontColor2 font-bold`}
                >
                  package id: {v.id}
                </h1>

                <div>
                  <p
                    className={`${SourceSans3.className} text-base text-fontColor2 font-bold`}
                  >
                    $ {formatUnits(v.currentTotalPackageValue, 6)}
                  </p>
                </div>

                <div className="pt-5">
                  {v.subPackages.map((subpackage) => (
                    <div
                      key={subpackage.id}
                      className="mt-3 grid grid-cols-[64px_minmax(0,_1fr)] gap-2"
                    >
                      <div className="w-full h-16 relative">
                        <Image
                          src={"/nft-example2.png"}
                          fill
                          alt="collection"
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <h1
                          className={`${SourceSans3.className} text-base text-fontColor2 font-bold`}
                        >
                          sub-package id: {subpackage.id}
                        </h1>

                        <div>
                          <p
                            className={`${SourceSans3.className} text-base text-fontColor2 font-bold`}
                          >
                            $ {formatUnits(subpackage.packageAmount, 6)}
                          </p>
                        </div>
                        <div>
                          <p
                            className={`${SourceSans3.className} text-xs text-fontColor2 font-normal`}
                          >
                            EXPIRATION:{" "}
                            {getTimeRemaining(subpackage.expirationTime)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="max-[500px]:w-full">
                {renderSelectBtn(v.id)}
                {renderRemoveExpiredPackagesBtn(v.id, v?.subPackages)}
              </div>
            </div>
          ));
        }

        return <NotFound />;
      }

      return <NotFound />;
    }
  };

  const renderSelectBtn = (id: string) => {
    if (referralRecieverPackage === id) {
      return (
        <div className="w-full h-[39px] max-[700px]:w-[300px] max-[500px]:w-full">
          <PrimaryBtn btnText="Selected" />
        </div>
      );
    } else {
      return (
        <div className="w-full h-[39px] max-[700px]:w-[300px] max-[500px]:w-full">
          <PrimaryBtn
            btnText="Select to get Referral Rewards"
            onClick={() => handleSelectReferralPackage(id)}
            isDisabled={loading !== ""}
            loading={loading === id}
          />
        </div>
      );
    }
  };

  const handleRemoveExpiredPackages = async (
    packageId: string,
    subPackages: SubPackages[]
  ) => {
    try {
      if (ready && authenticated) {
        const currentWallet = wallets.filter(
          (v) => v.address === user?.wallet?.address
        );

        if (currentWallet.length) {
          let subpackageIndex: number[] = [];

          for (let i = 0; i < subPackages.length; i++) {
            if (
              parseFloat(subPackages[i].expirationTime) <=
              Math.floor(Date.now() / 1000)
            ) {
              subpackageIndex = [...subpackageIndex, i];
            }
          }

          const provider = await currentWallet[0].getEthersProvider();

          const signer = provider.getSigner();

          const response = await getUserManagerWriteContract(
            signer
          ).removeExpiredSubpackages(packageId, subpackageIndex);

          const tx = await response.getTransaction();

          await tx.wait();

          toast.success("Expired packages removed");

          refetchAllPackagePurchase();
          refetchPurchasedPackages();
        } else {
          toast.error("Wallet not found");
        }
      } else {
        toast.error("Wallet not found");
      }
    } catch {
      toast.error("Removing expired packages failed! Please try again.");
    }
  };

  const renderRemoveExpiredPackagesBtn = (
    packageId: string,
    subPackages: SubPackages[]
  ) => {
    if (subPackages.length) {
      const expiredPackages = subPackages.filter(
        (v) => parseFloat(v.expirationTime) <= Math.floor(Date.now() / 1000)
      );

      if (expiredPackages.length) {
        return (
          <div className="w-full h-[39px] max-[700px]:w-[300px] max-[500px]:w-full mt-3">
            <PrimaryBtn
              btnText="Remove expired subpackages"
              onClick={() =>
                handleRemoveExpiredPackages(packageId, subPackages)
              }
            />
          </div>
        );
      }

      return null;
    }

    return null;
  };

  const renderUpgradeLevelBtn = () => {
    if (purchasedPackages?.length) {
      if (userRegistered[0]?.userType === ENROLLMENT_TYPES.BUILDER) {
        return (
          <div className="w-[300px] mx-auto h-[39px] max-[500px]:w-full">
            <Link href={"/upgrade-level"} prefetch={false}>
              <PrimaryBtn btnText="Upgrade level" />
            </Link>
          </div>
        );
      }

      return null;
    }

    return null;
  };

  return (
    <div className="px-12 pt-12 pb-[72px] bg-bgColor6 rounded-[10px] max-[800px]:p-3">
      <h1
        className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold text-center tracking-[8px] max-[1100px]:text-2xl max-[700px]:text-xl`}
      >
        PACKAGES
      </h1>

      <div className="mt-5">{renderPackages()}</div>

      <div className="mt-10">{renderUpgradeLevelBtn()}</div>
    </div>
  );
};

export default Page;
