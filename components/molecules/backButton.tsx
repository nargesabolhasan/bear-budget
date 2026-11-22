"use client";
import React from "react";
import { ArrowLeft } from "iconsax-react";
import { useRouter } from "next/navigation";
import { IconButton } from "@mui/material";

const BackButton = () => {
  const router = useRouter();
  return (
    <IconButton onClick={router.back}>
      <ArrowLeft size={24} color="currentColor" variant="Outline" />
    </IconButton>
  );
};

export default BackButton;
