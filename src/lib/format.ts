export const euro = (n: number): string => `${n.toFixed(2).replace(".", ",")} €`;

/** +358449878122 -> 044 987 8122 */
export const phone = (p: string): string => p.replace(/^\+358(\d{2})(\d{3})(\d+)$/, "0$1 $2 $3");

export const mapsUrl = (query: string): string => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
