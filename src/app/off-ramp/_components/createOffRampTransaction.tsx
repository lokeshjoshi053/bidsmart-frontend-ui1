"use client";

import { useState } from "react";
import { usePrivy, useWallets } from "@privy-io/react-auth";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import BigNumber from "bignumber.js";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { PlusJakartaSans, SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { getUsdcWriteContract } from "@/blockchain/contracts";
import { BASE_1INCH_CONTRACT, BASE_CHAIN_ID } from "@/config";
import { createOffRampTransaction } from "@/services/swapService";
import { useQuery } from "@tanstack/react-query";
import { getUsdcBalance } from "@/utils/contracts/usdcTokenContract";
import { formatUnits, parseUnits } from "ethers/utils";
import { formatter } from "@/utils/helpers";

interface CreateOffRampTransactionProps {
  handleClose: () => void;
  payeeId: number;
}

interface OffRampLoginInitialValues {
  amount: string;
}

const initialValues: OffRampLoginInitialValues = {
  amount: "",
};

export const CreateOffRampTransaction = (
  props: CreateOffRampTransactionProps
) => {
  const { payeeId, handleClose } = props;

  const { wallets } = useWallets();

  const { swapUserId } = useSelector((state: RootState) => state.user);

  const { user, ready, authenticated } = usePrivy();

  const [loading, setLoading] = useState(false);

  const { data: usdcBalance, refetch: refetchUsdcBalance } = useQuery({
    queryFn: async () => await getUsdcBalance(user, wallets),
    queryKey: ["usdcBalance", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(wallets.length) && Boolean(user?.wallet?.address),
    initialData: "0",
  });

  const schema = Yup.object().shape({
    amount: Yup.string()
      .required("Amount is required")
      .test(
        "is-greater-than-2",
        "Amount must be a number greater than 2",
        (value) => {
          const parsedValue = parseFloat(value || "0");
          return !isNaN(parsedValue) && parsedValue > 2;
        }
      )
      .test(
        "is-greater-than-usdcBalance",
        "Amount is greater than usdc balance",
        (value) => {
          const amount = new BigNumber(parseUnits(value || "0", 6).toString());

          return amount.lte(usdcBalance || "0");
        }
      ),
  });

  const handleSubmit = async (values: OffRampLoginInitialValues) => {
    try {
      const { amount } = values;

      setLoading(true);

      if (!ready) {
        toast.error("Wallet not found");
        return;
      }

      if (!authenticated) {
        toast.error("Wallet not found");
        return;
      }

      const currentWallet = wallets.filter(
        (v) => v.address === user?.wallet?.address
      );

      if (!currentWallet?.length) {
        toast.error("Wallet not found");
        return;
      }

      const provider = await currentWallet[0].getEthersProvider();
      const signer = provider.getSigner();

      const total = new BigNumber(amount).mul(1000000).toFixed(0);

      const response = await getUsdcWriteContract(signer).transfer(
        BASE_1INCH_CONTRACT,
        total
      );

      const tx = await response.getTransaction();

      await tx.wait();

      await createOffRampTransaction(swapUserId.toString(), {
        payee_id: payeeId,
        memo: "Off ramp Transaction",
        tx_hash: tx.hash,
        chain_id: BASE_CHAIN_ID,
        to_address: BASE_1INCH_CONTRACT,
        from_address: user?.wallet?.address!,
        currency: "USDC",
        amount: amount,
      });

      toast.success("Off ramp transaction created successfully");

      refetchUsdcBalance();

      handleClose();
    } catch {
      toast.error("Create off ramp transaction failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-[600px] max-w-[98%] no-scrollbar overflow-auto py-8 px-8 bg-black bg-pageGradient border-[2px] border-borderColor9 shadow-[0_0_10px_#00D2C9] rounded-xl text-white space-y-5 max-[1366px]:max-h-[500px] max-[700px]:px-5 max-[700px]:w-[95%]">
      <h1 className={`${SourceSans3.className} text-2xl font-normal tracking-[8px]`}>
        OFF RAMP
      </h1>

      <div>
        <p className={`${PlusJakartaSans.className} text-xs text-[#B0B0B0] font-medium`}>
          CREATE AN OFF RAMP TRANSACTION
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
                <div className="grid grid-cols-1 gap-5">
                  <div>
                    <h1 className={`${SourceSans3.className} text-base font-normal tracking-[1.84px] leading-7`}>
                      Enter Amount
                    </h1>
                    <Field
                      name="amount"
                      id="amount"
                      className="w-full h-[39px] mt-1 px-5 rounded-[20px] bg-bgColor16 text-xs text-fontColor2 font-semibold placeholder:text-xs placeholder:text-fontColor2 placeholder:font-medium focus:border focus:border-solid focus:border-fontColor2"
                      style={{ border: "none" }}
                      placeholder="USDC AMOUNT"
                      value={values.amount}
                    />
                    <div className="mt-2">
                      <h1 className={`${PlusJakartaSans.className} text-sm text-fontColor7 font-medium`}>
                        Balance: $
                        {formatter.renderPriceInShort(
                          formatUnits(usdcBalance, 6)
                        )}
                      </h1>
                    </div>
                    <div className={`mt-[10px] ${SourceSans3.className} text-sm text-red-600 font-bold`}>
                      <ErrorMessage name="amount" />
                    </div>
                  </div>
                </div>

                <div className="mx-auto w-[220px] h-[45px] mt-8 max-[500px]:w-[80%]">
                  <PrimaryBtn
                    btnText="CREATE"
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
