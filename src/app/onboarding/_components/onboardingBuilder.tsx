"use client";

import Image from "next/image";

import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { SourceSans3 } from "@/fonts";
import { OnboardingBuilderProps } from "@/types/types";
import { CircularCheckBox } from "@/components/circularCheckbox";
import { formatUnits } from "ethers";
import toast from "react-hot-toast";

export const OnboardingBuilder = (props: OnboardingBuilderProps) => {
  const {
    openAcceptTermsModal,
    packageIdSelected,
    builderOnboardingPackages,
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
    if (builderOnboardingPackages.length) {
      return builderOnboardingPackages.map((v, k) => {
        const className =
          k % 2 === 0
            ? "w-[234px] h-[83px] relative mb-5 max-[500px]:w-[200px] max-[500px]:h-[71px]"
            : "w-[234px] h-[83px] relative ml-[95px] mb-5 max-[500px]:w-[200px] max-[500px]:h-[71px]";

        return (
          <button
            className={className}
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
                className={`${SourceSans3.className} text-[26px] text-bgColor12 font-bold tracking-[3.9px] leading-[30px] max-[500px]:text-base`}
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
    <div className="py-[178px]">
      <h1
        className={`${SourceSans3.className} text-[40px] text-bgColor12 font-semibold text-center tracking-[2px] max-[800px]:text-2xl max-[400px]:text-xl`}
      >
        SELECT YOUR BUILDER <br />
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
    </div>
  );
};
