import WriteupBg from "@/components/writeupbg/writeupbg";
import { PlusJakartaSans } from "@/fonts";
import Question from "./_components/question";
const page = () => {
    return (
        <div>

            <WriteupBg>
                <div className="mt-10">
                    <h1
                    className={`${PlusJakartaSans.className} relative text-3xl text-fontColor1 font-semibold max-[1000px]:text-xl text-center`}
                >
                    FAQ
                </h1>
                <div className="w-[1312px] max-w-[95%] mx-auto">
                    <div className="w-full mt-5 px-12 py-[59px] rounded-xl bg-bgColor14/15 max-[600px]:p-4">

                        <div className="mt-5">
                            <div className="mt-5">
                                <Question question={"QUESTION 1"} answer={"Lorem Ipsum is simply dummy text of the printing and typesetting industry."}/>
                                <Question question={"QUESTION 2"} answer={"Lorem Ipsum is simply dummy text of the printing and typesetting industry."}/>
                                <Question question={"QUESTION 3"} answer={"Lorem Ipsum is simply dummy text of the printing and typesetting industry."}/>
                                <Question question={"QUESTION 4"} answer={"Lorem Ipsum is simply dummy text of the printing and typesetting industry."}/>
                                <Question question={"QUESTION 5"} answer={"Lorem Ipsum is simply dummy text of the printing and typesetting industry."}/>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
            </WriteupBg></div>
    )
}

export default page