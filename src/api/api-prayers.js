import React from "react";
import { useEffect, createContext } from "react";
import axios from "axios";
import { reducerContext } from "../reducers/main-reducer";

export function ApiPrayers() {
  const { states, setStates } = React.useContext(reducerContext);
  useEffect(() => {
    const GetPrayerTimesByCity = async (cityName) => {
      try {
        const response = await axios.get(
          `https://api.aladhan.com/v1/timingsByCity?city=${cityName}&country=Algeria&method=3`,
        );
        if (response.data.status == "OK") {
          const imported_data = response.data.data;
          setStates((prev) => ({ ...prev, prayerData: imported_data }));
          console.log("ok");
        }
      } catch (error) {
        console.log("Error fetching prayer times:", error);
        setStates((prev) => ({ ...prev, errors: "فشل تحميل البيانات  " }));
      } finally {
        // 2. إيقاف التحميل في النهاية بغض النظر عن نجاح أو فشل الطلب
        console.log("ok");
        setStates((prev) => ({ ...prev, isLoading: false }));
      }
    };
    GetPrayerTimesByCity(states.nameWilayaFr);
  }, [states.nameWilayaFr]);
  // const GetPrayerTimesByCoords = async (latitude, longitude) => {
  //   try {
  //     const response = await axios.get(
  //       `https://api.aladhan.com/v1/timings/12-09-2026?latitude=${latitude}&longitude=${longitude}&method=3`,
  //     );
  //     if (response.data.status == "OK") {
  //       const imported_data = response.data.data;
  //       console.log(imported_data)
  //       console.log(latitude + longitude)
  //       // setStates((prev) => ({ ...prev, prayerData: imported_data }));
  //     }
  //   } catch (error) {
  //     console.log("Error fetching prayer times by coord:", error);
  //   }
  // };

  // useEffect(() => {
  //   const Geolocation = () => {
  //     const successCallback = (position) => {
  //       const latitude = position.coords.latitude;
  //       const longitude = position.coords.longitude;

  //       console.log("تم منح الاذن لتحديد الموقع تلقائيا");
  //       setStates((prev) => ({ ...prev, isAutoDetected: true }));
  //     };
  //     const errorCallback = (error) => {
  //       const city = "Adrar";
  //       console.log("لم يتم منح الاذن ");
  //       setStates((prev) => ({ ...prev, isAutoDetected: false }));
  //     };

  //     if ("geolocation" in navigator) {
  //       navigator.geolocation.getCurrentPosition(
  //         successCallback,
  //         errorCallback,
  //       );
  //     }
  //   };
  //   Geolocation();
  // }, []);
}
// ===== GET TIMES BY COORDS
// ===== USE GEOLOCATION
