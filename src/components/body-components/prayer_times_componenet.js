import { Stack } from "@mui/material";
export const PrayerTimesBox = ({ prayerName, azanTime, iqamaTime }) => {
  return (
    <>
      <div className="glass-card rounded-md !p-1 justify-center items-center grid bg-[#a7875a1a]">
        <Stack className=" ">
          <h2 className="prayer_name text-2xl">{prayerName}</h2>
          <Stack className="absolute left-1 top-0">
            <img></img>
          </Stack>
        </Stack>
        <Stack className="text-2xl font-black italic">
          <p className="azan_time">{azanTime}</p>
          <p className="iqama_time">{iqamaTime}</p>
        </Stack>
      </div>
    </>
  );
};
