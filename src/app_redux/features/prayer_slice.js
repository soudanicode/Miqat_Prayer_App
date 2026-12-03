import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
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

export const prayerSlice = createSlice({
  name: "PrayerStates",
  initialState: {
    findSelectedWilaya: {},
    selectedWilaya: "ورقلة",
    nameWilayaFr: "Ouargla",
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
    updateCity: (state) => {
      const nameWilayaFr = state.findSelectedWilaya.name;
      const selectedWilaya = state.findSelectedWilaya.ar_name;
      state.isShowPopup = false;
      state.nameWilayaFr = nameWilayaFr;
      state.selectedWilaya = selectedWilaya;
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
} = prayerSlice.actions;
export default prayerSlice.reducer;
