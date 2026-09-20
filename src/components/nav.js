import DisplayTimeCard from "./body-components/card-time-components/display";
import { useAppProvider } from "../context/app-provider";
import { useContext } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { Button } from '@mui/base/Button';
import { Stack } from "@mui/material";


import PersonPinCircleSharpIcon from "@mui/icons-material/PersonPinCircleSharp";

export default function Nav() {
  return (
    <>
      <div className="nav-bar flex justify-evenly h-20 content-center z-50 relative ">
        <div className="chose-city-card  w-fit">
          <Button className="btn flex gap-2 items-center !px-2 cursor-pointer">
            <div className="icon text-yellow-500"><PersonPinCircleSharpIcon/></div>
            <span className="ciyt">الجزائر</span>
          </Button>
          

        </div>
        <div className="show-date !text-[1.5rem] items-center">
          <span className="hijri ">
            الاربعاء 9 شعبان
          </span>
            <span className="text">
              <DragIndicatorIcon />
            </span>

          <span className="gregorian">11 جويلية 2026</span>
        </div>
        <MenuIcon className="text-yellow-500 cursor-pointer" />
      </div>
    </>
  );
}
