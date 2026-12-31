/** Restaurants and supermarket food points, from ravintolababylon.fi and ravintolababylonlahti.fi (30 Dec 2026). */
export interface FoodPoint { name: string; address: string; postal: string; city: string }
export const FOOD_POINTS: FoodPoint[] = [
  { name: "K-Citymarket Karisma", address: "Kauppiaankatu 2", postal: "15160", city: "Lahti" },
  { name: "K-Citymarket Paavola", address: "Kauppakatu 13", postal: "15140", city: "Lahti" },
  { name: "K-Citymarket Laune", address: "Ajokatu 53", postal: "15500", city: "Lahti" },
  { name: "Prisma Laune", address: "Ajokatu 83", postal: "15610", city: "Lahti" },
  { name: "SM Sokos", address: "Aleksanterinkatu 19", postal: "15110", city: "Lahti" },
  { name: "Wolt Market Lahti", address: "Vesijärvenkatu 32", postal: "15140", city: "Lahti" },
  { name: "K-Citymarket Heinola", address: "Hevossaarentie 1", postal: "18100", city: "Heinola" },
  { name: "K-Citymarket Kouvola", address: "Tervasharjunkatu 1", postal: "45720", city: "Kouvola" },
  { name: "Prisma Mikkeli", address: "Graanintie 1", postal: "50190", city: "Mikkeli" },
  { name: "Pirkanmaan Osuuskauppa", address: "Lempääläntie 21", postal: "33820", city: "Tampere" },
  { name: "K-Citymarket Kerava", address: "Nikonkatu 1", postal: "04200", city: "Kerava" },
];
export const CITY_POS: Record<string, readonly [lat: number, lon: number]> = {
  Lahti: [60.983, 25.661], Heinola: [61.203, 26.032], Kouvola: [60.868, 26.704], Mikkeli: [61.688, 27.272],
  Tampere: [61.498, 23.761], "Ylöjärvi": [61.556, 23.596], Kerava: [60.403, 25.105],
};

/** Opening hours, Monday first. null = closed. A closing time before the opening time runs past midnight. */
export type Hours = readonly (readonly [open: string, close: string] | null)[];

export interface House {
  id: "lahti" | "tampere" | "kouvola";
  name: string; address: string; postal: string; city: string; phone: string; email: string;
  hours: Hours;
  /** Buffet lunch with a weekly menu */
  lunch: boolean;
}

const week = (mon: string, close: string): Hours => [...Array.from({ length: 6 }, () => [mon, close] as const), null];

export const LAHTI: House = {
  id: "lahti", name: "Lahti", address: "Vapaudenkatu 28", postal: "15140", city: "Lahti", phone: "+358449878122", email: "info@ravintolababylonlahti.fi", lunch: false,
  hours: [["09:30", "21:30"], ["09:30", "21:30"], ["09:30", "21:30"], ["09:30", "21:30"], ["09:30", "04:30"], ["09:30", "04:30"], ["09:30", "21:45"]],
};
export const TAMPERE: House = { id: "tampere", name: "Tampere", address: "Lähdevainiontie 1", postal: "33480", city: "Ylöjärvi", phone: "+358413195053", email: "tampere@ravintolababylon.fi", lunch: true, hours: week("10:30", "18:45") };
export const KOUVOLA: House = { id: "kouvola", name: "Kouvola", address: "Tervasharjunkatu 1", postal: "45720", city: "Kouvola", phone: "+358449878122", email: "kouvola@ravintolababylon.fi", lunch: true, hours: week("10:00", "19:00") };
export const HOUSES: readonly House[] = [LAHTI, TAMPERE, KOUVOLA];

/** Online ordering exists only for Lahti and lives on its own site. */
export const ORDER_URL = "https://ravintolababylonlahti.fi";
export const DELIVERY: readonly (readonly [distance: string, price: string])[] = [["0–4 km", "0 €"], ["4–5 km", "3 €"], ["5–6 km", "4 €"], ["6–8 km", "8 €"], ["8–10 km", "9,99 €"]];
export const EMAIL = "info@ravintolababylon.fi";
export const SOCIAL = [["Facebook", "https://www.facebook.com/ravintolababylon"], ["Instagram", "https://www.instagram.com/ravintolababylon"], ["TikTok", "https://www.tiktok.com/@ravintolababylon"]] as const;
