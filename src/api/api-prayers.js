import { useEffect ,useContext} from "react";
import { reducerContext } from "../reducers/main-reducer";
export default function ApiPrayers() {
  
  // ===== GET TIMES BY CITY
  const GetPrayerTimesByCity = async (cityName) => {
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

      console.log(data.data.timings);
      return data.data.timings;
    } catch (error) {
      console.error("فشل تحميل البيانات, ", error);
      return null;
    }
  };
  // ===== GET TIMES BY COORDS
  const GetPrayerTimesByCoords = async (latitude, longitude) => {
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
      console.log(data.data.timings);
      return data;
    } catch (error) {
      console.error("Error fetching prayer times By COORDS:", error);
    }
  };
  // ===== USE GEOLOCATION
  const Geolocation = () => {
    const successCallback = (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
     
        GetPrayerTimesByCoords(latitude, longitude);
      

      console.log("تم منح الاذن لتحديد الموقع تلقائيا");

      //   const defaultAutoWilaya = algerianWilayas.find(w => w.id === 16); // الجزائر العاصمة

      //   setSelectedWilaya(defaultAutoWilaya);
      //   setIsAutoDetected(true);
    };
    const errorCallback = (error) => {
      const city = "Adrar";
      GetPrayerTimesByCity(city);
      console.log("تعذر الحصول على الموقع تلقائياً");
    };
    useEffect(() => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          successCallback,
          errorCallback | null,
        );
      }
    }, []);
  };
}
ApiPrayers()
