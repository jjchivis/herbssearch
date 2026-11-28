import { run } from "./lib/populate-herb";

// Celery Seed (Apium graveolens), from a 2023 scoping review that notes its
// traditional uses (Tan et al.), a 2025 meta-analysis of celery trials for
// blood pressure, blood sugar and blood fats (Liu et al.), a 2022 randomized
// trial of celery seed extract in hypertension (Shayani Rad et al.), a 2025
// review of celery allergy (Kosztulska et al.) and a 2025 review of celery
// phytophotodermatitis (Pate et al.).

run({
  name: "Celery Seed",
  profile: {
    family: "Apiaceae",
    genus: "Apium",
    species: "graveolens",
    nativeRange: "Europe and the Mediterranean",
    partsUsed: "The tiny dried fruits, sold as seeds (whole, ground or as extract)",
  },
  sources: {
    tan2023: {
      title: "Neurological Applications of Celery (Apium graveolens): A Scoping Review",
      author: "Tan TYC, Lim XY, Norahmad NA, Chanthira Kumar H, Teh BP, Lai NM, et al.",
      journal: "Molecules",
      publicationDate: "2023-08-02",
      doi: "10.3390/molecules28155824",
      pmid: "37570794",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10420906/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    liu2025: {
      title:
        "Effects of celery (Apium graveolens) on blood pressure, glycemic and lipid profile in adults: a systematic review and meta-analysis of randomized controlled trials",
      author: "Liu D, Zhao H, Xu H, Hu J",
      journal: "Frontiers in Nutrition",
      publicationDate: "2025-07-22",
      doi: "10.3389/fnut.2025.1597680",
      pmid: "40765738",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12321563/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    shayani2022: {
      title: "Effect of celery (Apium graveolens) seed extract on hypertension: A randomized, triple-blind, placebo-controlled, cross-over, clinical trial",
      author: "Shayani Rad M, Moohebati M, Mohajeri SA",
      journal: "Phytotherapy Research",
      publicationDate: "2022-05-27",
      doi: "10.1002/ptr.7469",
      pmid: "35624525",
      url: "https://doi.org/10.1002/ptr.7469",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kosztulska2025: {
      title: "Current State of Celery Allergy: Is Discovering Api g 7 a Milestone in Diagnosing Celeriac-Allergic Patients?",
      author: "Kosztulska B, Bartuzi Z, Ukleja-Sokołowska N",
      journal: "International Journal of Molecular Sciences",
      publicationDate: "2025-06-18",
      doi: "10.3390/ijms26125840",
      pmid: "40565300",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12192819/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    pate2025: {
      title: "Not as Bland as You May Think: Celery (Apium graveolens) Commonly Induces Phytophotodermatitis",
      author: "Pate HF, Hill K, McGovern TW",
      journal: "Cutis",
      publicationDate: "2025-03-01",
      doi: "10.12788/cutis.1199",
      pmid: "40315466",
      url: "https://doi.org/10.12788/cutis.1199",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Celery", type: "COMMON_NAME" },
    { name: "Wild Celery", type: "COMMON_NAME" },
    { name: "Ajmod", type: "REGIONAL_NAME", region: "India" },
    { name: "Apii Fructus", type: "TRADITIONAL_NAME" },
  ],
  constituents: [
    { name: "3-n-Butylphthalide", slug: "3-n-butylphthalide", type: "phthalide" },
    { name: "Apigenin", slug: "apigenin", type: "flavonoid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Celery has traditionally been used to treat arthritis, gout and urinary infections.\n\nIn animal studies, celery and its compound 3-n-butylphthalide (NBP) have been studied for Alzheimer's disease, Parkinson's disease, stroke and depression. Only one published human trial was found.\n\nTechnical detail: 26 studies (19 in vivo, 4 in vitro, 2 combined, 1 clinical trial).",
      source: "tan2023",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review pooled 10 trials with 511 adults. Celery preparations lowered blood pressure, fasting blood sugar and triglycerides (a type of blood fat), but didn't change cholesterol. Celery seed, or doses above 1,000 mg a day, worked better than other forms. Side effects were no more common than with placebo.\n\nResults varied a lot between trials, and the trials were small, so longer, better trials are needed.\n\nTechnical detail: systolic BP SMD −1.0 (95% CI −1.85 to −0.14); diastolic −0.93; fasting glucose −0.80; triglycerides −1.18. No effect on total, LDL or HDL cholesterol.",
      source: "liu2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 4-week trial, 52 people with high blood pressure took celery seed extract (1.34 g a day) or a placebo, alongside their usual medicine. With celery seed, average blood pressure fell from about 141/92 to 130/84. It didn't change with the placebo. No significant side effects were reported.\n\nTechnical detail: randomized, triple-blind, placebo-controlled crossover; 24-hour ambulatory monitoring; systolic 141.2 → 130.0 mmHg and diastolic 92.2 → 84.2 mmHg (both p < .001). Extract standardized for 3-n-butylphthalide.",
      source: "shayani2022",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Celery is a common food allergy, especially in Europe, and can cause severe reactions. People allergic to mugwort pollen are more likely to react to celery.\n\nTechnical detail: sensitization to the defensin allergen Api g 7 carries a high risk of severe systemic reactions and often occurs with sensitization to the mugwort allergen Art v 1.",
      source: "kosztulska2025",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Celery contains compounds that make skin very sensitive to sunlight. Normal amounts in food rarely cause problems. But people who handle a lot of celery, eat celery spoiled by fungus, or use tanning beds can get painful blistering rashes on sun-exposed skin.\n\nTechnical detail: furocoumarins and psoralens cause phytophotodermatitis on UV exposure.",
      source: "pate2025",
    },
  ],
  symptoms: [
    {
      slug: "high-blood-pressure",
      notes: "Trials found celery seed extract lowered blood pressure, alongside usual medicine; trials were small.",
    },
    {
      slug: "joint-discomfort",
      notes: "Traditionally used for arthritis and gout.",
    },
    {
      slug: "high-blood-sugar",
      notes: "Pooled trials found celery preparations lowered fasting blood sugar; trials were small and varied.",
    },
  ],
});
