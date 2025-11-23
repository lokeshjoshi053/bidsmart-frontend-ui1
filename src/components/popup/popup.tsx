import React from "react";

const Popup = ({ children }: { children: React.ReactNode }) => {
  return (
    <div
      className="relative w-[656px] max-[1366px]:max-h-[500px] 
                   max-[700px]:w-[500px] max-[700px]:px-2 
                   max-[550px]:w-[450px] max-[500px]:w-[400px] 
                   max-[450px]:w-[350px] max-[400px]:w-[300px] 
                   max-[350px]:w-[250px] p-[4px] 
                   overflow-hidden border-[4.5px] border-borderColor9 shadow-[0_0_10px_#00D2C9] bg-black bg-greyGradient rounded-[40px]"
    >
      {/* Inner content with custom scrollbar */}
      <div
        className="rounded-[40px] p-8
                     overflow-auto scrollbar-thin scrollbar-track-white/60 
                     scrollbar-thumb-white scrollbar-thumb-rounded-full 
                     scrollbar-track-rounded-full"
      >
        {children}
      </div>
    </div>
  );
};

export default Popup;
