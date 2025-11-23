import Image from "next/image";
import Link from "next/link";
import { SourceSans3 } from "@/fonts";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";

export const OnboardingSuccess = () => {
  return (
    <div className="py-[229px]">
      <h1
        className={`${SourceSans3.className} text-[40px] text-fontColor2 font-bold text-center max-[700px]:text-xl`}
      >
        CONGRATULATIONS
      </h1>

      <div className="w-[595px] h-[294px] mt-16 mx-auto relative max-[700px]:w-[500px] max-[700px]:h-[247px] max-[600px]:w-[400px] max-[600px]:h-[197px] max-[500px]:w-[350px] max-[500px]:h-[173px] max-[400px]:w-[300px] max-[400px]:h-[148px]">
        <Image
          src={"/onboarding-success-green.svg"}
          alt="success"
          className="object-cover"
          fill
        />

        <div className="absolute inset-0 pt-12 max-[700px]:pt-6 max-[400px]:pt-2">
          <h1
            className={`${SourceSans3.className} text-2xl text-fontColor2 font-normal text-center leading-[30px] max-[700px]:text-base`}
          >
            You are on your
            <br />
            way to earning with
          </h1>
          <div className="mt-2 mx-auto w-[224px] h-[116px] relative max-[700px]:w-[112px] max-[700px]:h-[58px]">
            <Image
              src={"/bid-smart-logo.svg"}
              fill
              className="object-cover"
              alt="bid smart"
            />
          </div>
        </div>
      </div>

      <div className="w-[193px] h-[39px] mt-5 mx-auto">
        <Link href={"/profile/me/dashboard"} prefetch={false}>
          <PrimaryBtnGreen
            btnText="CONTINUE"
            active={true}
            className="[&]:w-full [&]:h-full [&]:tracking-[6px] [&]:text-xl [&]:font-bold"
          />
        </Link>
      </div>
    </div>
  );
};
