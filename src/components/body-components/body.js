import React from "react";
import { useContext } from "react";
import Quotes from "./Quotes";
//
import {
  TodayWeatherCard,
  DisplayTime,
  RemainingTime,
} from "./card-time-components/display";
import { PrayerTimesBox } from "./prayer_times_componenet";
export default function Body() {
  let info_prayer = {
    prayerName: "الظهر",
    azanTime: "12:20",
    iqamaTime: "12:50",
  };
  return (
    <>
      <div className="body_content z-999 h-[400px] flex flex-col gap-3 justify-evenly  ">
        <div className="display_time_card  flex justify-evenly items-start p-2 ">
          <RemainingTime title={"الوقت المتبقي"} time={"20"}  />
          <DisplayTime />
          <RemainingTime title={"الشروق"} time={"08:10"} />
        </div>
        <Quotes />
        <div className="prayers_times_boxes gap-1 grid  place-content-around">
          <PrayerTimesBox
            prayerName={info_prayer.prayerName}
            azanTime={info_prayer.azanTime}
          />
          <PrayerTimesBox
            prayerName={info_prayer.prayerName}
            azanTime={info_prayer.azanTime}
          />
          <PrayerTimesBox
            prayerName={info_prayer.prayerName}
            azanTime={info_prayer.azanTime}
          />
          <PrayerTimesBox
            prayerName={info_prayer.prayerName}
            azanTime={info_prayer.azanTime}
          />
          <PrayerTimesBox
            prayerName={info_prayer.prayerName}
            azanTime={info_prayer.azanTime}
          />
        </div>
        <Quotes/>
      </div>
    </>
  );
}
