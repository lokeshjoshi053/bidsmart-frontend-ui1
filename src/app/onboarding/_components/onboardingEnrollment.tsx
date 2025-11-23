import { NeonBtn, PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { CircularCheckBox } from "@/components/circularCheckbox";
import { SourceSans3 } from "@/fonts";
import {
  ENROLLMENT_TYPES,
  ONBOARDING_STEPS,
  OnboardingEnrollmentProps,
} from "@/types/types";
import Image from "next/image";
import { useState } from "react";

export const OnboardingEnrollment = (props: OnboardingEnrollmentProps) => {
  const { handleOnboardingStep, enrollmentType, handleEnrollmentType } = props;
  const [isBuilderSeleceted, setIsBuilderSelected] = useState(false);
  return (
    <div className="py-40">
      <h1
        className={`${SourceSans3.className} text-[40px] text-bgColor12 font-bold text-center tracking-[2px] max-[600px]:text-2xl max-[400px]:text-xl`}
      >
        ENROLLMENT TYPE
      </h1>

      <div className="my-12 flex items-center justify-center gap-[94px] max-[1000px]:flex-col">
        <div className="w-[387px] h-[235px] relative max-[500px]:w-[300px] max-[500px]:h-[182px]">
          <Image
            src={"/participant-container-green.svg"}
            alt="participant"
            className="object-cover"
            fill
          />

          <div className="absolute inset-0">
            <div className="pt-8">
              <button
                className="w-full flex items-center justify-center gap-[22px]"
                onClick={() =>
                  handleEnrollmentType(ENROLLMENT_TYPES.PARTICIPANT)
                }
              >
                <div className="w-[30px] h-[30px]" onClick={() => setIsBuilderSelected(false)}>
                  <CircularCheckBox
                    selected={enrollmentType === ENROLLMENT_TYPES.PARTICIPANT}
                    isGreen={true}
                  />
                </div>

                <h1
                  className={`${SourceSans3.className} text-[26px] text-bgColor12 font-bold tracking-[3.9px] leading-[30px] max-[500px]:text-base`}
                >
                  PARTICIPANT
                </h1>
              </button>
            </div>

            <div className="w-[275px] h-[2px] mt-[13px] mx-auto bg-bgColor14 max-[500px]:w-[75%]"></div>

            <h1
              className={`mt-1 ${SourceSans3.className} text-[17px] text-bgColor12 text-center font-semibold leading-[30px] max-[500px]:text-xs`}
            >
              Starting at $1000 + $35/Month
            </h1>

            <div className="w-[275px] h-[2px] mt-[9px] mx-auto bg-bgColor14 max-[500px]:w-[75%] max-[500px]:mt-1"></div>

            <h1
              className={`mt-[2px] ${SourceSans3.className} text-sm text-bgColor12 text-center font-black leading-[30px]  max-[500px]:text-xs`}
            >
              1.25% Performance Reward Paid DAILY!
            </h1>

            <div className="mt-[11px] flex items-center justify-center gap-[10px]">
              <div className="w-[15px] h-[15px] bg-bgColor14 rounded-full"></div>
              <p
                className={`${SourceSans3.className} text-[15px] text-bgColor12 font-semibold leading-[18px] italic  max-[500px]:text-xs`}
              >
                Daily bids required 100
              </p>
            </div>

            <div className="w-[193px] h-[39px] absolute top-[87%] left-[46%] max-[500px]:left-[30%]">
              <PrimaryBtnGreen
                btnText="SELECT"
                className="[&]:w-full [&]:h-full [&]:tracking-[6px] [&]:text-xl [&]:font-bold"
                onClick={() =>
                  handleOnboardingStep(ONBOARDING_STEPS.PARTICIPANT_PACKAGE)
                }
                isDisabled={enrollmentType !== ENROLLMENT_TYPES.PARTICIPANT}
                active={!isBuilderSeleceted}
              />
            </div>
          </div>
        </div>
        <div className="w-[387px] h-[342px] relative max-[500px]:w-[300px] max-[500px]:h-[265px]">
          <Image
            src={"/builder-container-green.svg"}
            alt="builder"
            className="object-cover"
            fill
          />
          <div className="absolute inset-0">
            <div className="pt-8">
              <button
                className="w-full flex items-center justify-center gap-[22px]"
                onClick={() => handleEnrollmentType(ENROLLMENT_TYPES.BUILDER)}
              >
                <div className="w-[30px] h-[30px]" onClick={() => setIsBuilderSelected(true)}>
                  <CircularCheckBox
                    selected={enrollmentType === ENROLLMENT_TYPES.BUILDER}
                    isGreen={true}
                  />
                </div>
                <h1
                  className={`${SourceSans3.className} text-[26px] text-bgColor12 text-center font-bold tracking-[3.9px] leading-[30px] max-[500px]:text-base`}
                >
                  BUILDER
                </h1>
              </button>

              <div className="w-[275px] h-[2px] mt-[13px] mx-auto bg-bgColor14 max-[500px]:w-[75%]"></div>

              <h1
                className={`mt-[6px] ${SourceSans3.className} text-[17px] text-bgColor12 text-center font-semibold leading-[30px] max-[500px]:text-xs max-[500px]:leading-4`}
              >
                Starting at $500 + $25/Month
              </h1>

              <div className="w-[275px] h-[2px] mt-[7px] mx-auto bg-bgColor14 max-[500px]:w-[75%]"></div>

              <h1
                className={`mt-[10px] ${SourceSans3.className} text-sm text-bgColor12 text-center font-black leading-[30px] max-[500px]:text-xs`}
              >
                1.25% Performance Reward Paid DAILY!
              </h1>

              <div className="mt-[9px] flex items-center justify-center gap-[10px]">
                <div className="w-[15px] h-[15px] bg-bgColor14 rounded-full"></div>
                <p
                  className={`${SourceSans3.className} text-[15px] text-bgColor12 font-semibold leading-[18px] italic max-[500px]:text-xs`}
                >
                  Daily bids required 100{" "}
                  <span className="opacity-0">Daily bi</span>
                </p>
              </div>

              <div className="mt-[9px] flex items-center justify-center gap-[10px]">
                <div className="w-[15px] h-[15px] bg-bgColor14 rounded-full"></div>
                <p
                  className={`${SourceSans3.className} text-[15px] text-bgColor12 font-semibold leading-[18px] italic max-[500px]:text-xs`}
                >
                  Builders must sell 3 packages a <br /> month to retain Builder
                  status
                </p>
              </div>

              <div className="mt-[9px] flex items-center justify-center gap-[10px]">
                <div className="w-[15px] h-[15px] bg-bgColor14 rounded-full"></div>
                <p
                  className={`${SourceSans3.className} text-[15px] text-bgColor12 font-semibold leading-[18px] italic max-[500px]:text-xs`}
                >
                  Builders earn XXXX more bonus <br /> points per winning bid
                </p>
              </div>
            </div>
          </div>

          <div className="w-[193px] h-[39px] absolute top-[91%] left-[48%]  max-[500px]:left-[30%]">
            <PrimaryBtnGreen
              btnText="SELECT"
              className={`[&]:w-full [&]:h-full [&]:tracking-[6px] [&]:text-xl [&]:font-bold`}
              onClick={() =>
                handleOnboardingStep(ONBOARDING_STEPS.BUILDER_PACKAGE)
              }
              isDisabled={enrollmentType !== ENROLLMENT_TYPES.BUILDER}
              active={isBuilderSeleceted}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
