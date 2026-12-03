import { configureStore } from "@reduxjs/toolkit";
import weatherSliceReducer from "./features/weather_slice";
import prayerSliceReducer from "./features/prayer_slice";
export const store = configureStore({
  reducer: { weather: weatherSliceReducer, prayer: prayerSliceReducer },
});
