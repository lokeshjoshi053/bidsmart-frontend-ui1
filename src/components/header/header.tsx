"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { RobotoFont, SourceSans3 } from "@/fonts";
import { formatUserAddress } from "@/utils/helpers";
import { getUserProfile, getUserRegistered } from "@/services/userService";
import { addAccessToken, setPackageIndex } from "@/redux/userSlice";
import { NeonBtn, PrimaryBtn, PrimaryBtnGreen, SecondaryBtn } from "../buttons";
import toast from "react-hot-toast";
import { getCurrentDay } from "@/utils/contracts/userManager";
import { getPurchasedPackages } from "@/services/auctionService";
import { formatUnits } from "ethers";
import { useClickOutside } from "@/utils/hooks";
import { HeaderSearch } from "../../components/search/headerSearch";
import { px } from "framer-motion";
import { Auction } from "../../types/types";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [showPackages, setShowPackages] = useState(false);

  const { ready, authenticated, login, user, getAccessToken, logout } =
    usePrivy();

  const { wallets } = useWallets();

  const disableLogin = !ready || (ready && authenticated);

  const { accessToken, packageIndex } = useSelector(
    (state: RootState) => state.user
  );

  const dispatch = useDispatch();

  const queryClient = useQueryClient();

  const router = useRouter();

  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: userRegistered } = useQuery({
    queryFn: async () =>
      await getUserRegistered({ id: user?.wallet?.address! }),
    queryKey: ["userRegistered", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address),
  });

  const { data: userProfile } = useQuery({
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

  const { data: currentDay } = useQuery({
    queryFn: async () => await getCurrentDay(user, wallets),
    queryKey: ["currentDay", user?.wallet?.address],
    initialData: "",
    enabled: Boolean(user?.wallet?.address) && Boolean(wallets.length),
  });

  const { data: purchasedPackages } = useQuery({
    queryFn: async () =>
      await getPurchasedPackages(user?.wallet?.address!, currentDay),
    queryKey: ["packagePurchased", user?.wallet?.address],
    initialData: [],
    enabled: Boolean(user?.wallet?.address) && Boolean(currentDay),
  });

  useClickOutside(dropdownRef, () => setShowPackages(false), true);

  useEffect(() => {
    const generateAccessToken = async () => {
      try {
        const response = await getAccessToken();

        if (response) {
          dispatch(addAccessToken(response));
        }
      } catch {
        toast.error("Failed to get token");
      }
    };

    if (ready && authenticated) {
      if (Boolean(user?.wallet?.address) && !accessToken) {
        generateAccessToken();
      }
    }
  }, [accessToken, user?.wallet?.address, ready, authenticated]);

  const renderProfileIcon = () => {
    if (ready && authenticated && purchasedPackages?.length) {
      return (
        <button
          className="w-[40px] h-[40px] rounded-full bg-gradient-to-r from-[#CC00FF] to-[#FF004D] p-[2px]"
          onClick={() => setOpen(false)}
        >
          <Link href={"/profile/me/dashboard"} prefetch={false}>
            <div className="w-full h-full bg-black flex items-center justify-center">
              {userProfile?.profileImage ? (
                <div className="w-full h-full relative">
                  <Image
                    src={userProfile?.profileImage || "/user-icon.svg"}
                    alt="user"
                    className="object-cover rounded-full"
                    fill
                    key={userProfile?.profileImage || "user-profile"}
                  />
                </div>
              ) : (
                <div className="w-4 h-4 relative">
                  <Image
                    src={"/user-icon.svg"}
                    alt="user"
                    className="object-cover"
                    fill
                  />
                </div>
              )}
            </div>
          </Link>
        </button>
      );
    }

    return null;
  };

  const renderConnectOrLogoutBtn = () => {
    if (ready && authenticated) {
      return (
        <div className="w-[120px] h-[38px] flex-shrink-0">
          <NeonBtn
            btnText="LOGOUT"
            className="[&&]:w-[127px] [&&]:h-[40px] hover:bg-bgColor14 hover:text-black"
            onClick={async () => {
              await logout();
              queryClient.resetQueries();
              toast.success("You have logged out successfully");
              dispatch(setPackageIndex(0));
              dispatch(addAccessToken(""));
              setOpen(false);
              router.push("/");
            }}
          />
          {/* <PrimaryBtnGreen
            btnText="LOGOUT"
            bgColor="transparent"
            onClick={async () => {
              await logout();
              queryClient.resetQueries();
              toast.success("You have logged out successfully");
              dispatch(setPackageIndex(0));
              dispatch(addAccessToken(""));
              setOpen(false);
              router.push("/");
            }}
            width="32"
          /> */}
        </div>
      );
    } else {
      return (
        <div className="w-[120px] h-[38px] flex-shrink-0">
          <NeonBtn
            btnText="Connect Wallet"
            className="[&&]:w-[127px] [&&]:h-[40px] tracking-wider hover:bg-bgColor14 hover:text-black"
            onClick={() => {
              if (!disableLogin) login();
            }}
          />
        </div>
      );
    }
  };

  const renderLoginBtnOrAddress = () => {
    if (ready && authenticated && purchasedPackages?.length) {
      return (
        <>
          <Link href={"/profile/me/dashboard"} prefetch={false}>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                border: "2px solid #FFFFFF",
                background:
                  "radial-gradient(circle at center, rgba(0,255,240,0.25) 0%, rgba(0,255,240,0.05) 70%, transparent 100%)",
                boxShadow: `
                0 0 8px rgba(0,255,240,0.8),
                0 0 15px rgba(0,255,240,0.6),
                0 0 30px rgba(0,255,240,0.8),
                inset 0 0 6px rgba(0,255,240,0.6),
                inset 0 0 12px rgba(0,255,240,0.4)
              `,
              }}
            >
              <Image src="/user.svg" alt="user" width={15} height={15} />
            </div>
          </Link>

          {/* <Image
            src="/header-wallet.svg"
            alt="wallet icon"
            width={45}
            height={45}
          /> */}

          <Link
            href={"/buy-packages"}
            prefetch={false}
            className="cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center">
              <Image
                src="/header-cart.svg"
                alt="cart icon"
                width={45}
                height={45}
                className="-ml-3"
              />
            </div>
          </Link>
        </>
      );
    }
    return null;
  };

  const renderPackages = () => {
    if (purchasedPackages?.length) {
      return (
        <div className="flex flex-col gap-4 mt-4">
          {purchasedPackages.map((v, index) => (
            <div
              className="w-full h-[98px] p-px rounded-2xl bg-buttonBgGradient"
              key={v.id}
            >
              <button
                key={v.id}
                className={`w-full h-full px-4 rounded-[15px] grid grid-cols-[64px_minmax(0,_1fr)] gap-6 items-center transition-all ease-linear ${
                  index === packageIndex
                    ? "bg-buttonBgGradient"
                    : "bg-bgColor12"
                }`}
                onClick={() => {
                  dispatch(setPackageIndex(index));
                  setShowPackages(false);
                }}
              >
                <div className="w-full h-[64px] relative">
                  <Image
                    src={"/nft-example2.png"}
                    fill
                    alt="package"
                    className="object-cover rounded-2xl"
                  />
                </div>
                <div>
                  <h1
                    className={`${
                      SourceSans3.className
                    } text-fontColor2 text-base font-bold text-left ${
                      index === packageIndex
                        ? "text-fontColor2"
                        : "text-fontColor7"
                    }`}
                  >
                    PACKAGE {v.id}
                  </h1>
                  <h1
                    className={`${
                      SourceSans3.className
                    } text-fontColor2 text-base font-bold text-left ${
                      index === packageIndex
                        ? "text-fontColor2"
                        : "text-fontColor7"
                    }`}
                  >
                    ${formatUnits(v.currentTotalPackageValue, 6)}
                  </h1>
                  <p
                    className={`${
                      SourceSans3.className
                    } text-fontColor2 text-xs font-normal text-left ${
                      index === packageIndex
                        ? "text-fontColor2"
                        : "text-fontColor7"
                    }`}
                  >
                    ACTIVE
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>
      );
    }
  };

  const renderPackageDropdown = () => {
    if (showPackages) {
      return (
        <div
          className="w-[356px] bg-bgColor12 absolute top-[62px] right-[147px] p-6 rounded-[10px] package-dropdown-container max-[700px]:top-[150px] max-[700px]:left-[20px] max-[500px]:w-[300px] max-[360px]:w-[250px]"
          ref={dropdownRef}
        >
          <div className="flex items-start justify-between">
            <div>
              <h1
                className={`${SourceSans3.className} text-[15px] text-fontColor10 font-bold`}
              >
                level {userRegistered[0]?.currentPackageLevel || "0"}
              </h1>
            </div>
            <div>
              <h1
                className={`${SourceSans3.className} text-2xl text-fontColor10 font-bold leading-6`}
              >
                {userProfile?.username}
              </h1>
              <p
                className={`${SourceSans3.className} text-base text-fontColor10 font-normal`}
              >
                {" "}
                {formatUserAddress(user?.wallet?.address)}
              </p>
            </div>
          </div>

          {renderPackages()}
        </div>
      );
    }

    return null;
  };

  const renderSearchBar = () => {
    return (
      <div className="w-full">
        <HeaderSearch />
      </div>
    );
  };

  return (
    <header className="fixed top-0 w-full h-[70px] py-3 z-[100] max-[700px] bg-transparent">
      <div className="max-w-[1440px] w-[95%] h-full mx-auto flex items-center justify-between relative">
        {/* Logo */}
        <Link href="/" prefetch={false}>
          <div className="w-[145px] h-[34px] relative">
            <Image
              src="/bid-smart-logo-new.svg"
              alt="bid smart"
              className="object-cover"
              fill
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8 w-full ml-auto max-w-[800px] justify-end">
          {/* Left: Search and Navigation */}
          <div className="flex items-center gap-8 flex-1 justify-center">
            <div className="flex-1 flex justify-center">
              {renderSearchBar()}
            </div>
            <div className="flex items-center gap-8">
              {/* <Link href="/" prefetch={false}>
                <span
                  className={`${RobotoFont.className} text-base text-[rgba(255,255,255,0.8)] font-medium cursor-pointer`}
                >
                  <div className="flex items-center">
                    <span>Explore</span>
                    <Image
                      src="/arrow.svg"
                      alt="arrow"
                      className="inline-block ml-1"
                      width={25}
                      height={20}
                    />
                  </div>
                </span>
              </Link>
              <Link href="/" prefetch={false}>
                <span
                  className={`${RobotoFont.className} text-base text-[rgba(255,255,255,0.8)] font-medium cursor-pointer`}
                >
                  Stats
                </span>
              </Link> */}
              <Link href="/live-auctions" prefetch={false}>
                <span
                  className={`${RobotoFont.className} text-base text-[rgba(255,255,255,0.8)] font-medium cursor-pointer whitespace-nowrap`}
                >
                  Live Auctions
                </span>
              </Link>
              {ready && authenticated && purchasedPackages?.length && (
                <Link href="/profile/me/notifications" prefetch={false}>
                  <span
                    className={`${RobotoFont.className} text-base text-[rgba(255,255,255,0.8)] font-medium cursor-pointer`}
                  >
                    Notifications
                  </span>
                </Link>
              )}
            </div>
          </div>
          {/* Right: Actions */}
          <div className="flex items-center gap-6">
            {/* {renderProfileIcon()} */}
            {renderLoginBtnOrAddress()}
            {renderConnectOrLogoutBtn()}
            {renderPackageDropdown()}
          </div>
        </div>

        <div className="lg:hidden w-[50%] justify-center items-center mx-auto">
          {renderSearchBar()}
        </div>
        {/* Mobile Hamburger */}
        <div className="lg:hidden w-[31px] h-[23px]">
          <button
            className="w-full h-full relative"
            onClick={() => setOpen((v) => !v)}
          >
            <Image
              src="/hamburger-icon.svg"
              alt="hamburger"
              className="object-cover"
              fill
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden fixed top-[70px] left-0 right-0 bottom-0 px-5 py-8 bg-black z-[10000] flex flex-col gap-6">
            {/* Nav Links */}
            <div className="flex flex-col items-left gap-8">
              {/* <Link href="/" prefetch={false}>
                <span
                  className={`${RobotoFont.className} text-base text-[rgba(255,255,255,0.8)] font-medium cursor-pointer`}
                >
                  <div className="flex items-center">
                    <span>Explore</span>
                    <Image
                      src="/arrow.svg"
                      alt="arrow"
                      className="inline-block ml-1"
                      width={25}
                      height={20}
                    />
                  </div>
                </span>
              </Link>
              <Link href="/" prefetch={false}>
                <span
                  className={`${RobotoFont.className} text-base text-[rgba(255,255,255,0.8)] font-medium cursor-pointer`}
                >
                  Stats
                </span>
              </Link> */}
              <Link href="/live-auctions" prefetch={false}>
                <span
                  className={`${RobotoFont.className} text-base text-[rgba(255,255,255,0.8)] font-medium cursor-pointer`}
                >
                  Live Auctions
                </span>
              </Link>
              {ready && authenticated && purchasedPackages?.length && (
                <Link href="/profile/me/notifications" prefetch={false}>
                  <span
                    className={`${RobotoFont.className} text-base text-[rgba(255,255,255,0.8)] font-medium cursor-pointer`}
                  >
                    Notifications
                  </span>
                </Link>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              {renderLoginBtnOrAddress()}
              {renderConnectOrLogoutBtn()}
              {renderPackageDropdown()}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
