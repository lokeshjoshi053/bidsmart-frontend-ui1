import Image from "next/image";
import { SourceSans3 } from "@/fonts";

interface NotFoundProps {
  text?: string;
}

export const NotFound = (props: NotFoundProps) => {
  const { text } = props;

  return (
    <div className="w-[506px] h-[250px] mt-16 mx-auto relative max-[700px]:w-[253px] max-[700px]:h-[125px]">
      <Image
        src={"/onboarding-success-green.svg"}
        alt="success"
        className="object-cover"
        fill
      />

      <div className="absolute inset-0 pt-12">
        <h1
          className={`${SourceSans3.className} text-base text-fontColor2 font-normal text-center`}
        >
          {text || "We were unable to find what you were looking for"}
        </h1>
        <div className="mt-8 mx-auto w-[154px] h-[80px] relative max-[700px]:hidden">
          <Image
            src={"/bid-smart-logo.svg"}
            fill
            className="object-cover"
            alt="bid smart"
          />
        </div>
      </div>
    </div>
  );
};
