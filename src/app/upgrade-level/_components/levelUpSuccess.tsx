import Image from "next/image";
import { useEffect } from "react";
import { PrimaryBtn } from "@/components/buttons";
import { PlusJakartaSans } from "@/fonts";
import { fireHeartConfetti } from "@/utils/helpers";

interface LevelUpSuccessProps {
  handleContinue: () => void;
  level: string;
}

export const LevelUpSuccess = (props: LevelUpSuccessProps) => {
  const { handleContinue, level } = props;

  useEffect(() => {
    fireHeartConfetti();

    const audio = new Audio("/cha-ching.mp3");
    audio.play().catch((error) => console.error("Audio play failed", error));

    return () => {
      audio.pause();
      audio.currentTime = 0; // Reset the audio on unmount
    };
  }, []);

  const getLevel = () => {
    const currentLevel = parseInt(level);

    return currentLevel >= 3 ? 3 : 2;
  };

  return (
    <div
      className="w-[656px] bg-popupGradient backdrop-blur-[400px] rounded-[40px] max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px] bg-black text-fontColor2 space-y-3 p-5"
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
        You reached a new level
      </p>

      <h1
        className={`${PlusJakartaSans.className} text-xl font-medium text-center`}
      >
        YOU ARE NOW
      </h1>

      <div className="relative">
        <h1
          className={`${PlusJakartaSans.className} text-[96px] font-bold text-center leading-[96px] max-[700px]:text-[60px]`}
        >
          <span className="bg-gradient-to-r from-bgColor12 to-bgColor14 inline-block text-transparent bg-clip-text font-bold">
            LEVEL {getLevel()}
          </span>
        </h1>

        <div className="w-[67px] h-[64px] absolute top-[50%] right-[30px] translate-y-[-50%] max-[700px]:hidden">
          <div className="w-full h-full relative">
            <Image
              src={"/confetti-icon-right.png"}
              className="object-cover"
              alt="confetti"
              fill
            />
          </div>
        </div>
        <div className="w-[67px] h-[64px] absolute top-[50%] left-[30px] translate-y-[-50%] max-[700px]:hidden">
          <div className="w-full h-full relative">
            <Image
              src={"/confetti-icon-left.png"}
              className="object-cover"
              alt="confetti"
              fill
            />
          </div>
        </div>
      </div>

      <p
        className={`py-2 ${PlusJakartaSans.className} text-sm text-fontColor2 font-medium text-center px-3`}
      >
        You can now buy packages for &quot;X&quot; USD, keep referring so you can reach
        now level 3.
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
