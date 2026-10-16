import * as React from "react";
import Button from "@mui/material/Button";
import SelectCity from "./selected_city";
import SyncIcon from "@mui/icons-material/Sync";
import { Stack } from "@mui/material";
import { wilayes } from "../AlgerianWilayes";
import PushPinIcon from "@mui/icons-material/PushPin";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";
import { reducerContext } from "../reducers/main-reducer";
import ReplaySharpIcon from '@mui/icons-material/ReplaySharp';
import PendingSharpIcon from '@mui/icons-material/PendingSharp';


export default function LocationDialog() {
  const { states, setStates } = React.useContext(reducerContext);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };

  const handleClose = () => {
    setStates((prev) => ({ ...prev, isShowPopup: false }));
  };

  return (
    <div className="dialog w-fit glass-card !backdrop-blur-2xl !p-4 h-1/2 rounded-md flex flex-col justify-evenly">
      <div className="dialog_content flex flex-col gap-4 ">
        <Stack
          direction="column"
          className="  items-center border-2 rounded-md  border-(--border-gray) !p-2 gap-1"
        >
          <Stack direction="row-reverse ">
            <span className="text-[1rem]">حدد موقعك</span>
          </Stack>
          <SelectCity />
        </Stack>
        {/* <Stack className="border-1 border-(--border-gray) rounded-md items-center">
          <div className="!text-lg !p-4 flex flex-row! gap-2">
            <div>
              <GpsFixedIcon
                className="text-slate-50 animate-pulse"
              />
            </div>
            قم بتحديث موقعك تلقائيا
          </div>
          <span> رسالة</span>
        </Stack> */}
      </div>
      <Stack direction="row" className="justify-around ">
        <button
          onClick={() => handleClose()}
          className="border !px-2 !py-1 rounded-sm  text-amber-200 cursor-pointer text-[1rem]"
        >
          الغــاء
        </button>
        <button
          onClick={() => handleClose()}
          className="border !px-2 !py-1 rounded-sm text-amber-200 cursor-pointer text-[1rem]"
        >
          موافــق
        </button>
      </Stack>
    </div>
  );
}
