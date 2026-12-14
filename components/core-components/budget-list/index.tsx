"use client";
import React, { Fragment, useState } from "react";
import { useBudgetStore } from "@/store/budget";
import useFilterTransaction from "@/hooks/useFilterTransaction";
import HelperButtons from "@/components/core-components/tag-list/helperButtons";
import { useRouter } from "next/navigation";
import { budgetRoutes } from "@/routes/routes";
import IButton from "@/components/atoms/button";
import BudgetItems from "@/components/core-components/budget-list/budgetItems";
import ScrollDatePicker from "@/components/atoms/scrollDatePicker";
import { useForm } from "react-hook-form";
import { Render } from "@/utils/render";
import EventNoteTwoToneIcon from "@mui/icons-material/EventNoteTwoTone";
import { openDialog } from "@/components/molecules/dialogContainer";
import { toast } from "sonner";
import PrinterViewTitle from "@/components/core-components/printer-demo/printerViewTitle";
import { useTagsStore } from "@/store/tags";
import IPagination from "@/components/molecules/pagination";
import usePaginationData from "@/hooks/usePagination";
import EmptyList from "@/components/molecules/emptyList";
import i18next from "i18next";
import useCalendarUtils from "@/hooks/useCalendarUtils";
import SelectedDateTitle from "@/components/molecules/selectedDateTitle";
import IModal from "@/components/molecules/modal";

const BudgetList = () => {
  const router = useRouter();
  const [open, setOpen] = useState<boolean>(false);

  const { budgets, removeBudget, removeThisMonth } = useBudgetStore();
  const { tags } = useTagsStore();

  const {
    calenderMonthList,
    getCurrentMonthName,
    getCurrentYear,
    isJalali,
    toStandardISO,
  } = useCalendarUtils();

  const { watch, setValue, handleSubmit } = useForm({
    defaultValues: {
      month: getCurrentMonthName(),
    },
  });

  const selectedMonth = watch("month");
  const selectedMonthNumber = calenderMonthList.indexOf(selectedMonth) + 1;

  const isoDate = toStandardISO({
    year: getCurrentYear(),
    month: selectedMonthNumber,
  });

  const { filteredTransactions } = useFilterTransaction({
    tags,
    notIsoMonth: selectedMonthNumber,
    isoDate,
    isJalali,
  });

  const { paginated, page, setPage, pageCount, showPagination } =
    usePaginationData([...filteredTransactions], 3);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleAddNewBudget = () => router.push(budgetRoutes.createBudget.href);

  const onSubmit = () => {
    handleClose();
  };

  const handleEdit = (id: string) => {
    router.push(budgetRoutes.editBudget(id, isoDate.month));
  };

  const handleDelete = (id: string) => {
    openDialog({
      title: i18next.t("dialog.remove", { value: i18next.t("global.budget") }),
      hint: (
        <span>
          {i18next.t("dialog.hint")} <strong>{tags?.[id]?.name}</strong>{" "}
          {i18next.t("global.QM")}
        </span>
      ),
      confirmHandler: () => {
        removeBudget(id, isoDate.month);
        toast.success(
          <span>
            {i18next.t("setting.successDelete", { value: tags?.[id]?.name })}
          </span>,
        );
      },
    });
  };

  const handleClearAll = () => {
    openDialog({
      title: i18next.t("setting.clearAll"),
      hint: (
        <span>
          {i18next.t("setting.hint", {
            value:
              i18next.t("global.budgets") +
              i18next.t("budgets.inMonth", {
                value: selectedMonth,
              }),
          })}
        </span>
      ),
      confirmHandler: () => {
        removeThisMonth(isoDate.month);
      },
    });
  };

  const renderBudgetItems = (items: typeof paginated) =>
    items.map(([tagId, { totalAmount: spent }]) => {
      const budget = budgets?.[isoDate.month]?.[tagId];
      const budgetAmount = parseInt(budget?.amount);
      return (
        <Fragment key={tagId}>
          {!!budgetAmount && (
            <BudgetItems
              handleDelete={handleDelete}
              handleEdit={handleEdit}
              tag={tags?.[tagId]}
              tagId={tagId}
              budgetAmount={budgetAmount}
              spent={spent}
            />
          )}
        </Fragment>
      );
    });

  return (
    <div
      data-pdf-content
      className="mx-auto flex w-fit flex-col items-center justify-center"
    >
      {/* Header */}
      <PrinterViewTitle
        title={
          i18next.t("transactionList.all") + " " + i18next.t("global.budgets")
        }
      />
      <section className="flex flex-col items-center gap-1 py-2 sm:flex-row sm:justify-between print:!hidden">
        <IButton
          size="small"
          variant="outlined"
          className="!mt-4 flex w-full flex-row items-center justify-center gap-1 sm:w-fit"
          onClick={handleOpen}
        >
          {i18next.t("transactionList.selectMonth")}
          <EventNoteTwoToneIcon color="primary" />
        </IButton>

        <HelperButtons
          disableDelete={filteredTransactions.size === 0}
          disablePrint={filteredTransactions.size === 0}
          clearAllTags={handleClearAll}
          handleAddMore={handleAddNewBudget}
        />
      </section>

      <SelectedDateTitle year={getCurrentYear()} month={selectedMonth} />
      {/* Empty State */}
      <Render when={filteredTransactions.size === 0}>
        <EmptyList
          onAddItem={() => router.push(budgetRoutes.createBudget.href)}
        />
      </Render>

      {/* List */}
      <Render
        when={filteredTransactions.size > 0}
        fallback={
          <div className="bg-placeholder w-full animate-pulse rounded-md" />
        }
      >
        <ul className="w-full print:hidden">{renderBudgetItems(paginated)}</ul>
        <ul className="hidden w-full print:block">
          {renderBudgetItems([...filteredTransactions])}
        </ul>
        <IPagination
          count={pageCount}
          page={page}
          onChange={(event: React.ChangeEvent<unknown>, pageN: number) =>
            setPage(pageN)
          }
          showPagination={showPagination}
        />
      </Render>

      {/* Month Selection Modal */}
      <IModal open={open} onClose={handleClose}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col items-center justify-center gap-8 px-10"
        >
          <ScrollDatePicker
            dateList={calenderMonthList}
            defaultValue={getCurrentMonthName()}
            title="month"
            watch={watch}
            setValue={setValue}
          />
          <IButton type="submit">{i18next.t("global.submit")}</IButton>
        </form>
      </IModal>
    </div>
  );
};

export default BudgetList;
