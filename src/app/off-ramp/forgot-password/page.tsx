"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { resetPasswordEmail } from "@/services/swapService";
import { RootState } from "@/redux/store";
import { CheckIcon } from "@/components/checkIcon";

interface ForgotPasswordValues {
  email: string;
}

const initialValues: ForgotPasswordValues = {
  email: "",
};

const schema = Yup.object().shape({
  email: Yup.string()
    .email("Enter valid email")
    .required("Email is required")
    .min(2, "Email is too short")
    .max(50, "Email is too long"),
});

const Page = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { swapAccessToken } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (swapAccessToken) {
      router.push("/off-ramp/payee");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swapAccessToken]);

  const handleSubmit = async (values: ForgotPasswordValues) => {
    try {
      const { email } = values;

      setLoading(true);

      await resetPasswordEmail(email);

      toast.success(
        "Please check your email for instructions to reset your password"
      );

      setIsSuccess(true);
    } catch (err) {
      toast.error("Reset password failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (isSuccess) {
      return (
        <div className="w-full mx-auto mt-5 p-5 rounded-xl bg-black bg-pageGradient border-[2px] border-borderColor9 shadow-[0_0_10px_#00D2C9] text-white space-y-5">
          <CheckIcon />
          <h1 className={`mt-2 ${PlusJakartaSans.className} text-xl text-white font-bold`}>
            Email sent Successfully
          </h1>

          <p className={`mt-5 ${PlusJakartaSans.className} text-xs text-[#B0B0B0] font-medium`}>
            Please check your email for instructions to reset your password
          </p>
        </div>
      );
    }

    return (
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={schema}
      >
        {({ values }) => {
          return (
            <Form>
              <div className="w-full mx-auto mt-5 p-5 rounded-xl bg-black bg-pageGradient border-[2px] border-borderColor9 shadow-[0_0_10px_#00D2C9] text-white space-y-5">
                <h1 className={`${SourceSans3.className} text-2xl font-normal tracking-[8px]`}>
                  FORGOT PASSWORD
                </h1>

                <div className="grid grid-cols-1 gap-5">
                  <div>
                    <h1 className={`${SourceSans3.className} text-base font-normal tracking-[1.84px] leading-7`}>
                      Email
                    </h1>
                    <Field
                      name="email"
                      id="email"
                      className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                      style={{ border: "none" }}
                      placeholder="ENTER EMAIL"
                      value={values.email}
                    />
                    <div className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}>
                      <ErrorMessage name="email" />
                    </div>
                  </div>
                </div>

                <div className="mt-2">
                  <Link href={"/off-ramp/login"} prefetch={false}>
                    <h1 className={`${PlusJakartaSans.className} text-sm text-fontColor7 font-medium`}>
                      Back To Login
                    </h1>
                  </Link>
                </div>

                <div className="mx-auto w-[220px] h-[45px] mt-8 max-[500px]:w-[80%]">
                  <PrimaryBtn
                    btnText="SUBMIT"
                    className="[&&]:text-lg"
                    type="submit"
                    loading={loading}
                  />
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    );
  };

  return (
    <div className="min-h-screen pt-[132px] pb-24 text-center space-y-5 font-medium">
      <div className="w-[600px] max-w-[95%] mx-auto">
        <h1 className={`${SourceSans3.className} text-2xl text-fontColor2 font-bold tracking-[8px]`}>
          BIDSMART OFF RAMP
        </h1>

        {renderContent()}
      </div>
    </div>
  );
};

export default Page;
