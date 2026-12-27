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
  updateParliamentInfo,
  useCustomInfo,
  useI18n,
  useSeatCounts,
  useSelectedParliament,
} from "@/lib/zustandStore";
import { getParliamentName } from "@/utils/parliamentTitle";
import { getDeclaredTotal, maxSeats, parseSeats } from "@/utils/seatCounts";
import { AnimatePresence, motion } from "motion/react";

export default function ParliamentInfoEditor({
  totalDraft,
  setTotalDraft,
}: {
  totalDraft: string | null;
  setTotalDraft: (value: string | null) => void;
}) {
  const { selectedParliament } = useSelectedParliament();
  const { customInfo } = useCustomInfo();
  const { i, locale } = useI18n();
  const { total, filled } = useSeatCounts();
  const draftTotal = parseSeats(totalDraft ?? "");
  const { updateDate } = selectedParliament ?? customInfo;
  const name = selectedParliament
    ? getParliamentName(selectedParliament, locale)
    : customInfo.name;

  return (
    <div className="mb-4 rounded-2xl border-2 border-zinc-200 bg-white p-2 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex flex-wrap gap-4">
        <label className="flex min-w-48 flex-1 flex-col gap-1">
          <span className="text-xs opacity-75">{i("body.parliamentName")}</span>
          <input
            name="parliamentName"
            type="text"
            placeholder={i("header.custom")}
            className="w-full border-b border-zinc-200 bg-transparent outline-hidden dark:border-zinc-700"
            value={name}
            onChange={(e) => updateParliamentInfo({ name: e.target.value })}
          />
        </label>
        <label className="flex min-w-28 flex-1 flex-col gap-1">
          <span className="text-xs opacity-75">
            {i("allocation.totalSeats")}
          </span>
          <input
            name="parliamentTotalSeats"
            type="number"
            inputMode="numeric"
            className="w-full border-b border-zinc-200 bg-transparent outline-hidden dark:border-zinc-700"
            min={1}
            max={maxSeats}
            value={totalDraft ?? total.toString()}
            onChange={(e) => {
              const newTotal = parseSeats(e.target.value);
              // Too low, or not fully typed yet, like the "6" of "600"
              if (newTotal < filled || !e.target.value) {
                setTotalDraft(e.target.value);
                return;
              }
              setTotalDraft(null);
              updateParliamentInfo({
                total_seats: getDeclaredTotal(newTotal, filled),
              });
            }}
            // An empty field goes back to the last total
            onBlur={() => {
              if (!draftTotal) setTotalDraft(null);
            }}
          />
        </label>
        <label className="flex min-w-48 flex-1 flex-col gap-1">
          <span className="text-xs opacity-75">{i("body.dataUpdatedAt")}</span>
          <input
            name="updateDate"
            type="date"
            className="w-full border-b border-zinc-200 bg-transparent outline-hidden dark:border-zinc-700 dark:scheme-dark"
            value={updateDate}
            onChange={(e) =>
              updateParliamentInfo({ updateDate: e.target.value })
            }
          />
        </label>
      </div>
      <AnimatePresence>
        {draftTotal > 0 && (
          <motion.div
            className="overflow-hidden"
            role="status"
            initial={{ opacity: 0, height: 0 }}
            // The delay leaves time to finish typing
            animate={{
              opacity: 1,
              height: "auto",
              transition: { duration: 0.3, delay: 0.8 },
            }}
            exit={{ opacity: 0, height: 0, transition: { duration: 0.2 } }}
          >
            <p className="pt-2 text-xs text-amber-700 dark:text-amber-400">
              {i("allocation.totalTooLow")
                .replace("{filled}", filled.toString())
                .replace("{total}", draftTotal.toString())
                .replace("{title}", i("allocation.title"))}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
