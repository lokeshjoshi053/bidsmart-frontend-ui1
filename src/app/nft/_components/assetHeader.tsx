import Image from "next/image";
import { SourceSans3 } from "@/fonts";
import { AssetHeaderProps } from "@/types/types";
import { getMonthAndYear } from "@/utils/helpers";

export const AssetHeader = (props: AssetHeaderProps) => {
  const { name, createdAt, totalSupply, logoURL } = props;

  return (
    <div className="p-8 grid grid-cols-[96px_minmax(0,_1fr)_348px] items-start gap-4 max-[950px]:flex max-[950px]:flex-col max-[950px]:items-center max-[950px]:p-0">
      <div>
        <div className="w-full h-[96px] rounded-full border border-solid border-borderColor1 relative max-[950px]:w-[96px]">
          <Image
            src={logoURL || "/nft-example2.png"}
            fill
            alt="collection"
            key={logoURL || "/nft-example2.png"}
            className="object-cover rounded-full"
          />
        </div>
      </div>
      <div>
        <h1
          className={`${SourceSans3.className} text-fontColor1 text-2xl font-bold max-[950px]:text-center`}
        >
          {name}
        </h1>
        <p
          className={`mt-[10px] ${SourceSans3.className} text-fontColor1 text-sm font-semibold max-[950px]:text-center`}
        >
          By Bidsmart
        </p>

        <div className="mt-[10px] flex items-center gap-[18px]">
          <p
            className={`${SourceSans3.className} text-fontColor1 text-sm font-semibold`}
          >
            Items {totalSupply}
          </p>
          <p
            className={`${SourceSans3.className} text-fontColor1 text-sm font-semibold`}
          >
            Created {getMonthAndYear(createdAt)}
          </p>

          <p
            className={`${SourceSans3.className} text-fontColor1 text-sm font-semibold`}
          >
            Chain Base
          </p>
        </div>
      </div>
      {/* <div className="flex items-center justify-between max-[950px]:hidden">
        <div className="w-9 h-9 bg-bgColor1 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 relative">
            <Image src={"/etherscan.svg"} fill alt="etherscan" />
          </div>
        </div>
        <div className="w-9 h-9 bg-bgColor1 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 relative">
            <Image src={"/web.svg"} fill alt="etherscan" />
          </div>
        </div>
        <div className="w-9 h-9 bg-bgColor1 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 relative">
            <Image src={"/discord.svg"} fill alt="etherscan" />
          </div>
        </div>
        <div className="w-9 h-9 bg-bgColor1 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 relative">
            <Image src={"/twitter.svg"} fill alt="etherscan" />
          </div>
        </div>
        <div className="w-px h-9 bg-bgColor2"></div>
        <div className="w-9 h-9 bg-bgColor1 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 relative">
            <Image src={"/star.svg"} fill alt="etherscan" />
          </div>
        </div>
        <div className="w-9 h-9 bg-bgColor1 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 relative">
            <Image src={"/share.svg"} fill alt="etherscan" />
          </div>
        </div>
        <div className="w-9 h-9 bg-bgColor1 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 relative">
            <Image src={"/three-dot.svg"} fill alt="etherscan" />
          </div>
        </div>
      </div> */}
    </div>
  );
};
