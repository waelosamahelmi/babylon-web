import { HOUSES } from "@/data/places";
import { openState } from "@/lib/hours";
import type { Lang } from "@/lib/i18n";

const DAYS: Record<Lang, string[]> = {
  fi: ["maanantaina", "tiistaina", "keskiviikkona", "torstaina", "perjantaina", "lauantaina", "sunnuntaina"],
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  ar: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"],
};

function sentence(lang: Lang, s: ReturnType<typeof openState>): string {
  if (s.open) return { fi: `Avoinna klo ${s.until} asti`, en: `Open until ${s.until}`, ar: `مفتوح حتى ${s.until}` }[lang];
  if (!s.next) return { fi: "Suljettu", en: "Closed", ar: "مغلق" }[lang];
  const { day, at } = s.next;
  if (day === s.today) return { fi: `Avautuu tänään klo ${at}`, en: `Opens today at ${at}`, ar: `يفتح اليوم ${at}` }[lang];
  return { fi: `Suljettu, avautuu ${DAYS.fi[day]} klo ${at}`, en: `Closed, opens ${DAYS.en[day]} at ${at}`, ar: `مغلق، يفتح ${DAYS.ar[day]} ${at}` }[lang];
}

/** Fills every [data-status="house id"] and marks today in its hours table */
export function initStatus(): void {
  const lang = document.documentElement.lang as Lang;
  const update = () => {
    for (const house of HOUSES) {
      const state = openState(house.hours);
      document.querySelectorAll<HTMLElement>(`[data-status="${house.id}"]`).forEach((el) => {
        el.textContent = sentence(lang, state);
        el.classList.toggle("is-open", state.open);
      });
      document.querySelectorAll<HTMLElement>(`[data-hours="${house.id}"] tr`).forEach((tr, i) => tr.classList.toggle("today", i === state.today));
    }
  };
  update();
  setInterval(update, 60_000);
}
