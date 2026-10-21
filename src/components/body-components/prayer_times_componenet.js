import { Stack } from "@mui/material";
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
        className={`${isNextPrayer ? " !border-amber-400" : "bg-[#a7875a1a] "}  glass-card rounded-md !p-1 justify-center items-center grid `}
      >
        <Stack className=" ">
          <h2 className="prayer_name text-2xl">{prayerName}</h2>
          <Stack className="absolute left-1 top-0">
            <img></img>
          </Stack>
        </Stack>
        <Stack className="text-2xl font-black italic">
          <p className="azan_time">{azanTime}</p>
          <p className="iqama_time">{iqamaTime}</p>
        </Stack>
      </div>
    </>
  );
};
