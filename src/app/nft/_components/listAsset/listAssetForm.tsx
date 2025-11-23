"use client";

import { parseUnits } from "ethers";
import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { ListAssetFormInitialValues, ListAssetFormProps } from "@/types/types";
import { convertToUnixEpoch } from "@/utils/helpers";
import { WalletInfo } from "@/components/walletInfo";
import { useParams } from "next/navigation";

const initialValues: ListAssetFormInitialValues = {
  price: "",
  duration: "",
};

const schema = Yup.object().shape({
  price: Yup.string()
    .required("Price is required")
    .test("greaterThanZero", "Price must be greater than 0.01", (value) => {
      const offerAmount = value || "0";

      if (parseFloat(offerAmount) > 0.01) {
        return true;
      }

      return false;
    }),
  duration: Yup.string()
    .required("Start time is required")
    .test("InvalidDuration", "Invalid start time", (value) => {
      const duration = value || "0";

      const currentTime = Math.ceil(Date.now() / 1000);

      if (parseInt(convertToUnixEpoch(duration)) > currentTime) {
        return true;
      }

      return false;
    }),
});

export const ListAssetForm = (props: ListAssetFormProps) => {
  const { approveTokenForSale, loading } = props;

  const params = useParams();
  const nftAddress = params.collectionAddress;
  const nftId = params.tokenId;
  const handleSubmit = (values: ListAssetFormInitialValues) => {
    const { price, duration } = values;
    approveTokenForSale(
      parseUnits(price, 6).toString(),
      convertToUnixEpoch(duration)
    );
  };

  return (
    <div className=" text-fontColor2 space-y-5 font-medium">
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={schema}
      >
        {({ values }) => (
          <Form>
            <h1 className={`${PlusJakartaSans.className} text-2xl mt-2`}>
              List NFT for Auction
            </h1>

            <div className="mt-5 w-[80%] mx-auto">
              <WalletInfo />

              <div className="mt-5">
                <h1
                  className={`${PlusJakartaSans.className} text-base font-semibold`}
                >
                  Start Price
                </h1>
                <Field
                  type="text"
                  placeholder="Minimum 4.2 ETH"
                  className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium  focus:border focus:border-solid focus:border-fontColor2"
                  style={{ border: 'none' }}
                  value={values.price}
                  name="price"
                  id="price"
                />
                <div className="mt-2 text-sm text-red-600 font-bold">
                  <ErrorMessage name="price" />
                </div>
              </div>

              <div className="mt-5 date-white-icon">
                <h1
                  className={`${PlusJakartaSans.className} text-base font-semibold`}
                >
                  Start Time
                </h1>
                <Field
                  type="datetime-local"
                  className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                  style={{ border: 'none', WebkitAppearance: "none", MozAppearance: "none" }}
                  value={values.duration}
                  name="duration"
                  id="duration"
                />
                <div className="mt-2 text-sm text-red-600 font-bold">
                  <ErrorMessage name="duration" />
                </div>
              </div>

              {/* NFT Details section */}
              <div className="mt-5">
                <h1 className={`${PlusJakartaSans.className} text-base font-semibold mb-2`}>
                  NFT Details
                </h1>
                <input
                  type="text"
                  className="w-full h-[39px] mb-2 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold focus:outline-none"
                  value={`NFT Id : ${nftId || ''}`}
                  readOnly
                  disabled
                  style={{ border: 'none' }}
                />
                <input
                  type="text"
                  className="w-full h-[39px] px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold focus:outline-none"
                  value={`NFT Address : ${nftAddress || ''}`}
                  readOnly
                  disabled
                  style={{ border: 'none' }}
                />
              </div>
            </div>

            <div className="mx-auto w-[220px] h-[45px] mt-8 max-[500px]:w-[80%]">
              <PrimaryBtn
                btnText="LIST YOUR NFT"
                className="[&&]:text-lg"
                type="submit"
                loading={loading}
              />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};
