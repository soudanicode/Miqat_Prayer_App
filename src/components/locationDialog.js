import * as React from "react";
import SelectCity from "./selected_city";
import { Stack } from "@mui/material";
import { reducerContext } from "../reducers/main-reducer";
import { wilayes } from "../AlgerianWilayes";
// REDUX====
import { useSelector, useDispatch } from "react-redux";
import {
  showPopup,
  updateCity,
  cancelUpdateCity,
} from "../app_redux/features/prayer_slice";

export default function LocationDialog() {
  // REDUX
  const prayerState = useSelector((state) => {
    return state.prayer;
  });
    const dispatch = useDispatch();
    // ====
  // const { states, setStates } = React.useContext(reducerContext);
  // const findSelectedWilaya = states.findSelectedWilaya;
  const currentSelectedWilaya = wilayes.find(
    (wilaya) => wilaya.name === prayerState.nameWilayaFr,
  );
  const handleOk = () => {
    dispatch(updateCity());
  };

  const handleClose = () => {
    dispatch(cancelUpdateCity(currentSelectedWilaya));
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
      </div>
      <Stack direction="row" className="justify-around ">
        <button
          onClick={handleClose}
          className="border !px-2 !py-1 rounded-sm  text-amber-200 cursor-pointer text-[1rem]"
        >
          الغــاء
        </button>
        <button
          onClick={handleOk}
          className="border !px-2 !py-1 rounded-sm text-amber-200 cursor-pointer text-[1rem] flex gap-2 items-center"
        >
          <p>تحديث</p>
        </button>
      </Stack>
    </div>
  );
}
