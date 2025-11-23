import { RobotoFont } from "@/fonts";
import { AuctionBids } from "@/types/types";
import { formatActivityTime, formatUserAddress } from "@/utils/helpers";

interface AssetActivityProps {
  bids: AuctionBids[];
}

export const AssetActivity = (props: AssetActivityProps) => {
  const { bids } = props;

  const renderActivity = () => {
    if (Array.isArray(bids)) {
      if (bids.length) {
        return bids.map((v) => (
          <div key={v.id} className="mt-[26px] grid grid-cols-4 gap-2">
            <div>
              <p
                className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
              >
                Bid
              </p>
            </div>
            <div>
              <p
                className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
              >
                {v?.bidsPlaced}
              </p>
            </div>
            <div>
              <p
                className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
              >
                {formatUserAddress(v?.bidder)}
              </p>
            </div>
            <div>
              <p
                className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
              >
                {formatActivityTime(parseInt(v?.timestamp) * 1000)} ago
              </p>
            </div>
          </div>
        ));
      }

      return (
        <div>
          <h1
            className={`${RobotoFont.className} text-base text-fontColor1 font-semibold text-center`}
          >
            No activity found
          </h1>
        </div>
      );
    }

    return (
      <div>
        <h1
          className={`${RobotoFont.className} text-base text-fontColor1 font-semibold text-center`}
        >
          No activity found
        </h1>
      </div>
    );
  };

  return <div className="mt-[2px] mb-[14px]">{renderActivity()}</div>;
};
