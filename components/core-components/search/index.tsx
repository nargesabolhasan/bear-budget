import React from "react";
import ITextField from "@/components/atoms/textField";
import { SearchNormal1 } from "iconsax-react";
import { InputAdornment } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import i18next from "i18next";

const SearchBar = ({
  onSearch,
  className,
}: {
  onSearch: (value: string) => void;
  className?: string;
}) => {
  const { control } = useForm();

  const direction = i18next.dir();

  return (
    <div
      className={twMerge("block w-full print:hidden", className && className)}
    >
      <Controller
        name="search"
        control={control}
        render={({ field }) => (
          <ITextField
            size={"small"}
            className={"w-full"}
            borderRadius={"40px"}
            slotProps={{
              input: {
                ...(direction === "rtl"
                  ? {
                      endAdornment: (
                        <InputAdornment position="end">
                          <SearchNormal1
                            size={20}
                            color="currentColor"
                            variant="Outline"
                          />
                        </InputAdornment>
                      ),
                    }
                  : {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchNormal1
                            size={20}
                            color="currentColor"
                            variant="Outline"
                          />
                        </InputAdornment>
                      ),
                    }),
              },
            }}
            onChange={(e) => {
              field.onChange(e);
              onSearch(e.target.value);
            }}
          />
        )}
      />
    </div>
  );
};

export default SearchBar;
