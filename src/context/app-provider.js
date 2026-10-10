import { createContext, useEffect } from "react";
import { wilayes } from "../AlgerianWilayes";

const AppContaxt = createContext();
// =========================

export const AppProvider = ({ children }) => {
  return (
    <AppContaxt.Provider value={{ wilayes }}>
      {children}
    </AppContaxt.Provider>
  );
};
export const useAppProvider = AppContaxt;
