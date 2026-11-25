import { configureStore } from "@reduxjs/toolkit";
import weatherSliceReducer from "./features/weather_slice";
export const store = configureStore({
  reducer: { weather: weatherSliceReducer },
});
