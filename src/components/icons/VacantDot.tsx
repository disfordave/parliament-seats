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

import { vacantColor, vacantStripeColor } from "@/components/colors";

// An SVG, since the CSS stripes look jagged at this size. The ring keeps the
// dot visible in dark mode
export function VacantDot({ className }: { className: string }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 16 16"
      stroke={vacantStripeColor}
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <circle cx={8} cy={8} r={7.25} fill={vacantColor} />
      <path d="M1.1 9.2 9.2 1.1M3 13 13 3M6.8 14.9 14.9 6.8" />
    </svg>
  );
}
