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
  /** Image path; real file is optional, gradient fallback otherwise */
  image: string;
  lifeStage: string;
  format: string;
  highlight: string;
  description: string;
  details: string[];
  /** TODO_REAL_DATA: full ingredient panel + analytical constituents */
  ingredients: string;
};

const INGREDIENTS_TODO = "Ingredient panel and analytical constituents will be published at launch."; // TODO_REAL_DATA: ingredient panel

export const products: Product[] = [
  {
    slug: "everyday-chicken-rice-dry",
    name: "Everyday Chicken & Rice (Dry)",
    blurb: "Complete daily nutrition for adult dogs.",
    price: 32,
    unit: "10kg",
    category: "food",
    image: "/images/product-everyday-chicken-rice-dry.jpg",
    lifeStage: "Adult",
    format: "Dry food",
    highlight: "Chicken and rice recipe",
    description:
      "A steady everyday recipe for adult dogs, formulated as a complete daily meal. Simple to feed, and a sensible place to start if you are not sure which food to choose.",
    details: ["Formulated as a complete daily meal", "For adult dogs", "Dry food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "grain-free-lamb-dry",
    name: "Grain-Free Lamb (Dry)",
    blurb: "A simple single-protein recipe for sensitive dogs.",
    price: 38,
    unit: "10kg",
    category: "food",
    image: "/images/product-grain-free-lamb-dry.jpg",
    lifeStage: "Adult",
    format: "Dry food",
    highlight: "Single protein, grain-free",
    description:
      "A single-protein, grain-free recipe built around lamb, for dogs who do better on a simpler bowl. If your dog has a known allergy, please check with your vet first.",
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
    image: "/images/product-puppy-growth-formula.jpg",
    lifeStage: "Puppy",
    format: "Dry food",
    highlight: "Made for growing puppies",
    description:
      "Made for puppies in their early months, with higher protein than our adult recipes. Small kibble, steady energy, and a clear feeding guide on the pack.",
    details: ["Made for growing puppies", "Higher protein than our adult recipes", "Dry food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "senior-light-formula",
    name: "Senior Light Formula",
    blurb: "Lower fat, made for older dogs.",
    price: 35,
    unit: "10kg",
    category: "food",
    image: "/images/product-senior-light-formula.jpg",
    lifeStage: "Senior",
    format: "Dry food",
    highlight: "Lower fat than our adult recipes",
    description:
      "A lighter recipe made for older dogs, with lower fat than our adult foods. Easy to move to gradually from an existing food.",
    details: ["Made for older dogs", "Lower fat than our adult recipes", "Dry food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "salmon-sweet-potato-wet",
    name: "Salmon & Sweet Potato (Wet)",
    blurb: "An omega-rich salmon recipe, fed alone or as a topper.",
    price: 18,
    unit: "12-pack",
    category: "food",
    image: "/images/product-salmon-sweet-potato-wet.jpg",
    lifeStage: "Adult",
    format: "Wet food",
    highlight: "Omega-rich salmon recipe",
    description:
      "A soft, savoury wet recipe with salmon and sweet potato. Feed it on its own or spoon a little over dry food for a tastier bowl.",
    details: ["Omega-rich recipe", "Can be fed alone or as a topper", "Wet food"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "training-treats-chicken",
    name: "Training Treats — Chicken",
    blurb: "Tiny, low-calorie rewards for training.",
    price: 6,
    unit: "per pouch",
    category: "treats",
    image: "/images/product-training-treats-chicken.jpg",
    lifeStage: "All ages",
    format: "Treat",
    highlight: "Tiny pieces for repeat rewards",
    description:
      "Tiny, low-calorie chicken pieces made for reward-based training, so you can say well done again and again without overfeeding.",
    details: ["Tiny pieces for repeat rewards", "Low-calorie treat", "Chicken flavour"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "dental-chew-sticks",
    name: "Dental Chew Sticks",
    blurb: "A daily chew for dogs who love to gnaw.",
    price: 8,
    unit: "per pack",
    category: "treats",
    image: "/images/product-dental-chew-sticks.jpg",
    lifeStage: "Adult",
    format: "Treat",
    highlight: "A daily chew",
    description:
      "A long-lasting daily chew for dogs who like to gnaw. Always supervise chewing, and remember it does not replace regular dental care from your vet.",
    details: ["A daily chew", "Supervise chewing", "Not a replacement for vet dental care"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "calming-treats",
    name: "Calming Treats",
    blurb: "A comforting chamomile treat for noisy or travel days.",
    price: 10,
    unit: "per pack",
    category: "treats",
    image: "/images/product-calming-treats.jpg",
    lifeStage: "Adult",
    format: "Treat",
    highlight: "Made with chamomile",
    description:
      "A comforting treat made with chamomile, handy to have on noisy evenings and long journeys. If your dog is often anxious, talk to your vet.",
    details: ["Made with chamomile", "A comforting treat for noisy or travel days", "Talk to your vet about anxious dogs"],
    ingredients: INGREDIENTS_TODO,
  },
  {
    slug: "grooming-kit-everyday",
    name: "Grooming Kit — Everyday",
    blurb: "Brush, shampoo bar and nail file in one kit.",
    price: 24,
    unit: "kit",
    category: "care",
    image: "/images/product-grooming-kit-everyday.jpg",
    lifeStage: "All ages",
    format: "Care kit",
    highlight: "Brush, shampoo bar, nail file",
    description:
      "Everything for a regular home groom in one kit: a brush, a shampoo bar and a nail file. A calm weekly routine keeps you both used to it.",
    details: ["Brush", "Shampoo bar", "Nail file"],
    ingredients: "Shampoo bar ingredient list to be confirmed at launch.", // TODO_REAL_DATA: shampoo bar INCI list
  },
  {
    slug: "walk-set-lead-collar",
    name: "Walk Set — Lead & Collar",
    blurb: "A matching lead and collar in recycled webbing.",
    price: 28,
    unit: "set",
    category: "gear",
    image: "/images/product-walk-set-lead-collar.jpg",
    lifeStage: "All ages",
    format: "Gear",
    highlight: "Recycled webbing, solid hardware",
    description:
      "A matching lead and collar in recycled webbing with solid hardware, made for everyday walks. Size guide published at launch.",
    details: ["Recycled webbing", "Solid hardware", "Lead and collar set"],
    ingredients: "Materials and size guide to be confirmed at launch.", // TODO_REAL_DATA: materials + size chart
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productsInCategory = (id: CategoryId) => products.filter((p) => p.category === id);
export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? id;
export const formatPrice = (n: number) => `£${n}`;

/** Featured picks for the home rail. */
export const featuredSlugs = [
  "everyday-chicken-rice-dry",
  "puppy-growth-formula",
  "salmon-sweet-potato-wet",
  "training-treats-chicken",
  "grooming-kit-everyday",
  "walk-set-lead-collar",
];
export const featuredProducts = () =>
  featuredSlugs.map((s) => products.find((p) => p.slug === s)).filter((p): p is Product => !!p);

export const relatedProducts = (p: Product, n = 4) => {
  const same = products.filter((x) => x.category === p.category && x.slug !== p.slug);
  const rest = products.filter((x) => x.category !== p.category);
  return [...same, ...rest].slice(0, n);
};
