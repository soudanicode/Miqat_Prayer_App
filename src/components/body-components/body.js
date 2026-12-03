import { useContext, useEffect } from "react";
import Quotes from "./Quotes";

import { DisplayTime } from "./card-time-components/display";
import { PrayerTimesBox } from "./prayer_times_componenet";
import { RemainingTimeCard } from "./Remaining_tame";
import { useRemainingTime } from "../useRemainingTime";
// REDUX
import { useSelector } from "react-redux";
export default function Body() {
  // REDUX CODES
  const prayerData = useSelector((state) => {
    return state.prayer.prayerData;
  });
  // REDUX CODES
  const timings = prayerData?.timings;
  const nextPrayer = useRemainingTime(timings);
  const prayerList = [
    { name: "الفجر", time: timings?.Fajr },
    { name: "الشروق", time: timings?.Sunrise },
    { name: "الظهر", time: timings?.Dhuhr },
    { name: "العصر", time: timings?.Asr },
    { name: "المغرب", time: timings?.Maghrib },
    { name: "العشاء", time: timings?.Isha },
  ];
  const isJomaa = prayerData?.date?.hijri?.weekday.ar == "الجمعة";
  return (
    <>
      <div className="body_content z-999 h-[400px] flex flex-col gap-3 justify-evenly  ">
        <div className="display_time_card  flex justify-evenly  items-center !p-2 ">
          <RemainingTimeCard title={"remaining"} />
          <DisplayTime />
          <RemainingTimeCard title={"sunrise"} timings={timings?.Sunrise} />
        </div>
        <Quotes />
        <div className="prayers_times_boxes grid  sm:flex  flex-wrap justify-evenly items-center gap-3 !pt-3 sm:gap-3 !mb-3">
          {prayerList.map((prayer) => {
            return (
              <PrayerTimesBox
                key={prayer.name}
                prayerName={
                  prayer.name == "الظهر" && isJomaa ? "الجمعة" : prayer.name
                }
                azanTime={prayer.time}
                restTime={nextPrayer.remaining}
              />
            );
          })}
        </div>
        {/* <Quotes /> */}
      </div>
    </>
  );
}
