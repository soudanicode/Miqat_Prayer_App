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

// =======Display Time Components ======

export function DisplayTime() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateCurrentTime = () => {
      const now = new Date();
      // تنسيق الوقت (ساعات ودقائق وثوانٍ حسب رغبتك)
      const timeString = now.toLocaleTimeString("ar-DZ", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      setCurrentTime(timeString);
    };

    updateCurrentTime(); // تشغيل فوري
    const timer = setInterval(updateCurrentTime, 1000); // تحديث كل ثانية

    return () => clearInterval(timer); // تنظيف الـ Interval عند إزالة المكون
  }, []);

  return (
    <div className="text-4xl font-black text-white tracking-widest">
      {currentTime}
    </div>
  );
}
