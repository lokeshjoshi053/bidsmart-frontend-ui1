import { RobotoFont } from "@/fonts";
import { formatUserAddress } from "@/utils/helpers";

interface AssetCollectionDetailsProps {
  collectionAddress: string;
  tokenId: string;
}

export const AssetCollectionDetails = (props: AssetCollectionDetailsProps) => {
  const { collectionAddress, tokenId } = props;

  return (
    <div className="mt-[2px] mb-[14px]">
      <div className="flex items-center justify-between">
        <h1
          className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
        >
          Contract Address
        </h1>
        <p
          className={`${RobotoFont.className} text-sm  text-fontColor14 font-normal`}
        >
            {formatUserAddress(collectionAddress)}
       
        </p>
      </div>
      <div className="mt-[22px] flex items-center justify-between">
        <h1
          className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
        >
          Token ID
        </h1>
        <p
          className={`${RobotoFont.className} text-sm text-fontColor14 font-normal`}
        >
      
            {tokenId}
         
        </p>
      </div>
      <div className="mt-[22px] flex items-center justify-between">
        <h1
          className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
        >
          Token Standard
        </h1>
        <p
          className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
        >
          ERC-721
        </p>
      </div>
      <div className="mt-[22px] flex items-center justify-between">
        <h1
          className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
        >
          Blockchain
        </h1>
        <p
          className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
        >
          Base
        </p>
      </div>
      <div className="mt-[22px] flex items-center justify-between">
        <h1
          className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
        >
          Creator Fees
        </h1>

        <p
          className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
        >
          0%
        </p>
      </div>
    </div>
  );
};
