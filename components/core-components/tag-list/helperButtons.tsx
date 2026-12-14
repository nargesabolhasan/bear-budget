"use client";
import React from "react";
import IButton from "@/components/atoms/button";
import PrintComponent from "@/components/molecules/print";
import CreateTagButton from "@/components/core-components/tag-list/CreateTagButton";
import { Trash } from "iconsax-react";
import i18next from "i18next";

type Props = {
  clearAllTags: () => void;
  handleAddMore: () => void;
  disableDelete?: boolean;
  disablePrint?: boolean;
};

const HelperButtons = ({
  clearAllTags,
  handleAddMore,
  disableDelete = false,
  disablePrint = false,
}: Props) => {
  return (
    <div className={"mt-4 flex flex-row justify-between gap-1 print:hidden"}>
      <PrintComponent disablePrint={disablePrint} />
      <CreateTagButton handleAddMore={handleAddMore} />
      <IButton
        size="small"
        variant={"outlined"}
        className={"flex flex-row items-center justify-center gap-1"}
        onClick={clearAllTags}
        disabled={disableDelete}
      >
        <span>{i18next.t("helperButtons.deleteAll")}</span>
        <Trash size="25" color="var(--color-primary)" variant="Bold" />
      </IButton>
    </div>
  );
};

export default HelperButtons;
