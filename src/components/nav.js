import { Button } from "@mui/base/Button";
import { TodayWeatherCard } from "./body-components/card-time-components/display";
import PersonPinCircleSharpIcon from "@mui/icons-material/PersonPinCircleSharp";
// REDUX====
import { useSelector, useDispatch } from "react-redux";
import { showPopup } from "../app_redux/features/prayer_slice";

export default function Nav() {
  // REDUX
  const prayerStates = useSelector((state) => {
    return state.prayer;
  });
  const weatherStates = useSelector((state) => {
    return state.weather;
  });
  const dispatch = useDispatch();
  // const { states, setStates } = React.useContext(reducerContext);
  const handleOpen = () => {
    dispatch(showPopup());
  };
  const prayerData = prayerStates.prayerData;
  const dateHijri = prayerData?.date?.hijri;
  const dateGregorian = prayerData?.date?.gregorian;
  return (
    <>
      <div className="nav-bar w-full flex !z-[99] justify-evenly  max-[426px]:items-end items-center  !pt-2 max-[426px]:!pt-0 max-[426px]:self-start absolute top-4 left-[50%] translate-x-[-50%] ">
        <div className="city-show-card !p-1 border-dashed border-y max-[426px]:border-y max-[426px]:border-x-0 max-[426px]:rounded-md rounded-lg   !w-fit ">
          <Button
            onClick={() => handleOpen()}
            className="btn flex  max-[426px]:flex-col gap-2 max-[426px]:gap-1 items-center !pl-2 max-[426px]:!pl-0 cursor-pointer  "
          >
            <div className="icon text-(--gold-color) cursor-pointer ">
              <PersonPinCircleSharpIcon className="w-[1.5rem] h-[1.5rem] sm:!w-[1.8rem] sm:!h-[1.8rem]" />
            </div>
            <span className="ciyt" onClick={() => handleOpen()}>
              {prayerStates.selectedWilaya}
            </span>
          </Button>
        </div>
        <div className="show-date items-center justify-center flex flex-col max-[426px]:self-start">
          <span className="date_hijri flex flex-row gap-2 ">
            <p className="weekday">{dateHijri?.weekday.ar}</p>
            <p className="day">{dateHijri?.day}</p>
            <p className="menth">{dateHijri?.month.ar}</p>
            <p className="year">{dateHijri?.year}</p>
          </span>
          <span className="gregorian"> {dateGregorian?.date}</span>
        </div>
        {weatherStates.weatherdata == true ? <div></div> : <TodayWeatherCard />}
      </div>
    </>
  );
}
