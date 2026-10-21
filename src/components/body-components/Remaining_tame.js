import React, { useContext } from "react";
import { reducerContext } from "../../reducers/main-reducer";
import { useRemainingTime } from "../useRemainingTime";

export function RemainingTimeCard({title,timings }) {
  const { states } = useContext(reducerContext);

  const nextPrayer = useRemainingTime(states.prayerData?.timings);
 

  if (title !== "sunrise") {
    return (
      <div className="remaining_time flex flex-col gap-1 items-center justify-center w-[160px] aspect-square !p-2">
        <div className="text-gray-600 text-2xl">{nextPrayer.name}</div>
        <span className="text-2xl font-black italic text-(--gold-color)">
          {`${nextPrayer.remaining}- `}
        </span>
      </div>
    );
  } else {
    return (
      <div className="remaining_time flex flex-col gap-1 items-center justify-center w-[160px] aspect-square !p-2">
        <div className="text-gray-600 text-2xl">الشروق</div>
        <span className="text-2xl font-black italic text-(--gold-color)">
          {timings}
        </span>
      </div>
    );
  }
}
