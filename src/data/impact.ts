// No invented totals. Every figure is null until it is confirmed and audited.
// TODO_REAL_DATA: fill these in only with confirmed numbers.

export type ImpactStat = { id: string; label: string; value: number | null; unit?: string };

export const impactStats: ImpactStat[] = [
  { id: "raised", label: "Set aside for welfare", value: null, unit: "GBP" }, // TODO_REAL_DATA
  { id: "orders", label: "Orders contributing", value: null }, // TODO_REAL_DATA
  { id: "dogs", label: "Dogs helped through partners", value: null }, // TODO_REAL_DATA
];

export type Partner = { id: string; name: string | null; focus: string | null; url: string | null };

// TODO_REAL_DATA: confirmed welfare partners (name, what they do, link)
export const partners: Partner[] = [
  { id: "p1", name: null, focus: null, url: null },
  { id: "p2", name: null, focus: null, url: null },
  { id: "p3", name: null, focus: null, url: null },
];

export const impactUpdatedLabel = "Figures appear here once confirmed."; // TODO_REAL_DATA: "Last updated" date
