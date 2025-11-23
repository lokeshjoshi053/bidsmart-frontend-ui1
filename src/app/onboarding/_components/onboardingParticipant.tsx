"use client";

import Image from "next/image";

import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { SourceSans3 } from "@/fonts";
import { OnboardingParticipantProps } from "@/types/types";
import { CircularCheckBox } from "@/components/circularCheckbox";
import { formatUnits } from "ethers";
import toast from "react-hot-toast";

export const OnboardingParticipant = (props: OnboardingParticipantProps) => {
  const {
    openAcceptTermsModal,
    packageIdSelected,
    participantPackages,
    handlePackageId,
  } = props;

  const handleContinue = () => {
    if (packageIdSelected !== "0") {
      openAcceptTermsModal();
    } else {
      toast.error("Select a package");
    }
  };

  const renderPackages = () => {
    if (participantPackages.length) {
      return participantPackages.map((v, k) => {
        const className =
          k % 2 === 0
            ? "w-[234px] h-[83px] relative mb-5 max-[500px]:w-[200px] max-[500px]:h-[71px]"
            : "w-[234px] h-[83px] relative ml-[95px] mb-5 max-[500px]:w-[200px] max-[500px]:h-[71px]";

        return (
          <button
            className= {`relative ${className} z-10`}
            key={v.packageId}
            onClick={() => handlePackageId(v.packageId)}
          >
            <Image
              src={"/package-container-green.svg"}
              alt="package"
              className="object-cover"
              fill
            />

            <div className="absolute inset-0 pl-7 flex items-center justify-start gap-8">
              <div className="w-[30px] h-[30px]">
                <CircularCheckBox
                  selected={packageIdSelected === v.packageId}
                  isGreen={true}
                />
                
                
              </div>

              <h1
                className={`${SourceSans3.className} text-[26px] text-fontColor2 font-bold tracking-[3.9px] leading-[30px]`}
              >
                ${formatUnits(v.packagePrice, 6)}
              </h1>
            </div>
          </button>
        );
      });
    }
  };
  return (
    <div className="py-[178px] ">
      <h1
        className={`${SourceSans3.className} text-[40px] text-bgColor12 font-bold text-center tracking-[2px] max-[800px]:text-2xl max-[400px]:text-xl`}
      >
        SELECT YOUR PARTICIPANT <br />
        PACKAGE
      </h1>

      <div className="mt-[38px] flex items-center justify-center gap-[57px] max-[800px]:flex-col">
        
        <div className="w-[330px] max-[360px]:w-full">{renderPackages()}</div>

        <div>
          <div className="w-[193px] h-[39px]">
            <PrimaryBtnGreen
              btnText="CONTINUE"
              className="[&]:w-full [&]:h-full [&]:tracking-[6px] [&]:text-xl [&]:font-bold"
              onClick={() => handleContinue()}
              active={true}
            />
          </div>
        </div>
      </div>

      <div className={`${SourceSans3.className} px-5 md:px-10 lg:px-20  pt-10 text-white space-y-4 w-full`}>
        <h1 className="font-bold text-4xl">Additional Terms and Conditions</h1>
        <div className="text-base">
          <h3 className="font-bold">Withdrawal Requirements:</h3>
          <p>A participant account must reach a minimum of $100 before any performance bonuses can be withdrawn.</p>
        </div>
        <p className="font-bold">To keep earning your daily bonus, you need to refer X members to qualify for Builder status. You have 60 days to access your funds and 90 days to complete the referral requirement. Once you&apos;ve successfully referred 3 members, you&apos;ll reach Builder status and continue receiving bonuses.</p>
      </div>
    </div>
  );
};
