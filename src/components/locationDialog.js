import * as React from "react";
import SelectCity from "./selected_city";
import { Stack } from "@mui/material";
import { reducerContext } from "../reducers/main-reducer";
import { wilayes } from "../AlgerianWilayes";

export default function LocationDialog() {
  const { states, setStates } = React.useContext(reducerContext);
  const findSelectedWilaya = states.findSelectedWilaya;
  const currentSelectedWilaya = wilayes.find(
    (wilaya) => wilaya.name === states.nameWilayaFr,
  );
  const handleOk = () => {
    setStates((prev) => ({
      ...prev,
      selectedWilaya: findSelectedWilaya.ar_name,
      nameWilayaFr: findSelectedWilaya.name,
      isShowPopup: false,
    }));
  };

  const handleClose = () => {
    setStates((prev) => ({
      ...prev,
      isShowPopup: false,
      findSelectedWilaya: currentSelectedWilaya,
    }));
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
          onClick={() => handleOk()}
          className="border !px-2 !py-1 rounded-sm text-amber-200 cursor-pointer text-[1rem] flex gap-2 items-center"
        >
          <p>تحديث</p>
          {/* {isUpdating ? (
            <CircularProgress size={20} sx={{ color: "#d4af37" }} />
          ) : null} */}
        </button>
      </Stack>
    </div>
  );
}
