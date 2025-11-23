"use client";

import Image from "next/image";
import * as motion from "framer-motion/client";
import { CustomModalProps } from "@/types/types";

export const CustomModal = (props: CustomModalProps) => {
  const { open, handleClose, showCloseIcon, children } = props;

  return (
    <div>
      {open && (
        <motion.div
          className="fixed inset-0 h-screen bg-[rgba(0,0,0,0.72)] z-[100]"
          key="modal-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.15 } }}
          exit={{
            opacity: 0,
            transition: {
              delay: 0.15,
              duration: 0.15,
            },
          }}
        >
          <canvas
            id="my-canvas"
            className="absolute inset-0 w-full h-full z-[150]"
          ></canvas>

          <motion.div
            className="absolute top-[50%] left-[50%] z-[200]"
            initial={{ opacity: 0, translateY: "-60%", translateX: "-50%" }}
            animate={{
              opacity: 1,
              translateY: "-50%",
              translateX: "-50%",
              transition: { delay: 0.15, duration: 0.15 },
            }}
            exit={{
              opacity: 0,
              translateY: "-60%",
              translateX: "-50%",
              transition: {
                duration: 0.15,
              },
            }}
          >
            {children}

            {showCloseIcon && (
              <button
                className="w-4 h-4 absolute top-8 right-8 flex items-center justify-center"
                onClick={() => handleClose()}
              >
                <Image
                  src={"/cross-icon.svg"}
                  alt="close"
                  className="object-cover"
                  width={"16"}
                  height={"16"}
                />
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};
