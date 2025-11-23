"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import * as Yup from "yup";
import { RootState } from "@/redux/store";
import { addPayee } from "@/services/swapService";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";

interface AddPayeeProps {
  handleClose: () => void;
}

interface AddPayeeInitialValues {
  name: string;
  number: string;
  expiration_month: string;
  expiration_year: string;
  cvv: string;
}

const initialValues: AddPayeeInitialValues = {
  name: "",
  number: "",
  expiration_month: "",
  expiration_year: "",
  cvv: "",
};

const schema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name is too short")
    .max(30, "Name is too long"),
  number: Yup.string()
    .required("Card number is required")
    .min(19, "Invalid card number")
    .max(19, "Invalid card number"),
  expiration_month: Yup.string()
    .required("Expiration month is required")
    .min(2, "Invalid month")
    .max(2, "Invalid month")
    .matches(/^\d{2}$/, "Month must be in dd format and contain only numbers"),

  expiration_year: Yup.string()
    .required("Expiration year is required")
    .min(4, "Invalid year")
    .max(4, "Invalid year")
    .matches(/^\d{4}$/, "Year must be in yyyy format and contain only numbers"),
  cvv: Yup.string()
    .required("Cvv is required")
    .min(3, "Invalid cvv")
    .max(3, "Invalid cvv")
    .matches(/^\d{3}$/, "Invalid cvv"),
});

export const AddPayee = (props: AddPayeeProps) => {
  const { handleClose } = props;

  const { swapUserId } = useSelector((state: RootState) => state.user);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: AddPayeeInitialValues) => {
    try {
      const { name, number, expiration_month, expiration_year, cvv } = values;

      setLoading(true);

      await addPayee({
        name,
        userId: swapUserId.toString(),
        routing_number: "",
        account_number: "",
        debit_card: {
          number: number.replace(/\s+/g, ""),
          expiration_month,
          expiration_year,
          cvv,
        },
      });

      toast.success("Payee added");

      handleClose();
    } catch {
      toast.error("Adding payee failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-[600px] max-w-[100%] no-scrollbar overflow-auto py-8 px-8 bg-black bg-pageGradient border-[2px] border-borderColor9 shadow-[0_0_10px_#00D2C9] rounded-xl text-white space-y-5 max-[1366px]:max-h-[500px] max-[700px]:px-5 max-[700px]:w-[95%]">
      <h1 className={`${SourceSans3.className} text-2xl font-normal tracking-[8px]`}>
        ADD PAYEE
      </h1>

      <div>
        <p className={`${PlusJakartaSans.className} text-xs text-[#B0B0B0] font-medium`}>
          AFTER ADDING A PAYEE YOU CAN CREATE AN OFF RAMP TRANSACTION
        </p>
      </div>

      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={schema}
      >
        {({ values }) => {
          return (
            <Form>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-5 max-[500px]:grid-cols-1">
                  <div>
                    <h1 className={`${SourceSans3.className} text-base font-normal tracking-[1.84px] leading-7`}>
                      Name
                    </h1>
                    <Field
                      name="name"
                      id="name"
                      className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                      style={{ border: "none" }}
                      placeholder="John Doe"
                      value={values.name}
                    />
                    <div className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}>
                      <ErrorMessage name="name" />
                    </div>
                  </div>
                  <div></div>
                </div>

                <div className="grid grid-cols-2 gap-5 max-[500px]:grid-cols-1">
                  <div>
                    <h1 className={`${SourceSans3.className} text-base font-normal tracking-[1.84px] leading-7`}>
                      Card Number
                    </h1>
                    <Field
                      name="number"
                      id="number"
                      className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                      style={{ border: "none" }}
                      placeholder="4242 4242 4242 4242"
                      value={values.number}
                    />
                    <div className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}>
                      <ErrorMessage name="number" />
                    </div>
                  </div>
                  <div>
                    <h1 className={`${SourceSans3.className} text-base font-normal tracking-[1.84px] leading-7`}>
                      Expiration Month
                    </h1>
                    <Field
                      name="expiration_month"
                      id="expiration_month"
                      className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                      style={{ border: "none" }}
                      placeholder="11"
                      value={values.expiration_month}
                    />
                    <div className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}>
                      <ErrorMessage name="expiration_month" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5 max-[500px]:grid-cols-1">
                  <div>
                    <h1 className={`${SourceSans3.className} text-base font-normal tracking-[1.84px] leading-7`}>
                      Expiration Year
                    </h1>
                    <Field
                      name="expiration_year"
                      id="expiration_year"
                      className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                      style={{ border: "none" }}
                      placeholder="2028"
                      value={values.expiration_year}
                    />
                    <div className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}>
                      <ErrorMessage name="expiration_year" />
                    </div>
                  </div>
                  <div>
                    <h1 className={`${SourceSans3.className} text-base font-normal tracking-[1.84px] leading-7`}>
                      CVV
                    </h1>
                    <Field
                      name="cvv"
                      id="cvv"
                      className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                      style={{ border: "none" }}
                      placeholder="200"
                      value={values.cvv}
                    />
                    <div className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}>
                      <ErrorMessage name="cvv" />
                    </div>
                  </div>
                </div>

                <div className="mx-auto w-[220px] h-[45px] mt-8 max-[500px]:w-[80%]">
                  <PrimaryBtn
                    btnText="ADD"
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
  );
};
