/*
    Parliament (parliament-seats) is a tool for visualizing and calculating
    the distribution of seats in a parliamentary system.

    Copyright (C) 2025 @disfordave

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as published
    by the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import { expect, test } from "vitest";
import {
  getVacantStripeColor,
  vacantFaintStripeColor,
  vacantStripeColor,
} from "@/components/colors";
import { parliaments } from "@/data/parliaments";
import { Party } from "@/types";
import { getMajority } from "@/utils/getMajority";
import {
  getDeclaredTotal,
  getSeatCounts,
  parseSeats,
} from "@/utils/seatCounts";

const party = (id: string, seats: number): Party => ({
  id,
  name: id,
  shortName: id,
  seats,
  colour: "#000000",
  position: 0,
});

test("the total is the filled seats unless it is declared", () => {
  const parties = [party("a", 60), party("b", 32)];
  expect(getSeatCounts(parties)).toEqual({ total: 92, filled: 92, vacant: 0 });
  expect(getSeatCounts(parties, 100)).toEqual({
    total: 100,
    filled: 92,
    vacant: 8,
  });
});

test("more filled seats than declared raise the total", () => {
  expect(getSeatCounts([party("a", 110)], 100)).toEqual({
    total: 110,
    filled: 110,
    vacant: 0,
  });
});

test("Turkish majorities count all 600 seats", () => {
  const turkey = parliaments.find(({ name }) => name === "Turkey")!;
  const { total } = getSeatCounts(turkey.parties, turkey.total_seats);
  const seatsNeeded = (numerator: number, denominator: number) =>
    getMajority(total, 0, false, { numerator, denominator }).seatsForMajority;

  expect(total).toBe(600);
  expect(seatsNeeded(1, 2)).toBe(301);
  expect(seatsNeeded(3, 5)).toBe(360);
  expect(seatsNeeded(2, 3)).toBe(400);
});

test("no sample has more filled seats than it declares", () => {
  for (const { parties, total_seats } of parliaments) {
    if (total_seats === undefined) continue;
    expect(getSeatCounts(parties).filled).toBeLessThanOrEqual(total_seats);
  }
});

test("a declared total is never below the filled seats", () => {
  expect(getDeclaredTotal(600, 591)).toBe(600);
  expect(getDeclaredTotal(591, 591)).toBeUndefined();
  expect(getDeclaredTotal(5, 591)).toBeUndefined();
});

test("seat fields only give whole seats", () => {
  expect(["600", "", "-5", "1.9", "1000000"].map(parseSeats)).toEqual([
    600, 0, 0, 1, 99999,
  ]);
});

test("stripes fade gradually as more seats are vacant", () => {
  expect(getVacantStripeColor(0, 0)).toBe(vacantStripeColor);
  expect(getVacantStripeColor(9, 600)).toBe(vacantStripeColor);
  expect(getVacantStripeColor(30, 600)).toBe(vacantStripeColor);
  expect(getVacantStripeColor(75, 600)).toBe("#64646a");
  expect(getVacantStripeColor(120, 600)).toBe(vacantFaintStripeColor);
  expect(getVacantStripeColor(600, 600)).toBe(vacantFaintStripeColor);
});
