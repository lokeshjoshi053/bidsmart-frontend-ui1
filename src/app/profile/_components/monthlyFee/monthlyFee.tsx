"use client";

import { useState } from "react";
import { MonthlyFeePayment } from "./monthlyFeePayment";
import { MonthlyFeeReminder } from "./monthlyFeeReminder";

interface MonthlyFeeProps {
  handleClose: () => void;
}

enum MONTHLY_FEE_STEP {
  REMINDER = "REMINDER",
  PAYMENT = "PAYMENT",
}

export interface MonthlyFeeComponents {
  [key: string]: JSX.Element;
}

export const MonthlyFee = (props: MonthlyFeeProps) => {
  const { handleClose } = props;

  const [monthlyFeeStep, setMonthlyFeeStep] = useState<MONTHLY_FEE_STEP>(
    MONTHLY_FEE_STEP.REMINDER
  );

  const handleProceed = () => {
    setMonthlyFeeStep(MONTHLY_FEE_STEP.PAYMENT);
  };

  const MONTHLY_FEE_COMPONENTS: MonthlyFeeComponents = {
    [MONTHLY_FEE_STEP.REMINDER]: (
      <MonthlyFeeReminder handleProceed={handleProceed} />
    ),
    [MONTHLY_FEE_STEP.PAYMENT]: <MonthlyFeePayment handleClose={handleClose} />,
  };

  const renderSteps = () => {
    return (
      MONTHLY_FEE_COMPONENTS[monthlyFeeStep] ?? (
        <MonthlyFeeReminder handleProceed={handleProceed} />
      )
    );
  };

  return (
    <div className="w-[656px] p-8 no-scrollbar overflow-auto bg-black bg-greyGradient max-[1366px]:max-h-[500px] max-[700px]:w-[500px] max-[550px]:w-[450px] max-[500px]:w-[400px] max-[450px]:w-[350px] max-[400px]:w-[300px] max-[350px]:w-[250px]  border-[4.5px] border-borderColor9 shadow-[0_0_10px_#00D2C9] rounded-[40px]">
      {renderSteps()}
    </div>
  );
};
