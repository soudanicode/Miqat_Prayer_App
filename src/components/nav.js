import React from "react";
import { useAppProvider } from "../context/app-provider";
import { reducerContext } from "../reducers/main-reducer";
import MenuIcon from "@mui/icons-material/Menu";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { Button } from "@mui/base/Button";
import { TodayWeatherCard } from "./body-components/card-time-components/display";

import PersonPinCircleSharpIcon from "@mui/icons-material/PersonPinCircleSharp";

export default function Nav() {
  const { states, setStates } = React.useContext(reducerContext);
  const handleOpen = () => {
    setStates((prev) => ({ ...prev, isShowPopup: true }));
  };
  let dateHijri = states.prayerData.date.hijri;
  let dateGregorian = states.prayerData.date.gregorian;
  // const menth=dateHijri.menth.ar;
  // const weekday=dateHijri.weekday.ar;
  // const year=dateHijri.year;

  return (
    <>
      <div className="nav-bar w-full flex !z-[9999] justify-evenly  items-center  !pt-2 absolute top-4 left-[50%] translate-x-[-50%] ">
        <div className="city-show-card   !w-fit">
          <Button
            className="btn flex gap-2 items-center !pl-2 cursor-pointer "
            onClick={() => handleOpen()}
          >
            <div className="icon text-(--gold-color)">
              <PersonPinCircleSharpIcon />
            </div>
            <span className="ciyt">{states.selectedWilaya}</span>
          </Button>
        </div>
        <div className="show-date !text-[1.5rem] items-center justify-center flex flex-col">
          <span className="date_hijri flex flex-row gap-2 ">
            <p className="weekday">{dateHijri.weekday.ar}</p>
            <p className="day">{dateHijri.day}</p>
            <p className="menth">{dateHijri.month.ar}</p>
            <p className="year">{dateHijri.year}</p>
          </span>
          {/* <span className="text">
            <DragIndicatorIcon />
          </span> */}
          <span className="gregorian"> {dateGregorian.date}</span>
        </div>
        <TodayWeatherCard />
      </div>
    </>
  );
}
