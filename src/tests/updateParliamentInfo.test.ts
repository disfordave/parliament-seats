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
import { parliaments } from "@/data/parliaments";
import {
  updateParliamentInfo,
  useCustomInfo,
  useSelectedParliament,
} from "@/lib/zustandStore";

test("editing the total turns a sample into custom data", () => {
  const turkey = parliaments.find(({ name }) => name === "Turkey")!;
  useSelectedParliament.getState().setSelectedParliament(turkey);
  updateParliamentInfo({ total_seats: 650 });

  expect(useSelectedParliament.getState().selectedParliament).toBeNull();
  expect(useCustomInfo.getState().customInfo).toEqual({
    name: "Turkey",
    updateDate: turkey.updateDate,
    total_seats: 650,
  });
  expect(turkey.total_seats).toBe(600);
});

test("other edits keep the total, and it can be removed", () => {
  updateParliamentInfo({ name: "Alphaland" });
  expect(useCustomInfo.getState().customInfo.total_seats).toBe(650);

  updateParliamentInfo({ total_seats: undefined });
  expect(useCustomInfo.getState().customInfo.total_seats).toBeUndefined();
});
