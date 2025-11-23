"use client";
import { useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import Image from "next/image";
import { usePrivy } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import * as Yup from "yup";

import { PrimaryBtn } from "@/components/buttons";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { RootState } from "@/redux/store";
import {
  getPresignedUrl,
  getUserProfile,
  saveUserProfile,
} from "@/services/userService";
import { EditProfileValues, UserPatchRequest } from "@/types/types";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { SUPPORTED_FORMATS } from "@/config";

const schema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  username: Yup.string().required("Username is required"),
  email: Yup.string().email("Enter valid email"),
  bio: Yup.string().required("Bio is required"),
  profileImage: Yup.string(),
  profileImageFile: Yup.mixed()
    .nullable()
    //@ts-ignore
    .test("fileType", "File is larger than 1mb", (value: File[]) => {
      if (value?.length) {
        return value[0].size <= 1024 * 1024;
      }

      return true;
    })
    .test("fileType", "Unsupported file type", (value) => {
      if (Array.isArray(value)) {
        return SUPPORTED_FORMATS.includes(value[0].type);
      }

      return true;
    }),
});

const Page = () => {
  const { accessToken } = useSelector((state: RootState) => state.user);

  const { user, linkTwitter, unlinkTwitter, ready, authenticated } = usePrivy();

  const { data: userProfile, refetch: refetchUserProfile } = useQuery({
    queryFn: async () => await getUserProfile(),
    queryKey: ["userProfile", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(user?.wallet?.address) && Boolean(accessToken),
    initialData: {
      name: "",
      username: "",
      email: "",
      bio: "",
      profileImage: "",
      referralCode: null,
    },
  });

  const initialValues: EditProfileValues = {
    name: userProfile?.name || "",
    username: userProfile?.username || "",
    email: userProfile?.email || "",
    bio: userProfile?.bio || "",
    profileImage: userProfile?.profileImage || "",
    profileImageFile: null,
    referralCode: null,
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: EditProfileValues) => {
    try {
      if (ready && authenticated) {
        setLoading(true);

        const { name, email, username, bio, profileImage } = values;

        let newFileUrl = "";

        if (values?.profileImageFile?.length) {
          const file = values?.profileImageFile?.[0];

          const response = await getPresignedUrl({
            fileName: file.name,
            fileType: file.type,
          });

          const presignedUrl = response?.data?.data?.signedUrl;

          if (presignedUrl) {
            const response = await fetch(presignedUrl, {
              method: "PUT",
              body: file,
              headers: {
                "Content-Type": file.type, // Ensure the correct MIME type
              },
            });

            if (!response.ok) {
              toast.error("Failed to upload file");

              return;
            }

            // Extract the file URL from the presigned URL
            newFileUrl = presignedUrl.split("?")[0];
          }
        }

        const fileUrl = newFileUrl || profileImage;

        let body: UserPatchRequest = {
          name,
          username,
          bio,
          walletAddress: user?.wallet?.address,
        };

        if (email) {
          body = {
            ...body,
            email,
          };
        }

        if (fileUrl) {
          body = { ...body, profileImage: fileUrl };
        }

        await saveUserProfile(body);

        toast.success("Profile saved successfully");

        refetchUserProfile();
      } else {
        toast.error("Wallet not found");
      }
    } catch (err) {
      toast.error("Profile update failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-[61px] pl-[45px] pb-[69px] pr-[45px]  rounded-[10px] max-[800px]:p-3">
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={schema}
        enableReinitialize
      >
        {({ setFieldValue, values }) => {
          const handleUserProfileImage = (
            e: React.ChangeEvent<HTMLInputElement>
          ) => {
            const files = e?.target?.files;

            if (files?.length) {
              setFieldValue("profileImage", URL.createObjectURL(files[0]));

              setFieldValue("profileImageFile", files);
            }
          };

          return (
            <Form>
              {/* Profile Image Section - Top Center */}
              <div className="flex flex-col items-center mb-8">
                <label
                  className={`${SourceSans3.className} text-base text-white font-bold mb-3 text-center cursor-pointer`}
                  htmlFor="profileImageFile"
                >
                  Profile Image
                  <div className="mt-2 w-[150px] h-[150px] rounded-full border-2 border-dashed border-borderColor9 flex items-center justify-center relative hover:border-fontColor2 transition-colors">
                    {values?.profileImage ? (
                      <Image
                        src={values.profileImage}
                        alt="profile"
                        className="object-cover rounded-full"
                        fill
                      />
                    ) : (
                      <div className="w-[38px] h-[39px] relative">
                        <Image
                          src={"/upload-profile-icon.svg"}
                          alt="profile"
                          className="object-cover"
                          fill
                        />
                      </div>
                    )}

                    <input
                      type="file"
                      name="profileImageFile"
                      id="profileImageFile"
                      onChange={handleUserProfileImage}
                      accept="image/png, image/gif, image/jpeg, image/jpg"
                      className="hidden"
                    />
                  </div>
                </label>
                <div className="mt-2">
                  <ErrorMessage name="profileImageFile" component="div" className="text-red-500 text-xs text-center" />
                </div>
              </div>

              {/* Form Fields - Improved Layout */}
              <div className="max-w-[800px] mx-auto">
                <div className="grid grid-cols-2 gap-6 max-[800px]:grid-cols-1">
                  {/* Display Name */}
                  <div>
                    <label
                      className={`${SourceSans3.className} text-base text-white font-bold`}
                      htmlFor="displayName"
                    >
                      Display Name
                    </label>

                    <div className="mt-1">
                      <Field
                        type="text"
                        className={`block w-full h-[63px] bg-bgColor16 py-[17px] px-5 rounded-[20px] ${PlusJakartaSans.className} text-base text-white font-semibold placeholder:text-[#777E90] placeholder:text-base placeholder:font-semibold focus:outline-none focus:border focus:border-solid focus:border-fontColor2`}
                        placeholder="e.g: Mark Basa"
                        id="name"
                        name="name"
                        style={{ border: 'none' }}
                      />
                    </div>

                    <div className="mt-1">
                      <ErrorMessage name="name" component="div" className="text-red-500 text-xs mt-1" />
                    </div>
                  </div>

                  {/* Username */}
                  <div>
                    <label
                      className={`${SourceSans3.className} text-base text-white font-bold`}
                      htmlFor="username"
                    >
                      Username
                    </label>

                    <div className="mt-1">
                      <Field
                        type="text"
                        className={`block w-full h-[63px] bg-bgColor16 py-[17px] px-5 rounded-[20px] ${PlusJakartaSans.className} text-base text-white font-semibold placeholder:text-[#777E90] placeholder:text-base placeholder:font-semibold focus:outline-none focus:border focus:border-solid focus:border-fontColor2`}
                        placeholder="e.g: markbasa"
                        id="username"
                        name="username"
                        style={{ border: 'none' }}
                      />
                    </div>

                    <div className="mt-1">
                      <ErrorMessage name="username" component="div" className="text-red-500 text-xs mt-1" />
                    </div>
                  </div>
                </div>

                {/* Email - Full Width */}
                <div className="mt-4">
                  <label
                    className={`${SourceSans3.className} text-base text-white font-bold`}
                    htmlFor="email"
                  >
                    Email
                  </label>

                  <div className="mt-1">
                    <Field
                      type="text"
                      className={`block w-full h-[63px] bg-bgColor16 py-[17px] px-5 rounded-[20px] ${PlusJakartaSans.className} text-base text-white font-semibold placeholder:text-[#777E90] placeholder:text-base placeholder:font-semibold focus:outline-none focus:border focus:border-solid focus:border-fontColor2`}
                      placeholder="e.g: bidsmart@gmail.com"
                      id="email"
                      name="email"
                      style={{ border: 'none' }}
                    />
                  </div>

                  <div className="mt-1">
                    <ErrorMessage name="email" component="div" className="text-red-500 text-xs mt-1" />
                  </div>
                </div>

                {/* Bio - Full Width */}
                <div className="mt-4">
                  <label
                    className={`${SourceSans3.className} text-base text-white font-bold`}
                    htmlFor="bio"
                  >
                    Short Bio*
                  </label>

                  <div className="mt-1">
                    <Field
                      as={"textarea"}
                      className={`block w-full h-[151px] bg-bgColor16 py-[17px] px-5 rounded-[20px] ${PlusJakartaSans.className} text-base text-white font-semibold placeholder:text-[#777E90] placeholder:text-base placeholder:font-semibold resize-none focus:outline-none focus:border focus:border-solid focus:border-fontColor2`}
                      placeholder="e.g: I'm an entreprenuer"
                      id="bio"
                      name="bio"
                      style={{ border: 'none' }}
                    />
                  </div>

                  <div className="mt-1">
                    <ErrorMessage name="bio" component="div" className="text-red-500 text-xs mt-1" />
                  </div>
                </div>

                <hr className="my-12 border border-solid border-borderColor9 opacity-30" />

                {/* Social Links Section */}
                <h1
                  className={`${PlusJakartaSans.className} text-xl text-white font-bold`}
                >
                  Social Links
                </h1>

                <p
                  className={`mt-1 ${SourceSans3.className} text-xs text-gray-300 font-normal`}
                >
                  Add your existing social links to build a stronger
                  reputation
                </p>

                <div className="mt-5">
                  <h1
                    className={`${SourceSans3.className} text-base text-white font-bold`}
                  >
                    Twitter
                  </h1>

                  <div className="mt-5 px-5 w-full h-[76px] rounded-[20px] bg-bgColor16 flex items-center justify-between">
                    <h1
                      className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold`}
                    >
                      {user?.twitter
                        ? user?.twitter?.username
                        : "e.g: @ Mark Basa"}
                    </h1>

                    <button
                      className={`w-[84px] h-[42px] bg-blue-400 rounded-[38px] ${SourceSans3.className} text-xs text-white font-bold hover:bg-blue-500 transition-colors`}
                      onClick={() => {
                        user?.twitter
                          ? unlinkTwitter(user?.twitter?.subject)
                          : linkTwitter();
                      }}
                      type="button"
                    >
                      {user?.twitter ? "Disconnect" : "Connect"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="mt-12 mx-auto w-[220px] h-[45px]">
                <PrimaryBtn 
                  btnText="SAVE" 
                  loading={loading} 
                  type="submit"
                  className="[&&]:text-lg [&]:font-semibold"
                />
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default Page;
