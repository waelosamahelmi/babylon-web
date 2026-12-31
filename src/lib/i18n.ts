export const LANGS = ["fi", "en", "ar"] as const;
export type Lang = (typeof LANGS)[number];

/** Every visible string carries its three languages side by side, so none can be forgotten. */
export type Text = readonly [fi: string, en: string, ar: string];

export const LANG_NAMES: Record<Lang, string> = { fi: "Suomi", en: "English", ar: "العربية" };

export const PAGES = {
  home: ["", "", ""],
  menu: ["menu", "menu", "menu"],
  products: ["tuotteet", "products", "products"],
  lunch: ["lounas", "lunch", "lunch"],
  points: ["ruokapisteet", "food-points", "food-points"],
  catering: ["juhlat", "catering", "catering"],
  houses: ["ravintolat", "restaurants", "restaurants"],
  about: ["meista", "about", "about"],
  privacy: ["tietosuoja", "privacy", "privacy"],
} as const satisfies Record<string, Text>;
export type Page = keyof typeof PAGES;

export const pick = (lang: Lang, text: Text): string => text[LANGS.indexOf(lang)] ?? text[0];

/** t`...`-style helper bound to one language */
export const useText = (lang: Lang) => (fi: string, en: string, ar: string): string => pick(lang, [fi, en, ar]);

export function pathOf(lang: Lang, page: Page): string {
  const parts = [lang === "fi" ? "" : lang, pick(lang, PAGES[page])].filter(Boolean);
  return `/${parts.map((p) => `${p}/`).join("")}`;
}

export const dirOf = (lang: Lang): "ltr" | "rtl" => (lang === "ar" ? "rtl" : "ltr");
