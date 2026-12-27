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
  useParties,
  useSeatCounts,
  useSelectedParliament,
  useSelectedParties,
} from "@/lib/zustandStore";
import {
  AllocationMethod,
  allocateSeats,
  allocationMethods,
  applyThreshold,
  getDefaultTotalVotes,
  Threshold,
} from "@/utils/allocateSeats";
import { CalculatorIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import { maxSeats, parseSeats } from "@/utils/seatCounts";
import { useState } from "react";

export default function SeatAllocationEditor({
  totalDraft,
  setTotalDraft,
}: {
  totalDraft: string | null;
  setTotalDraft: (value: string | null) => void;
}) {
  const { parties, setParties } = useParties();
  const { selectedParties, setSelectedParties } = useSelectedParties();
  const { selectedParliament } = useSelectedParliament();
  const { customInfo } = useCustomInfo();
  const { total: currentTotal, filled } = useSeatCounts();
  const { i } = useI18n();
  // Starts collapsed, so it does not push the parties down while editing
  const [isOpen, setIsOpen] = useState(false);
  const [method, setMethod] = useState<AllocationMethod>("dHondt");
  const [threshold, setThreshold] = useState("");
  const [totalVotes, setTotalVotes] = useState("");

  const votes = parties.map((party) => party.votes ?? 0);
  const defaultTotalVotes = getDefaultTotalVotes(votes);

  // The typed total can be below the filled seats, which are recalculated
  const seatCount = parseSeats(totalDraft ?? "") || currentTotal;
  // Empty fields mean no threshold and the default total votes
  const thresholdPercent = threshold ? Number(threshold) : 0;
  const voteCount = totalVotes ? Number(totalVotes) : defaultTotalVotes;
  const electoralThreshold: Threshold = {
    percent: thresholdPercent,
    totalVotes: voteCount,
    isExempt: parties.map((party) => party.isThresholdExempt === true),
  };
  const canAllocate =
    seatCount > 0 &&
    seatCount <= maxSeats &&
    thresholdPercent >= 0 &&
    thresholdPercent <= 100 &&
    voteCount > 0 &&
    applyThreshold(votes, electoralThreshold).some((count) => count > 0);

  const allocate = () => {
    const seats = allocateSeats(votes, seatCount, method, electoralThreshold);
    const newParties = parties.map((party, index) => ({
      ...party,
      seats: seats[index],
    }));

    // The calculated number of seats becomes the new total
    const { total_seats } = selectedParliament ?? customInfo;
    if (total_seats !== undefined && seatCount !== total_seats) {
      updateParliamentInfo({ total_seats: seatCount });
    }

    setTotalDraft(null);
    setParties(newParties);
    setSelectedParties(
      selectedParties.map(
        (selected) => newParties.find((p) => p.id === selected.id) ?? selected,
      ),
    );
  };

  return (
    <div className="mb-4 flex flex-col gap-2 rounded-2xl border-2 border-zinc-200 bg-white p-2 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-2 text-start"
        type="button"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-semibold opacity-75">
          {i("allocation.title")}
        </span>
        <ChevronDownIcon
          className={`size-5 shrink-0 opacity-75 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <>
          <div className="flex flex-wrap gap-4">
            <label className="flex min-w-36 flex-1 flex-col gap-1">
              <span className="text-xs opacity-75">
                {i("allocation.method")}
              </span>
              <select
                name="allocationMethod"
                className="w-full border-b border-zinc-200 bg-transparent outline-hidden dark:border-zinc-700 dark:scheme-dark"
                value={method}
                onChange={(e) => setMethod(e.target.value as AllocationMethod)}
              >
                {allocationMethods.map((id) => (
                  <option key={id} value={id}>
                    {i(`allocation.${id}`)}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex min-w-36 flex-1 flex-col gap-1">
              <span className="text-xs opacity-75">
                {i("allocation.threshold")}
              </span>
              <span className="flex items-center gap-1 tabular-nums">
                <input
                  name="electoralThreshold"
                  type="number"
                  inputMode="decimal"
                  placeholder="0"
                  className="w-full border-b border-zinc-200 bg-transparent outline-hidden dark:border-zinc-700"
                  min={0}
                  max={100}
                  step="any"
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                />
                <span className="opacity-75">%</span>
              </span>
            </label>
            <label className="flex min-w-36 flex-1 flex-col gap-1">
              <span className="text-xs opacity-75">
                {i("allocation.totalVotes")}
              </span>
              <input
                name="totalVotes"
                type="number"
                inputMode="decimal"
                placeholder={defaultTotalVotes.toString()}
                className="w-full border-b border-zinc-200 bg-transparent outline-hidden dark:border-zinc-700"
                min={0}
                step="any"
                value={totalVotes}
                onChange={(e) => setTotalVotes(e.target.value)}
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs opacity-75">{i("allocation.hint")}</p>
            <button
              onClick={allocate}
              disabled={!canAllocate}
              className="rounded-full border-2 border-transparent bg-zinc-200 px-3 py-1 text-nowrap transition-colors hover:bg-zinc-700 hover:text-white disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-700 dark:hover:bg-zinc-200 dark:hover:text-zinc-950"
              type="button"
            >
              <span className="flex items-center justify-center gap-1">
                <CalculatorIcon className="size-5 shrink-0" />
                {i(
                  filled > 0
                    ? "allocation.recalculate"
                    : "allocation.calculate",
                )}{" "}
                ({seatCount})
              </span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
