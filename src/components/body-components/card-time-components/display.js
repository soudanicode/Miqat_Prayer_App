import React, { useState, useEffect } from "react";
import Badge from "@mui/material/Badge";

export function TodayWeatherCard() {
  return (
    <>
      <div className="glass-card w-[150px] h-[80px]  grid items-center justify-center relative !mt-20">
        <div
          className="weather_icon absolute top-[-12px] left-0 
        "
        >
          <div className="cloud h-6 bg-slate-300 "></div>
        </div>
        <span className="max_min_degre "></span>
      </div>
    </>
  );
}

// =======Remining Time Components ======
export const RemainingTime = () => {
  return (
    <>
      <div className=" remaining_time flex flex-col gap-1 items-center justify-center w-[180px] aspect-square !p-2 ">
        <div className="text-gray-600">الوقت المتبقي</div>
        <span className="text-3xl font-extrabold text-yellow-400">90د</span>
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
          hour12: true, // true لنظام 12 ساعة، false لنظام 24 ساعة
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
  return <p className="text-4xl font-extrabold self-center">{time}</p>;
}
