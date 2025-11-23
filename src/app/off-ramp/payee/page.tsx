"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { SourceSans3 } from "@/fonts";
import { PrimaryBtn } from "@/components/buttons";
import { RootState } from "@/redux/store";
import { getUserPayee } from "@/services/swapService";
import { NotFound } from "@/components/notFound";
import { PageLoading } from "@/components/loaders/btnLoader";
import { PAYEE_MODALS } from "@/types/types";
import { CustomModal } from "@/components/customModal";
import { CircularCheckBox } from "@/components/circularCheckbox";
import { CreateOffRampTransaction } from "../_components/createOffRampTransaction";
import { AddPayee } from "../_components/addPayee";

const Page = () => {
  const { swapUserId, swapAccessToken } = useSelector(
    (state: RootState) => state.user
  );

  const [modalStatus, setModalStatus] = useState<PAYEE_MODALS>(
    PAYEE_MODALS.CLOSED
  );

  const router = useRouter();

  useEffect(() => {
    if (!swapAccessToken) {
      router.push("/off-ramp/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swapAccessToken]);

  const [selectedId, setSelectedId] = useState(0);

  const {
    data: payees,
    isLoading,
    refetch: refetchPayee,
  } = useQuery({
    queryFn: async () => await getUserPayee(),
    queryKey: ["payees", swapUserId.toString()], //Array according to Documentation
  });

  const closeAddPayee = () => {
    setModalStatus(PAYEE_MODALS.CLOSED);

    refetchPayee();
  };

  const closeCreateOffRampTx = () => {
    setModalStatus(PAYEE_MODALS.CLOSED);
  };

  const renderPayee = () => {
    if (isLoading) {
      return <PageLoading />;
    }

    if (payees?.length) {
      return payees.map((v) => (
        <button
          className="w-full block mx-auto mt-5 p-5 bg-bgColor16 rounded-[20px] hover:border hover:border-solid hover:border-fontColor2 transition-all"
          key={v?.uuid}
          onClick={() => setSelectedId(v.id)}
        >
          <div className="grid grid-cols-[40px_minmax(0,_1fr)_30px] gap-5 items-center">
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
                  Card Number: {v?.card_number}
                </h1>
              </div>
              <div className="mt-2">
                <h1
                  className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold text-left`}
                >
                  Name: {v?.name}
                </h1>
              </div>
              <div className="mt-2">
                <h1
                  className={`${SourceSans3.className} text-sm text-fontColor2 font-semibold text-left`}
                >
                  Type: {v?.type}
                </h1>
              </div>
            </div>
            <div className="w-[30px] h-[30px]">
              <CircularCheckBox
                selected={selectedId === v?.id}
                className="[&]:border-fontColor5"
              />
            </div>
          </div>
        </button>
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
          BIDSMART OFF RAMP
        </h1>

        <div className="w-full mx-auto mt-5 p-5 rounded-xl bg-black bg-pageGradient  text-white space-y-5">
          <h1
            className={`${SourceSans3.className} text-2xl font-normal tracking-[8px]`}
          >
            SELECT PAYEE
          </h1>

          <div className="mt-5">{renderPayee()}</div>

          <div className="mx-auto w-[220px] h-[45px] mt-8 max-[500px]:w-[80%]">
            <PrimaryBtn
              btnText="ADD PAYEE"
              className="[&&]:text-lg"
              onClick={() => setModalStatus(PAYEE_MODALS.ADD_PAYEE)}
            />
          </div>

          <div className="mx-auto w-[220px] h-[45px] mt-5 max-[500px]:w-[80%]">
            <PrimaryBtn
              btnText="CREATE TRANSACTION"
              className="[&&]:text-lg"
              onClick={() => setModalStatus(PAYEE_MODALS.CREATE_OFF_RAMP_TX)}
              isDisabled={selectedId === 0}
            />
          </div>

          <div className="mx-auto w-[220px] h-[45px] mt-5 max-[500px]:w-[80%]">
            <Link href={"/off-ramp/transactions"} prefetch={false}>
              <PrimaryBtn btnText="VIEW TRANSACTION" className="[&&]:text-lg" />
            </Link>
          </div>
        </div>

        {modalStatus === PAYEE_MODALS.ADD_PAYEE && (
          <CustomModal
            open={modalStatus === PAYEE_MODALS.ADD_PAYEE}
            handleClose={closeAddPayee}
            showCloseIcon={true}
          >
            <AddPayee handleClose={closeAddPayee} />
          </CustomModal>
        )}

        {modalStatus === PAYEE_MODALS.CREATE_OFF_RAMP_TX && (
          <CustomModal
            open={modalStatus === PAYEE_MODALS.CREATE_OFF_RAMP_TX}
            handleClose={closeCreateOffRampTx}
            showCloseIcon={true}
          >
            <CreateOffRampTransaction
              handleClose={closeCreateOffRampTx}
              payeeId={selectedId}
            />
          </CustomModal>
        )}
      </div>
    </div>
  );
};

export default Page;
