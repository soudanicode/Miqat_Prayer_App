import "../index.css";
// ----- FILES
import Nav from "./nav";
import Body from "./body-components/body";
import LocationDialog from "./locationDialog";
import SelectCity from "./selected_city";

export default function Hero() {
  return (

    <div className="hero bg-img  relative bg-cover hero !mx-auto !my-auto  !p-2 bg-linear-to-r from-slate-500 to-slate-500 w-3xl h-[80%]  ">
      <div className=" popup-location absolute top-0 right-0 w-full h-full bg-slate-400 justify-center items-center flex z-40"><LocationDialog/></div>
      <div className="overlay absolute w-full h-full top-0 left-0 bg-black opacity-75"></div>
      <Nav></Nav>
      <Body></Body>
      
    </div>
  );
}
