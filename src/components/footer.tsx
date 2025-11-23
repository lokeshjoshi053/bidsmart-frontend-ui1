"use client";
import Image from "next/image";
import { RobotoFont } from "@/fonts";
import Link from "next/link";
import { Icon } from "@iconify/react";
export const Footer = () => {
  const socialLinks = [
    { icon: "ic:baseline-tiktok", link: "https://www.tiktok.com" },
    { icon: "mdi:instagram", link: "https://instagram.com" },
    { icon: "brandico:facebook", link: "https://facebook.com" },
    { icon: "ri:twitter-x-fill", link: "https://twitter.com" },
    { icon: "mdi:youtube", link: "https://youtube.com" },
    { icon: "lineicons:telegram", link: "https://t.me" },
    { icon: "ic:baseline-discord", link: "https://discord.com" },
  ];

  const dashboardLinks = [
    { name: "All Drops", link: "/" },
    { name: "Top Collections", link: "/" },
    { name: "Categories", link: "/" },
  ];

  const stateLinks = [
    { name: "Ranking", link: "/" },
    { name: "Activity", link: "/" },
  ];

  const marketplaceLinks = [
    { name: "All NFTs", link: "/" },
    { name: "Art", link: "/" },
    { name: "Music", link: "/" },
    { name: "Photography", link: "/" },
    { name: "Utility", link: "/" },
    { name: "Collectibles", link: "/" },
    { name: "Sports", link: "/" },
  ];
  // current page path1
  return (
    <div className={`w-full bg-blackToGreenFast backdrop-blur-[1000px] pt-10`}>
      <div
        className={`max-w-[90%] md:max-w-[80%] lg:max-w-[85%] mx-auto text-white py-5 ${RobotoFont.className}`}
      >
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-5 pt-5">
          {/* 1st div: spans 3 cols × 2 rows */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <div className="w-[200px] h-[47px] relative">
              <Image
                src={"/bidsmart-logo.svg"}
                alt="bidsmart"
                className="object-cover"
                fill
              />
            </div>

            <h1 className="py-5 capitalize text-base font-normal tracking-[0.64px] leading-6">
              BidSmart is the ultimate penny auction platform for NFTs and
              digital assets. <br />
              Bid, win, and earn daily rewards and commissions. <br />
              BidSmart makes winning easy and rewarding!
            </h1>

            <div className="py-4 flex flex-wrap items-center gap-7">
              {socialLinks.map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center cursor-pointer"
                >
                  <Icon
                    icon={item.icon}
                    className="text-white hover:text-white/90 transition-colors duration-300"
                    width="24"
                    height="24"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="col-start-1 lg:col-start-4  space-y-5">
            <div>
              <h1 className="font-medium text-base">Dashboard Links</h1>
              {dashboardLinks.map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  className="block py-1 text-sm hover:text-white/90"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div>
              <h1 className="font-medium text-base">State</h1>
              {stateLinks.map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  className="block py-1 text-sm   hover:text-white/90"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-start-5">
            <h1 className="font-medium text-base">Marketplace</h1>
            {marketplaceLinks.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                className="block py-1 text-sm  hover:text-white/90"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Different one white line */}
        <div className="py-5">
          <hr className="border-t border-solid border-borderColor2" />
        </div>

        <div className="flex justify-between gap-5 text-white/80">
          <div className="font-medium  text-base">@Copyright Bidsmart</div>
          <div className="flex gap-5 text-white/80 text-sm font-normal">
            <Link href={"/privacy-policy"}>Privacy Policy</Link>
            <Link href={"/terms"}>Terms Of Service</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
