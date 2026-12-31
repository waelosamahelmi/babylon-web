import { describe, expect, it } from "vitest";
import { KOUVOLA, LAHTI } from "../src/data/places";
import { phone } from "../src/lib/format";
import { openState } from "../src/lib/hours";
import { adminWeek, isoWeek, mondayOf } from "../src/lib/week";

const helsinki = (iso: string) => new Date(`${iso}+02:00`);

describe("opening hours", () => {
  it("is open during the day", () => expect(openState(LAHTI.hours, helsinki("2026-12-30T12:00"))).toMatchObject({ open: true, until: "21:30" }));
  it("stays open past midnight on a Friday night", () => expect(openState(LAHTI.hours, helsinki("2027-01-02T03:00"))).toMatchObject({ open: true, until: "04:30" }));
  it("closes after the night shift", () => expect(openState(LAHTI.hours, helsinki("2027-01-02T05:00"))).toMatchObject({ open: false, next: { day: 5, at: "09:30" } }));
  it("skips a closed Sunday", () => expect(openState(KOUVOLA.hours, helsinki("2027-01-03T12:00"))).toMatchObject({ open: false, next: { day: 0, at: "10:00" } }));
});

describe("weeks", () => {
  it("knows ISO week 53 of 2026", () => expect(isoWeek(new Date(2026, 11, 31))).toEqual({ week: 53, year: 2026 }));
  it("gives 1 January 2027 to the old year", () => expect(isoWeek(new Date(2027, 0, 1))).toEqual({ week: 53, year: 2026 }));
  it("starts 2027 on 4 January", () => expect(isoWeek(new Date(2027, 0, 4))).toEqual({ week: 1, year: 2027 }));
  it("matches the admin app's own numbering", () => expect(adminWeek(mondayOf(new Date(2027, 0, 6)))).toEqual({ week: 2, year: 2027 }));
});

it("formats Finnish mobile numbers", () => expect(phone("+358449878122")).toBe("044 987 8122"));
