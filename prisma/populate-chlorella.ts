import { run } from "./lib/populate-herb";

// Chlorella (Chlorella vulgaris and related species), a freshwater green alga,
// from two 2026 GRADE-assessed meta-analyses: 33 studies on cardiometabolic
// health (Jafari et al.) and 24 studies in the general population (Mardani et
// al.).

run({
  name: "Chlorella",
  profile: {
    family: "Chlorellaceae",
    genus: "Chlorella",
    species: "vulgaris",
    nativeRange: "Fresh water worldwide",
    partsUsed: "The whole single-celled alga, dried as powder or tablets",
  },
  sources: {
    jafari2026: {
      title: "Chlorella for health: evidence from a GRADE-assessed systematic review and dose-response meta-analysis",
      author: "Jafari A, Mardani H, Rasaei N, Parsi Nezhad B, Sahebkar A",
      journal: "Systematic Reviews",
      publicationDate: "2026-07-29",
      doi: "10.1186/s13643-026-03276-w",
      pmid: "42928353",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13700261/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    mardani2026: {
      title: "Beneficial effects of Chlorella species supplementation in the general population: a GRADE-assessed systematic review and dose-response meta-analysis",
      author: "Mardani H, Karimi MA, Sharifi M, Ghazvineh D, Yari Z, Jafari A",
      journal: "Nutrition & Diabetes",
      publicationDate: "2026-07-08",
      doi: "10.1038/s41387-026-00449-3",
      pmid: "42420253",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13631250/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Chlorella pyrenoidosa", type: "SCIENTIFIC_SYNONYM" },
    { name: "Green Algae", type: "COMMON_NAME" },
  ],
  evidence: [
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 33 studies found that chlorella supplements slightly reduced body fat and improved other heart and metabolism measures. Effects depended on the chlorella species, the dose and who took it. Longer studies are needed.\n\nTechnical detail: body fat WMD −0.72% (95% CI −1.09 to −0.35).",
      source: "jafari2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Another 2026 review of 24 studies in the general population found that chlorella lowered:\n- Body fat (by about 0.7%) and weight (by about 1.3 kg)\n- Insulin resistance\n- LDL cholesterol, total cholesterol and triglycerides\n- A marker of inflammation (C-reactive protein)\n\nBut the certainty of the evidence was low or very low for every result, so these findings should be read with caution.\n\nTechnical detail: body fat −0.73%; BMI −0.30 kg/m²; weight −1.28 kg; HOMA-IR −0.22; LDL-C −6.20 mg/dL; total cholesterol −8.03 mg/dL; triglycerides −2.91 mg/dL; hs-CRP −0.56; catalase increased.",
      source: "mardani2026",
    },
  ],
  safety: [],
  symptoms: [
    {
      slug: "high-cholesterol",
      notes: "Pooled trials found small drops in LDL and total cholesterol; evidence is very low certainty.",
    },
    {
      slug: "high-blood-sugar",
      notes: "Pooled trials found lower insulin and insulin resistance; evidence is very low certainty.",
    },
  ],
});
