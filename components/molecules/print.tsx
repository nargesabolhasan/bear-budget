import React from "react";
import IButton from "@/components/atoms/button";
import { Printer } from "iconsax-react";

const PrintComponent = ({
  disablePrint = false,
}: {
  disablePrint?: boolean;
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <IButton
      size="small"
      variant="outlined"
      onClick={handlePrint}
      disabled={disablePrint}
    >
      <Printer size={24} color="var(--color-primary)" variant="Bulk" />
    </IButton>
  );
};

export default PrintComponent;
