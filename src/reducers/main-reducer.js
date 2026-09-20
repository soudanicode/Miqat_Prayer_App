import { useReducer, useState } from "react";
const initialState = {
  selectedWilaya: "",
  isAutoDetected: false,
  prayerTimes:{},
};
const mainReducer = ({ state, action }) => {};
const [mainStates, dispatch] = useReducer(mainReducer, initialState);
