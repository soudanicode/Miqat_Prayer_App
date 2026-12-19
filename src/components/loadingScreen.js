import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import WifiOffIcon from "@mui/icons-material/WifiOff";
// REDUX
import { useDispatch, useSelector } from "react-redux";
import { fetchPrayer } from "../app_redux/features/prayer_slice";
import { fetchWeather } from "../app_redux/features/weather_slice";
import { reloadPage } from "../app_redux/features/prayer_slice";

export function LoadingScreen(props) {
  // REDUX
  const prayerStates = useSelector((state) => {
    return state.prayer;
  });
  const dispatch = useDispatch();
  const selectCity = prayerStates.nameWilayaFr;
  // REDUX
  const message = props.message;
  const isLoadingComponent = props.typeComponent === "loading";
  React.useEffect(() => {
    dispatch(fetchPrayer(selectCity));
    dispatch(fetchWeather(selectCity));
  }, [dispatch,selectCity]);

  function handlerReloadPage() {
    dispatch(reloadPage());
  }
  return (
    <div className=" flex flex-col w-full md:w-[50rem] h-[100svh]  items-center justify-center  gap-4  !mx-auto !my-auto bg-[url('/background_gradient_2.jpg')] bg-cover bg-center">
      {isLoadingComponent ? (
        <CircularProgress size={60} className="text-yellow-500 !text-xl" />
      ) : (
        <WifiOffIcon className="animate-pulse text-yellow-500 !text-3xl " />
      )}

      <p className="   tracking-wide ">{message}</p>
      {isLoadingComponent ? null : (
        <button
          className=" text-base  !px-3 !py-2 ring-2 ring-stone-300/50 bg-linear-to-t from-violet-900 to-violet-800 rounded-md cursor-pointer"
          onClick={() => handlerReloadPage()}
        >
          أعـد المحاولة
        </button>
      )}
    </div>
  );
}
