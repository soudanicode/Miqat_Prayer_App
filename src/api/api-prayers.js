import React from "react";
import { useEffect, createContext } from "react";
import axios from "axios";
import { reducerContext } from "../reducers/main-reducer";

export function ApiPrayers() {
  const { states, setStates } = React.useContext(reducerContext);
  const GetPrayerTimesByCity = async (cityName) => {
    try {
      const response = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?city=${cityName}&country=Algeria&method=3`,
      );
      if (response.data.status == "OK") {
        const imported_data = response.data.data;
        console.log("يتم جلب الداتا من خلال المدينة");
        setStates((prev) => ({ ...prev, prayerData: imported_data }));
      }
    } catch (error) {
      console.log("Error fetching prayer times:", error);
    }
  };
  

  useEffect(() => {
    const Geolocation = () => {
      const successCallback = (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        // GetPrayerTimesByCoords(latitude, longitude);

        console.log("تم منح الاذن لتحديد الموقع تلقائيا");
        setStates((prev) => ({ ...prev, isAutoDetected: true }));
      };
      const errorCallback = (error) => {
        const city = "Adrar";
        console.log("لم يتم منح الاذن ");
        setStates((prev) => ({ ...prev, isAutoDetected: false }));
        GetPrayerTimesByCity(states.selectedWilaya);
      };

      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          successCallback,
          errorCallback,
        );
      }
    };
    Geolocation();
  }, []);
  // useEffect(() => {
  //   if (states.isAutoDetected == false) {
  //     const GetPrayerTimesByCity = async (cityName) => {
  //       try {
  //         const response = await axios.get(
  //           `https://api.aladhan.com/v1/timingsByCity?city=${cityName}&country=Algeria&method=3`,
  //         );
  //         if (response.data.status == "OK") {
  //           const imported_data = response.data.data;
  //           console.log("يتم جلب الداتا من خلال المدينة");
  //           setStates((prev) => ({ ...prev, prayerData: imported_data }));
  //         }
  //       } catch (error) {
  //         console.log("Error fetching prayer times:", error);
  //       }
  //     };
  //     GetPrayerTimesByCity(states.selectedWilaya);
  //   }
  // }, []);
}
// ===== GET TIMES BY COORDS
// ===== USE GEOLOCATION
