import { RobotoFont } from "@/fonts";
import { TokenAttributes } from "@/types/types";

interface AssetPropertiesProps {
  attributes: Array<TokenAttributes>;
}

export const AssetProperties = (props: AssetPropertiesProps) => {
  const { attributes } = props;

  const renderAttributes = () => {
    if (Array.isArray(attributes)) {
      return attributes.map((v) => (
        <div
          key={`${v.trait_type}-${v.value}`}
          className="border border-solid bg-transparent border-bgColor14
        shadow-[0_0_2px_#00D2C9] rounded-md"
        >
          <div className="px-[27px] py-[18px] rounded-[5px]">
            <h1
              className={`${RobotoFont.className} text-base text-fontColor1 font-semibold text-center`}
            >
              {v.trait_type}
            </h1>

            <div className="mt-[14px]">
              <p
                className={`${RobotoFont.className} text-xl text-fontColor1 font-semibold text-center`}
              >
                {v.value}
              </p>
            </div>
          </div>
        </div>
      ));
    }

    return null;
  };

  return (
    <div className="mt-[2px] mb-[14px]">
      <div className="grid grid-cols-[repeat(auto-fill,_minmax(164px,_1fr))] gap-2">
        {renderAttributes()}
      </div>
    </div>
  );
};
