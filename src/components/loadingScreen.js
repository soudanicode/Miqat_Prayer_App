import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
export function LoadingScreen() {
  return (
    <div className=" flex flex-col items-center justify-center min-h-screen    text-white gap-4 w-3xl h-[98svh] !mx-auto !my-auto bg-linear-to-r from-[#5b686ff5] to-[#364750f6] ">
      <CircularProgress size={50} sx={{ color: "#d4af37" }} />
      <p className="text-xlg font-medium text-gray-200 tracking-wide animate-pulse">
        استثمر اللحظة .. بينما يتم تحميل البيانات
      </p>
    </div>
  );
}
