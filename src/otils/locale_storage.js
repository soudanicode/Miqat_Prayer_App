import { wilayes } from "../AlgerianWilayes";
const defualtCity = "Adrar";
const City = wilayes.find((el) => el.name === toString(defualtCity));
export function loadFromStorage() {
  try {
    const raw = window.localStorage.getItem("STORAGE_CITY");
    if (raw === null) return City;
    return JSON.parse(raw);
  } catch (error) {}
}

export function saveToStorage(value) {
  try {
    window.localStorage.setItem("STORAGE_CITY", JSON.stringify(value));
  } catch (error) {}
}
