"use client";

import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import { formatUnits } from "ethers/utils";
import { AnimatePresence } from "framer-motion";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import {
  getAllBuilderPackages,
  getAllParticipantPackages,
} from "@/services/packageService";
import { CircularCheckBox } from "@/components/circularCheckbox";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { ENROLLMENT_TYPES, UPGRADE_PACKAGE_MODALS } from "@/types/types";
import { CustomModal } from "@/components/customModal";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { getCurrentDay } from "@/utils/contracts/userManager";
import {
  getHistoricalPackagePurchase,
  getPurchasedPackages,
} from "@/services/auctionService";
import { getReferralBonus, getUserRegistered } from "@/services/userService";
import { Checkout } from "./_components/checkout";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const Page = () => {
  const { data: participantAllPackages } = useQuery({
    queryFn: async () => await getAllParticipantPackages(),
    queryKey: ["participantAllPackages"],
    initialData: [],
  });

  // console.log("participantAllPackages = ", participantAllPackages);


  const { data: builderAllPackages } = useQuery({
    queryFn: async () => await getAllBuilderPackages(),
    queryKey: ["builderAllPackages"],
    initialData: [],
  });

  // console.log("builderAllPackages = ", builderAllPackages);
  const { wallets } = useWallets();

  const { user } = usePrivy();

  const { packageIndex } = useSelector((state: RootState) => state.user);

  const { data: userRegistered } = useQuery({
    queryFn: async () =>
      await getUserRegistered({ id: user?.wallet?.address! }),
    queryKey: ["userRegistered", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  const { data: usdcBalance, refetch: refetchUsdcBalance } = useQuery({
    queryFn: async () => await getUsdcBalance(user, wallets),
    queryKey: ["usdcBalance", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(wallets.length) && Boolean(user?.wallet?.address),
    initialData: "0",
  });

  const { data: currentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: packagesHistory, refetch: refetchPackageHistory } = useQuery({
    queryFn: async () =>
      await getHistoricalPackagePurchase(user?.wallet?.address!),
    queryKey: ["packagesHistory", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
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

  const [modalStatus, setModalStatus] = useState<UPGRADE_PACKAGE_MODALS>(
    UPGRADE_PACKAGE_MODALS.CLOSED
  );

  const [packageIdSelected, setPackageIdSelected] = useState("0");

  const closeModal = () => {
    setModalStatus(UPGRADE_PACKAGE_MODALS.CLOSED);
  };

  const handlePackagePurchaseSuccess = () => {
    refetchUsdcBalance();
    refetchPackageHistory();
    refetchPurchasedPackages();
    refetchReferralBonus();
  };

  const getPackage = () => {

    // console.log("participantAllPackages = ", participantAllPackages);
    // console.log("builderAllPackages = ", builderAllPackages);
    // console.log("userRegistered = ", userRegistered);
    if (userRegistered.length) {
      const  pkg = userRegistered[0].userType === ENROLLMENT_TYPES.PARTICIPANT
        ? participantAllPackages
        : builderAllPackages;

      const pkg2 = pkg.filter((v: any) => v.active);
      return pkg2;
    }

    return [];
  };

  const getPackagePrice = () => {
    const selectedPackage = getPackage().filter(
      (v) => v.packageId === packageIdSelected
    );

    return selectedPackage.length ? selectedPackage[0].packagePrice : "0";
  };

  const handleProceed = () => {
    if (packageIdSelected !== "0") {
      if (packagesHistory.length) {
        setModalStatus(UPGRADE_PACKAGE_MODALS.CHECKOUT);
      } else {
        toast.error("You do not have any package");
      }
    } else {
      toast.error("Select a package");
    }
  };

  const renderPackagesLeft = () => {
    const mid = Math.ceil(getPackage().length / 2);

    // console.log("Get Package = ", getPackage());
    // console.log("Mid = ", mid);

    if (getPackage().length) {
      return getPackage()
        .slice(0, mid)
        .map((v, k) => {
          const className =
            k % 2 === 0
              ? "block w-[234px] h-[83px] relative mb-5"
              : "block w-[234px] h-[83px] relative ml-[95px] mb-5";

          return (
            <button
              className={className}
              key={v.packageId}
              onClick={() => setPackageIdSelected(v.packageId)}
            >
              <Image
                src={"/package-container-green.svg"}
                alt="package"
                className="object-cover"
                fill
              />

              <div className="absolute inset-0 pl-7 flex items-center justify-start gap-8">
                <div className="w-[30px] h-[30px]">
                  <CircularCheckBox
                    selected={packageIdSelected === v.packageId}
                    isGreen={true}
                  />
                </div>

                <h1
                  className={`${SourceSans3.className} text-[26px] text-fontColor2 font-bold tracking-[3.9px] leading-[30px]`}
                >
                  ${formatUnits(v.packagePrice, 6)}
                </h1>
              </div>
            </button>
          );
        });
    }
  };

  const renderPackagesRight = () => {
    const mid = Math.ceil(getPackage().length / 2);

    if (getPackage().length) {
      return getPackage()
        .slice(mid)
        .map((v, k) => {
          const className =
            k % 2 === 0
              ? "block w-[234px] h-[83px] relative mb-5"
              : "block w-[234px] h-[83px] relative ml-[95px] mb-5";

          return (
            <button
              className={className}
              key={v.packageId}
              onClick={() => setPackageIdSelected(v.packageId)}
            >
              <Image
                src={"/package-container-green.svg"}
                alt="package"
                className="object-cover"
                fill
              />

              <div className="absolute inset-0 pl-7 flex items-center justify-start gap-8">
                <div className="w-[30px] h-[30px]">
                  <CircularCheckBox
                    selected={packageIdSelected === v.packageId}
                    isGreen={true}
                  />
                </div>

                <h1
                  className={`${SourceSans3.className} text-[26px] text-fontColor2 font-bold tracking-[3.9px] leading-[30px]`}
                >
                  ${formatUnits(v.packagePrice, 6)}
                </h1>
              </div>
            </button>
          );
        });
    }
  };

  const renderPackagesForMobile = () => {
    if (getPackage().length) {
      return getPackage().map((v, k) => {
        const className =
          k % 2 === 0
            ? "block w-[234px] h-[83px] relative mb-5"
            : "block w-[234px] h-[83px] relative ml-[95px] mb-5";

        return (
          <button
            className={className}
            key={v.packageId}
            onClick={() => setPackageIdSelected(v.packageId)}
          >
            <Image
              src={"/package-container-green.svg"}
              alt="package"
              className="object-cover"
              fill
            />

            <div className="absolute inset-0 pl-7 flex items-center justify-start gap-8">
              <div className="w-[30px] h-[30px]">
                <CircularCheckBox
                  selected={packageIdSelected === v.packageId}
                />
              </div>

              <h1
                className={`${SourceSans3.className} text-[26px] text-fontColor2 font-bold tracking-[3.9px] leading-[30px]`}
              >
                ${formatUnits(v.packagePrice, 6)}
              </h1>
            </div>
          </button>
        );
      });
    }
  };

  return (
    <div className="pt-[120px] pb-[174px] min-h-screen inset-0 bg-gradient-to-l from-transparent via-transparent to-black/80">
      <div className="w-[95%] max-w-[1440px] mx-auto grid grid-cols-[182px_704px] gap-[100px] items-center justify-center max-[1100px]:flex max-[1100px]:flex-col max-[1100px]:items-center">
        <div>
          <h1
            className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center`}
          >
            REFERAL <br />
            COMMISSIONS
          </h1>

          <div
            className={`mt-5 ${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center`}
          >
            ${formatUnits(referralBonus[0]?.amount || "0", 6)}
          </div>
          <h1
            className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center`}
          >
            PERFORMANCE <br />
            BONUS
          </h1>

          <div
            className={`mt-5 ${PlusJakartaSans.className} text-2xl text-fontColor2 font-semibold text-center`}
          >
            ${" "}
            {formatUnits(
              purchasedPackages[packageIndex]?.currentPerformanceBonus || "0",
              6
            )}
          </div>
        </div>
        <div>
          <h1
            className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold text-center`}
          >
            SELECT PACKAGE
          </h1>

          <div className="mt-[70px] w-full grid grid-cols-2 gap-8 max-[1100px]:hidden">
            <div>{renderPackagesLeft()}</div>
            <div>{renderPackagesRight()}</div>
          </div>

          <div className="mt-[70px] hidden max-[1100px]:block">
            {renderPackagesForMobile()}
          </div>

          <div className="mt-[100px] ml-auto w-[193px] h-[39px] max-[1100px]:mx-auto">
            <PrimaryBtnGreen btnText="PROCEED" active={true} onClick={() => handleProceed()} />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalStatus === UPGRADE_PACKAGE_MODALS.CHECKOUT && (
          <CustomModal
            open={modalStatus === UPGRADE_PACKAGE_MODALS.CHECKOUT}
            handleClose={() => setModalStatus(UPGRADE_PACKAGE_MODALS.CLOSED)}
            showCloseIcon={true}
          >
            <Checkout
              closeModal={closeModal}
              packageId={packageIdSelected}
              packagePrice={getPackagePrice()}
              usdcBalance={usdcBalance}
              handlePackagePurchaseSuccess={handlePackagePurchaseSuccess}
              packagesHistory={packagesHistory}
            />
          </CustomModal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;
