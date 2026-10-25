import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
export function LoadingScreen() {
  return (
    <div className=" flex flex-col items-center justify-center min-h-screen    text-white gap-4 w-3xl h-[98svh] !mx-auto !my-auto bg-[#423849]">
      <CircularProgress size={50} sx={{ color: "#d4af37" }} />
      <p className="text-xlg font-medium text-gray-200 tracking-wide animate-pulse">
        استثمر اللحظة .. بينما يتم تحميل البيانات
      </p>
    </div>
  );
}
