import React, { useState, useEffect, useContext } from "react";
import { reducerContext } from "../../../reducers/main-reducer";
export function TodayWeatherCard() {
  const { states, setStates } = useContext(reducerContext);
  let temperature = states.temperature;
  let weatherUrlIcon=states.weatherUrlIcon;
  return (
    <>
      <div className="  flex  !mr-2 !rounded-md relative">
        <div className="icon_weather justify-center content-center text-(--gold-color)   w-fit">
          <img src={weatherUrlIcon} className="w-16 h-16"/>
        </div>
        <p className="number  font-bold flex  w-fit h-fit absolute -top-0 z-30 -right-4">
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
    <div className="text-4xl font-black text-white tracking-widest">
      {currentTime}
    </div>
  );
}
