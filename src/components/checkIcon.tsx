import * as motion from "framer-motion/client";
import Image from "next/image";

export const CheckIcon = () => {
  return (
    <div className="relative w-full h-[110px]">
      <motion.div
        className="w-[110px] h-[110px] mx-auto bg-[rgba(66,168,70,0.3)] rounded-full flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: {
            duration: 0.7,
            repeat: Infinity,
            type: "spring",
          },
        }}
      ></motion.div>
      <div className="w-[67px] h-[67px] flex items-center justify-center rounded-full bg-[#00D2C9] absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
        <div className="w-[35px] h-[26px] relative">
          <Image
            src={"/white-check.svg"}
            className="object-cover"
            fill
            alt="check"
          />
        </div>
      </div>
    </div>
  );
};
