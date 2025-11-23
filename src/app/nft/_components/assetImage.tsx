import { PlusJakartaSans } from "@/fonts";
import { TokenImage } from "@/components/tokenImage";

interface AssetImageProps {
  metadataURI: string;
  description: string;
  collectionAddress: string;
  tokenId: string;
  toggleFullScreen: () => void;
}

export const AssetImage = (props: AssetImageProps) => {
  const {
    collectionAddress,
    tokenId,
    description,
    metadataURI,
    toggleFullScreen,
  } = props;

  return (
    <div>
      <div className="w-full h-[446px] rounded-[22px] relative max-[950px]:w-[350px] max-[950px]:h-[350px] max-[800px]:mx-auto max-[400px]:w-[250px] max-[400px]:h-[250px]">
        <button onClick={() => toggleFullScreen()}>
          <TokenImage
            showVisitBtn={false}
            showDescription={false}
            alt="asset"
            collectionAddress={collectionAddress}
            tokenId={tokenId}
            className="[&]:max-[950px]:w-[350px] [&]:max-[950px]:h-[350px] [&]:max-[400px]:w-[250px] [&]:max-[400px]:h-[250px]"
            metadataURI={metadataURI}
          />
        </button>
      </div>

      <div className="mt-8">
        <p
          className={`${PlusJakartaSans.className} text-fontColor2 text-sm font-normal`}
        >
          {description}
        </p>
      </div>
    </div>
  );
};
