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
  return (
    <>
      <div className="body_content z-999 h-[400px] flex flex-col gap-3   ">
        <div className="display_time_card  flex justify-evenly items-start p-2 ">
          <RemainingTime />
          <DisplayTime className="" />
          <RemainingTime />
        </div>
        <Quotes />
        <div className="prayers_times_boxes grid grid-cols-6">
          <PrayerTimesBox />
          <PrayerTimesBox />
          <PrayerTimesBox />
          <PrayerTimesBox />
          <PrayerTimesBox />
          <PrayerTimesBox />
        </div>
      </div>
    </>
  );
}
