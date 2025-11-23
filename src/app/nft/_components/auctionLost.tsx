"use client";

import { PlusJakartaSans, PromptFont } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";

interface AuctionWinnerProps {
  handleCloseModal: () => void;
}

export const AuctionLost = (props: AuctionWinnerProps) => {
  const { handleCloseModal } = props;

  return (
    <div
      className="w-[604px] no-scrollbar overflow-auto px-8 pt-8 pb-[30px] bg-black bg-greyGradient max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] border-[4.5px] border-borderColor9 shadow-[0_0_10px_#00D2C9] rounded-[40px] text-white text-center space-y-5 font-medium
    "
    >
      <h1 className={`${PlusJakartaSans.className} text-2xl mt-2 `}>
        NFT Bid Result
      </h1>
      <h1 className={`${PromptFont.className} text-4xl  uppercase`}>
        AUCTION LOST!
      </h1>

      <p
        className={`${PlusJakartaSans.className} text-sm  text-center w-[80%] mx-auto`}
      >
        Thank you for participating in the auction. While you didn&apos;t win
        this time, your involvement is greatly appreciated. Stay tuned for more
        opportunities and keep exploring our collection for your next potential
        win!
      </p>

      <div className="mx-auto w-[220px] h-[45px] max-[500px]:w-[80%]">
        <PrimaryBtn
          btnText="CLOSE"
          className="[&&]:text-lg"
          onClick={() => {
            handleCloseModal();
          }}
        />
      </div>
    </div>
  );
};
