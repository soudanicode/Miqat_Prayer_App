import { Hidden, Stack } from "@mui/material";
import { useRemainingTime } from "../useRemainingTime";
import { useContext } from "react";
import { reducerContext } from "../../reducers/main-reducer";
export const PrayerTimesBox = ({ prayerName, azanTime, iqamaTime }) => {
  const { states } = useContext(reducerContext);

  const nextPrayer = useRemainingTime(states.prayerData?.timings);
  let isNextPrayer = nextPrayer.name == prayerName;
  return (
    <>
      <div
        className={`${isNextPrayer ? " !border-amber-400" : ""} !px-4 bg-[#a7875a1a] flex  justify-between  text-center sm:${prayerName=="الشروق"?"hidden":"block "}  rounded-full !p-1 w-[250px] sm:w-[170px] `}
      >
        <Stack className=" ">
          <h2 className="prayer_name ">{prayerName}</h2>
        </Stack>
        <Stack className=" italic">
          <p className="azan_time">{azanTime}</p>
          {/* <p className="iqama_time">{iqamaTime}</p> */}
        </Stack>
      </div>
    </>
  );
};
