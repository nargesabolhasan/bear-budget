"use client";

import React from "react";
import { twMerge } from "tailwind-merge";

import { IconOption } from "@/types/global";
import { PICKER_WRAPPER_CLASS } from "@/constant/className";

interface IconPickerProps {
  icons: IconOption[];

  onChange: (iconId: string | null) => void;

  value: string | null;

  className?: string;
}

const IconPicker: React.FC<IconPickerProps> = ({
  onChange,
  icons,
  value,
  className,
}) => {
  const handleSelect = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();

    const button = (e.target as HTMLElement).closest(".icon-picker-item");

    if (button) {
      const buttonId = button.getAttribute("data-icon-id");

      onChange(buttonId);
    }
  };

  return (
    <div
      onClick={handleSelect}
      className={twMerge("icon-wrapper", PICKER_WRAPPER_CLASS, className)}
    >
      {icons.map((item) => {
        const Icon = item.icon;
        const isSelected = value === item.id;

        return (
          <div
            key={item.id}
            data-icon-id={item.id}
            className={twMerge(
              "icon-picker-item bg-neutral border-placeholder_light hover:bg-placeholder_light flex items-center justify-center rounded-lg border p-2",
              isSelected && "border-dark! bg-placeholder_light",
            )}
          >
            <Icon
              size={24}
              variant={isSelected ? "Bold" : "Linear"}
              color="currentColor"
            />
          </div>
        );
      })}
    </div>
  );
};

export default IconPicker;
