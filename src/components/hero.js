import "../index.css";
import { useEffect } from "react";
// ----- FILES
import Nav from "./nav";
import React from "react";
import Body from "./body-components/body";
import LocationDialog from "./locationDialog";
import { reducerContext } from "../reducers/main-reducer";
import { LoadingScreen } from "./loadingScreen";
// REDUX
import { useDispatch } from "react-redux";
import { fetchPrayer } from "../app_redux/features/prayer_slice";
export default function Hero() {
   const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(fetchPrayer())
  },[])
  const { states } = React.useContext(reducerContext);
  if (states.isLoadingPrayerData) {
    return <LoadingScreen />;
  } else {
    return (
      <div className="hero  flex  flex-col gap-3 relative  hero !mx-auto !my-auto  !p-[0.5rem]  sm:!p-4 w-full md:w-[50rem] h-[100dvh] justify-center ">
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
        <div className="overlay absolute  w-full md:w-[50rem] h-[100svh]  top-0 left-0 bg-[#000000] opacity-75 "></div>
        <Nav></Nav>
        <Body></Body>
      </div>
    );
  }
}
