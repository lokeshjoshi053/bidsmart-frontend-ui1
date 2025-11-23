"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { SourceSans3 } from "@/fonts";
import { ONBOARDING_STEPS, OnboardingConnectProps } from "@/types/types";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { getUserByUsername } from "@/services/userService";
import { formatUserAddress } from "@/utils/helpers";

interface OnboardingInitialValues {
  referralCode: string;
}

const schema = Yup.object().shape({
  referralCode: Yup.string().required("Referral code is required"),
});

export const OnboardingConnect = (props: OnboardingConnectProps) => {
  const {
    handleOnboardingStep,
    referralCode,
    handleReferralCode,
    referredBy,
    handleReferredByAddress,
  } = props;

  const [name, setName] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const [loading, setLoading] = useState(false);

  const initialValues: OnboardingInitialValues = {
    referralCode: referralCode || "",
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchReferrer = async () => {
      try {
        const response = await getUserByUsername(referredBy, controller);

        if (response?.data?.data?.name) {
          setName(response?.data?.data?.name);
        }
        if (response?.data?.data?.profileImage) {
          setProfileImage(response?.data?.data?.profileImage);
        }
        if (response?.data?.data?.walletAddress) {
          setWalletAddress(response?.data?.data?.walletAddress);
          handleReferredByAddress(response?.data?.data?.walletAddress);
        }

        if (response?.data?.data?.referralCode) {
          handleReferralCode(response?.data?.data?.referralCode);
        }
      } catch {
        setName("");
        setProfileImage("");
        setWalletAddress("");
        handleReferralCode("");
      }
    };

    if (referredBy) {
      fetchReferrer();
    }

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [referredBy]);

  const handleSubmit = async (values: OnboardingInitialValues) => {
    try {
      setLoading(true);

      handleOnboardingStep(ONBOARDING_STEPS.ENROLLMENT_TYPE);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-[141px]">
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={schema}
        enableReinitialize
      >
        {({ values, setFieldValue }) => {
          return (
            <Form>
              <div className="w-[541px] mx-auto rounded-xl bg-black bg-pageGradient border-[2px] border-borderColor9 shadow-[0_0_10px_#00D2C9] py-8 px-5 relative max-[650px]:w-[95%] text-white">
                <h1
                  className={`${SourceSans3.className} text-2xl font-bold leading-[29px] text-center tracking-[0.08em] text-white w-full mx-auto`}
                >
                  Referral Code:
                </h1>

                {/* Referral Input */}
                <div className="relative w-full max-w-[501px] mx-auto mt-[10px]">
                  <Field
                    name="referralCode"
                    id="referralCode"
                    className={`w-full h-[61px] p-4 bg-bgColor16 rounded-[20px] !outline-none placeholder:text-center placeholder:text-[#777E90] placeholder:font-normal text-lg text-white font-semibold focus:border focus:border-solid focus:border-fontColor2 transition-all ${SourceSans3.className}`}
                    placeholder="INSERT CODE"
                    value={values.referralCode}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      setFieldValue("referralCode", e.target.value);
                      handleReferralCode(e.target.value);
                    }}
                    style={{ border: 'none' }}
                  />

                  <div
                    className={`mt-[10px] ${SourceSans3.className} text-sm text-red-500 font-bold text-center`}
                  >
                    <ErrorMessage name="referralCode" component="div" />
                  </div>
                </div>

                {referralCode && (
                  <div className="mt-5 p-4 grid grid-cols-[64px_minmax(0,_1fr)] gap-4 items-center bg-bgColor16 rounded-[20px] max-[500px]:flex max-[500px]:flex-col max-[500px]:p-5">
                    <div className="w-full h-[64px] max-[500px]:w-[64px]">
                      {(name || walletAddress) && (
                        <div className="w-full h-full relative border-2 border-solid border-borderColor9 rounded-full overflow-hidden">
                          <Image
                            src={profileImage || "/profile-pic-example.svg"}
                            className="object-cover rounded-full"
                            fill
                            key={profileImage || "profile-pic-example"}
                            alt="profile"
                            onError={({ currentTarget }) => {
                              currentTarget.onerror = null; // prevents looping
                              currentTarget.src = "/profile-pic-example.svg";
                            }}
                          />
                        </div>
                      )}
                    </div>
                    <div>
                      {name && (
                        <h1
                          className={`${SourceSans3.className} text-xl text-white font-bold max-[500px]:text-lg max-[500px]:text-center`}
                        >
                          {name}
                        </h1>
                      )}
                      {walletAddress && (
                        <p
                          className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold max-[500px]:text-center`}
                        >
                          {formatUserAddress(walletAddress)}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="w-[193px] h-[39px] absolute top-[95%] left-[50%] translate-x-[-50%]">
                  <PrimaryBtnGreen
                    btnText="CONTINUE"
                    className="[&]:w-full [&]:h-full [&]:tracking-[6px] [&]:text-xl [&]:font-bold"
                    type="submit"
                    loading={loading}
                    active={true}
                  />
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};
