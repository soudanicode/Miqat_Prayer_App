import React, { useState, useEffect } from "react";
// IMPORT REDUX
import { useSelector } from "react-redux";
//==== CARD WEATHER ====
export function TodayWeatherCard() {
  // === REDUX ===
  const weatherStates = useSelector((state) => {
    return state.weather;
  });
  // const dispatch = useDispatch();
  let temperature = weatherStates.temperature;
  let weatherUrlIcon = weatherStates.weatherUrlIcon;
  let iconCode = weatherStates.iconCode;
  // useEffect(() => {
  //   dispatch(fetchWeather(states.nameWilayaFr));
  // }, []);
  return (
    <>
      <div className="  flex max-[426px]:flex-col max-[426px]:items-center items-center !mr-2 max-[426px]:!mr-0  !rounded-md ">
        <div className="icon_weather justify-center content-center ">
          <img
            src={weatherUrlIcon}
            alt={iconCode}
            className="max-[426px]:w-11 max-[426px]:h-11 w-12 h-12 sm:w-14 sm:h-14"
          />
        </div>
        <p className="number max-[426px]:relative max-[426px]:items-center  relative left-1 w-fit h-fit z-30 max-[426px]:bottom-1">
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
    <div className="font-[fangsong] font-black text-white tracking-widest sm:text-3xl text-3xl">
      {currentTime}
    </div>
  );
}
