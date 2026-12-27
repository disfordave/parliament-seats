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

import { Party } from "@/types";

export function sumSeats(parties: Party[]) {
  return parties.reduce((acc, party) => acc + party.seats, 0);
}

// The total is never below the filled seats, even if fewer are declared
export function getSeatCounts(
  parties: Party[],
  declaredTotal?: number,
): { total: number; filled: number; vacant: number } {
  const filled = sumSeats(parties);
  const total = Math.max(filled, declaredTotal ?? 0);
  return { total, filled, vacant: total - filled };
}

export const maxSeats = 99999;

// Reads a number field as whole seats, or 0 when it is empty
export function parseSeats(value: string) {
  return Math.min(Math.max(parseInt(value) || 0, 0), maxSeats);
}

// Without vacant seats, no total is stored, so it follows the parties' seats
export function getDeclaredTotal(total: number, filled: number) {
  return total > filled ? total : undefined;
}
