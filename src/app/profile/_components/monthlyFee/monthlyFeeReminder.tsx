import { PrimaryBtn } from "@/components/buttons";
import { PlusJakartaSans } from "@/fonts";
import { SourceSans3 } from "@/fonts";

interface MonthlyFeeReminderProps {
  handleProceed: () => void;
}

export const MonthlyFeeReminder = (props: MonthlyFeeReminderProps) => {
  const { handleProceed } = props;

  return (
    <div>
      <h1
        className={`${SourceSans3.className} text-2xl text-fontColor2 font-medium text-center`}
      >
        MONTHLY FEE
      </h1>

      <div className="mt-9">
        <h1
          className={`${SourceSans3.className} text-2xl text-white font-semibold text-center`}
        >
          MONTHLY FEE MESSAGE
        </h1>
      </div>

      <div className="mt-14">
        <p
          className={`${SourceSans3.className} text-sm text-gray-300 font-medium text-center`}
        >
          &quot;Remind that you must pay the monthly fee..&quot;
        </p>
      </div>

      <div className="mt-5">
        <h1
          className={`${PlusJakartaSans.className} text-xl text-white font-bold text-center`}
        >
          Only $1.00 for a Limited Time Offer!
        </h1>
      </div>

      <div className="w-[220px] h-[45px] mx-auto mt-12">
        <PrimaryBtn
          btnText="PROCEED"
          className="[&&]:text-lg"
          onClick={() => handleProceed()}
        />
      </div>
    </div>
  );
};
