"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import toast from "react-hot-toast";
import { swapRegister } from "@/services/swapService";
import { states } from "@/utils/constant";

interface OffRampRegisterInitialValues {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  residential_country_code: string;
  residential_address_line_one: string;
  residential_address_line_two: string;
  residential_city: string;
  residential_state: string;
  residential_postal_code: string;
  id_type: string;
  id_number: string;
  id_country_code: string;
  dob: string;
}

const initialValues: OffRampRegisterInitialValues = {
  first_name: "",
  last_name: "",
  email: "",
  password: "",
  residential_country_code: "USA",
  residential_address_line_one: "",
  residential_address_line_two: "",
  residential_city: "",
  residential_state: states[0].code,
  residential_postal_code: "",
  id_type: "ssn",
  id_number: "",
  id_country_code: "USA",
  dob: "",
};

const schema = Yup.object().shape({
  first_name: Yup.string()
    .required("First name is required")
    .min(2, "First name should be at least 2 characters long")
    .max(30, "First name is too long"),
  last_name: Yup.string()
    .required("Last name is required")
    .min(2, "Last name should be at least 2 characters long")
    .max(30, "Last name is too long"),
  email: Yup.string()
    .email("Enter valid email")
    .required("email is required")
    .min(2, "Email is too short")
    .max(50, "Email is too long"),
  password: Yup.string()
    .required("Password is required")
    .min(2, "Password must be atleast 8 characters long")
    .max(30, "Password is too long"),
  residential_country_code: Yup.string().required("Country is required"),
  residential_address_line_one: Yup.string()
    .required("Address is required")
    .min(2, "Address is too short")
    .max(40, "Address is too long"),
  residential_address_line_two: Yup.string()
    .required("Address is required")
    .min(2, "Address is too short")
    .max(40, "Address is too long"),
  residential_city: Yup.string()
    .required("City is required")
    .min(2, "City name is too short")
    .max(40, "City name is too long"),
  residential_state: Yup.string().required("State is required"),
  residential_postal_code: Yup.string()
    .required("Postal code is required")
    .min(2, "Invalid postal code")
    .max(12, "Invalid postal code"),
  id_type: Yup.string().required("Id is required"),
  id_number: Yup.string()
    .required("Social security number is required")
    .min(11, "Invalid social security number")
    .max(11, "Invalid social security number"),
  id_country_code: Yup.string().required("Country is required"),
  dob: Yup.string().required("Date of birth is required"),
});

const Page = () => {
  const { swapAccessToken } = useSelector((state: RootState) => state.user);

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (swapAccessToken) {
      router.push("/off-ramp/payee");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swapAccessToken]);

  const handleSubmit = async (values: OffRampRegisterInitialValues) => {
    try {
      setLoading(true);

      const {
        first_name,
        last_name,
        email,
        password,
        residential_country_code,
        residential_address_line_one,
        residential_address_line_two,
        residential_city,
        residential_state,
        residential_postal_code,
        id_type,
        id_number,
        id_country_code,
        dob,
      } = values;

      await swapRegister({
        first_name,
        last_name,
        email,
        password,
        individual: {
          residential_country_code,
          residential_address_line_one,
          residential_address_line_two,
          residential_city,
          residential_state,
          residential_postal_code,
          id_type,
          id_number: id_number.replace(/-/g, ""),
          id_country_code,
          dob,
        },
      });

      toast.success("Registeration successful");

      router.push("/off-ramp/login");
    } catch {
      toast.error("Registeration failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-[132px] pb-24 text-center space-y-5 font-medium">
      <div
        className="w-[600px] max-w-[95%] mx-auto 
      "
      >
        <h1
          className={`${SourceSans3.className} text-2xl text-fontColor2 font-bold tracking-[8px]`}
        >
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
                <div
                  className="w-full mx-auto mt-5 p-5 rounded-xl bg-black bg-pageGradient
    border-[2px]  border-borderColor9 shadow-[0_0_10px_#00D2C9]  text-white space-y-5"
                >
                  <h1
                    className={`${SourceSans3.className} text-2xl  font-normal tracking-[8px]`}
                  >
                    REGISTER
                  </h1>

                  <div className="grid grid-cols-2 gap-5 max-[700px]:grid-cols-1">
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        First Name
                      </h1>
                      <Field
                        name="first_name"
                        id="first_name"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="ENTER FIRST NAME"
                        value={values.first_name}
                      />
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="first_name" />
                      </div>
                    </div>
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        Last Name
                      </h1>
                      <Field
                        name="last_name"
                        id="last_name"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="ENTER LAST NAME"
                        value={values.last_name}
                      />
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="last_name" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5 max-[700px]:grid-cols-1">
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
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
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="email" />
                      </div>
                    </div>
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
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
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="password" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5 max-[700px]:grid-cols-1">
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        Address(line 1)
                      </h1>
                      <Field
                        name="residential_address_line_one"
                        id="residential_address_line_one"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="ENTER ADDRESS"
                        value={values.residential_address_line_one}
                      />
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="residential_address_line_one" />
                      </div>
                    </div>
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        Address(line 2)
                      </h1>
                      <Field
                        name="residential_address_line_two"
                        id="residential_address_line_two"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="ENTER ADDRESS"
                        value={values.residential_address_line_two}
                      />
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="residential_address_line_two" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5 max-[700px]:grid-cols-1">
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        State
                      </h1>
                      <Field
                        as="select"
                        name="residential_state"
                        id="residential_state"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        value={values.residential_state}
                      >
                        {states.map((v) => (
                          <option value={v.code} key={v.code} className="text-black">
                            {v.name}
                          </option>
                        ))}
                      </Field>
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="residential_state" />
                      </div>
                    </div>
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        City
                      </h1>
                      <Field
                        name="residential_city"
                        id="residential_city"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="ENTER CITY"
                        value={values.residential_city}
                      />
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="residential_city" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5 max-[700px]:grid-cols-1">
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        Postal Code
                      </h1>
                      <Field
                        name="residential_postal_code"
                        id="residential_postal_code"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="ENTER POSTAL CODE"
                        value={values.residential_postal_code}
                      />
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="residential_postal_code" />
                      </div>
                    </div>
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        Social Security Number
                      </h1>
                      <Field
                        name="id_number"
                        id="id_number"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="123-45-6789"
                        value={values.id_number}
                      />
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="id_number" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-5 max-[700px]:grid-cols-1">
                    <div>
                      <h1
                        className={`${SourceSans3.className} text-base  font-normal tracking-[1.84px] leading-7`}
                      >
                        Date of Birth
                      </h1>
                      <Field
                        name="dob"
                        id="dob"
                        type="date"
                        className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold focus:border focus:border-solid focus:border-fontColor2"
                        style={{ border: "none" }}
                        placeholder="ENTER DATE OF BIRTH"
                        value={values.dob}
                      />
                      <div
                        className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}
                      >
                        <ErrorMessage name="dob" />
                      </div>
                    </div>
                    <div></div>
                  </div>

                  <div className="mt-2">
                    <Link href={"/off-ramp/login"} prefetch={false}>
                      <h1
                        className={`${PlusJakartaSans.className} text-sm text-fontColor7 font-medium`}
                      >
                        Already registered? Login here
                      </h1>
                    </Link>
                  </div>

                  <div className="mx-auto w-[220px] h-[45px] mt-8 max-[500px]:w-[80%]">
                    <PrimaryBtn
                      btnText="REGISTER"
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
