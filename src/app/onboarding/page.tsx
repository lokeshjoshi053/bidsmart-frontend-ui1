"use client";

import { useState, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import {
  ONBOARDING_MODALS,
  ONBOARDING_STEPS,
  OnboardingComponents,
  ENROLLMENT_TYPES,
} from "@/types/types";
import { CustomModal } from "@/components/customModal";
import {
  getBuilderOnboardingPackages,
  getParticipantOnboardingPackages,
} from "@/services/packageService";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { getCurrentDay } from "@/utils/contracts/userManager";
import { OnboardingDescription } from "./_components/onboardingDescription";
import { OnboardingConnect } from "./_components/onboardingConnect";
import { OnboardingEnrollment } from "./_components/onboardingEnrollment";
import { OnboardingParticipant } from "./_components/onboardingParticipant";
import { OnboardingSelectPayment } from "./_components/onboardingSelectPayment";
import { OnboardingCheckout } from "./_components/onboardingCheckout";
import { OnboardingSuccess } from "./_components/onboardingSuccess";
import { OnboardingTerms } from "./_components/onboardingTerms";
import { getPurchasedPackages } from "@/services/auctionService";
import { OnboardingBuilder } from "./_components/onboardingBuilder";
import Image from "next/image";

const PageComponent = () => {
  const [onboardingStep, setOnboardingStep] = useState<ONBOARDING_STEPS>(
    ONBOARDING_STEPS.BIDSMART_DESCRIPTION
  );

  const [modalStatus, setModalStatus] = useState<ONBOARDING_MODALS>(
    ONBOARDING_MODALS.CLOSED
  );

  const searchParams = useSearchParams();

  const referredBy = decodeURIComponent(searchParams.get("referredBy")!) || "";

  const [referralCode, setReferralCode] = useState("");
  const [referredByAddress, setReferredByAddress] = useState("");

  const [packageIdSelected, setPackageIdSelected] = useState("0");

  const handlePackageId = (packageId: string) => {
    setPackageIdSelected(packageId);
  };

  const [enrollmentType, setEnrollmentType] = useState<ENROLLMENT_TYPES>(
    ENROLLMENT_TYPES.PARTICIPANT
  );

  const handleEnrollmentType = (val: ENROLLMENT_TYPES) => {
    setEnrollmentType(val);
  };

  const handleReferredByAddress = (value: string) => {
    setReferredByAddress(value);
  };

  const { wallets } = useWallets();

  const { user } = usePrivy();

  const { data: usdcBalance, refetch: refetchUsdcBalance } = useQuery({
    queryFn: async () => await getUsdcBalance(user, wallets),
    queryKey: ["usdcBalance", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(wallets.length) && Boolean(user?.wallet?.address),
    initialData: "0",
  });

  const { data: participantPackages } = useQuery({
    queryFn: async () => await getParticipantOnboardingPackages(),
    queryKey: ["participantPackages"],
    initialData: [],
  });

  const { data: builderOnboardingPackages } = useQuery({
    queryFn: async () => await getBuilderOnboardingPackages(),
    queryKey: ["builderOnboardingPackages"],
    initialData: [],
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

  const openModal = (val: ONBOARDING_MODALS) => {
    setModalStatus(val);
  };

  const closeModal = () => {
    setModalStatus(ONBOARDING_MODALS.CLOSED);
  };

  const handleOnboardingStep = (val: ONBOARDING_STEPS) => {
    if (purchasedPackages.length === 0) {
      setOnboardingStep(val);
    } else {
      toast.error("Package already purchased");
    }
  };

  const handleReferralCode = (val: string) => {
    setReferralCode(val);
  };

  const getPackagePrice = () => {
    if (enrollmentType === ENROLLMENT_TYPES.PARTICIPANT) {
      const selectedPackage = participantPackages.filter(
        (v) => v.packageId === packageIdSelected
      );

      return selectedPackage.length ? selectedPackage[0].packagePrice : "0";
    }

    const selectedPackage = builderOnboardingPackages.filter(
      (v) => v.packageId === packageIdSelected
    );

    return selectedPackage.length ? selectedPackage[0].packagePrice : "0";
  };

  const handleAcceptTerms = () => {
    setModalStatus(ONBOARDING_MODALS.CLOSED);
    setOnboardingStep(ONBOARDING_STEPS.SELECT_PAYMENT);
  };

  const handleRejectTerms = () => {
    setModalStatus(ONBOARDING_MODALS.CLOSED);
  };

  const handlePackagePurchaseSuccess = () => {
    refetchUsdcBalance();
    refetchPurchasedPackages();
  };

  const ONBORADING_COMPONETS: OnboardingComponents = {
    [ONBOARDING_STEPS.BIDSMART_DESCRIPTION]: (
      <OnboardingDescription handleOnboardingStep={handleOnboardingStep} />
    ),
    [ONBOARDING_STEPS.CONNECT_WALLET]: (
      <OnboardingConnect
        handleOnboardingStep={handleOnboardingStep}
        referralCode={referralCode}
        handleReferralCode={handleReferralCode}
        handleReferredByAddress={handleReferredByAddress}
        referredBy={referredBy}
      />
    ),
    [ONBOARDING_STEPS.ENROLLMENT_TYPE]: (
      <OnboardingEnrollment
        handleOnboardingStep={handleOnboardingStep}
        enrollmentType={enrollmentType}
        handleEnrollmentType={handleEnrollmentType}
      />
    ),
    [ONBOARDING_STEPS.PARTICIPANT_PACKAGE]: (
      <OnboardingParticipant
        openAcceptTermsModal={() =>
          setModalStatus(ONBOARDING_MODALS.ONBOARDING_TERMS)
        }
        handlePackageId={handlePackageId}
        participantPackages={participantPackages}
        packageIdSelected={packageIdSelected}
      />
    ),
    [ONBOARDING_STEPS.BUILDER_PACKAGE]: (
      <OnboardingBuilder
        openAcceptTermsModal={() =>
          setModalStatus(ONBOARDING_MODALS.ONBOARDING_TERMS)
        }
        handlePackageId={handlePackageId}
        builderOnboardingPackages={builderOnboardingPackages}
        packageIdSelected={packageIdSelected}
      />
    ),
    [ONBOARDING_STEPS.SELECT_PAYMENT]: (
      <OnboardingSelectPayment openModal={openModal} />
    ),
    [ONBOARDING_STEPS.SUCCESS]: <OnboardingSuccess />,
  };

  const renderSteps = () => {
    return (
      ONBORADING_COMPONETS[onboardingStep] ?? (
        <OnboardingDescription handleOnboardingStep={handleOnboardingStep} />
      )
    );
  };

  return (
    <div
      className="min-h-screen inset-0 bg-gradient-to-l from-transparent via-black to-black/80"
    >
      <div className="absolute top-0 right-0 -z-10">
        <div className="relative">
          {/* Image */}
          <Image
            src="/hero-honeycomb-pattern.png"
            className="object-cover"
            width={800}
            height={800}
            alt="popular"
          />

          {/* Black gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/80" />

        </div>
      </div>
      <div>
        <div className="w-[1440px] max-w-[95%] mx-auto">{renderSteps()}</div>
      </div>

      <AnimatePresence>
        {modalStatus === ONBOARDING_MODALS.CHECKOUT && (
          <CustomModal
            open={modalStatus === ONBOARDING_MODALS.CHECKOUT}
            handleClose={() => setModalStatus(ONBOARDING_MODALS.CLOSED)}
            showCloseIcon={true}
          >
            <OnboardingCheckout
              handleOnboardingStep={handleOnboardingStep}
              closeModal={closeModal}
              packageId={packageIdSelected}
              packagePrice={getPackagePrice()}
              enrollmentType={enrollmentType}
              referralCode={referralCode}
              usdcBalance={usdcBalance}
              handlePackagePurchaseSuccess={handlePackagePurchaseSuccess}
              referredByAddress={referredByAddress}
            />
          </CustomModal>
        )}

        {modalStatus === ONBOARDING_MODALS.ONBOARDING_TERMS && (
          <CustomModal
            open={modalStatus === ONBOARDING_MODALS.ONBOARDING_TERMS}
            handleClose={() => setModalStatus(ONBOARDING_MODALS.CLOSED)}
            showCloseIcon={false}
          >
            <OnboardingTerms
              handleRejectTerms={handleRejectTerms}
              handleAcceptTerms={handleAcceptTerms}
            />
          </CustomModal>
        )}
      </AnimatePresence>
    </div>
  );
};

const Page = () => {
  return (
    <Suspense>
      <PageComponent />
    </Suspense>
  );
};

export default Page;
