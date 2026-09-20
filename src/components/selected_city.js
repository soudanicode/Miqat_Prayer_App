import * as React from "react";

import { styled } from "@mui/system";
import UnfoldMoreRoundedIcon from "@mui/icons-material/UnfoldMoreRounded";
import { CssTransition } from "@mui/base/Transitions";
import { PopupContext } from "@mui/base/Unstable_Popup";
import { useAppProvider } from "../context/app-provider";
import { wilayes } from "../AlgerianWilayes";
export default function SelectCity() {
  // const {wilayes, }= React.useContext(useAppProvider);
  const wilays = wilayes
  return (
    <select defaultValue={10} className="z-50">
      <option value={1}>one</option>
      <option value={1}>one</option>
      <option value={1}>one</option>
      {/* {wilays.map((w) => {
        <Option value={w.id}>{w.ar_name}</Option>;
      })} */}
    </select>
  );
}


