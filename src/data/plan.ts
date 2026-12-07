import { products, type Product } from "./products";

export type Size = "S" | "M" | "L" | "XL";
export type Age = "puppy" | "adult" | "senior";
export type Activity = "low" | "medium" | "high";
export type Rhythm = 2 | 4 | 6;

export const sizeOptions: { id: Size; label: string; hint: string }[] = [
  { id: "S", label: "Small", hint: "Roughly under 10kg" },
  { id: "M", label: "Medium", hint: "Roughly 10 to 25kg" },
  { id: "L", label: "Large", hint: "Roughly 25 to 40kg" },
  { id: "XL", label: "Extra large", hint: "Roughly over 40kg" },
];
export const ageOptions: { id: Age; label: string; hint: string }[] = [
  { id: "puppy", label: "Puppy", hint: "Still growing" },
  { id: "adult", label: "Adult", hint: "Fully grown" },
  { id: "senior", label: "Senior", hint: "Slowing down" },
];
export const activityOptions: { id: Activity; label: string; hint: string }[] = [
  { id: "low", label: "Low", hint: "Relaxed, short walks" },
  { id: "medium", label: "Medium", hint: "Daily walks and play" },
  { id: "high", label: "High", hint: "Runs, work or sport" },
];

export type PlanInput = { size: Size; age: Age; activity: Activity; sensitive: boolean };

export type PlanResult = {
  food: Product;
  pack: string;
  rhythm: Rhythm;
  notes: string[];
};

const bySlug = (slug: string) => {
  const p = products.find((x) => x.slug === slug);
  if (!p) throw new Error(`plan: unknown product ${slug}`);
  return p;
};

/**
 * TODO_REAL_DATA: this is placeholder logic to show the flow only.
 * Replace with the real feeding calculator (kcal, pack sizes, delivery
 * rhythm) once nutrition data is signed off. Do not present as veterinary advice.
 */
export function buildPlan(input: PlanInput): PlanResult {
  const notes: string[] = [];
  let food: Product;

  if (input.sensitive) {
    food = bySlug("grain-free-lamb-dry");
    notes.push("Single-protein and grain-free, for dogs with sensitivities. Please check with your vet.");
  } else if (input.age === "puppy") {
    food = bySlug("puppy-growth-formula");
    notes.push("Higher protein for the early months.");
  } else if (input.age === "senior") {
    food = bySlug("senior-light-formula");
    notes.push("Lower fat, made for older dogs.");
  } else {
    food = bySlug("everyday-chicken-rice-dry");
    notes.push("A steady everyday recipe, gentle on tummies.");
  }

  const sizeScore = { S: 0, M: 1, L: 2, XL: 3 }[input.size];
  const actScore = { low: 0, medium: 1, high: 2 }[input.activity];
  const load = sizeScore + actScore; // 0..5
  const rhythm: Rhythm = load >= 4 ? 2 : load >= 2 ? 4 : 6;

  notes.push("Amounts on pack are a starting point. Adjust to your dog's body condition and ask your vet if unsure.");

  return { food, pack: `${food.unit} bag`, rhythm, notes };
}
