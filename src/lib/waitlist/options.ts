// Shared by the browser forms, the server checks and the admin dashboard, so
// the survey choices are written down once. Values are short stable codes; the
// labels are what visitors see. Changing a label is safe; changing a value
// splits old and new answers in the dashboard.

export type Choice = { value: string; label: string };

export const PRODUCT_CATEGORIES: Choice[] = [
  { value: "loose-dried-herbs", label: "Loose dried herbs" },
  { value: "tea-blends", label: "Herbal tea blends" },
  { value: "botanical-powders", label: "Botanical powders" },
  { value: "wellness-kits", label: "Herbal wellness kits" },
  { value: "apothecary-supplies", label: "Home apothecary supplies" },
  { value: "specialty-botanicals", label: "Specialty and hard-to-find botanicals" },
  { value: "organic-products", label: "Organic herbal products" },
  { value: "other", label: "Other" },
];

export const BOTANICALS: Choice[] = [
  { value: "chamomile", label: "Chamomile" },
  { value: "lavender", label: "Lavender" },
  { value: "hibiscus", label: "Hibiscus" },
  { value: "elderberry", label: "Elderberry" },
  { value: "moringa", label: "Moringa" },
  { value: "peppermint", label: "Peppermint" },
  { value: "ginger", label: "Ginger" },
  { value: "turmeric", label: "Turmeric" },
  { value: "ashwagandha", label: "Ashwagandha" },
  { value: "dandelion", label: "Dandelion" },
  { value: "nettle-leaf", label: "Nettle leaf" },
  { value: "lemon-balm", label: "Lemon balm" },
  { value: "other", label: "Other" },
];

export const PURCHASE_FREQUENCIES: Choice[] = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "every-few-months", label: "Every few months" },
  { value: "occasionally", label: "Occasionally" },
  { value: "new", label: "I am new to herbal products" },
];

export const PRIORITIES: Choice[] = [
  { value: "quality-purity", label: "Product quality and purity" },
  { value: "affordable", label: "Affordable pricing" },
  { value: "organic", label: "Organic sourcing" },
  { value: "country-of-origin", label: "Transparent country of origin" },
  { value: "lab-testing", label: "Third-party laboratory testing" },
  { value: "research-education", label: "Scientific research and educational information" },
  { value: "sustainable-packaging", label: "Sustainable packaging" },
  { value: "online-ordering", label: "Convenient online ordering" },
  { value: "selection", label: "Wide product selection" },
];
export const MAX_PRIORITIES = 3;

export const PRICE_RANGES: Choice[] = [
  { value: "under-5", label: "Under $5" },
  { value: "5-8", label: "$5–$8" },
  { value: "9-12", label: "$9–$12" },
  { value: "13-16", label: "$13–$16" },
  { value: "over-16", label: "More than $16 for specialty botanicals" },
  { value: "depends", label: "It depends on the herb" },
];

export const CHANNELS: Choice[] = [
  { value: "amazon", label: "Amazon" },
  { value: "health-food-stores", label: "Local health food stores" },
  { value: "online-herbal-retailers", label: "Online herbal retailers" },
  { value: "farmers-markets", label: "Farmers markets" },
  { value: "independent-herbalists", label: "Independent herbalists" },
  { value: "grocery-stores", label: "Grocery stores" },
  { value: "grow-my-own", label: "I grow my own herbs" },
  { value: "none", label: "I do not currently purchase herbs" },
  { value: "other", label: "Other" },
];

/** Longest write-in answer accepted for any "Other" box. */
export const MAX_WRITE_IN = 200;

// Where a sign-up came from. Anything else is stored as "other".
export const SIGNUP_SOURCES = [
  "homepage",
  "marketplace",
  "survey",
  "footer",
  "herbal-kitchen",
] as const;
export type SignupSource = (typeof SIGNUP_SOURCES)[number] | "other";

// The exact marketing consent wording people agree to. If it changes, bump
// the version so each subscriber's record shows which wording they saw.
export const MARKETING_CONSENT_TEXT =
  "I would also like to receive herbal education, recipes, product updates and special offers from Herbs Search.";
export const NEWSLETTER_CONSENT_TEXT =
  "By subscribing, you agree to receive emails from Herbs Search about botanical discoveries, herbal research, seasonal recipes, home apothecary inspiration and marketplace updates. You can unsubscribe at any time.";
export const CONSENT_VERSION = "2026-12-17";

export function labelFor(choices: Choice[], value: string) {
  return choices.find((c) => c.value === value)?.label ?? value;
}
