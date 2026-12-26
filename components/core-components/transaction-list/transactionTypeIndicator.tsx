import { TagType } from "@/types/global";
import i18next from "i18next";
import TagIcon from "../create-tag/tagIcon";

const TransactionTypeIndicator = ({ tag }: { tag: TagType }) => {
  return (
    <div
      className={
        "flex w-[45px] flex-col items-center justify-center gap-2 print:w-[38px] print:gap-1"
      }
    >
      <TagIcon
        tag={tag}
        size="size-[45px] print:size-9"
        iconClassName="print:size-6"
      />
      <span
        className={
          "text-olive text-center text-xs print:mt-0.5 print:text-[9px] print:leading-tight"
        }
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
