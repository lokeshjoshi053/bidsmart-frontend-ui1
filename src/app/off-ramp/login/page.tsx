"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { addSwapAccessToken } from "@/redux/userSlice";
import { setFees, swapLogin } from "@/services/swapService";
import { RootState } from "@/redux/store";

interface OffRampLoginInitialValues {
  email: string;
  password: string;
}

const initialValues: OffRampLoginInitialValues = {
  email: "",
  password: "",
};

const schema = Yup.object().shape({
  email: Yup.string()
    .email("Enter valid email")
    .required("Email is required")
    .min(2, "Email is too short")
    .max(50, "Email is too long"),
  password: Yup.string()
    .required("Password is required")
    .min(2, "Password must be atleast 8 characters long")
    .max(30, "Password is too long"),
});

const Page = () => {
  const dispatch = useDispatch();

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const { swapAccessToken } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (swapAccessToken) {
      router.push("/off-ramp/payee");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swapAccessToken]);

  const handleSubmit = async (values: OffRampLoginInitialValues) => {
    try {
      const { email, password } = values;

      setLoading(true);

      const response = await swapLogin({
        email,
        password,
      });

      dispatch(
        addSwapAccessToken({
          swapAccessToken: response?.data?.access_token,
          swapUserId: response?.data?.user_id,
        })
      );

      toast.success("Login successful");

      router.push("/off-ramp/payee");

      handleFees(response?.data?.user_id);
    } catch (err) {
      toast.error("Login failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFees = async (userId: number) => {
    try {
      const isFeesSet = localStorage.getItem("IS_FEES_SET");

      if (!isFeesSet) {
        await setFees(userId);

        localStorage.setItem("IS_FEES_SET", "true");
      }
    } catch {
      // console.log("Failed to set fees");
    }
  };

  return (
    <div className="min-h-screen pt-[132px] pb-24 text-center space-y-5 font-medium">
      <div className="w-[600px] max-w-[95%] mx-auto">
        <h1 className={`${SourceSans3.className} text-2xl text-fontColor2 font-bold tracking-[8px]`}>
          BIDSMART OFF RAMP
        </h1>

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
                    LOGIN
                  </h1>

                  <div className="grid grid-cols-2 gap-5 max-[700px]:grid-cols-1">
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
                    <div>
                      <h1 className={`${SourceSans3.className} text-base font-normal tracking-[1.84px] leading-7`}>
                        Password
                      </h1>
                      <Field
                        name="password"
                        id="password"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="ENTER PASSWORD"
                        value={values.password}
                        type="password"
                      />
                      <div className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}>
                        <ErrorMessage name="password" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-2">
                    <Link href={"/off-ramp"} prefetch={false}>
                      <h1 className={`${PlusJakartaSans.className} text-sm text-fontColor7 font-medium`}>
                        Don&apos;t have an account ? Create here
                      </h1>
                    </Link>
                  </div>

                  <div className="mt-2">
                    <Link href={"/off-ramp/forgot-password"} prefetch={false}>
                      <h1 className={`${PlusJakartaSans.className} text-sm text-fontColor7 font-medium`}>
                        Forgot password?
                      </h1>
                    </Link>
                  </div>

                  <div className="mx-auto w-[220px] h-[45px] mt-8 max-[500px]:w-[80%]">
                    <PrimaryBtn
                      btnText="LOGIN"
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
      </div>
    </div>
  );
};

export default Page;
