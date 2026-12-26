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
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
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
      data-pdf-content
      className={
        "transaction mx-auto my-3 flex flex-col items-center justify-center gap-2 transition-opacity delay-100 duration-200 md:w-2/3 print:my-0 print:w-full print:max-w-none print:gap-3"
      }
    >
      <nav
        className={
          "grid w-full grid-cols-6 items-start justify-start gap-3 text-lg font-semibold"
        }
        dir={"ltr"}
      >
        <Link href={settingRoute.href} className={"text-start"}>
          <ArrowBackIcon className="print:hidden" />
        </Link>
        <span
          className={
            "print:border-dark col-span-4 text-center print:col-span-6 print:mb-3 print:border-b print:pb-2 print:text-xl print:font-bold"
          }
        >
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
          <h2 className="print-section-title print:border-placeholder_light2 w-full text-lg font-semibold print:mt-3 print:mb-2 print:border-b print:pb-1 print:text-base">
            {t("global.budgets")}:
          </h2>
          <BudgetInfoList selectedDate={selectedDate} />
        </>
      )}
      {watch(EnumPrinterInputs.TRANSACTION) && (
        <>
          <h2 className="print-section-title print:border-placeholder_light2 w-full text-lg font-semibold print:mt-3 print:mb-2 print:border-b print:pb-1 print:text-base">
            {t("global.transactions")}:
          </h2>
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
