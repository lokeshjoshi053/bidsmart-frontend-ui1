import { RobotoFont } from "@/fonts";

interface AssetDescriptionProps {
  description: string;
}

export const AssetDescription = (props: AssetDescriptionProps) => {
  const { description } = props;

  return (
    <div className="mt-[2px] mb-[14px]">
      <p
        className={`${RobotoFont.className} text-base text-fontColor1 font-normal leading-[24px]`}
      >
        {description}
      </p>
    </div>
  );
};
