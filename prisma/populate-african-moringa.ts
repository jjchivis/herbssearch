import { run } from "./lib/populate-herb";

// African Moringa (Moringa stenopetala), from a 2026 facility-based cohort
// study of a moringa diet in diabetes and hypertension (Agedew et al.), a 2026
// cross-sectional study of vitamin A status (Agedew et al.), a 2025 review of
// Ethiopian plants for hypertension (Yiblet).

run({
  name: "African Moringa",
  profile: {
    family: "Moringaceae",
    genus: "Moringa",
    species: "stenopetala",
    nativeRange: "Southern Ethiopia and northern Kenya",
    partsUsed: "The leaves (also the seeds)",
  },
  sources: {
    agedew2026cohort: {
      title: "Facility-based prospective cohort study to evaluate Moringa stenopetala based diet consumption in management of diabetes and hypertension in South Ethiopia",
      author: "Agedew E, Misker D, Gelibo T, Bekele A, Makonnen E, Tadele A, et al.",
      journal: "Scientific Reports",
      publicationDate: "2026-02-19",
      doi: "10.1038/s41598-026-38009-5",
      pmid: "41714333",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13018219/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    agedew2026vitaminA: {
      title: "Impact of Moringa stenopetala dietary consumption on vitamin A deficiency and serum retinol levels among adults in Southern Ethiopia: a multicenter comparative cross-sectional study",
      author: "Agedew E, Misker D, Gelibo T, Bekele A, Makonnen E, Tadele A, et al.",
      journal: "BMC Nutrition",
      publicationDate: "2026-04-02",
      doi: "10.1186/s40795-026-01313-4",
      pmid: "41923179",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13170015/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    yiblet2025: {
      title: "Medicinal Plants Traditionally Utilized in Ethiopia for the Treatment of Hypertension: A Systematic Review",
      author: "Yiblet Y",
      journal: "Health Science Reports",
      publicationDate: "2025-11-26",
      doi: "10.1002/hsr2.71586",
      pmid: "41324095",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12657633/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Cabbage Tree", type: "COMMON_NAME" },
    { name: "Shiferaw", type: "TRADITIONAL_NAME", region: "Ethiopia (Amharic)" },
    { name: "Ethiopian Moringa", type: "COMMON_NAME" },
  ],
  traditions: [
    {
      slug: "african-traditional-medicine",
      notes: "A staple leaf vegetable and traditional medicine in southern Ethiopia; crushed seeds in coffee are a folk remedy for high blood pressure.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "African moringa is a tree related to the more familiar moringa (Moringa oleifera). It has long been used as food and traditional medicine in southern and southwestern Ethiopia. Its dark green leaves are cooked like cabbage and mixed with cereal flours in traditional dishes.",
      source: "agedew2026vitaminA",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Ethiopian folk medicine, the seeds are crushed, mixed with a cup of coffee and drunk three times a day for high blood pressure.",
      source: "yiblet2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a study at two hospitals in southern Ethiopia, people with diabetes and high blood pressure who regularly ate African moringa had lower cholesterol, LDL (\"bad\") cholesterol, triglycerides and blood pressure than those who didn't. Both groups were also on standard treatment. The groups came from different areas and weren't randomly assigned, so this doesn't prove moringa caused the difference.\n\nTechnical detail: facility-based prospective cohort (Gidolie vs Chencha District Hospitals); mean systolic BP 127.83 vs 133.71 mmHg, diastolic 78.26 vs 81.24 (p < 0.001); total cholesterol 126.03 mg/dL in the moringa group.",
      source: "agedew2026cohort",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Adults in southern Ethiopia who ate African moringa had higher vitamin A levels and less vitamin A deficiency than those who didn't. The more often they ate it, the higher their levels. This was a one-time comparison of two groups, not a trial.\n\nTechnical detail: mean serum retinol 1.62 vs 1.24; daily consumers 1.88; vitamin A deficiency 19.85% in non-consumers (p < 0.005).",
      source: "agedew2026vitaminA",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "African moringa leaves are eaten regularly as food in southern Ethiopia. There are no randomized trials of it as a medicine, so its effects alongside diabetes and blood pressure medicines haven't been properly tested.",
      source: "agedew2026cohort",
    },
  ],
  symptoms: [
    { slug: "high-blood-pressure", notes: "People who ate it alongside standard treatment had lower blood pressure in an Ethiopian study." },
    { slug: "high-cholesterol", notes: "Linked to lower cholesterol and triglycerides in people with diabetes and hypertension." },
    { slug: "high-blood-sugar", notes: "Studied in people with diabetes in southern Ethiopia." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Leaves are cooked like cabbage and mixed with cereal flours.", source: "agedew2026vitaminA" },
  ],
});
