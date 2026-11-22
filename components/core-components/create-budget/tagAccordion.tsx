import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { FormTransactionEnum } from "@/components/core-components/add-transaction/type";
import TagPicker from "@/components/core-components/add-transaction/tagPicker";
import { Render } from "@/utils/render";
import Link from "next/link";
import { tagRoutes } from "@/routes/routes";
import IAccordion from "@/components/molecules/accordion";
import { TagsListType } from "@/store/tags/type";
import { AddCircle } from "iconsax-react";
import i18next from "i18next";

type Props<
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues extends FieldValues = TFieldValues,
> = {
  control: Control<TFieldValues, TContext, TTransformedValues>;
  tags: TagsListType;
  tagsCount: number;
};

const TagAccordion = <
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues extends FieldValues = TFieldValues,
>({
  control,
  tags,
  tagsCount,
}: Props<TFieldValues, TContext, TTransformedValues>) => {
  const accordionItem = [
    {
      id: 1,
      panel: "tag-picker",
      panelHeaderId: "tag-picker-header",
      ariaControl: "tag-picker-aria",
      summary: (
        <div className="mb-3 flex h-full w-full flex-col gap-3">
          <h4 className="text-placeholder">
            {i18next.t("addTransaction.selectTag")}
          </h4>

          <Controller
            name={FormTransactionEnum.TAG as Path<TFieldValues>}
            control={control}
            render={({ field }) => (
              <TagPicker
                value={field.value}
                onChange={field.onChange}
                tagList={Object.values(tags).slice(0, tagsCount)}
              />
            )}
          />
        </div>
      ),
      detail: (
        <Render
          when={Object.keys(tags).length > 0}
          fallback={
            <Link href={tagRoutes.createTag.href}>
              {i18next.t("addTransaction.emptyTagList")}
            </Link>
          }
        >
          <div className="flex flex-col justify-center gap-2">
            {Object.values(tags).slice(tagsCount).length !== 0 && (
              <Controller
                name={FormTransactionEnum.TAG as Path<TFieldValues>}
                control={control}
                render={({ field }) => (
                  <TagPicker
                    value={field.value}
                    onChange={field.onChange}
                    tagList={Object.values(tags).slice(tagsCount)}
                  />
                )}
              />
            )}

            <Link
              href={tagRoutes.createTag.href}
              className="text-placeholder mx-auto mt-4 flex w-fit cursor-pointer flex-row items-center justify-center gap-1 text-xs md:text-sm"
            >
              <AddCircle
                size={18}
                color="var(--color-primary)"
                variant="Bold"
              />
              {i18next.t("global.add")}
            </Link>
          </div>
        </Render>
      ),
    },
  ];

  return (
    <IAccordion
      items={accordionItem}
      showExpandIcon={Object.values(tags).slice(tagsCount).length !== 0}
      className="border-placeholder_light border p-4"
    />
  );
};

export default TagAccordion;
