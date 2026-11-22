"use client";
import FinancialSummery from "@/components/core-components/home/financial-summery";
import React from "react";
import TransactionItems from "@/components/core-components/transaction-list/TransactionItems";
import { useTagsStore } from "@/store/tags";
import { useTransactionStore } from "@/store/transaction";
import useCalendarUtils from "@/hooks/useCalendarUtils";
import BudgetInfoList from "@/components/core-components/print-summery/budgetInfoList";
import { settingRoute } from "@/routes/routes";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "iconsax-react";
import PrinterFilterSetting, {
  FormDataFiltering,
} from "@/components/core-components/print-summery/printerFilterSetting";
import { useForm } from "react-hook-form";
import { EnumPrinterInputs } from "@/components/core-components/print-summery/type";

export type PrintInfoProps = {
  selectedDate: {
    year: number;
    month: number;
    isoYear: number;
    isoMonth: number;
  };
};

const PrintInfo = ({ selectedDate }: PrintInfoProps) => {
  const { control, watch } = useForm<FormDataFiltering>({});
  const { tags } = useTagsStore();
  const { getTransactions } = useTransactionStore();
  const { t } = useTranslation();
  const { calenderMonthList, isJalali } = useCalendarUtils();

  return (
    <div
      className={
        "transaction mx-auto my-3 flex flex-col items-center justify-center gap-2 transition-opacity delay-100 duration-200 md:w-2/3"
      }
    >
      <nav
        className={
          "grid w-full grid-cols-6 items-start justify-start gap-3 text-lg font-semibold"
        }
        dir={"ltr"}
      >
        <Link href={settingRoute.href} className="text-start">
          <ArrowLeft
            size={24}
            color="currentColor"
            variant="Outline"
            className="print:hidden"
          />
        </Link>
        <span className={"col-span-4 text-center"}>
          {t("setting.printDemo")}: {calenderMonthList[selectedDate.month - 1]}{" "}
          {selectedDate.year}
        </span>
      </nav>
      <PrinterFilterSetting control={control} />
      {watch(EnumPrinterInputs.SUMMERY) && (
        <FinancialSummery
          inlineView
          year={selectedDate.isoYear}
          month={selectedDate.isoMonth}
          notIsoMonth={selectedDate.month}
        />
      )}
      {watch(EnumPrinterInputs.BUDGET) && (
        <>
          {t("global.budgets")}:
          <BudgetInfoList selectedDate={selectedDate} />
        </>
      )}
      {watch(EnumPrinterInputs.TRANSACTION) && (
        <>
          {t("global.transactions")}:
          <TransactionItems
            tags={tags}
            transactionList={getTransactions(
              selectedDate.isoYear,
              selectedDate.isoMonth,
              isJalali,
              selectedDate.month,
            )}
            showTransactionHeader={false}
            showTransactionIndicator
          />
        </>
      )}
    </div>
  );
};
export default PrintInfo;
