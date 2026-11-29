import { run } from "./lib/populate-herb";

// Blueberry (Vaccinium corymbosum and related species), from a 2026
// meta-analysis of blueberry trials on blood vessel function and thinking
// (He et al.) and a 2026 meta-analysis of berry supplements and blood
// pressure in people with high blood pressure (Guevara Guevara et al.).
// Bilberry (Vaccinium myrtillus) has its own page.

run({
  name: "Blueberry",
  profile: {
    family: "Ericaceae",
    genus: "Vaccinium",
    species: "corymbosum",
    nativeRange: "North America",
    partsUsed: "The berries (fresh, frozen, freeze-dried powder or juice)",
  },
  sources: {
    he2026: {
      title: "Blueberry consumption enhances vascular function but not cognitive abilities in healthy individuals: a systematic review and meta-analysis",
      author: "He Y, Yang J, Zhang S, Mai J, Li M",
      journal: "Nutrition Research",
      publicationDate: "2026-03-24",
      doi: "10.1016/j.nutres.2026.03.007",
      pmid: "41974068",
      url: "https://doi.org/10.1016/j.nutres.2026.03.007",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    guevara2026: {
      title:
        "Effects of Oral Berry Supplementation on Blood Pressure in Adults with Hypertension or Elevated Blood Pressure: A Systematic Review and Meta-Analysis of Randomized Controlled Trials",
      author: "Guevara Guevara EV, Gutiérrez Asencios SS, Zorrilla IMG, Vasquez Rojas WV, Vilchez-Perales C, Decara J, et al.",
      journal: "Nutrients",
      publicationDate: "2026-05-08",
      doi: "10.3390/nu18101504",
      pmid: "42196965",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13209865/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Highbush Blueberry", type: "COMMON_NAME" },
    { name: "Lowbush Blueberry", type: "COMMON_NAME" },
    { name: "Wild Blueberry", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Anthocyanins", slug: "anthocyanins", type: "flavonoid" }],
  evidence: [
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 14 trials with 632 healthy people found that eating blueberries improved how well blood vessels widen. This is a sign of healthy blood vessels. But blueberries didn't change blood pressure, thinking skills or mood.\n\nTechnical detail: flow-mediated dilation +1.11% (95% CI 0.50 to 1.72; I² = 23%); systolic BP −0.11 mmHg and diastolic −0.46 mmHg (non-significant); executive function SMD 0.21 (non-significant).",
      source: "he2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 9 trials with 547 adults with high or raised blood pressure found that berry supplements, including blueberry, didn't lower resting blood pressure. Average 24-hour diastolic (lower) pressure fell slightly. The certainty of the evidence was low to very low.\n\nTechnical detail: resting systolic MD −2.35 mmHg (95% CI −4.98 to 0.29); 24-h ambulatory diastolic −1.11 mmHg (95% CI −2.04 to −0.17), driven by crossover trials.",
      source: "guevara2026",
    },
  ],
  safety: [],
  symptoms: [
    {
      slug: "poor-circulation",
      notes: "Blueberries improved blood vessel function in pooled trials of healthy people.",
    },
    {
      slug: "high-blood-pressure",
      notes: "Pooled trials found blueberries and other berries didn't lower resting blood pressure.",
    },
    {
      slug: "memory-and-thinking",
      notes: "A review of trials found blueberries didn't improve thinking skills in healthy people.",
    },
  ],
});
