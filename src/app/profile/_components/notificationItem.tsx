import Link from "next/link";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import { formatUnits } from "ethers/utils";

import { SourceSans3 } from "@/fonts";
import { Notifications } from "@/types/types";
import { getTokenUri } from "@/utils/contracts/nftContract";
import { TokenImage } from "@/components/tokenImage";

export const NotificationItem = (props: Notifications) => {
  const { data, title, description, type, id } = props;

  const { user } = usePrivy();

  const { wallets } = useWallets();

  const { data: tokenUri } = useQuery({
    queryFn: async () =>
      await getTokenUri(data?.contractAddress, data?.tokenId, wallets, user),
    queryKey: ["tokenUri", data?.contractAddress, data?.tokenId],
    enabled: Boolean(wallets.length),
    initialData: "",
  });

  return (
    <Link
      key={id}
      href={`/nft/${data?.contractAddress}/${data?.tokenId}`}
      prefetch={false}
    >
      <div className="grid grid-cols-[80px_minmax(0,_1fr)] gap-4 items-center p-4 bg-bgColor16 rounded-[20px] hover:border hover:border-solid hover:border-fontColor2 transition-all">
        <div className="w-full h-[80px] relative rounded-lg overflow-hidden">
          <TokenImage
            collectionAddress={data?.contractAddress}
            tokenId={data?.tokenId}
            alt="asset"
            showVisitBtn={false}
            showDescription={false}
            className="[&]:w-full [&]:h-[80px] [&]:rounded-lg"
            metadataURI={tokenUri}
          />
        </div>
        <div>
          <div>
            <h1
              className={`${SourceSans3.className} text-lg text-white font-semibold`}
            >
              {title}
            </h1>
          </div>
          <div>
            <p
              className={`${SourceSans3.className} text-sm text-gray-300 font-normal`}
            >
              {description}
            </p>
          </div>
          {type === "new_bid" && (
            <div className="mt-1">
              <p
                className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold`}
              >
                New Price: ${formatUnits(data?.bidPrice || "0", 6)}
              </p>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};
