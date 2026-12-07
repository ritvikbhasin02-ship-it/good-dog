export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readMins: number;
  tag: string;
  cover: string;
  coverAlt: string;
  body: { h?: string; p: string }[];
};

// TODO_REAL_DATA: have a vet or canine nutritionist review these posts before launch.
export const posts: JournalPost[] = [
  {
    slug: "how-much-should-my-dog-actually-eat",
    title: "How much should my dog actually eat?",
    excerpt: "A calm, general guide to portions: start with the pack, then watch your dog.",
    date: "2026-12-01",
    readMins: 2,
    tag: "Feeding",
    cover: "/images/journal-1.jpg",
    coverAlt: "A dog waiting patiently beside its food bowl",
    body: [
      {
        p: "There is no single right number for every dog. Two dogs of the same weight can need quite different amounts, because age, activity, breed and even the weather change how much energy they use.",
      },
      {
        h: "Start with the feeding guide",
        p: "Every complete food comes with a feeding guide based on your dog's weight. Treat it as a starting point rather than a rule. Split the daily amount into two meals for most adult dogs, and into more for young puppies.",
      },
      {
        h: "Then watch your dog, not the scoop",
        p: "Body condition tells you more than any chart. You should be able to feel the ribs under a light covering, and see a gentle waist from above. If the ribs are hard to feel, trim the portion a little. If they are very easy to see, offer a little more.",
      },
      {
        h: "Count treats and chews",
        p: "Treats add up quickly, especially in training sessions. Small, low-calorie rewards help, and it is fine to take a few bites out of the main meal to balance them.",
      },
      {
        h: "When to ask your vet",
        p: "If your dog is losing or gaining weight, has a health condition, or is pregnant or very old, ask your vet for a plan. This article is general information, not veterinary advice.",
      },
    ],
  },
  {
    slug: "reading-a-dog-food-label",
    title: "Reading a dog-food label",
    excerpt: "What to look for on the back of the bag, in plain language.",
    date: "2026-12-03",
    readMins: 2,
    tag: "Labels",
    cover: "/images/journal-2.jpg",
    coverAlt: "An owner reading the label on a bag of dog food",
    body: [
      {
        p: "Dog-food labels can feel like a puzzle. A few simple habits make them much easier to read, whichever brand you choose.",
      },
      {
        h: "Look for a completeness statement",
        p: "A complete food says it is formulated to meet the daily needs of a dog at a stated life stage, such as puppy, adult or senior. Foods labelled as complementary are meant to be fed alongside something else.",
      },
      {
        h: "Read the ingredient list in order",
        p: "Ingredients are listed by weight, heaviest first. Clear naming is a good sign: a named meat is more informative than a vague term. We believe in clear ingredients and no mystery meat, and we will publish full panels for every recipe.",
      },
      {
        h: "Check the analysis",
        p: "The analytical constituents show protein, fat, fibre and ash. Compare foods using the same moisture basis, because wet and dry foods are not directly comparable on the pack figures.",
      },
      {
        h: "Match it to your dog",
        p: "The best label is the one that suits your dog's age, size and sensitivities. If your dog has allergies, look for single-protein recipes and talk to your vet.",
      },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
