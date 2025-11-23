"use client";

import { PlusJakartaSans, RobotoFont, SourceSans3 } from "@/fonts";
import { BtnLoader } from "../loaders/btnLoader";
import { col } from "framer-motion/client";
import { usePathname } from "next/navigation";

interface PrimaryBtnProps {
  btnText: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  isDisabled?: boolean;
  loading?: boolean;
  disabledBgColor?: boolean;
  children?: React.ReactNode;
  active?: boolean;
  isGlowing?: boolean;
  isTncBtn?: boolean;
  width?: string;
  fontSize?: string;
  bgColor?: string;
}

export const PrimaryBtn = (props: PrimaryBtnProps) => {
  const {
    btnText,
    className,
    onClick,
    isDisabled,
    type,
    loading,
    disabledBgColor,
    children,
    ...rest
  } = props;

  return (
    <button
      className={`w-full h-full ${
        disabledBgColor ? "bg-bgColor9" : "bg-bgColor14"
      } rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm  text-fontColor15 font-bold flex items-center justify-center ${SourceSans3.className} ${className}`}
      type={type ?? "button"}
      {...rest}
      onClick={() => onClick?.()}
      disabled={!!isDisabled || !!loading}
    >
        {loading ? <BtnLoader /> : children || btnText} 
    </button>
  );
};
export const PrimaryBtnGreen = ({
  btnText,
  className,
  onClick,
  isDisabled,
  type,
  loading,
  disabledBgColor,
  children,
  active = false,
  isTncBtn = false,
  width,
  fontSize,
  bgColor,
  ...rest
}: PrimaryBtnProps) => {
  return (
    <button
      className={`${
        width ? `w-${width}` : "w-[193px]"
      } h-[39px] rounded-lg border border-bgColor14 disabled:opacity-70 disabled:cursor-not-allowed`}
      type={type ?? "button"}
      {...rest}
      onClick={() => onClick?.()}
      disabled={!!isDisabled || !!loading}
    >
      <div
        className={`
    ${className || ""}
    
          w-full h-full flex items-center justify-center gap-[10px] px-[70px] py-[10px]
    rounded-[8px]

    ${PlusJakartaSans.className}
    text-xs font-semibold 
    ${
      active
        ? "bg-bgColor14 border-transparent text-black"
        : isTncBtn
        ? `bg-white border-none text-fontColor14`
        : `${bgColor ? `bg-${bgColor}` : `bg-black`} text-white`
    }
  `}
      >
        {loading ? <BtnLoader /> : children || btnText}
      </div>
    </button>
  );
};

export const SecondaryBtn = (props: PrimaryBtnProps) => {
  const { btnText, className, type, ...rest } = props;

  return (
    <button
      className={`p-px w-full h-full ${RobotoFont.className} text-sm font-medium text-[rgba(255,255,255,0.8)] bg-gradient-to-r from-[#CC00FF] to-[#FF004D] rounded-[10px] ${className}`}
      type={type ?? "button"}
      {...rest}
    >
      <div
        className={`w-full h-full flex items-center justify-center bg-[#000000] rounded-[9px]`}
      >
        {btnText}
      </div>
    </button>
  );
};

export const NeonBtn = ({
  btnText,
  className,
  type,
  isGlowing,
  onClick,
  isDisabled,
  loading,
  children,
  width,
  fontSize,
  bgColor,
  ...rest
}: PrimaryBtnProps) => {
  return (
    <button
      className={`
        ${width ? `w-${width}` : "w-[193px]"}
        h-[39px]
        rounded-lg
        border border-borderColor9
        disabled:opacity-70 disabled:cursor-not-allowed
        ${RobotoFont.className}
        text-sm font-medium text-[rgba(255,255,255,0.8)]
        ${bgColor ? `bg-${bgColor}` : "bg-transparent"}
        ${className || ""}
      `}
      style={{
        fontSize: fontSize ? fontSize : undefined,
        boxShadow: isGlowing
          ? `
      0 0 10px #00D2C9,
      0 0 25px #00D2C9,
      0 0 50px #00D2C9,
      0 0 100px #00D2C9,
      0 0 200px #00D2C9,
      0 0 300px #00D2C9,
      0 0 20px 5px #00fff7
    `
          : "none",
        transition: "box-shadow 0.4s ease-in-out",
      }}
      type={type ?? "button"}
      onClick={() => onClick?.()}
      disabled={!!isDisabled || !!loading}
      {...rest}
    >
      <div className="w-full h-full flex items-center justify-center gap-[10px] px-auto py-[10px] rounded-[8px] bg-transparent">
        {loading ? <BtnLoader /> : children || btnText}
      </div>
    </button>
  );
};
