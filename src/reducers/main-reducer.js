import { useReducer, useState, useContext, createContext } from "react";
const initialState = {
  selectedWilaya: "أدرار",
  isShowPopup: false,
  prayerData:[],
  errors: "",
  isAutoDetected: false,
};
export const mainReducer = (state, action) => {
  const type = action.type;
  const payload = action.payload;
  switch (action.type) {
    case "handleClickCloseDialog":
      return { ...state, isShowPopup: false };
    case "HANDLE_CLICK_OPEN_DIALOG":
      return { ...state, isShowPopup: true };
  }
};
// === create ReducerProvider

export const reducerContext = createContext();
export default function ReducerProvider({ children }) {
  // const [isShowPopup, setShowPopup] = useState(false);
  const [states, dispatch] = useReducer(mainReducer, initialState);
  return (
    <reducerContext.Provider value={{ states, dispatch }}>
      {children}
    </reducerContext.Provider>
  );
}
