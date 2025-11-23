import Image from "next/image";
import { PrimaryBtn } from "@/components/buttons";
import { PlusJakartaSans } from "@/fonts";
import { fireHeartConfetti } from "@/utils/helpers";
import { useEffect } from "react";

interface ThirdReferralProps {
  handleContinue: () => void;
}

export const ThirdReferral = (props: ThirdReferralProps) => {
  const { handleContinue } = props;

  useEffect(() => {
    fireHeartConfetti();

    const audio = new Audio("/cha-ching.mp3");
    audio.play().catch((error) => console.error("Audio play failed", error));

    return () => {
      audio.pause();
      audio.currentTime = 0; // Reset the audio on unmount
    };
  }, []);

  return (
    <div
      className="w-[656px] bg-popupGradient backdrop-blur-[400px] rounded-[40px] max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] bg-black text-fontColor2 space-y-3 p-5 "
      style={{
        border: "4.5px solid #00D2C9",
        boxShadow: `
          0px 0px 3px 0px #00D2C9,
          0px 0px 7px 0px #00D2C9,
          0px 0px 15px 0px #00D2C9,
          0px 0px 30px 0px #00D2C9,
          0px 0px 60px 0px #00D2C9,
          0px 0px 120px 0px #00D2C9
        `,
      }}
    >
      {/* Trophy Image */}
      <div className="flex justify-center">
        <Image
          src={"/trophy.png"}
          alt="trophy"
          width={150}
          height={150}
          className="object-contain"
        />
      </div>
      <h1
        className={`${PlusJakartaSans.className} text-3xl font-medium text-center`}
      >
        PHENOMENAL!
      </h1>
      <p
        className={`${PlusJakartaSans.className} text-xl font-medium text-center uppercase leading-8`}
      >
        You&apos;ve referred your LAST member
      </p>

      <h1
        className={`${PlusJakartaSans.className} text-7xl font-bold text-center`}
      >
        <span className="bg-gradient-to-r from-bgColor12 to-bgColor14 inline-block text-transparent bg-clip-text font-bold">
          BUILDER!
        </span>
      </h1>
      <p
        className={`py-2 ${PlusJakartaSans.className} text-sm text-fontColor2 font-medium text-center px-3`}
      >
        You&apos;ll continue receiving your daily bonuses and have access to
        your funds. Great job!
      </p>
      <div className="w-[150px] h-[45px] mt-6 mx-auto">
        <PrimaryBtn
          btnText="CONTINUE"
          className="[&&]:text-lg"
          onClick={() => handleContinue()}
        />
      </div>
    </div>
  );
};
