import "../index.css";
import { useEffect } from "react";
// FILES
import Nav from "./nav";
import Body from "./body-components/body";
import LocationDialog from "./locationDialog";
import { LoadingScreen } from "./loadingScreen";
import { saveToStorage } from "../otils/locale_storage";
import { wilayes } from "../AlgerianWilayes";
// REDUX
import { useDispatch, useSelector } from "react-redux";
import { fetchPrayer } from "../app_redux/features/prayer_slice";
import { fetchWeather } from "../app_redux/features/weather_slice";

export default function Hero() {
  const city = wilayes.find((el) => el.name == "Adrar");
  const prayerStates = useSelector((state) => {
    return state.prayer;
  });

  const dispatch = useDispatch();
  const selectCity = prayerStates.nameWilayaFr;
  const isNetworkError = prayerStates.erroresPrayerQueries == "Network Error";
  const infoNetwork =
    (prayerStates.erroresPrayerQueries == "Network Error") | "timeout exceeded"
      ? "تحقق من الاتصال  ثم حاول مجددا"
      : null;
  const isStorageEmpti = localStorage.getItem("STORAGE_CITY") == null;
  //  rerender API FUNCTION
  useEffect(() => {
    if (isStorageEmpti) {
      saveToStorage(city);
    }
  }, []);
  //
  useEffect(() => {
    dispatch(fetchPrayer(selectCity));
    dispatch(fetchWeather(selectCity));
  }, [selectCity, prayerStates.doReloadPage]);
  if (prayerStates.isLoadingPrayerData) {
    return (
      <LoadingScreen message={"يتم تحميل البيانات"} typeComponent={"loading"} />
    );
  } else if (!prayerStates.isLoadingPrayerData & isNetworkError) {
    return <LoadingScreen message={infoNetwork} typeComponent={"network"} />;
  } else {
    return (
      <div className="hero  flex  flex-col gap-3 relative  hero !mx-auto !my-auto  !p-[0.5rem]  sm:!p-4 w-full md:w-[50rem] h-[100dvh] justify-center ">
        <div
          className={`dialog_layer w-full h-full bg-linear-to-t from-slate-700 to-slate-600 items-center justify-center z-[1000] absolute left-0 top-0 ${prayerStates.isShowPopup ? "flex" : "hidden"}`}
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
        <div className="overlay absolute  w-full md:w-[50rem] h-[100svh]  top-0 left-0  bg-linear-to-t from-slate-800 to-slate-700 "></div>
        <Nav></Nav>
        <Body></Body>
      </div>
    );
  }
}
