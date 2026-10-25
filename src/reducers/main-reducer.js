import { useReducer, useState, useContext, createContext } from "react";
import { useRemainingTime } from "../components/useRemainingTime";

const statesList = {
  selectedWilaya: "ورقلة",
  nameWilayaFr: "Ouargla",
  isShowPopup: false,
  prayerData:null,
  handlErrorPrayer: "",
  handlErrorWeather: "",
  isAutoDetected: false,
  isLoadingPrayerData: true,
  // Weather States ====
  isLoadingWeatherData: true,
  weatherData: null,
  temperature: null,
  weatherDescription: "",
  weatherUrlIcon: "",
};
// export const mainReducer = (state, action) => {
//   const type = action.type;
//   const payload = action.payload;
//   switch (action.type) {
//     case "handleClickCloseDialog":
//       return { ...state, isShowPopup: false };
//     case "HANDLE_CLICK_OPEN_DIALOG":
//       return { ...state, isShowPopup: true };

//   }
// };
// === create ReducerProvider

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
