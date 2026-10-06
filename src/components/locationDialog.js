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
import { reducerContext } from "../reducers/main-reducer";

export default function LocationDialog() {
  const { states, dispatch } = React.useContext(reducerContext);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };

  // const handleClose = () => {
  //   setOpen(false);
  // };

  return (
    <div className="dialog w-fit glass-card !backdrop-blur-2xl !p-4 h-1/2 rounded-md flex flex-col justify-between">
      <div className="dialog_content flex flex-col gap-4 ">
        <Stack
          direction="column"
          className="  items-center border-2 rounded-md  border-(--border-gray) !p-2 gap-1"
        >
          <Stack direction="row-reverse ">
            <span className="text-[1rem]">حدد موقعك</span>
            <PushPinIcon className="text-amber-200" />
          </Stack>
          <SelectCity />
        </Stack>
        <Stack className="border-1 border-(--border-gray) rounded-md items-center">
          <div className="!text-lg !p-4">
            <Button
              loadingPosition="end"
              loadingIndicator={<GpsFixedIcon />}
              className=""
            >
              <GpsFixedIcon className="text-amber-200" />
            </Button>
            قم بتحديث موقعك تلقائيا
          </div>
          <span> رسالة</span>
        </Stack>
      </div>
      <Stack direction="row" className="justify-around ">
        <button
          onClick={() => dispatch({ type: "handleClickCloseDialog" })}
          className="border !px-2 !py-1 rounded-sm  text-amber-200 cursor-pointer text-[1rem]"
        >
          الغــاء
        </button>
        <button
          onClick={() => dispatch({ type: "handleClickCloseDialog" })}
          className="border !px-2 !py-1 rounded-sm text-amber-200 cursor-pointer text-[1rem]"
        >
          موافــق
        </button>
      </Stack>
    </div>
  );
}
