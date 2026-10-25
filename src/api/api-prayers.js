import React from "react";
import { useEffect, createContext } from "react";
import axios from "axios";
import { reducerContext } from "../reducers/main-reducer";

export function ApiPrayers() {
  const { states, setStates } = React.useContext(reducerContext);
  
  useEffect(() => {
    const GetPrayerTimesByCity = async () => {
      setStates((prev) => ({ ...prev, isLoadingPrayerData: true,isUpdateDataPrayer:true }))
      const cityName = states.nameWilayaFr;
      try {
        const response = await axios.get(
          `https://api.aladhan.com/v1/timingsByCity?city=${cityName}&country=Algeria&method=3`,
        );
        if (response.data.status == "OK") {
          const imported_data = response.data.data;
          setStates((prev) => ({ ...prev, prayerData: imported_data }));
        }
      } catch (error) {
        setStates((prev) => ({
          ...prev,
          handlErrorPrayer:
            "عذراً، حدث خطأ أثناء جلب بيانات أوقات الصلاة. يرجى التحقق من اتصال الإنترنت.",
        }));
      } finally {
        setStates((prev) => ({ ...prev, isLoadingPrayerData: false ,isUpdateDataPrayer:false}));
      }
    };
    GetPrayerTimesByCity();
  }, [states.nameWilayaFr]);
}
