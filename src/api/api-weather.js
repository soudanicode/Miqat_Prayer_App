import { useEffect, useContext } from "react";
import axios from "axios";
import { reducerContext } from "../reducers/main-reducer";
export default function ApiWeather() {
  const { states, setStates } = useContext(reducerContext);
  useEffect(() => {
    const GetWeaterStates = async (cityName) => {
      // requiery parametres
      const appid = "9adad087d4518a0e50d9f9f1849d44ae";
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName},DZ&appid=${appid}&lang=ar&units=metric`,
        );
        if (response.statusText == "OK") {
          const imported_data = await response.data;
          console.log(imported_data);
          const weatherIcon = imported_data.weather[0].icon;
          const weatherDescription = imported_data.weather[0].description;
          const temperature = Math.round(imported_data.main.temp);
          setStates((prev) => ({ ...prev, weatherIcon: weatherIcon }));
          setStates((prev) => ({ ...prev, temperature: temperature }));
          setStates((prev) => ({
            ...prev,
            weatherDescription: weatherDescription,
          }));
          setStates((prev) => ({ ...prev, weatherData: response.data }));
        }
      } catch {
        setStates((prev) => ({
          ...prev,
          handlErrorWeather:
            "عذراً,تعذر جلب بيانات الطقس ! .",
        }));
        console.log("فشل  تحميل بيانات الطقس");
      } finally {
        setStates((prev) => ({ ...prev, isLoadingWeatherData: false }));
      }
    };
    GetWeaterStates(states.nameWilayaFr);
  }, [states.nameWilayaFr]);
}
