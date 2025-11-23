import React from "react";
import WriteupBg from "@/components/writeupbg/writeupbg";
import { PlusJakartaSans } from "@/fonts";
import { PrimaryBtnGreen } from "@/components/buttons";
import Link from "next/link";

const page = () => {
    return (
        <div>
            <WriteupBg>
                <div className="mt-10">
                    <h1
                        className={`${PlusJakartaSans.className} relative text-3xl text-fontColor1 font-semibold max-[1000px]:text-xl text-center`}
                    >
                        SUPPORT PAGE
                    </h1>

                    <div className="w-[1312px] max-w-[95%] mx-auto">
                        <div className="w-full mt-5 px-12 py-[59px] rounded-xl bg-bgColor14/15 max-[600px]:p-4">
                            <h1
                                className={`${PlusJakartaSans.className} text-2xl text-fontColor1 font-medium mb-5`}
                            >
                                Limitations of Use
                            </h1>
                            <p
                                className={`${PlusJakartaSans.className} text-base text-fontColor1 font-normal leading-[28px]`}
                            >
                                Lorem Ipsum is simply dummy text of the printing and typesetting
                                industry. Lorem Ipsum has been the industry&apos;s standard dummy
                                text ever since the 1500s, when an unknown printer took a galley
                                of type and scrambled it to make a type specimen book. It has
                                survived not only five centuries, but also the leap into
                                electronic typesetting, remaining essentially unchanged. It was
                                popularised in the 1960s with the release of Letraset sheets
                                containing Lorem Ipsum passages, and more recently with desktop
                                publishing software like Aldus PageMaker including versions of
                                Lorem Ipsum.
                            </p>
                        </div>
                    </div>
                </div>
                
                    <div className="flex flex-col gap-10 mt-10 items-center">
                        <Link href={"/"} prefetch={false}>
                            <PrimaryBtnGreen
                                btnText="HELLO,&nbsp;HOW&nbsp;CAN&nbsp;I&nbsp;HELP&nbsp;YOU?"
                                className="[&&]:text-[20px] [&&]:font-bold [&&]:tracking-tight"
                                width="293px"
                                fontSize = "10px"
                            />
                        </Link>
                        <Link href={"/"} prefetch={false}>
                            <PrimaryBtnGreen
                                btnText="START"
                                className="[&&]:text-[20px] [&&]:font-bold [&&]:tracking-tight"
                                width="293px"
                                active={true}
                            />
                        </Link>
                    </div>
               
            </WriteupBg>

        </div>
    );
};

export default page;
