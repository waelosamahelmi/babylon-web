import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import world from "world-atlas/countries-10m.json";
import { CITY_POS, FOOD_POINTS, HOUSES } from "@/data/places";

/** Southern Finland, drawn once at build time. No map service, no cookies. */
export const MAP = { width: 760, height: 620 };

const topology = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
const finland = feature(topology, topology.objects.countries).features.find((f) => f.properties.name === "Finland")!;
const projection = geoMercator().fitExtent([[40, 60], [MAP.width - 60, MAP.height - 70]], {
  type: "MultiPoint",
  coordinates: [[23.4, 61.75], [27.5, 60.15]],
}).clipExtent([[-20, -20], [MAP.width + 20, MAP.height + 20]]);

export const landPath = geoPath(projection)(finland) ?? "";

export interface Town { name: string; x: number; y: number; points: number; house: boolean }
const names = [...new Set([...FOOD_POINTS.map((p) => p.city), ...HOUSES.map((h) => h.city)])];
export const towns: Town[] = names.flatMap((name) => {
  const pos = CITY_POS[name];
  const xy = pos && projection([pos[1], pos[0]]);
  return xy ? [{ name, x: xy[0], y: xy[1], points: FOOD_POINTS.filter((p) => p.city === name).length, house: HOUSES.some((h) => h.city === name) }] : [];
});
