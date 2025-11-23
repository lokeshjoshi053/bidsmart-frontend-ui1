"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";

import { RootState } from "@/redux/store";

import { getOffRampTransaction } from "@/services/swapService";
import { SourceSans3 } from "@/fonts";
import { NotFound } from "@/components/notFound";
import { PageLoading } from "@/components/loaders/btnLoader";
import { formatTransactionHash } from "@/utils/helpers";
import Link from "next/link";
import { BASE_EXPLORER_URL } from "@/config";

const Page = () => {
  const { swapUserId, swapAccessToken } = useSelector(
    (state: RootState) => state.user
  );

  const router = useRouter();

  useEffect(() => {
    if (!swapAccessToken) {
      router.push("/off-ramp/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swapAccessToken]);

  const { data: transactions, isLoading } = useQuery({
    queryFn: async () => await getOffRampTransaction(),
    queryKey: ["transactions", swapUserId.toString()], //Array according to Documentation
  });

  const renderTransactions = () => {
    if (isLoading) {
      return <PageLoading />;
    }

    if (transactions?.length) {
      return transactions.map((v) => (
        <div
          className="w-full block mx-auto mt-5 p-5 bg-bgColor16 rounded-[20px]"
          key={`${v?.created_at}-${v?.id}`}
        >
          <div className="grid grid-cols-[40px_minmax(0,_1fr)] gap-5 items-center">
            <div className="w-full h-[40px] relative">
              <Image
                fill
                alt="profile"
                src={"/profile-pic-example.svg"}
                className="object-cover rounded-full"
              />
            </div>
            <div>
              <div>
                <h1
                  className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold text-left`}
                >
                  Amount: {v?.transaction_details?.amount}
                </h1>
              </div>
              <div className="mt-2">
                <h1
                  className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold text-left`}
                >
                  Currency: {v?.transaction_details?.currency}
                </h1>
              </div>
              <div className="mt-2">
                <Link
                  href={
                    v?.transaction_details?.tx_hash
                      ? `${BASE_EXPLORER_URL}/tx/${v?.transaction_details?.tx_hash}`
                      : "#"
                  }
                  target={v?.transaction_details?.tx_hash ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                >
                  <h1
                    className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold text-left hover:underline`}
                  >
                    Tx Hash:{" "}
                    {formatTransactionHash(v?.transaction_details?.tx_hash)}
                  </h1>
                </Link>
              </div>
              <div className="mt-2">
                <h1
                  className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold text-left`}
                >
                  Status: {v?.status}
                </h1>
              </div>
              <div className="mt-2">
                <h1
                  className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold text-left`}
                >
                  Type: {v?.tx_type}
                </h1>
              </div>
            </div>
          </div>
        </div>
      ));
    }

    return <NotFound />;
  };

  return (
    <div className="min-h-screen pt-[132px] pb-24 text-center space-y-5 font-medium">
      <div className="w-[600px] max-w-[95%] mx-auto">
        <h1
          className={`${SourceSans3.className} text-2xl text-fontColor2 font-bold tracking-[8px]`}
        >
          BIDSMART OFF RAMP TRANSACTIONS
        </h1>

        <div className="mt-5">{renderTransactions()}</div>
      </div>
    </div>
  );
};

export default Page;
