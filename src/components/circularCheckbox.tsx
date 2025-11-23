"use client";

import { usePathname } from "next/navigation";

interface CircularCheckBoxProps {
  selected: boolean;
  className?: string;
  isGreen?: boolean;
}

export const CircularCheckBox = ({ selected, className, isGreen }: CircularCheckBoxProps) => {
  const pathname = usePathname();
  return (
    <div
      className={`w-full h-full border-[5px] border-solid border-white rounded-full ${
        selected
          ? isGreen
            ? "bg-bgColor14"
            : "bg-lineGradient"
          : "bg-gray-800"
      } ${className || ""}`}
    ></div>
  );
};
