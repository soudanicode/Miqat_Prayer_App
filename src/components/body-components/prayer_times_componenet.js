import { Hidden, Stack } from "@mui/material";
import { useRemainingTime } from "../useRemainingTime";
import { useContext } from "react";
import { reducerContext } from "../../reducers/main-reducer";
export const PrayerTimesBox = ({ prayerName, azanTime, restTime }) => {
  const { states } = useContext(reducerContext);

  const nextPrayer = useRemainingTime(states.prayerData?.timings);
  let isNextPrayer = nextPrayer.name == prayerName;
  return (
    <>
      <div
        className={`${isNextPrayer ? "  border-yellow-500 border sm:border-y-0 " : ""} !border-x-1  !px-4 bg-[#a7875a1a] flex  justify-between  text-center sm:${prayerName == "الشروق" ? "hidden" : "block "}  rounded-full !p-1 w-[250px] sm:w-[170px] `}
      >
        <h2 className="prayer_name ">{prayerName}</h2>
        {isNextPrayer ? (
          <p
            className={`iqama_time italic  text-zinc-400 sm:hidden relative text-[18px]`}
          >
            {" "}
            {restTime} -
          </p>
        ) : null}
        <p className="azan_time italic text-yellow-500  ">{azanTime}</p>
      </div>
    </>
  );
};
