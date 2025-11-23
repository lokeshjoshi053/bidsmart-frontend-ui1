"use client";

import { RobotoFont } from "@/fonts";
import Image from "next/image";

export const HeaderSearch = () => {
  return (
    <div className="w-96 max-w-full h-[46px] bg-white/4 border border-[#FFFFFF17] rounded-[48px] box-border flex items-center px-5 relative z-999 bg-[#FFFFFF0A]">
      <input
        type="text"
        placeholder="Search NFTs, collections, and accounts"
        className={`w-full h-full bg-transparent  placeholder-white/60 outline-none pr-10 ${RobotoFont.className} text-white`}
      />
      <div className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5">
        <Image
          src="/search-icon.svg"
          alt="search icon"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
};
