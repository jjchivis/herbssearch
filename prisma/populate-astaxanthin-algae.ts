import { run } from "./lib/populate-herb";

// Astaxanthin Algae (Haematococcus pluvialis), the main natural source of the
// red pigment astaxanthin. From a 2026 meta-analysis in overweight and obese
// adults (Pei et al.) and a 2025 EFSA novel food opinion on H. pluvialis algal
// meal, which sets the acceptable daily intake.

run({
  name: "Astaxanthin Algae",
  profile: {
    family: "Haematococcaceae",
    genus: "Haematococcus",
    species: "pluvialis",
    nativeRange: "Fresh water worldwide (grown commercially)",
    partsUsed: "The dried, crushed algae (or an oil extract), rich in astaxanthin",
  },
  sources: {
    pei2026: {
      title: "Astaxanthin supplementation and cardiometabolic risk factors in overweight and obese adults: a GRADE-assessed systematic review and meta-analysis",
      author: "Pei A, Xu J, Ni X, Lu L",
      journal: "Nutrition & Metabolism",
      publicationDate: "2026-08-15",
      doi: "10.1186/s12986-026-01188-z",
      pmid: "43015860",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13757046/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    efsa2025: {
      title: "Safety of algal meal from Haematococcus pluvialis containing astaxanthin as a novel food pursuant to Regulation (EU) 2015/2283",
      organization: "European Food Safety Authority (EFSA) Panel on Nutrition, Novel Foods and Food Allergens",
      journal: "EFSA Journal",
      publicationDate: "2025-12-03",
      doi: "10.2903/j.efsa.2025.9736",
      pmid: "41346945",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12673276/",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
  },
  synonyms: [
    { name: "Astaxanthin", type: "COMMON_NAME" },
    { name: "Haematococcus", type: "COMMON_NAME" },
    { name: "Red Microalgae", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Astaxanthin", slug: "astaxanthin", type: "carotenoid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Haematococcus is a single-celled freshwater alga. When stressed, it turns red as it fills with astaxanthin, a carotenoid pigment (the same family as the orange pigment in carrots). Dried algae containing about 5% astaxanthin has been sold in food supplements since the 1990s.\n\nTechnical detail: produced by homogenising, crushing and spray-drying cultivated H. pluvialis biomass.",
      source: "efsa2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 16 trials with 694 overweight or obese adults found that astaxanthin reduced markers of cell damage and inflammation. It also slightly improved cholesterol and triglycerides. It didn't change weight, body mass index or blood pressure. Longer use (12 weeks or more) and higher doses (12 mg a day or more) gave bigger improvements in blood fats. The certainty of the evidence was low to very low for several results.\n\nTechnical detail: MDA SMD −1.75; CRP −0.35; IL-6 −0.69; TG −2.90 mg/dL; total cholesterol −2.73 mg/dL; LDL-C −1.09 mg/dL; HDL-C +1.04 mg/dL; SOD and TAC increased.",
      source: "pei2026",
    },
  ],
  safety: [
    {
      category: "DOSAGE",
      description:
        "Europe's food safety agency sets a safe daily intake for astaxanthin of 0.2 mg per kg of body weight, about 14 mg a day for a 70 kg adult. Adding supplements to astaxanthin from food (fish, shrimp and fortified products) can push adults to this limit and children over it.\n\nTechnical detail: acceptable daily intake (ADI) 0.2 mg/kg bw per day.",
      source: "efsa2025",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "For children aged 3 and over and teenagers, the agency says astaxanthin-fortified drinks and dairy alternatives are safe only if astaxanthin supplements aren't taken on the same day.",
      source: "efsa2025",
    },
  ],
  symptoms: [
    {
      slug: "high-cholesterol",
      notes: "Pooled trials in overweight adults found small improvements in cholesterol and triglycerides.",
    },
  ],
});
