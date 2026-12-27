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

import {
  getVacantStripes,
  vacantColor,
  vacantStripeColor,
} from "@/components/colors";
import { VacantDot } from "@/components/icons/VacantDot";
import {
  updateParliamentInfo,
  useI18n,
  useSeatCounts,
} from "@/lib/zustandStore";
import { getDeclaredTotal, maxSeats, parseSeats } from "@/utils/seatCounts";

// Not a button like a party, since vacant seats cannot join a coalition
export default function VacantSeatsCard({
  isEditMode = false,
}: {
  isEditMode?: boolean;
}) {
  const { filled, vacant } = useSeatCounts();
  const { i } = useI18n();

  return (
    <div
      className={`relative flex w-full gap-2 rounded-2xl bg-white p-2.5 shadow-lg transition-colors duration-300 dark:bg-zinc-900 ${
        isEditMode ? "h-full flex-col items-start" : "items-center"
      }`}
    >
      {/* An SVG border, so the dashes stay even around the corners */}
      <svg
        className="pointer-events-none absolute inset-px size-[calc(100%-2px)] overflow-visible"
        fill="none"
        strokeWidth={2}
        aria-hidden="true"
      >
        <rect width="100%" height="100%" rx={15} stroke={vacantColor} />
        <rect
          width="100%"
          height="100%"
          rx={15}
          stroke={vacantStripeColor}
          strokeDasharray="3 5"
        />
      </svg>
      {isEditMode ? (
        <div
          className="h-6 w-full shrink-0 rounded-full"
          style={{ background: getVacantStripes() }}
        ></div>
      ) : (
        <VacantDot className="size-4" />
      )}
      <span className={isEditMode ? "w-full" : "truncate"}>
        {i("header.vacant")}
      </span>
      {isEditMode ? (
        <input
          name="vacantSeats"
          type="number"
          inputMode="numeric"
          aria-label={i("header.vacant")}
          className="w-full border-b border-zinc-200 bg-transparent font-semibold outline-hidden dark:border-zinc-700"
          min={0}
          max={maxSeats}
          value={vacant.toString()}
          onChange={(e) => {
            const newVacant = parseSeats(e.target.value);
            updateParliamentInfo({
              total_seats: getDeclaredTotal(filled + newVacant, filled),
            });
          }}
        />
      ) : (
        <span className="font-semibold text-nowrap">{vacant}</span>
      )}
    </div>
  );
}
