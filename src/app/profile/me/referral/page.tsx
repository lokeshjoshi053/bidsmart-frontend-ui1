"use client";

import { usePrivy, useWallets } from "@privy-io/react-auth";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { BASE_CHAIN_ID, REFERRAL_SYSTEM_CONTRACT_ADDRESS } from "@/config";
import { PrimaryBtn } from "@/components/buttons";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { createReferralCode, getUserProfile } from "@/services/userService";
import toast from "react-hot-toast";
import { PageLoading } from "@/components/loaders/btnLoader";
import Link from "next/link";
import { getReferralRecieverPackage } from "@/utils/contracts/userManager";
import { useState } from "react";
import { REFERRAL_MODAL } from "@/types/types";
import { CustomModal } from "@/components/customModal";
import { AnimatePresence } from "framer-motion";
import { SelectPackage } from "../../_components/selectPackage";

const Page = () => {
  const { wallets } = useWallets();

  const { accessToken } = useSelector((state: RootState) => state.user);

  const { user, ready, authenticated } = usePrivy();
  const [modalStatus, setModalStatus] = useState<REFERRAL_MODAL>(
    REFERRAL_MODAL.CLOSED
  );

  const {
    data: referralRecieverPackage,
    refetch: refetchReferralReceiverPackage,
  } = useQuery({
    queryFn: async () => await getReferralRecieverPackage(user, wallets),
    queryKey: ["referralRecieverPackage", user?.wallet?.address],
    initialData: "-1",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const handleClose = () => {
    refetchReferralReceiverPackage();
    setModalStatus(REFERRAL_MODAL.CLOSED);
  };

  const {
    data: userProfile,
    refetch: refetchUserProfile,
    isFetching,
  } = useQuery({
    queryFn: async () => await getUserProfile(),
    queryKey: ["userProfile", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(user?.wallet?.address) && Boolean(accessToken),
    initialData: {
      name: "",
      username: "",
      email: "",
      bio: "",
      profileImage: "",
      referralCode: null,
    },
  });

  const handleCreateCode = async () => {
    if (ready && authenticated) {
      try {
        const wallet = wallets[0]; // Replace this with your desired wallet
        const provider = await wallet.getEthereumProvider();

        const address = wallet.address;

        const msgParams = JSON.stringify({
          domain: {
            // Defining the chain aka Rinkeby testnet or Ethereum Main Net
            chainId: BASE_CHAIN_ID,
            // Give a user friendly name to the specific contract you are signing for.
            name: "Referral Contract",
            // If name isn't enough add verifying contract to make sure you are establishing contracts with the proper entity
            verifyingContract: REFERRAL_SYSTEM_CONTRACT_ADDRESS,
            // Just let's you know the latest version. Definitely make sure the field name is correct.
            version: "1",
          },

          // Defining the message signing data content.
          message: {},
          // Refers to the keys of the *types* object below.
          primaryType: "EIP712Domain",
          types: {
            EIP712Domain: [
              { name: "name", type: "string" },
              { name: "version", type: "string" },
              { name: "chainId", type: "uint256" },
              { name: "verifyingContract", type: "address" },
            ],
            // Not an EIP712Domain definition
          },
        });

        const signature = await provider.request({
          method: "eth_signTypedData_v4",
          params: [address, msgParams],
        });

        await createReferralCode({
          referralCode: signature,
        });

        refetchUserProfile();

        toast.success("Referral code created");
      } catch (err) {
        toast.error("Creating referral code failed! Please try again.");
      }
    } else {
      toast.error("Wallet not found");
    }
  };

  const handleCopyLink = async () => {
    try {
      if (parseInt(referralRecieverPackage) > 0) {
        if (userProfile?.referralCode) {
          if (userProfile?.username) {
            await navigator.clipboard.writeText(
              `${
                window.location.host
              }/onboarding?referredBy=${encodeURIComponent(
                userProfile?.username
              )}`
            );

            toast.success("Copied");
          } else {
            toast.error("Please set a username before continuing");
          }
        } else {
          toast.error("Referral code not found");
        }
      } else {
        toast.error("Please select a package before continuing");
        setModalStatus(REFERRAL_MODAL.SELECT_PACKAGE);
      }
    } catch {
      toast.error("Copying referral link failed! Please try again.");
    }
  };

  const renderBtnorReferralCode = () => {
    if (!userProfile?.referralCode) {
      return (
        <div className="w-[267px] h-[45px] mx-auto mt-5 max-[700px]:w-full">
          <PrimaryBtn
            btnText="CREATE CODE"
            onClick={handleCreateCode}
            className="[&&]:text-lg [&]:font-semibold"
          />
        </div>
      );
    } else {
      return (
        <div className="mt-5 w-full break-words">
          <div className="max-w-[600px] mx-auto p-5 bg-bgColor16 rounded-[20px]">
            <p
              className={`${SourceSans3.className} text-sm text-white font-semibold text-center break-all`}
            >
              {userProfile?.referralCode}
            </p>
          </div>

          <div className="w-[267px] h-[45px] mx-auto mt-5 max-[700px]:w-full">
            <PrimaryBtn
              btnText="COPY"
              onClick={handleCopyLink}
              className="[&&]:text-lg [&]:font-semibold"
            />
          </div>

          <div className="mt-5">
            <h1
              className={`${PlusJakartaSans.className} text-sm font-bold text-center`}
            >
              <Link href="/profile/me/packages" prefetch={false}>
                <span className="bg-blackToGreenFast inline-block text-transparent bg-clip-text font-bold hover:opacity-80 transition-opacity">
                  Select default package to receive referral rewards
                </span>
              </Link>
            </h1>
          </div>
        </div>
      );
    }
  };

  const renderContent = () => {
    if (isFetching) {
      return <PageLoading />;
    } else {
      return renderBtnorReferralCode();
    }
  };

  return (
    <div className="px-12 pt-12 pb-[72px] rounded-[10px] max-[700px]:p-3">
      <h1
        className={`${SourceSans3.className} text-[40px] text-white font-bold text-center tracking-[8px] max-[1100px]:text-2xl`}
      >
        REFERRAL CODE
      </h1>

      {renderContent()}

      <AnimatePresence>
        {modalStatus === REFERRAL_MODAL.SELECT_PACKAGE && (
          <CustomModal
            open={modalStatus === REFERRAL_MODAL.SELECT_PACKAGE}
            handleClose={handleClose}
            showCloseIcon={false}
          >
            <SelectPackage handleClose={handleClose} />
          </CustomModal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;
