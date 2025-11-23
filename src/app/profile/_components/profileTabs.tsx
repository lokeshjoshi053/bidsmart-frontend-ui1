"use client";

import { RobotoFont } from "@/fonts";
import { PROFILE_TABS } from "@/types/types";

interface ProfileTabsProps {
  activeTab: PROFILE_TABS;
  handleTabSwitch: (val: PROFILE_TABS) => void;
}

export const ProfileTabs = (props: ProfileTabsProps) => {
  const { activeTab, handleTabSwitch } = props;

  return (
    <div className="w-full flex items-center justify-center border-b-2 border-b-[borderColor7] ">
      <button
        className="h-[48px] px-4 flex items-center justify-center relative"
        onClick={() => handleTabSwitch(PROFILE_TABS.OWNED)}
      >
        <h1
          className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
        >
          Owned
        </h1>

        <div
          className={`h-[3px] absolute bottom-[5px] left-0 right-0 bg-bgColor14 ease-linear ${
            activeTab === PROFILE_TABS.OWNED ? "opacity-100" : "opacity-0"
          }`}
        ></div>
      </button>
      <button
        className="h-[48px] px-4 flex items-center justify-center relative"
        onClick={() => handleTabSwitch(PROFILE_TABS.AUCTIONS)}
      >
        <h1
          className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
        >
          Auctions
        </h1>
        <div
          className={`h-[3px] absolute bottom-[5px] left-0 right-0 bg-bgColor14 ease-linear ${
            activeTab === PROFILE_TABS.AUCTIONS ? "opacity-100" : "opacity-0"
          }`}
        ></div>
      </button>
      <button
        className="h-[48px] px-4 flex items-center justify-center relative"
        onClick={() => handleTabSwitch(PROFILE_TABS.PARTICIPATED)}
      >
        <h1
          className={`${RobotoFont.className} text-sm text-fontColor1 font-medium`}
        >
          Participated
        </h1>
        <div
          className={`h-[3px] absolute bottom-[5px] left-0 right-0 bg-bgColor14 ease-linear ${
            activeTab === PROFILE_TABS.PARTICIPATED
              ? "opacity-100"
              : "opacity-0"
          }`}
        ></div>
      </button>
    </div>
  );
};
