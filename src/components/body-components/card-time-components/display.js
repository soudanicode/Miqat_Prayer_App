import { TodayWeatherCard } from "./today-weather-card";
export default function DisplayTimeCard() {
  return (
    <>
      <div>
    <TodayWeatherCard/>
    <DisplayTime/>
    <RemainingTime/>
      </div>
    </>
  );
}
// =======Remining Time Components ======
export function RemainingTime() {
  return <></>;
}
// =======Display Time Components ======
export function DisplayTime() {
  return <></>;
}
