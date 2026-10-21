import "./index.css";
import Hero from "./components/hero";
import { ApiPrayers } from "./api/api-prayers";
import ApiWeather from "./api/api-weather";
import { useRemainingTime } from "./components/useRemainingTime";
function App() {
  // useRemainingTime()
  return (
    <>
    <ApiPrayers/>
    <ApiWeather/>
    {/* <useRemainingTime/> */}
      <div className=" w-screen h-screen content-center">
        <Hero></Hero>
      </div>
    </>
  );
}

export default App;
