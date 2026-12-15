import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchWeather = createAsyncThunk(
  "fetch_weather",
  async (cityName) => {
    const appId = process.env.REACT_APP_OPENWEATHER_API_KEY
    // const appid = "9adad087d4518a0e50d9f9f1849d44ae";
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName},DZ&appid=${appId}&lang=ar&units=metric`,
    );
    const data = await response.data;
    const iconCode = data?.weather[0]?.icon;
    const weatherUrlIcon = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    const weatherDescription = data.weather[0].description;
    const temperature = Math.round(data.main.temp);
    return { data, iconCode, weatherUrlIcon, temperature, weatherDescription };
  },
);
export const weatherSlice = createSlice({
  name: "weatherStates",
  initialState: {
    isLoadingWeatherData: true,
    weatherData: {},
    iconCode:null,
    temperature: null,
    weatherDescription: "",
    weatherUrlIcon: null,
    erroresWeatherQueries: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state, action) => {
        state.isLoadingWeatherData = true;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.isLoadingWeatherData = false;
        state.temperature = action.payload.temperature;
        state.weatherUrlIcon = action.payload.weatherUrlIcon;
        state.weatherDescription = action.payload.weatherDescription;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.erroresWeatherQueries = action.error.message;
      });
  },
});

export default weatherSlice.reducer;
