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
  },
  reducers: {
    handleChangeSelectCity: (state, action) => {
      console.log("ee", action.payload);
      state.findSelectedWilaya.push = action.payload;
    },
     showPopup: (state, action) => {
       console.log("ok");
       state.isShowPopup = true;
     },
    updateCity: (state, action) => {
      const nameWilayaFr = state.findSelectedWilaya.name;
      const selectedWilaya = state.findSelectedWilaya.ar_name;
      state.isShowPopup = false;
      state.nameWilayaFr = nameWilayaFr;
      state.selectedWilaya = selectedWilaya;
    },
    cancelUpdateCity: (state, action) => {
      console.log("rrrr");
      state.isShowPopup = false;
      state.findSelectedWilaya = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPrayer.pending, (state, action) => {
        state.isLoadingPrayerData = true;
      })
      .addCase(fetchPrayer.fulfilled, (state, action) => {
        state.isLoadingPrayerData = false;
        state.prayerData = action.payload.data;
      })
      .addCase(fetchPrayer.rejected, (states, action) => {
        states.isLoadingPrayerData = false;
        states.erroresPrayerQueries = action.error.message;
      });
  },
});

export const {
  handleChangeSelectCity,
  showPopup,
  updateCity,
  cancelUpdateCity,
} = prayerSlice.actions;
export default prayerSlice.reducer;
