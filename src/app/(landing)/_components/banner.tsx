import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PrimaryBtnGreen } from "@/components/buttons";
import { AntonFont } from "@/fonts";

interface BannerProps {
  purchasedPackages: any[];
}

export const Banner = (props: BannerProps) => {
  const { purchasedPackages } = props;

  const renderStartBtn = () => {
    if (purchasedPackages.length) {
      return null;
    }

    return (
      <motion.div 
        className="w-[193px] h-[39px] absolute bottom-[50px] left-[-110px] md:left-[-250px] md:top-[150px] lg:md:top-[-70px] lg:left-[-110px]    max-[900px]:bottom-[-100px] z-40"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.9, ease: "easeOut" }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link href={"/onboarding"} prefetch={false}>
          <PrimaryBtnGreen
            btnText="Let's&nbsp;Start"
            className="[&&]:text-[18px] [&&]:font-bold [&&]:tracking-tight"
            active={true}
          />
        </Link>
      </motion.div>
    );
  };

  return (
    <div className="max-[900px] h-screen md:h-full mb-20">
      {/* Robot */}
      <div className="absolute bottom-[28%] md:bottom-0 lg:bottom-[0px] left-1/2 -translate-x-[10%] md:-translate-x-[50%] lg:-translate-x-[46%] w-full h-[400px] md:h-[400px] lg:h-[450px] z-40">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0 }}
        >
          <Image
            src="/banner-robot.png"
            alt="Banner"
            width={560}
            height={560}
            className="absolute h-[400px] md:h-[450px] lg:h-[500px] bottom-0 left-1/2 -translate-x-1/2 object-contain"
          />
        </motion.div>
      </div>

      {/* Left Text */}
      <motion.div 
        className="absolute bottom-0 left-1/4 -translate-x-[55%]  w-full h-[400px] max-[900px]:h-[300px]  hidden md:block z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <Image
          src="/banner-text-left.svg"
          alt="Banner"
          width={500}
          height={500}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 object-contain"
        />

        {/* Button wrapper */}

      </motion.div>

      <div className="absolute bottom-[35%] lg:bottom-[2%]  left-[70%] md:left-[30%] lg:left-[20%] z-60">
        {renderStartBtn()}
      </div>

      {/* Right Text */}
      <motion.div 
        className="absolute bottom-[10%] md:bottom-0  md:right-1/4  md:-translate-x-[-55%] w-full h-[400px] max-[900px]:h-[300px] z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.6 }}
      >
        <Image
          src="/banner-text-right.svg"
          alt="Banner"
          width={500}
          height={500}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 object-contain"
        />
      </motion.div>

      {/* Heading */}
      {/* <div className="absolute top-28 md:top-1/2 -translate-y-[10%] md:-translate-y-[80%] lg:-translate-y-[67%] md:-translate-x-[5%] lg:-translate-x-[12%] w-full lg:h-[400px] max-[900px]:h-[300px] z-0 ">
        <h1 className="h-full font-impact  text-[33px] md:text-[70px] lg:text-[100px] leading-[100%] tracking-[0] font-[400] text-center capitalize bg-gradientBlue bg-clip-text text-transparent"
          style={{ fontFamily: "Impact, sans-serif" }}
        >
          World’s First AI-Enhanced
          <br />
          Digital Asset Auction
        </h1>
      </div> */}

      <motion.div
        className="absolute z-30 top-36 md:top-1/2 right-0 md:right-1/2 -translate-y-[10%] md:-translate-y-[180px] lg:-translate-y-[67%] md:-translate-x-[-50%] lg:-translate-x-[-50%] w-full lg:h-[400px] max-[900px]:h-[300px] "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1 }}
      >
        <h1 className={`h-full w-full text-[33px] md:text-[70px] lg:text-[100px] leading-[100%] tracking-[0] font-[400] text-center capitalize bg-gradientBlue bg-clip-text text-transparent z-30 ${AntonFont.className} font-normal capitalize`}
        >
          World&apos;s First AI-Enhanced Let’s Start
          <br />
          Digital Asset Auction
        </h1>
      </motion.div>
    </div>
  );
};

