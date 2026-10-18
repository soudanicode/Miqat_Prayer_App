import { useContext } from "react";
import Quotes from "./Quotes";
import { reducerContext } from "../../reducers/main-reducer";
import {
  TodayWeatherCard,
  DisplayTime,
  RemainingTime,
} from "./card-time-components/display";
import { PrayerTimesBox } from "./prayer_times_componenet";
export default function Body() {
  const { states, setStates } = useContext(reducerContext);
  const timings = states.prayerData.timings;
  return (
    <>
      <div className="body_content z-999 h-[400px] flex flex-col gap-3 justify-evenly  ">
        <div className="display_time_card  flex justify-evenly items-start p-2 ">
          <RemainingTime title={"الوقت المتبقي"} time={"20"} />
          <DisplayTime />
          <RemainingTime title={"الشروق"} time={timings.Sunrise} />
        </div>
        <Quotes />
        <div className="prayers_times_boxes gap-1 grid  place-content-around">
          <PrayerTimesBox prayerName={"الفجر"} azanTime={timings.Fajr} />
          {/* اضافة تخصيص  ليوم الجمعة */}
          <PrayerTimesBox prayerName={(states.prayerData.date.hijri.weekday.ar=="الجمعة")?"الجمعة":"الظهر"} azanTime={timings.Dhuhr} />
          <PrayerTimesBox prayerName={"العصر"} azanTime={timings.Asr} />
          <PrayerTimesBox prayerName={"المغرب"} azanTime={timings.Maghrib} />
          <PrayerTimesBox prayerName={"العشاء"} azanTime={timings.Isha} />
        </div>
        <Quotes />
      </div>
    </>
  );
}
