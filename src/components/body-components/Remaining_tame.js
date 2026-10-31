import React, { useContext } from "react";
import { reducerContext } from "../../reducers/main-reducer";
import { useRemainingTime } from "../useRemainingTime";

export function RemainingTimeCard({ title, timings }) {
  const { states } = useContext(reducerContext);

  const nextPrayer = useRemainingTime(states.prayerData?.timings);

  if (title !== "sunrise") {
    return (
      <div className="remaining_time flex flex-col gap-1 items-center justify-center w-[160px] aspect-square !p-2 hidden sm:flex ">
        <div className="text-xl">يتبقى ل{ nextPrayer.name} </div>
        <span className="font-black italic text-(--gold-color)">
          {`${nextPrayer.remaining}- `}
        </span>
      </div>
    );
  } else {
    return (
      <div
        className={` remaining_time  flex-col gap-1 items-center justify-center w-[160px] aspect-square !p-2  hidden sm:flex `}
      >
        <div className="">الشروق</div>
        <span className=" font-black italic text-(--gold-color)">
          {timings}
        </span>
      </div>
    );
  }
}
