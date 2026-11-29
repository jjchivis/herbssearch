import { run } from "./lib/populate-herb";

// Colocynth, or bitter apple (Citrullus colocynthis), from a 2021 review of
// its traditional uses and pharmacology (Li et al.), a 2022 meta-analysis in
// type 2 diabetes (Jafarizadeh et al.) and a 2025 case report of multiorgan
// poisoning (Alemseged et al.). A strong purgative: keep the toxicity prominent.

run({
  name: "Colocynth",
  profile: {
    family: "Cucurbitaceae",
    genus: "Citrullus",
    species: "colocynthis",
    nativeRange: "Deserts of North Africa, the Middle East and South Asia",
    partsUsed: "The fruit pulp and seeds",
  },
  sources: {
    li2021: {
      title: "Citrullus colocynthis (L.) Schrad (Bitter Apple Fruit): Promising Traditional Uses, Pharmacological Effects, Aspects, and Potential Applications",
      author: "Li QY, Munawar M, Saeed M, Shen JQ, Khan MS, Noreen S, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2022-02-01",
      doi: "10.3389/fphar.2021.791049",
      pmid: "35145403",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8821906/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jafarizadeh2022: {
      title: "Effect of Citrullus colocynthis on glycemic factors and lipid profile in type II diabetic patients: a systematic review and meta-analysis",
      author: "Jafarizadeh A, Raeisi SA, Ghassab-Abdollahi N, Yarani R, Araj-Khodaei M, Mirghafourvand M",
      journal: "Journal of Diabetes and Metabolic Disorders",
      publicationDate: "2022-08-05",
      doi: "10.1007/s40200-022-01045-9",
      pmid: "36404820",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9672250/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    alemseged2025: {
      title: "Colocynth induced multiorgan toxicity: a case report",
      author: "Alemseged NM, Ibrahim MA, Sheikabdullahi MA",
      journal: "Journal of Medical Case Reports",
      publicationDate: "2025-10-14",
      doi: "10.1186/s13256-025-05542-2",
      pmid: "41088384",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12522648/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Bitter Apple", type: "COMMON_NAME" },
    { name: "Desert Gourd", type: "COMMON_NAME" },
    { name: "Hanzal", type: "REGIONAL_NAME", region: "Arabic- and Persian-speaking regions" },
  ],
  constituents: [{ name: "Cucurbitacins", slug: "cucurbitacins", type: "triterpenoid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Colocynth, a relative of melons, has traditionally been used as a strong laxative (purgative).",
      source: "alemseged2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Its main active compounds are cucurbitacins, along with flavonoids and polyphenols. In lab and animal studies, colocynth has been tested for effects on blood sugar, blood fats, germs, inflammation, pain and cancer cells.\n\nTechnical detail: reported activities include antioxidative, hypoglycemic, antibacterial, anticancer, anti-inflammatory, analgesic and hypolipidemic effects.",
      source: "li2021",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2022 review pooled 3 small trials in people with type 2 diabetes. Colocynth didn't lower fasting blood sugar, long-term blood sugar (HbA1c), LDL cholesterol or triglycerides. It slightly raised HDL (\"good\") cholesterol. The trials were few and of fairly low quality.\n\nTechnical detail: HDL mean difference 5.76 (95% CI 1.69 to 9.84; P = 0.006; I² = 0%).",
      source: "jafarizadeh2022",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Colocynth is seriously poisonous in larger amounts. A 64-year-old man ate colocynth fruit for constipation. Within 2 hours he had heavy bloody diarrhea, was vomiting blood and became confused. He then developed low blood pressure, kidney injury and liver damage. He recovered after 5 days of hospital care.\n\nTechnical detail: hypotension, sinus tachycardia, leukocytosis, acute kidney injury and raised liver enzymes; infectious causes of colitis were excluded.",
      source: "alemseged2025",
    },
  ],
  symptoms: [
    {
      slug: "poisonous-plants",
      notes: "A strong purgative that can cause bloody diarrhea, kidney injury and liver damage.",
    },
    {
      slug: "constipation",
      notes: "Traditionally used as a strong laxative, but it can cause serious poisoning.",
    },
    {
      slug: "high-blood-sugar",
      notes: "Pooled small trials found it didn't lower blood sugar in type 2 diabetes.",
    },
  ],
});
