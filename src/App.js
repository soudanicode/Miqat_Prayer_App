import "./index.css";
import Hero from "./components/hero";
import { ApiPrayers } from "./api/api-prayers";
function App() {
  return (
    <>
    <ApiPrayers/>
      <div className=" w-screen h-screen content-center">
        <Hero></Hero>
      </div>
    </>
  );
}

export default App;
