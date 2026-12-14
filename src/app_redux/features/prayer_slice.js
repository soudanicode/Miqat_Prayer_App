import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

import axios from "axios";
// locale storage function
import { loadFromStorage, saveToStorage } from "../../otils/locale_storage";
// locale storage function
export const fetchPrayer = createAsyncThunk(
  "fetch_prayer",
  async (cityName) => {
    const response = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity?city=${cityName}&country=Algeria&method=3`,
    );
    const data = response.data.data;
    return { data };
  },
);
const defualtDataCity = loadFromStorage("STORAGE_CITY");
const initialCity = defualtDataCity || { name: "Adrar", ar_name: "أدرار" };
export const prayerSlice = createSlice({
  name: "PrayerStates",
  initialState: {
    findSelectedWilaya: defualtDataCity,
    nameWilayaFr: initialCity.name,
    selectedWilaya: initialCity.ar_name,

    isShowPopup: false,
    prayerData: {},
    erroresPrayerQueries: "",
    isLoadingPrayerData: true,
    doReloadPage: false,
  },
  reducers: {
    handleChangeSelectCity: (state, action) => {
      state.findSelectedWilaya = action.payload;
    },
    showPopup: (state) => {
      state.isShowPopup = true;
    },
    onLunchApp: (state) => {
      state.nameWilayaFr = defualtDataCity?.name;
      state.selectedWilaya = defualtDataCity?.ar_name;
    },
    updateCity: (state) => {
      const nameWilayaFr = state.findSelectedWilaya.name;
      const selectedWilaya = state.findSelectedWilaya.ar_name;
      state.nameWilayaFr = nameWilayaFr;
      state.selectedWilaya = selectedWilaya;
      saveToStorage(state.findSelectedWilaya);
      state.isShowPopup = false;
    },
    cancelUpdateCity: (state, action) => {
      state.isShowPopup = false;
      state.findSelectedWilaya = action.payload;
    },
    reloadPage: (state) => {
      state.doReloadPage = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPrayer.pending, (state) => {
        state.isLoadingPrayerData = true;
      })
      .addCase(fetchPrayer.fulfilled, (state, action) => {
        state.isLoadingPrayerData = false;
        state.prayerData = action.payload.data;
        state.doReloadPage = false;
        state.erroresPrayerQueries = "";
      })
      .addCase(fetchPrayer.rejected, (state, action) => {
        state.isLoadingPrayerData = false;
        state.erroresPrayerQueries = action.error.message;
      });
  },
});

export const {
  handleChangeSelectCity,
  showPopup,
  updateCity,
  cancelUpdateCity,
  reloadPage,
  onLunchApp,
} = prayerSlice.actions;
export default prayerSlice.reducer;
