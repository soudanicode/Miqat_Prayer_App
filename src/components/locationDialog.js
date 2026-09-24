import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import SendIcon from "@mui/icons-material/Send";
import SelectCity from "./selected_city";
import { Stack } from "@mui/material";
import { wilayes } from "../AlgerianWilayes";
import Chip from "@mui/material/Chip";
import PushPinIcon from "@mui/icons-material/PushPin";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";

export default function LocationDialog() {
  const [open, setOpen] = React.useState(true);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="dialog w-fit bg-slate-600 !p-4 h-1/2 rounded-md flex flex-col justify-between">
      <div className="dialog-content flex flex-col gap-4">
        <Stack direction="row " className=" border-b-2 !pb-1 gap-1">
          <Stack direction="row-reverse ">
            <span>حدد موقعك</span>
            <PushPinIcon className="text-yellow-500" />
          </Stack>
          <SelectCity />
        </Stack>
        <Stack className="border-1 border-yellow-600 items-center">
          <div className="!text-lg !p-4">
            <Button
              loadingPosition="end"
              loadingIndicator={<GpsFixedIcon />}
              className=""
            >
              <GpsFixedIcon className="text-yellow-400" />
            </Button>
            قم بتحديث موقعك تلقائيا
          </div>
          <span> رسالة</span>
        </Stack>
      </div>
      <Stack direction='row' className="justify-around ">
        <button onClick={handleClose} className="border !px-2 !py-1 rounded-sm bg-slate-700 text-amber-200 cursor-pointer text-[1rem]">
          الغــاء
        </button>
        <button onClick={handleClose} className="border !px-2 !py-1 rounded-sm bg-slate-700 text-amber-200 cursor-pointer text-[1rem]">موافــق</button>
      </Stack>
    </div>
  );
}
