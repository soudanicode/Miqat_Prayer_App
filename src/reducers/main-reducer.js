import { useReducer, useState, useContext, createContext } from "react";
const statesList = {
  selectedWilaya: "ادرار",
  nameWilayaFr: "",
  isShowPopup: false,
  prayerData: [],
  errors: "",
  isAutoDetected: false,
  isLoading: true,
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
