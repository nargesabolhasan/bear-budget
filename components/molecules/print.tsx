import React from "react";
import IButton from "@/components/atoms/button";
import PrintTwoToneIcon from "@mui/icons-material/PrintTwoTone";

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
      type="button"
      size="small"
      variant={"outlined"}
      onClick={handlePrint}
      disabled={disablePrint}
    >
      <PrintTwoToneIcon color={"primary"} />
    </IButton>
  );
};

export default PrintComponent;
