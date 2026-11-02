import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
export function LoadingScreen() {
  return (
    <div className=" flex flex-col w-full md:w-[50rem] h-[100svh]  items-center justify-center  text-white gap-4  !mx-auto !my-auto bg-[#423849]">
      <CircularProgress size={50} sx={{ color: "#d4af37" }} />
      <p className="text-xlg font-medium text-gray-200 tracking-wide animate-pulse">
         ... يتم تحميل البيانـــات 
      </p>
    </div>
  );
}
