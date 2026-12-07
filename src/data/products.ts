// TODO_REAL_DATA: every product below is a SAMPLE. Replace names, prices, pack sizes,
// ingredient panels, nutrition analysis, images and stock with real data before launch.

export type CategoryId = "food" | "treats" | "care" | "gear";

export type Category = {
  id: CategoryId;
  label: string;
  blurb: string;
};

export const categories: Category[] = [
  { id: "food", label: "Food", blurb: "Complete daily meals, dry and wet." },
  { id: "treats", label: "Treats", blurb: "For training, chewing and calm moments." },
  { id: "care", label: "Care", blurb: "Everyday grooming essentials." },
  { id: "gear", label: "Gear", blurb: "Walk-ready kit built to last." },
];

export type Product = {
  slug: string;
  name: string;
  blurb: string;
  /** Sample GBP price in pence-free pounds */
  price: number;
  /** TODO_REAL_DATA: real pack size */
  unit: string;
  category: CategoryId;
  art: "bag" | "tin" | "treat" | "kit" | "lead";
  details: string[];
  /** TODO_REAL_DATA: full ingredient panel + analytical constituents */
  ingredients: string;
};

const INGREDIENTS_TODO = "Ingredient panel and analytical constituents will be published at launch."; // TODO_REAL_DATA: ingredient panel

export const products: Product[] = [
  {
    slug: "everyday-chicken-rice-dry",
    name: "Everyday Chicken & Rice (Dry)",
    blurb: "Complete daily nutrition, gentle on tummies.",
    price: 32,
    unit: "10kg",
    category: "food",
    art: "bag",
    details: ["Formulated as a complete daily meal", "For adult dogs", "Dry food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "grain-free-lamb-dry",
    name: "Grain-Free Lamb (Dry)",
    blurb: "For sensitive dogs; single-protein.",
    price: 38,
    unit: "10kg",
    category: "food",
    art: "bag",
    details: ["Single animal protein", "Grain-free recipe", "Dry food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "puppy-growth-formula",
    name: "Puppy Growth Formula",
    blurb: "Higher protein for the early months.",
    price: 34,
    unit: "10kg",
    category: "food",
    art: "bag",
    details: ["Made for growing puppies", "Higher protein than our adult recipes", "Dry food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "senior-light-formula",
    name: "Senior Light Formula",
    blurb: "Lower fat, joint support for older dogs.",
    price: 35,
    unit: "10kg",
    category: "food",
    art: "bag",
    details: ["Made for older dogs", "Lower fat than our adult recipes", "Dry food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "salmon-sweet-potato-wet",
    name: "Salmon & Sweet Potato (Wet)",
    blurb: "Omega-rich, for coat and skin.",
    price: 18,
    unit: "12-pack",
    category: "food",
    art: "tin",
    details: ["Omega-rich recipe", "Can be fed alone or as a topper", "Wet food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "training-treats-chicken",
    name: "Training Treats — Chicken",
    blurb: "Tiny, low-cal, for reward-based training.",
    price: 6,
    unit: "per pouch",
    category: "treats",
    art: "treat",
    details: ["Tiny pieces for repeat rewards", "Low-calorie treat", "Chicken flavour"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "dental-chew-sticks",
    name: "Dental Chew Sticks",
    blurb: "Daily chew for cleaner teeth.",
    price: 8,
    unit: "per pack",
    category: "treats",
    art: "treat",
    details: ["A daily chew", "Supervise chewing", "Not a replacement for vet dental care"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "calming-treats",
    name: "Calming Treats",
    blurb: "With chamomile; for fireworks and travel.",
    price: 10,
    unit: "per pack",
    category: "treats",
    art: "treat",
    details: ["Made with chamomile", "A comforting treat for noisy or travel days", "Talk to your vet about anxious dogs"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "grooming-kit-everyday",
    name: "Grooming Kit — Everyday",
    blurb: "Brush, shampoo bar, nail file.",
    price: 24,
    unit: "kit",
    category: "care",
    art: "kit",
    details: ["Brush", "Shampoo bar", "Nail file"],
    ingredients: "Shampoo bar ingredient list to be confirmed at launch.", // TODO_REAL_DATA: shampoo bar INCI list
  },
  {
    slug: "walk-set-lead-collar",
    name: "Walk Set — Lead & Collar",
    blurb: "Recycled webbing, solid hardware.",
    price: 28,
    unit: "set",
    category: "gear",
    art: "lead",
    details: ["Recycled webbing", "Solid hardware", "Lead and collar set"],
    ingredients: "Materials and size guide to be confirmed at launch.", // TODO_REAL_DATA: materials + size chart
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productsInCategory = (id: CategoryId) => products.filter((p) => p.category === id);
export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? id;
export const formatPrice = (n: number) => `£${n}`;
