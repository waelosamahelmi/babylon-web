import type { Hours } from "@/data/places";

export type OpenState =
  | { open: true; until: string; today: number }
  | { open: false; next: { day: number; at: string } | null; today: number };

const minutes = (hhmm: string): number => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Weekday (Monday = 0) and minutes since midnight in Finland, wherever the visitor is. */
export function finnishNow(date: Date): { day: number; minute: number } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Helsinki", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  return { day: WEEKDAYS.indexOf(get("weekday")), minute: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function openState(hours: Hours, date: Date = new Date()): OpenState {
  const { day: today, minute } = finnishNow(date);

  // Still open from last night?
  const last = hours[(today + 6) % 7];
  if (last && minutes(last[1]) < minutes(last[0]) && minute < minutes(last[1])) return { open: true, until: last[1], today };

  const now = hours[today];
  if (now) {
    const from = minutes(now[0]);
    const to = minutes(now[1]) < from ? minutes(now[1]) + 1440 : minutes(now[1]);
    if (minute >= from && minute < to) return { open: true, until: now[1], today };
    if (minute < from) return { open: false, next: { day: today, at: now[0] }, today };
  }
  for (let i = 1; i <= 7; i++) {
    const day = (today + i) % 7;
    const slot = hours[day];
    if (slot) return { open: false, next: { day, at: slot[0] }, today };
  }
  return { open: false, next: null, today };
}
