import React, { useState, useEffect, useContext } from "react";
import { reducerContext } from "../../../reducers/main-reducer";
export function TodayWeatherCard() {
  const { states, setStates } = useContext(reducerContext);
  let temperature = states.temperature;

  return (
    <>
      <div className="  flex  !mr-2 !rounded-md relative !p-1">
        <div className="icon_weather justify-center content-center text-(--gold-color)   w-fit">
          <i className="fa-solid fa-cloud text-xl"></i>
        </div>
        <p className="number  font-bold flex  w-fit h-fit absolute -top-2 z-30 -right-5.5">
          {temperature}°
        </p>
      </div>
    </>
  );
}
// =======Remining Time Components ======
export const RemainingTime = ({ title, time }) => {
  return (
    <>
      <div className=" remaining_time flex flex-col gap-1 items-center justify-center w-[180px] aspect-square !p-2 ">
        <div className="text-gray-600">{title} </div>
        <span className="text-3xl font-extrabold text-(--gold-color)">
          {time}
        </span>
      </div>
    </>
  );
};
// =======Display Time Components ======

export function DisplayTime() {
  const [time, setTime] = useState("");
  function Clock() {
    useEffect(() => {
      const updateTime = () => {
        const now = new Date();

        // إعدادات التنسيق
        const options = {
          hour: "2-digit", // 'numeric' أو '2-digit'
          minute: "2-digit", // 'numeric' أو '2-digit'
          hour12: false, // true لنظام 12 ساعة، false لنظام 24 ساعة
        };

        // استخدام اللغة العربية مع التنسيق المحدد
        setTime(now.toLocaleTimeString("ar-DZ", options));
      };

      updateTime(); // تحديث فوري عند التحميل
      const timer = setInterval(updateTime, 1000);

      return () => clearInterval(timer);
    }, []);
  }
  Clock();
  return <p className="text-6xl font-black self-center">{time}</p>;
}
