import { useReducer, useState, useContext, createContext } from "react";
import { useRemainingTime } from "../components/useRemainingTime";

const statesList = {
  //  الولاية التي تم تحديدها
  findSelectedWilaya: {},
  selectedWilaya: "ورقلة",
  nameWilayaFr: "Ouargla",
  isShowPopup: false,
  prayerData: null,
  handlErrorPrayer: "",
  isAutoDetected: false,
  isLoadingPrayerData: true,
  isUpdateDataPrayer: true,
  // Weather States ====
  // handlErrorWeather: "",
  // isLoadingWeatherData: true,
  // weatherData: null,
  // temperature: null,
  // weatherDescription: "",
  // weatherUrlIcon: "",
};

export const reducerContext = createContext();
export default function ReducerProvider({ children }) {
  // const [states, dispatch] = useReducer(mainReducer, initialState);
  const [states, setStates] = useState(statesList);
  return (
    <reducerContext.Provider value={{ states, setStates }}>
      {children}
    </reducerContext.Provider>
  );
}
