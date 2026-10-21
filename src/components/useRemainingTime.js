import {  useContext } from "react";
import axios from "axios";
import { reducerContext } from "../reducers/main-reducer";
import { useState, useEffect } from "react";

export function useRemainingTime(prayerTimings) {
  const [nextPrayer, setNextPrayer] = useState({ name: "", remaining: "" });
  useEffect(() => {
    if (!prayerTimings) return;

    // قائمة الصلوات وأوقاتها حسب ترتيب الـ API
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

        // استخراج الساعات والدقائق من نص الوقت (مثال: "12:46" -> hours: 12, minutes: 46)
        const [hours, minutes] = prayer.time.split(":").map(Number);
        const prayerMinutes = hours * 60 + minutes;

        // حساب الفارق بالدقائق
        let diff = prayerMinutes - currentMinutes;

        // إذا كانت الصلاة قد مرّت اليوم، يتم حسابها لليوم التالي (افتراضياً ستكون أول صلاة في القائمة غداً)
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

      // إذا لم يتم العثور على صلاة بقية اليوم (أي بعد العشاء)، فالصلاة القادمة هي "الفجر" لليوم التالي
      if (!targetPrayer && prayers.length > 0) {
        targetPrayer = prayers[0]; // الفجر
        // حساب الفارق حتى فجر الغد (يمكن تبسيطه أو حسابه بدقة)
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

        // صياغة النص المعروض
        let remainingString=`${hoursLeft}:${minutesLeft}`;
        // if (hoursLeft > 0) remainingString += `${hoursLeft}:`;
        // if (hoursLeft > 0) remainingString += `${hoursLeft}س و `;
        // remainingString += `${minutesLeft}د`;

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

