"use client";

import IButton from "@/components/atoms/button";
import ITextField from "@/components/atoms/textField";
import ColorPicker from "@/components/core-components/create-tag/colorPicker";
import IconPicker from "@/components/core-components/create-tag/iconPicker";
import TagDemo from "@/components/core-components/create-tag/tagDemo";
import {
  FormTagEnum,
  TagFormData,
} from "@/components/core-components/create-tag/type";
import IAccordion from "@/components/molecules/accordion";
import { colorList } from "@/constant/colors";
import { SYSTEM_TAG } from "@/constant/global";
import { DEFAULT_ICON_ID, iconList } from "@/constant/icons";
import useIconCount from "@/hooks/useIconCount";
import { ColorOption, TransactionEnum } from "@/types/global";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import i18next from "i18next";
import { ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";
import {
  PREVIOUS_MONTH_TAG_ID_INCOME,
  PREVIOUS_MONTH_TAG_ID_SAVINGS,
} from "../home/previous-balance/PreviousBalanceChecker";

const CreateTagForm = ({
  submitHandler,
  title = i18next.t("home.create", { value: i18next.t("global.tag") }),
  slug,
  ...props
}: Partial<TagFormData> & {
  submitHandler: (data: TagFormData) => void;
  slug?: string;
  title?: string | ReactNode;
}) => {
  const schema = yup.object({
    [FormTagEnum.NAME]: yup
      .string()
      .required(
        i18next.t("global.required", { value: i18next.t("global.name") }),
      )
      .max(40, i18next.t("global.charLimit", { value: 40 })),
    [FormTagEnum.ICON]: yup
      .string()
      .required(
        i18next.t("global.required", { value: i18next.t("global.icon") }),
      ),
    [FormTagEnum.COLOR]: yup
      .mixed<ColorOption>()
      .required(
        i18next.t("global.required", { value: i18next.t("global.color") }),
      ),
    [FormTagEnum.TRANSACTION_TYPE]: yup
      .mixed<TransactionEnum>()
      .oneOf(Object.values(TransactionEnum) as TransactionEnum[])
      .required(
        i18next.t("global.required", {
          value: i18next.t("addTransaction.transactionType"),
        }),
      ),
  });

  const tagName =
    props?.name === SYSTEM_TAG
      ? i18next.t(`transactions.system.previousMonth`)
      : props?.name;

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { isValid, errors },
  } = useForm<TagFormData>({
    defaultValues: {
      [FormTagEnum.ICON]: props?.icon || iconList.get(DEFAULT_ICON_ID)?.id,
      [FormTagEnum.COLOR]: props?.color || colorList[0],
      [FormTagEnum.TRANSACTION_TYPE]:
        props?.transactionType || TransactionEnum.INCOME,
      [FormTagEnum.NAME]: tagName || "",
    },
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const iconCount = useIconCount(57);
  const colorCount = useIconCount(57, ".color-wrapper");

  const onSubmit = (formData: TagFormData) => {
    submitHandler(formData);
    //edit page dont need reset
    if (!props.name) reset();
  };

  const items = [
    {
      id: 1,
      panel: "panel-icon",
      summary: (
        <div className={"flex h-full w-full flex-col gap-2"}>
          <h4>{i18next.t("createTag.selectIcon")}</h4>
          <Controller
            control={control}
            name={FormTagEnum.ICON}
            render={({ field }) => (
              <IconPicker
                icons={Array.from(iconList.values()).slice(0, iconCount)}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
        </div>
      ),
      detail: (
        <Controller
          control={control}
          name={FormTagEnum.ICON}
          render={({ field }) => (
            <div className="mb-3 w-full">
              <IconPicker
                icons={Array.from(iconList.values()).slice(iconCount)}
                value={field.value}
                onChange={field.onChange}
              />
            </div>
          )}
        />
      ),
      ariaControl: "panel-icon-aria",
      panelHeaderId: "panel-icon-header",
    },
    {
      id: 2,
      panel: "panel-color",
      summary: (
        <div className={"flex h-full w-full flex-col gap-2"}>
          <h4>{i18next.t("createTag.selectColor")}</h4>
          <Controller
            control={control}
            name={FormTagEnum.COLOR}
            render={({ field }) => (
              <ColorPicker
                colorList={colorList.slice(0, colorCount)}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
        </div>
      ),
      detail: (
        <Controller
          control={control}
          name={FormTagEnum.COLOR}
          render={({ field }) => (
            <div className="mb-3 w-full">
              <ColorPicker
                colorList={colorList.slice(colorCount)}
                value={field.value}
                onChange={field.onChange}
              />
            </div>
          )}
        />
      ),
      ariaControl: "panel-color-aria",
      panelHeaderId: "panel-color-header",
    },
  ];

  return (
    <form
      className={
        "transaction flex w-full flex-col gap-3 transition-all delay-100 duration-200"
      }
      onSubmit={handleSubmit(onSubmit)}
      dir={"auto"}
    >
      <div className={"mx-auto w-full text-center"}>{title}</div>
      <Controller
        name={FormTagEnum.NAME}
        control={control}
        defaultValue=""
        render={({ field }) => (
          <ITextField
            {...field}
            label={i18next.t("createTag.tagName")}
            fullWidth
            error={!!errors[FormTagEnum.NAME]}
            helperText={errors[FormTagEnum.NAME]?.message}
            autoComplete="name"
          />
        )}
      />
      <IAccordion
        items={items}
        summeryClassName={"m-0! h-fit"}
        className={"border-placeholder_light border p-4"}
      />
      <FormControl fullWidth variant="outlined">
        <InputLabel id="transaction-type-label">
          {i18next.t("home.type")}
        </InputLabel>
        <Controller
          control={control}
          name={FormTagEnum.TRANSACTION_TYPE}
          render={({ field }) => (
            <Select
              label="Type"
              {...field}
              value={field.value ?? ""}
              sx={{
                borderRadius: "20px",
                backgroundColor: "var(--color-surface)",
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    borderRadius: "20px",
                  },
                },
              }}
            >
              {Object.values(TransactionEnum).map((value) => (
                <MenuItem key={value} value={value}>
                  {i18next.t(`transactions.${value}`)}
                </MenuItem>
              ))}
            </Select>
          )}
          disabled={
            slug === PREVIOUS_MONTH_TAG_ID_INCOME ||
            slug === PREVIOUS_MONTH_TAG_ID_SAVINGS
          }
        />
      </FormControl>
      <TagDemo
        demoTitle={i18next.t("createTag.tagDemo")}
        name={watch(FormTagEnum.NAME)}
        transactionType={watch(FormTagEnum.TRANSACTION_TYPE)}
        icon={watch(FormTagEnum.ICON)}
        color={watch(FormTagEnum.COLOR)}
        className={"w-full rounded-4xl md:w-1/2"}
      />
      <IButton
        className={"w-full rounded-full!"}
        variant={"contained"}
        type="submit"
        size={"large"}
        disabled={!isValid}
        sx={{
          fontWeight: 400,
          flexGrow: 1,
        }}
      >
        {i18next.t("global.submit")}
      </IButton>
    </form>
  );
};

export default CreateTagForm;
