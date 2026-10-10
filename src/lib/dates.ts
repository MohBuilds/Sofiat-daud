// Roles carry machine-readable months ("2025-02"); every displayed period is derived from them,
// so a date can never disagree with the timeline or with itself.

const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = LONG.map(month => month.slice(0, 3));

function parse(value: string) {
  const [year, month] = value.split("-").map(Number);
  return { year, month };
}

/** A running month number, for placing a role on the timeline. */
export function monthIndex(value: string): number {
  const { year, month } = parse(value);
  return year * 12 + (month - 1);
}

function describe(start: string, end: string | undefined, names: string[]) {
  const s = parse(start);
  if (!end) return `${names[s.month - 1]} ${s.year} – present`;
  const e = parse(end);
  return s.year === e.year
    ? `${names[s.month - 1]} – ${names[e.month - 1]} ${e.year}`
    : `${names[s.month - 1]} ${s.year} – ${names[e.month - 1]} ${e.year}`;
}

/** "February – September 2025", "September 2024 – June 2025", "February 2026 – present". */
export const formatPeriod = (start: string, end?: string) => describe(start, end, LONG);

/** The same with short month names, for tight places: "Feb – Sep 2025". */
export const formatPeriodShort = (start: string, end?: string) => describe(start, end, SHORT);

export const shortMonthYear = (index: number) => `${SHORT[index % 12]} ${Math.floor(index / 12)}`;
