import React, { useState, useEffect, useContext } from "react";
import { reducerContext } from "../../../reducers/main-reducer";
export function TodayWeatherCard() {
  const { states, setStates } = useContext(reducerContext);
  let temperature = states.temperature;
  let weatherUrlIcon = states.weatherUrlIcon;
  return (
    <>
      <div className="  flex  !mr-2 !rounded-md relative">
        <div className="icon_weather justify-center content-center text-(--gold-color)  ">
          <img src={weatherUrlIcon} className="w-12 h-12 sm:w-14 sm:h-14" />
        </div>
        <p className="number  font-bold flex  w-fit h-fit   z-30 ">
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
      const timeString = now.toLocaleTimeString("ar-DZ", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setCurrentTime(timeString);
    };

    updateCurrentTime();
    const timer = setInterval(updateCurrentTime, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className=" font-black text-white tracking-widest">
      {currentTime}
    </div>
  );
}
