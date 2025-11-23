"use client";

import Link from "next/link";

import { SourceSans3 } from "@/fonts";
import Image from "next/image";
import { useState } from "react";
import UserIcon from "../../../../public/dashboard/UserIcon";
import WithdrawIcon from "../../../../public/dashboard/Withdraw";
import Packages from "../../../../public/dashboard/Packages";
import SponsorTree from "../../../../public/dashboard/SponsorTree";

const ProfileLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const [activeTab, setActiveTab] = useState(0);

  const profileTabs = [
    { name: "User Dashboard", href: "/profile/me/dashboard" , icon: (props : any) => <UserIcon {...props} />},
    { name: "Withdraw", href: "/profile/me/withdraw" , icon : (props : any) => <WithdrawIcon {...props} /> },
    { name: "Packages", href: "/profile/me/packages" , icon : (props : any) => <Packages {...props} /> },
    { name: "Sponsor Tree", href: "/profile/me/sponsors" , icon : (props : any) => <SponsorTree {...props} /> },
    // { name: "NFT Inventory", href: "/profile" },
    // { name: "Edit to Profile", href: "/profile/me/edit" },
    // { name: "Referral", href: "/profile/me/referral" },
    // { name: "Notifications", href: "/profile/me/notifications" },
    // { name: "Off Ramp", href: "/off-ramp/login" },
  ];
  return (
    <div className="pb-48">
      <div className="w-full mx-auto">
        <div className=" grid grid-cols-[352px_minmax(0,1fr)] gap-[34px] items-start max-[1100px]:flex max-[1100px]:flex-col ">
          <div className="max-[1100px]:w-full">
            <div className="py-8 px-5 rounded-[40px] bg-popupGradient flex flex-col gap-[2px] border-2 border-borderColor9">

              {
                profileTabs.map((tab, index) => (
                  <Link key={index} href={tab.href} prefetch={false}>
                    <div
                      className={`px-4 py-3  grid grid-cols-[40px_minmax(0,_1fr)] gap-6 items-center ${
                        activeTab === index ? "bg-bgColor14" : ""
                      } rounded-2xl`}
                      onClick={() => activeTab != index && setActiveTab(index)}
                    >
                      <div className={`w-full h-10 rounded-full justify-center flex items-center ${activeTab === index ? "bg-black" : "bg-bgColor14"}`}>
                        {tab.icon ? tab.icon({ color: activeTab === index ? "#A6EFFE" : "#000000" }) : null}
                      </div>
                      <div>
                        <h1
                          className={`${
                            SourceSans3.className
                          } uppercase text-base font-extrabold ${
                            activeTab === index ? "text-fontColor12" : "text-fontColor2"
                          } `}
                        >
                          {tab.name}
                        </h1>
                      </div>
                    </div>
                  </Link>
                ))}
            
              <Link href={"/profile"} prefetch={false}>
                <div
                  className={`px-4 py-3 grid grid-cols-[40px_minmax(0,_1fr)] gap-6 items-center ${
                    activeTab === 4 ? "bg-bgColor14" : ""
                  } rounded-2xl`}
                  onClick={() => activeTab != 4 && setActiveTab(4)}
                >
                  <div className="w-full h-10 rounded-full bg-bgColor14">
                    <div className="w-full h-10 rounded-full bg-bgColor14 justify-center flex items-center">
                      <Image
                        src="/user-2.svg"
                        alt="user"
                        width={25}
                        height={25}
                      />
                    </div>
                  </div>
                  <div>
                    <h1
                      className={`${SourceSans3.className} text-base ${
                        activeTab === 4 ? "text-fontColor12" : "text-fontColor2"
                      } font-bold`}
                    >
                      NFT Inventory
                    </h1>
                  </div>
                </div>
              </Link>
              <Link href={"/profile/me/edit"} prefetch={false}>
                <div
                  className={`px-4 py-3 grid grid-cols-[40px_minmax(0,_1fr)] gap-6 items-center ${
                    activeTab === 5 ? "bg-bgColor14" : ""
                  } rounded-2xl`}
                  onClick={() => activeTab != 5 && setActiveTab(5)}
                >
                  <div className="w-full h-10 rounded-full bg-bgColor14">
                    <div className="w-full h-10 rounded-full bg-bgColor14 justify-center flex items-center">
                      <Image
                        src="/user-2.svg"
                        alt="user"
                        width={25}
                        height={25}
                      />
                    </div>
                  </div>
                  <div>
                    <h1
                      className={`${SourceSans3.className} text-base ${
                        activeTab === 5 ? "text-fontColor12" : "text-fontColor2"
                      } font-bold`}
                    >
                      Edit to Profile
                    </h1>
                  </div>
                </div>
              </Link>

              <Link href={"/profile/me/referral"} prefetch={false}>
                <div
                  className={`px-4 py-3 grid grid-cols-[40px_minmax(0,_1fr)] gap-6 items-center ${
                    activeTab === 6 ? "bg-bgColor14" : ""
                  } rounded-2xl`}
                  onClick={() => activeTab != 6 && setActiveTab(6)}
                >
                  <div className="w-full h-10 rounded-full bg-bgColor14">
                    <div className="w-full h-10 rounded-full bg-bgColor14 justify-center flex items-center">
                      <Image
                        src="/user-2.svg"
                        alt="user"
                        width={25}
                        height={25}
                      />
                    </div>
                  </div>
                  <div>
                    <h1
                      className={`${SourceSans3.className} text-base ${
                        activeTab === 6 ? "text-fontColor12" : "text-fontColor2"
                      } font-bold`}
                    >
                      Referral
                    </h1>
                  </div>
                </div>
              </Link>
            
              <Link href={"/profile/me/notifications"} prefetch={false}>
                <div
                  className={`px-4 py-3 grid grid-cols-[40px_minmax(0,_1fr)] gap-6 items-center ${
                    activeTab === 7 ? "bg-bgColor14" : ""
                  } rounded-2xl`}
                  onClick={() => activeTab != 7 && setActiveTab(7)}
                >
                  <div className="w-full h-10 rounded-full bg-bgColor14">
                    <div className="w-full h-10 rounded-full bg-bgColor14 justify-center flex items-center">
                      <Image
                        src="/user-2.svg"
                        alt="user"
                        width={25}
                        height={25}
                      />
                    </div>
                  </div>
                  <div>
                    <h1
                      className={`${SourceSans3.className} text-base ${
                        activeTab === 7 ? "text-fontColor12" : "text-fontColor2"
                      } font-bold`}
                    >
                      Notifications
                    </h1>
                  </div>
                </div>
              </Link>
              <Link href={"/off-ramp/login"} prefetch={false}>
                <div
                  className={`px-4 py-3 grid grid-cols-[40px_minmax(0,_1fr)] gap-6 items-center ${
                    activeTab === 8 ? "bg-bgColor14" : ""
                  } rounded-2xl`}
                  onClick={() => activeTab != 8 && setActiveTab(8)}
                >
                  <div className="w-full h-10 rounded-full bg-bgColor14">
                    <div className="w-full h-10 rounded-full bg-bgColor14 justify-center flex items-center">
                      <Image
                        src="/user-2.svg"
                        alt="user"
                        width={25}
                        height={25}
                      />
                    </div>
                  </div>
                  <div>
                    <h1
                      className={`${SourceSans3.className} text-base ${
                        activeTab === 8 ? "text-fontColor12" : "text-fontColor2"
                      } font-bold`}
                    >
                      Off Ramp
                    </h1>
                  </div>
                </div>
              </Link>
            </div>
          </div>
          <div className="max-[1100px]:w-full border-2 border-borderColor9 rounded-[40px]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileLayout;
