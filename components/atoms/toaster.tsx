"use client";

import { Toaster } from "sonner";
import { InfoCircle } from "iconsax-react";

export default function GlobalToaster() {
  return (
    <Toaster
      position="top-center"
      closeButton={true}
      toastOptions={{
        classNames: {
          toast: "toast",
          title: "title",
          icon: "!text-primary",
          error: "error !bg-danger_light",
          success: "!bg-neutral !text-hover_primary",
        },
      }}
      icons={{
        error: <InfoCircle size={20} color="currentColor" variant="Bold" />,
      }}
    />
  );
}
