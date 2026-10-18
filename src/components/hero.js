import "../index.css";
// ----- FILES
import Nav from "./nav";
import React from "react";

import Body from "./body-components/body";
import LocationDialog from "./locationDialog";
import { reducerContext } from "../reducers/main-reducer";
import { ApiPrayers } from "../api/api-prayers";
export default function Hero() {
  const { states, setStates } = React.useContext(reducerContext);
  if (states.isLoadingPrayerData == true) {
    return (
      <div className="flex justify-center items-center w-full h-full bg-slate-700">
        <h2 className="text-white">⏲︎ انتظر قليلا.. يجري تحميل البيانات</h2>
      </div>
    );
  } else {
    return (
      <div className="hero bg-img flex  flex-col gap-3 relative bg-cover hero !mx-auto !my-auto  !p-2 bg-linear-to-r from-slate-500 to-slate-400 w-3xl h-[98svh] justify-center ">
        <div
          className={`dialog_layer w-full h-full bg-[#423849]  items-center justify-center z-[1000] absolute left-0 top-0 ${states.isShowPopup ? "flex" : "hidden"}`}
        >
          <LocationDialog />
        </div>
        <img
          src="/vecteezy_corn.png "
          alt="vectore corner"
          className="z-[1000] absolute w-20 top-0 left-0"
        />
        <img
          src="/vecteezy_corn.png "
          alt="vectore corner"
          className="z-[1000] absolute w-20 top-0 right-0 rotate-90"
        />
        <img
          src="/vecteezy_corn.png "
          alt="vectore corner"
          className="z-[1000] absolute w-20 bottom-0 right-0 rotate-180"
        />
        <img
          src="/vecteezy_corn.png "
          alt="vectore corner"
          className="z-[1000] absolute w-20 bottom-0 left-0 -rotate-90"
        />
        <div
          className={
            "popup-location absolute hidden   top-0 right-0 w-full h-full justify-center items-center  z-40"
          }
        >
          <LocationDialog />
        </div>
        <div className="overlay absolute w-full h-full top-0 left-0 bg-[#000000] opacity-75"></div>
        <Nav></Nav>
        <Body></Body>
      </div>
    );
  }
}
