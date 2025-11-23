import { RobotoFont } from "@/fonts";
import { Auction } from "@/types/types";
import { formatUserAddress, getTimeRemaining } from "@/utils/helpers";
import { formatUnits } from "ethers";

interface Props {
  auctions: Auction[];
}

export const AssetListing = (props: Props) => {
  const { auctions } = props;

  const renderAuctions = () => {
    if (Array.isArray(auctions)) {
      if (auctions.length) {
        return (
          <div className="grid grid-cols-3 gap-2">
            <div>
              <h1
                className={`${RobotoFont.className} text-sm text-fontColor13 font-normal`}
              >
                USD Price
              </h1>

              <div className="mt-[25px]">
                <p
                  className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
                >
                  $ {formatUnits(auctions[0].currentPrice, 6)}
                </p>
              </div>
            </div>
            <div>
              <h1
                className={`${RobotoFont.className} text-sm text-fontColor13 font-normal`}
              >
                Expiration
              </h1>
              <div className="mt-[25px]">
                <p
                  className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
                >
                  {getTimeRemaining(auctions[0].endTime)}
                </p>
              </div>
            </div>
            <div>
              <h1
                className={`${RobotoFont.className} text-sm text-fontColor13 font-normal`}
              >
                From
              </h1>
              <div className="mt-[25px]">
                <p
                  className={`${RobotoFont.className} text-sm text-fontColor1 font-normal`}
                >
                  <span className="bg-gradient-to-r from-[#CC00FF] to-[#FF004D] inline-block text-transparent bg-clip-text font-bold">
                    {formatUserAddress(auctions[0].auctionCreator)}
                  </span>
                </p>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div>
          <h1
            className={`${RobotoFont.className} text-base text-fontColor1 font-semibold text-center`}
          >
            Auction not found
          </h1>
        </div>
      );
    }

    return (
      <div>
        <h1
          className={`${RobotoFont.className} text-base text-fontColor1 font-semibold text-center`}
        >
          Auction not found
        </h1>
      </div>
    );
  };

  return <div className="mt-[2px] mb-[14px]">{renderAuctions()}</div>;
};
