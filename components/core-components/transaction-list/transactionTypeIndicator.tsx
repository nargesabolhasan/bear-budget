import { TagType } from "@/types/global";
import i18next from "i18next";
import TagIcon from "../create-tag/tagIcon";

const TransactionTypeIndicator = ({ tag }: { tag: TagType }) => {
  return (
    <div
      className={
        "flex w-[45] flex-col items-center justify-center gap-2 print:w-[30]"
      }
    >
      <TagIcon tag={tag} iconClassName="print:size-10" />
      <span
        className={"text-olive text-center text-xs"}
        style={{
          fontFamily:
            i18next.language === "en-US"
              ? "PlaywriteNZGuides"
              : "playpenSansArabic",
        }}
      >
        {tag?.transactionType
          ? i18next.t(`transactions.${tag?.transactionType}`)
          : i18next.t("transactionList.unknown")}
      </span>
    </div>
  );
};

export default TransactionTypeIndicator;
