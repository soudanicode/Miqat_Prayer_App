import { createContext, useEffect } from "react";
import { wilayes } from "../AlgerianWilayes";
import axios from "axios";
const AppContaxt = createContext();
// =========================
export const GetPrayerTimesByCity = async (cityName) => {
  try {
    const response = await fetch(
      `https://api.aladhan.com/v1/timingsByCity?city=${cityName}&country=Algeria&method=3`,
      {
        headers: {
          "Accept-Encoding": "",
        },
      },
    );
    const data = await response.json();
    console.log(data.data.timings)
    return data.data.timings;
  } catch (error) {
    console.error("Error fetching prayer times By CITY:", error);
    return null;
  }
};
export const GetPrayerTimesByCoords = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `https://api.aladhan.com/v1/timings/12-09-2026?latitude=${latitude}&longitude=${longitude}&method=3`,
      {
        headers: {
          "Accept-Encoding": "",
        },
      },
    );
    const data = await response.json();
    console.log(data.data.timings)
    return data;
  } catch (error) {
    console.error("Error fetching prayer times By COORDS:", error);
  }
};

const useGeolocation = () => {
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;
          GetPrayerTimesByCoords(latitude, longitude);
          console.log("يتم تحديث البيانات");

          //   const defaultAutoWilaya = algerianWilayas.find(w => w.id === 16); // الجزائر العاصمة

          //   setSelectedWilaya(defaultAutoWilaya);
          //   setIsAutoDetected(true);
        },
        (error) => {
          const city = "Adrar";
          GetPrayerTimesByCity(city);
          console.log("تعذر الحصول على الموقع تلقائياً");
        },
      );
    }
  }, []);
};
export const AppProvider = ({ children }) => {
  useGeolocation();
  return (
    <AppContaxt.Provider value={{ wilayes, useGeolocation }}>
      {children}
    </AppContaxt.Provider>
  );
};
export const useAppProvider = AppContaxt;
