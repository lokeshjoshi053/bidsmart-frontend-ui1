"use client";

import Image from "next/image";
import { SourceSans3 } from "@/fonts";
import { NeonBtn, PrimaryBtn } from "@/components/buttons";
import { ONBOARDING_STEPS, OnboardingDefaultProps } from "@/types/types";

export const OnboardingDescription = (props: OnboardingDefaultProps) => {
  const { handleOnboardingStep } = props;

  return (
    <div className="py-[141px] perspective-1000">
      <h1
        className={`${SourceSans3.className} text-[36px] text-fontColor2 font-normal text-center tracking-[2.88px] max-[900px]:text-2xl max-[600px]:text-xl`}
      >
        Start Onboarding with just
        <br />a few Simple Steps
      </h1>

      <div className="mt-14 md:mt-20 flex flex-col md:flex-row items-center gap-12 justify-center">
        <div>
          <div className="w-[405px] h-[292px] relative  z-10 max-[500px]:w-[300px] max-[500px]:h-[216px] max-[500px]:left-0">
            <Image
              src={"/onBoardingDescGreen.svg"}
              alt="wallet"
              className="object-cover"
              fill
            />
            <div className="w-[193px] h-[39px] absolute top-[90%] left-[55%] max-[500px]:left-[10%]">
              <NeonBtn
                btnText="CONTINUE"
                className="[&]:w-full [&]:h-full [&]:tracking-[6px] [&]:text-xl [&]:font-bold hover:bg-bgColor14 hover:text-black"
                onClick={() =>
                  handleOnboardingStep(ONBOARDING_STEPS.CONNECT_WALLET)
                }
              />
            </div>
          </div>
        </div>
        <div>
          <div className="w-[371px] h-[384px] relative max-[500px]:w-[300px] max-[500px]:h-[310px]">
            <Image
              src={"/home-icon.svg"}
              alt="wallet"
              className="object-cover"
              fill
            />
          </div>
        </div>
      </div>
    </div>
  );
};
