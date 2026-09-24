import { createContext, useEffect } from "react";
import { wilayes } from "../AlgerianWilayes";
import ApiPrayers from "../api/api-prayers";

const AppContaxt = createContext();
// =========================

export const AppProvider = ({ children }) => {
  ApiPrayers()
  return (
    <AppContaxt.Provider value={{ wilayes }}>
      {children}
    </AppContaxt.Provider>
  );
};
export const useAppProvider = AppContaxt;
