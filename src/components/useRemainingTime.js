import { useContext } from "react";
import axios from "axios";
import { reducerContext } from "../reducers/main-reducer";
import { useState, useEffect } from "react";

export function useRemainingTime(prayerTimings) {
  const [nextPrayer, setNextPrayer] = useState({ name: "", remaining: "" });
  useEffect(() => {
    if (!prayerTimings) return;

    const prayers = [
      { key: "Fajr", name: "الفجر", time: prayerTimings.Fajr },
      { key: "Sunrise", name: "الشروق", time: prayerTimings.Sunrise },
      { key: "Dhuhr", name: "الظهر", time: prayerTimings.Dhuhr },
      { key: "Asr", name: "العصر", time: prayerTimings.Asr },
      { key: "Maghrib", name: "المغرب", time: prayerTimings.Maghrib },
      { key: "Isha", name: "العشاء", time: prayerTimings.Isha },
    ];

    const calculateTimeRemaining = () => {
      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const currentSeconds = now.getSeconds();

      let targetPrayer = null;
      let timeDifference = Infinity;

      for (const prayer of prayers) {
        if (!prayer.time) continue;

        const [hours, minutes] = prayer.time.split(":").map(Number);
        const prayerMinutes = hours * 60 + minutes;

        // حساب الفارق بالدقائق
        let diff = prayerMinutes - currentMinutes;

        if (diff < 0 || (diff === 0 && currentSeconds > 0)) {
          // يمكن معالجة صلاة الفجر ليوم الغد إذا انتهت كل صلوات اليوم
          continue;
        }

        if (diff < timeDifference) {
          timeDifference = diff;
          targetPrayer = prayer;
          break; // وجدنا أقرب صلاة قادمة
        }
      }

      if (!targetPrayer && prayers.length > 0) {
        targetPrayer = prayers[0]; // الفجر
      }

      if (targetPrayer) {
        const [pHours, pMinutes] = targetPrayer.time.split(":").map(Number);
        const targetTotalSecs = pHours * 3600 + pMinutes * 60;
        const currentTotalSecs =
          now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

        let diffSecs = targetTotalSecs - currentTotalSecs;
        if (diffSecs < 0) diffSecs += 24 * 3600; // في حال انتقل ليوم جديد

        const hoursLeft = Math.floor(diffSecs / 3600);
        const minutesLeft = Math.floor((diffSecs % 3600) / 60);
        const secondsLeft = diffSecs % 60;

        let remainingString = `${hoursLeft}:${minutesLeft}`;

        setNextPrayer({
          name: targetPrayer.name,
          remaining: remainingString,
        });
      }
    };

    // تشغيل الحساب فوراً ثم تحديثه كل ثانية أو دقيقة
    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(interval);
  }, [prayerTimings]);

  return nextPrayer;
}
