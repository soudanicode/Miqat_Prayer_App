import { useReducer, useState, useContext, createContext } from "react";
const initialState = {
  selectedWilaya: "",
  isAutoDetected: false,
  prayerTimes: {},
  errors: "",
};
export const mainReducer = ({ state, action }) => {};
// === create ReducerProvider

export const reducerContext = createContext();
export default function ReducerProvider({ children }) {
  const [isShowPopup, setShowPopup] = useState(false);
  const [mainStates, dispatch] = useReducer(mainReducer, initialState);
  return (
    <reducerContext.Provider value={{ mainStates, dispatch ,isShowPopup,setShowPopup}}>
      {children}
    </reducerContext.Provider>
  );
}
