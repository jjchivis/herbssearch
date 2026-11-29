import { run } from "./lib/populate-herb";

// Ai Ye (Artemisia argyi), Chinese mugwort and the main moxibustion material,
// from a 2024 review of its botany, chemistry, pharmacology and clinical use
// (Wang et al.), a 2026 review of its anti-pathogenic effects (Chen et al.)
// and a 2026 review of its essential oil (Gao & Lu). No human trials of
// the herb itself were found; moxibustion trials test a technique.

run({
  name: "Ai Ye",
  profile: {
    family: "Asteraceae",
    genus: "Artemisia",
    species: "argyi",
    nativeRange: "China, Korea, Japan and Mongolia",
    partsUsed: "The dried leaves (for moxa, tea, baths and extracts)",
  },
  sources: {
    wang2024: {
      title: "A review of the research progress on Artemisia argyi Folium: botany, phytochemistry, pharmacological activities, and clinical application",
      author: "Wang H, Zhang Y, Yu D, Li Y, Ding Y, He Y, Sun L",
      journal: "Naunyn-Schmiedeberg's Archives of Pharmacology",
      publicationDate: "2024-10-01",
      doi: "10.1007/s00210-024-03122-7",
      pmid: "38775853",
      url: "https://doi.org/10.1007/s00210-024-03122-7",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chen2026: {
      title: "Anti-pathogenic effects of Artemisia argyi and its applications: the past, present, and future",
      author: "Chen L, Deng X, Xiao X, Yang J, Hou X, Liu D, Du H",
      journal: "Chinese Journal of Natural Medicines",
      publicationDate: "2026-07-01",
      doi: "10.1016/S1875-5364(26)61113-2",
      pmid: "42285686",
      url: "https://doi.org/10.1016/S1875-5364(26)61113-2",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    oil2026: {
      title: "Pharmacological and bioactive properties of Artemisia argyi H. Lév. & Vaniot essential oil: a review",
      author: "Gao Q, Lu Y",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2026-01-07",
      doi: "10.3389/fphar.2025.1664658",
      pmid: "41573729",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12820526/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Chinese Mugwort", type: "COMMON_NAME" },
    { name: "Silvery Wormwood", type: "COMMON_NAME" },
    { name: "Artemisiae Argyi Folium", type: "TRADITIONAL_NAME" },
    { name: "Moxa", type: "COMMON_NAME" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "The world's best-known moxibustion material; also used for respiratory, digestive, nervous system and gynecological conditions.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Ai ye, or Chinese mugwort, is best known worldwide as the material for moxibustion, a traditional Chinese therapy in which the dried, fluffy leaf (moxa) is burned near the skin. In clinical practice in China, it's mainly used for breathing, immune, digestive and nervous system problems, and in women's health (gynecology).",
      source: "wang2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "136 compounds have been identified in the leaf. In lab and animal studies, ai ye mainly showed effects against inflammation, tumors, bacteria and oxidation (cell damage).",
      source: "wang2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Ancient Chinese texts describe ai ye being used against germs. In lab studies, it slowed common bacteria (E. coli and staph), fungi (Candida and Aspergillus) and some viruses, including the shingles virus, RSV and hepatitis B.",
      source: "chen2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Ai ye essential oil, distilled from the leaves and stems, acted as an antioxidant and reduced inflammation in lab studies.\n\nTechnical detail: inhibits NLRP3 inflammasome activation and NF-κB p65 phosphorylation, lowering IL-1β, IL-6 and TNF-α.",
      source: "oil2026",
    },
  ],
  safety: [],
  symptoms: [],
});
