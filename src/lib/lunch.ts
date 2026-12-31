import { adminWeek } from "./week";
import type { Lang } from "./i18n";

export interface LunchDish {
  id: number; branch_id: number; day_of_week: number; name: string; description: string | null; price: string | null;
  is_vegan?: boolean; is_gluten_free?: boolean; is_lactose_free?: boolean; is_milk_free?: boolean; is_hot?: boolean;
  [translated: string]: unknown;
}
export interface LunchBranch { id: number; name: string; phone: string }

const URL_ = import.meta.env["PUBLIC_SUPABASE_URL"] as string | undefined;
const KEY = import.meta.env["PUBLIC_SUPABASE_ANON_KEY"] as string | undefined;

async function rest<T>(query: string): Promise<T[]> {
  if (!URL_ || !KEY) throw new Error("Lunch service is not configured");
  const res = await fetch(`${URL_}/rest/v1/${query}`, { headers: { apikey: KEY, authorization: `Bearer ${KEY}` }, signal: AbortSignal.timeout(9000) });
  if (!res.ok) throw new Error(`Lunch service answered ${res.status}`);
  return (await res.json()) as T[];
}

export const fetchBranches = () => rest<LunchBranch>("branches?select=id,name,phone&is_active=eq.true&order=display_order");

export function fetchLunch(monday: Date): Promise<LunchDish[]> {
  const { week, year } = adminWeek(monday);
  return rest<LunchDish>(`lounas_menus?select=*&week_number=eq.${week}&year=eq.${year}&is_active=eq.true&order=day_of_week,display_order`);
}

export function translated(dish: LunchDish, key: "name" | "description", lang: Lang): string {
  const own = lang === "fi" ? undefined : dish[`${key}_${lang}`];
  return (typeof own === "string" && own) || dish[key] || "";
}
