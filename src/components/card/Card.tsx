import React from "react";

const Card = ({ children }: { children: React.ReactNode }) => {
  return (
    <div
      className="
        relative w-full p-5 rounded-[10px] 
        bg-transparent 
        border border-bgColor14
        shadow-[0_0_10px_#00D2C9]
        transition-shadow duration-300
        space-y-3
      "
    >
      {children}
    </div>
  );
};

export default Card;
