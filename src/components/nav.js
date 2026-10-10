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

  return (
    <>
      <div className="nav-bar w-full flex !z-[9999] justify-evenly  items-center  !pt-2 absolute top-4 left-[50%] translate-x-[-50%] ">
        <div className="city-show-card   !w-fit">
          <Button
            className="btn flex gap-2 items-center !pl-2 cursor-pointer "
            onClick={() =>handleOpen()}
          >
            <div className="icon text-(--gold-color)">
              <PersonPinCircleSharpIcon />
            </div>
            <span className="ciyt">{states.selectedWilaya}</span>
          </Button>
        </div>
        <div className="show-date !text-[1.5rem] items-center">
          <span className="hijri ">الاربعاء 9 شعبان</span>
          <span className="text">
            <DragIndicatorIcon />
          </span>
          <span className="gregorian">11 جويلية 2026</span>
        </div>
        <TodayWeatherCard />
      </div>
    </>
  );
}
