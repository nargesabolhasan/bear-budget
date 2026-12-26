import React, { useEffect, useState } from "react";
import IButton from "@/components/atoms/button";
import PrintTwoToneIcon from "@mui/icons-material/PrintTwoTone";
import PictureAsPdfTwoToneIcon from "@mui/icons-material/PictureAsPdfTwoTone";
import i18next from "i18next";
import { toast } from "sonner";
import {
  createCurrentPagePdf,
  isIosStandalonePwa,
  savePdfFile,
} from "@/utils/print";

const PrintComponent = ({
  disablePrint = false,
  showLabel = false,
  className,
}: {
  disablePrint?: boolean;
  showLabel?: boolean;
  className?: string;
}) => {
  const [isPdfMode, setIsPdfMode] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    setIsPdfMode(isIosStandalonePwa());
  }, []);

  const handlePrint = () => {
    if (isIosStandalonePwa()) {
      setIsDownloading(true);
      createCurrentPagePdf()
        .then(async (file) => {
          if (navigator.canShare?.({ files: [file] }) && navigator.share) {
            try {
              await navigator.share({
                files: [file],
                title: document.title,
              });
              toast.success(i18next.t("global.pdfReady"));
              return;
            } catch (error) {
              if (
                error instanceof DOMException &&
                error.name === "AbortError"
              ) {
                return;
              }
              console.warn("Could not open the PDF share sheet.", error);
            }
          }

          savePdfFile(file);
          toast.success(i18next.t("global.pdfReady"));
        })
        .catch((error: unknown) => {
          console.error("Failed to download the print PDF.", error);
          toast.error(i18next.t("global.pdfDownloadFailed"));
        })
        .finally(() => setIsDownloading(false));
      return;
    }

    window.print();
  };

  const label = isPdfMode
    ? i18next.t("global.saveOrPrintPdf")
    : i18next.t("global.print");

  return (
    <IButton
      type="button"
      size="small"
      variant={"outlined"}
      className={className}
      onClick={handlePrint}
      disabled={disablePrint || isDownloading}
      aria-label={label}
    >
      {isPdfMode ? (
        <PictureAsPdfTwoToneIcon color="primary" />
      ) : (
        <PrintTwoToneIcon color="primary" />
      )}
      {(showLabel || isPdfMode) && (
        <span className="text-dark_surface">{label}</span>
      )}
    </IButton>
  );
};

export default PrintComponent;
