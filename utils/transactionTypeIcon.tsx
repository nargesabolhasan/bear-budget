import { TransactionEnum } from "@/types/global";
import {
  CardAdd,
  MoneyTick,
  HeartAdd,
  MoneyRecive,
  MoneySend,
  ShoppingCart,
} from "iconsax-react";
import { twMerge } from "tailwind-merge";

export const transactionTypeIcon = (type: TransactionEnum | string) => {
  switch (type) {
    case TransactionEnum.INCOME:
      return <CardAdd size={38} color="var(--color-primary)" variant="Bulk" />;

    case TransactionEnum.EXPENSE:
      return (
        <ShoppingCart size={38} color="var(--color-pink)" variant="Bulk" />
      );

    case TransactionEnum.SAVE:
      return <MoneyTick size={38} color="var(--color-purple)" variant="Bulk" />;

    case TransactionEnum.DEBT:
      return (
        <MoneyRecive size={32} color="var(--color-secondary)" variant="Bulk" />
      );

    case TransactionEnum.CREDIT:
      return <MoneySend size={32} color="var(--color-info)" variant="Bulk" />;

    default:
      return null;
  }
};

export const transactionPreferenceIcon = (
  type: TransactionEnum | string,
  bg: string,
) => {
  switch (type) {
    case TransactionEnum.SAVE:
      return <MoneyTick className={twMerge(bg)} size={24} variant="Bulk" />;

    case TransactionEnum.DEBT:
      return <CardAdd className={twMerge(bg)} size={24} variant="Bulk" />;

    case TransactionEnum.CREDIT:
      return <HeartAdd className={twMerge(bg)} size={24} variant="Bulk" />;

    default:
      return null;
  }
};
