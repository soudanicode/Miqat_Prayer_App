import React, { useContext } from "react";
import { reducerContext } from "../../reducers/main-reducer";
import { useRemainingTime } from "../useRemainingTime";

export function RemainingTimeCard({ title, timings }) {
  const { states } = useContext(reducerContext);

  const nextPrayer = useRemainingTime(states.prayerData?.timings);
  const nextPrayerName=nextPrayer.name.slice(1)

  if (title !== "sunrise") {
    return (
      <div className="remaining_time  bg-[#a7875a1a] rounded-full aspect-square  w-[130px] flex-col gap-1 items-center justify-center  !p-2 hidden sm:flex shadow-inner shadow-zinc-400">
        <div className="">المتبقي ل{ nextPrayerName} </div>
        <span className="italic text-yellow-500">
          {`${nextPrayer.remaining} - `}
        </span>
      </div>
    );
  } else {
    return (
      <div
        className={` remaining_time bg-[#a7875a1a] rounded-full flex-col gap-1 items-center justify-center w-[130px] aspect-square !p-2  hidden sm:flex shadow-inner shadow-zinc-400`}
      >
        <div className="">الشروق</div>
        <span className=" text-yellow-500 italic ">
          {timings}
        </span>
      </div>
    );
  }
}
