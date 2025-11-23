"use client";

import { useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import toast from "react-hot-toast";
import Image from "next/image";
// import { loadMoonPay } from "@moonpay/moonpay-js";
import { SourceSans3 } from "@/fonts";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { ONBOARDING_MODALS, OnboardingSelectPaymentProps } from "@/types/types";
import { CircularCheckBox } from "@/components/circularCheckbox";
// import { MOONPAY_API_KEY } from "@/config";

enum PAYMENT_TYPE {
  CRYPTO,
  SWAP,
  MOONPAY,
}

export const OnboardingSelectPayment = (
  props: OnboardingSelectPaymentProps
) => {
  const { openModal } = props;

  const [paymentType, setPaymentType] = useState<PAYMENT_TYPE>(
    PAYMENT_TYPE.CRYPTO
  );

  const [showUniswap, setShowUniswap] = useState(false);

  const { ready, authenticated, login } = usePrivy();

  const disableLogin = !ready || (ready && authenticated);

  const handleContinue = async () => {
    setShowUniswap(false);

    if (paymentType === PAYMENT_TYPE.MOONPAY) {
      // const moonPay = await loadMoonPay();

      // const widget = moonPay?.({
      //   flow: "buy",
      //   environment: "production",
      //   params: {
      //     apiKey: MOONPAY_API_KEY,
      //   },
      //   variant: "overlay",
      //   handlers: {
      //     async onTransactionCompleted(props) {
      //       console.log("onTransactionCompleted", props);
      //     },
      //   },
      // });

      // widget?.show();

      window?.open("https://buy.moonpay.com/v2/buy", "_blank");
    } else if (paymentType === PAYMENT_TYPE.SWAP) {
      setShowUniswap(true);
    } else {
      openModal(ONBOARDING_MODALS.CHECKOUT);
    }
  };

  return (
    <div className="py-[211px]">
      <div className="grid grid-cols-[290px_432px_193px] items-center justify-center gap-[100px] max-[1200px]:gap-[20px] max-[1050px]:flex max-[1050px]:flex-col">
        <div>
          <h1
            className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold tracking-[2px] max-[700px]:text-2xl max-[500px]:text-lg`}
          >
            SELECT YOUR PAYMENT TYPE
          </h1>
        </div>
        <div className="max-[1050px]:flex max-[1050px]:flex-col">
          <button
            className="w-[360px] h-[115px] relative max-[500px]:w-[300px] max-[500px]:h-[96px]"
            onClick={() => setPaymentType(PAYMENT_TYPE.CRYPTO)}
          >
            <Image
              src={"/payment-container-green.svg"}
              alt="payment"
              className="object-cover"
              fill
            />

            <div className="px-5 absolute inset-0 flex items-center justify-start gap-5">
              <div className="w-[30px] h-[30px]">
                <CircularCheckBox
                  selected={paymentType === PAYMENT_TYPE.CRYPTO}
                  isGreen={true}
                />
              </div>

              <div>
                <h1
                  className={`${SourceSans3.className} text-[26px] text-fontColor2 font-normal leading-[30px] max-[500px]:text-base`}
                >
                  Pay with Crypto using
                </h1>

                <div className="mt-[6px] flex items-center justify-start gap-[9px]">
                  <div className="w-[30px] h-[30px] relative">
                    <Image
                      src={"/usdc.svg"}
                      alt="usdc"
                      className="object-cover"
                      fill
                    />
                  </div>

                  <h1
                    className={`${SourceSans3.className} text-[26px] text-fontColor2 font-semibold leading-[30px] max-[500px]:text-base`}
                  >
                    USDC BASE
                  </h1>
                </div>
              </div>
            </div>
          </button>

          <button
            className="w-[360px] h-[115px] mt-5 ml-[70px] relative max-[500px]:w-[300px] max-[500px]:h-[96px] max-[500px]:ml-0"
            onClick={() => setPaymentType(PAYMENT_TYPE.SWAP)}
          >
            <Image
              src={"/payment-container-green.svg"}
              alt="payment"
              className="object-cover"
              fill
            />

            <div className="px-5 absolute inset-0 flex items-center justify-start gap-5">
              <div className="w-[30px] h-[30px]">
                <CircularCheckBox
                  selected={paymentType === PAYMENT_TYPE.SWAP}
                  isGreen={true}
                />
              </div>

              <div>
                <h1
                  className={`${SourceSans3.className} text-[26px] text-fontColor2 font-normal leading-[30px] max-[500px]:text-base`}
                >
                  Pay by Swaping Crypto
                </h1>

                <div className="mt-[6px] flex items-center justify-start gap-[9px]">
                  <div className="w-[30px] h-[30px] relative">
                    <Image
                      src={"/usdc.svg"}
                      alt="usdc"
                      className="object-cover"
                      fill
                    />
                  </div>

                  <h1
                    className={`${SourceSans3.className} text-[26px] text-fontColor2 font-semibold leading-[30px] max-[500px]:text-base`}
                  >
                    TO USDC BASE
                  </h1>
                </div>
              </div>
            </div>
          </button>

          {showUniswap && (
            <div>
              <div className="mt-6 flex items-center justify-center">
                <div className="w-[600px] h-[600px] inline-block mx-auto max-[700px]:w-[500px] max-[700px]:px-2 max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px]">
                  <iframe
                    src="https://app.uniswap.org/#/swap?exactField=input&exactAmount=10"
                    style={{
                      width: "100%",
                      height: "100%",
                    }}
                    title="uniswap"
                  />
                </div>
              </div>
            </div>
          )}

          <button
            className="w-[360px] h-[115px] mt-5 relative max-[500px]:w-[300px] max-[500px]:h-[96px]"
            onClick={() => setPaymentType(PAYMENT_TYPE.MOONPAY)}
          >
            <Image
              src={"/payment-container-green.svg"}
              alt="payment"
              className="object-cover"
              fill
            />

            <div className="px-5 absolute inset-0 flex items-center justify-start gap-5">
              <div className="w-[30px] h-[30px]">
                <CircularCheckBox
                  selected={paymentType === PAYMENT_TYPE.MOONPAY}
                  isGreen={true}
                />
              </div>

              <div>
                <h1
                  className={`${SourceSans3.className} text-[26px] text-fontColor2 font-normal leading-[30px] max-[500px]:text-base`}
                >
                  Pay by Credit Card
                </h1>

                <div className="mt-[6px] flex items-center justify-start gap-[9px]">
                  <div className="w-[30px] h-[30px] relative">
                    <Image
                      src={"/creditcard.svg"}
                      alt="usdc"
                      className="object-cover"
                      fill
                    />
                  </div>

                  <h1
                    className={`${SourceSans3.className} text-[26px] text-fontColor2 font-semibold leading-[30px] max-[500px]:text-base`}
                  >
                    using MoonPay
                  </h1>
                </div>
              </div>
            </div>
          </button>
        </div>
        <div>
          <div className="w-full h-[39px] max-[1050px]:w-[193px]">
            <PrimaryBtnGreen
              btnText="CONTINUE"
              active={true}
              className="[&]:w-full [&]:h-full [&]:tracking-[2px] [&]:text-lg [&]:font-bold"
              onClick={() => {
                if (ready && authenticated) {
                  handleContinue();
                } else {
                  toast.error("Wallet not found");
                  if (!disableLogin) {
                    login();
                  }
                }
              }}
            />
          </div>
          <div className="mt-2">
            <h1
              className={`${SourceSans3.className} text-xs text-fontColor2 font-medium`}
            >
              Connect wallet before continuing
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};
