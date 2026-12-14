"use client";
import React from "react";
import { TransactionType } from "@/types/global";
import TransactionItems from "@/components/core-components/transaction-list/TransactionItems";
import IPagination, { ROWS_PER_PAGE } from "@/components/molecules/pagination";
import usePaginationData from "@/hooks/usePagination";
import PrinterViewTitle from "@/components/core-components/printer-demo/printerViewTitle";
import { TagsListType } from "@/store/tags/type";
import SearchBar from "@/components/core-components/search";
import useSearchTransaction from "@/hooks/useSearchTransaction";
import { Render } from "@/utils/render";
import NotFoundItem from "@/components/core-components/search/NotFoundItem";
import i18next from "i18next";

const AllTransactions = ({
  transactions,
  tags,
}: {
  transactions: TransactionType[];
  tags: TagsListType;
}) => {
  const { onSearch, searchResult, notFound } = useSearchTransaction({
    allTransactions: transactions,
    tags,
  });

  const { paginated, page, setPage, pageCount, showPagination } =
    usePaginationData(searchResult, ROWS_PER_PAGE);

  return (
    <div className={"flex flex-col gap-3 md:w-full"}>
      <PrinterViewTitle
        title={
          i18next.t("transactionList.all") +
          " " +
          i18next.t("global.transactions")
        }
      />
      {transactions.length > 0 && (
        <SearchBar onSearch={onSearch} className={"mb-3"} />
      )}
      <Render when={!notFound} fallback={<NotFoundItem />}>
        <>
          <div className="w-full print:hidden">
            <TransactionItems
              tags={tags}
              transactionList={paginated}
              showTransactionHeader={false}
              showTransactionIndicator
            />
            <IPagination
              count={pageCount}
              page={page}
              onChange={(event: React.ChangeEvent<unknown>, pageN: number) =>
                setPage(pageN)
              }
              showPagination={showPagination}
            />
          </div>
          <div className="hidden w-full print:block">
            <TransactionItems
              tags={tags}
              transactionList={searchResult}
              showTransactionHeader={false}
              showTransactionIndicator
            />
          </div>
        </>
      </Render>
    </div>
  );
};

export default AllTransactions;
