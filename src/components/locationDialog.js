import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import SelectCity from "./selected_city";
import { Stack } from "@mui/material";
export default function LocationDialog() {
  const [open, setOpen] = React.useState(true);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="dialog w-1/2 bg-red-300 !p-3 h-1/2">
      <div className="dialog-content">
        <Stack >
          <label>حدد موقعك</label>
          <SelectCity/>
        </Stack>
      </div>
      
    </div>
  );
}
