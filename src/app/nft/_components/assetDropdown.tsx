"use client";

import { RobotoFont } from "@/fonts";
import { ASSET_DROPDOWN } from "@/types/types";
import Image from "next/image";
import { useState } from "react";

interface AssetDropdownProps {
  headerText: ASSET_DROPDOWN;
  showLine: boolean;
  dropdownContent: (key: ASSET_DROPDOWN) => JSX.Element | null;
}

export const AssetDropdown = (props: AssetDropdownProps) => {
  const { headerText, showLine, dropdownContent } = props;

  const [show, setShow] = useState(false);

  const renderContent = () => {
    if (show) {
      return dropdownContent(headerText);
    }

    return null;
  };

  return (
    <div className="w-full px-[25px] border border-solid border-borderColor8
    bg-bgColor16
    rounded-xl">
      <button
        className="w-full pt-[13px] pb-3 flex items-center justify-between"
        onClick={() => setShow((v) => !v)}
      >
        <h1
          className={`${RobotoFont.className} text-base text-fontColor1 font-medium`}
        >
          {headerText}
        </h1>

        <div className="w-6 h-6 relative">
          <Image
            src={"/arrow.svg"}
            fill
            alt="dropdown arrow"
            className={`object-cover transition-transform ${
              show ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
      </button>

      {showLine && (
        <hr className="mb-3 w-full h-px border-t border-solid border-borderColor8" />
      )}

      {renderContent()}
    </div>
  );
};
