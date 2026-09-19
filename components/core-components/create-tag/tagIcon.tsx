import React from "react";
import { twMerge } from "tailwind-merge";

import { DEFAULT_ICON_ID, iconList } from "@/constant/icons";
import { TagType } from "@/types/global";

type Props = {
  tag: TagType | null;

  size?: string;

  iconClassName?: string;

  fontSize?: "large" | "small" | "inherit" | "medium";

  showIconColor?: boolean;
};

const TagIcon = ({
  tag,
  size = "size-11.25",
  iconClassName,
  fontSize = "large",
  showIconColor = true,
}: Props) => {
  const Icon = iconList.get(tag?.icon || DEFAULT_ICON_ID)?.icon;

  if (!Icon) {
    return null;
  }

  const iconSize = {
    small: 18,
    medium: 24,
    large: 28,
    inherit: "1em",
  }[fontSize];

  return (
    <div
      className={twMerge(
        "shadow-dark top-1 flex flex-col items-center justify-center rounded-full p-3 shadow-xs print:top-0! print:left-0!",
        showIconColor && tag?.color?.color,
        size,
      )}
    >
      <Icon
        size={iconSize}
        variant="Linear"
        color="currentColor"
        className={iconClassName}
      />
    </div>
  );
};

export default TagIcon;
