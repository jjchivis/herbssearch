import { run } from "./lib/populate-herb";

// Sabah Snake Grass (Clinacanthus nutans), from a 2026 review of its chemistry
// and pharmacology (Si et al.), a 2022 randomized trial of a cream for genital
// warts in Thailand (Jiamton et al.) and a 2025 review of plants for atopic
// dermatitis (Swangsri & Saralamba).

run({
  name: "Sabah Snake Grass",
  profile: {
    family: "Acanthaceae",
    genus: "Clinacanthus",
    species: "nutans",
    nativeRange: "Southern China and Southeast Asia",
    partsUsed: "The leaves",
  },
  sources: {
    si2026: {
      title: "The phytochemistry and pharmacological activities of Clinacanthus nutans (Burm. f.) Lindau: current evidence, mechanistic insights, and future therapeutic perspectives",
      author: "Si W, Sun X, Han Y, Zhang Y, Li W, Wei Q, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2026-08-25",
      doi: "10.3389/fphar.2026.1900216",
      pmid: "42713455",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13552206/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jiamton2022: {
      title: "Efficacy and Safety of Clinacanthus nutans Lindau Cream vs. Podophyllin for the Treatment of Adults with Condyloma Acuminata",
      author: "Jiamton S, Chanyachailert P, Nanchaipruek Y, Jantanapornchai N, Patthamalai P, Limphoka P, et al.",
      journal: "Evidence-Based Complementary and Alternative Medicine",
      publicationDate: "2022-06-23",
      doi: "10.1155/2022/1577716",
      pmid: "35783521",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9246565/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    swangsri2025: {
      title: "Phytotherapeutic Potential of Medicinal Plants for Atopic Dermatitis: Centella asiatica, Clinacanthus nutans, Senna alata, and Coccinia grandis",
      author: "Swangsri T, Saralamba N",
      journal: "Biomolecules & Therapeutics",
      publicationDate: "2025-04-30",
      doi: "10.4062/biomolther.2025.115",
      pmid: "42059025",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13149130/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Belalai Gajah", type: "TRADITIONAL_NAME", region: "Malaysia" },
    { name: "Phaya Yo", type: "TRADITIONAL_NAME", region: "Thailand" },
    { name: "Clinacanthus", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Flavonoids", slug: "flavonoids", type: "flavonoid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Sabah snake grass is a leafy shrub of the acanthus family from southern China and Southeast Asia, with red-orange tube-shaped flowers. It's traditionally used for inflammation, viral infections, liver disease and metabolic problems. In Thailand, a cream made from it is widely used for herpes (cold sores).",
      source: "si2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small trial in Thailand, 10 men with genital warts each had one wart treated with Sabah snake grass cream and another with podophyllin, the standard treatment, for 4 weeks. The standard treatment cleared about 97% of the wart, compared with 82% for the herbal cream. The authors suggest the cream may be an alternative, but the trial was very small.\n\nTechnical detail: randomized within-patient comparison at Siriraj Hospital, 2018–2019; median clearance; mostly low-risk HPV types 6 and 11.",
      source: "jiamton2022",
    },
    {
      category: "PRECLINICAL",
      summary:
        "More than 130 active compounds have been found in Sabah snake grass, including triterpenoids, flavonoids, alkaloids and sulfur-containing compounds. In lab and animal studies, these acted as antioxidants, reduced inflammation and acted against viruses and tumors. They also protected the liver and affected the immune system. It has been used clinically for hepatitis, skin infections, rheumatism and leptospirosis, but robust trials are lacking.\n\nTechnical detail: NF-κB, Nrf2/ARE, AMPK and apoptosis pathways.",
      source: "si2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A 2025 review found lab and early clinical evidence that Sabah snake grass may help eczema (atopic dermatitis) by reducing inflammation and germs and supporting the skin barrier. Human trials are limited and products vary.",
      source: "swangsri2025",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "In safety studies, Sabah snake grass had low short-term toxicity. However, there are concerns about its effects with longer use, and no robust clinical trials have tested its safety.\n\nTechnical detail: low acute toxicity; subchronic toxicity concerns.",
      source: "si2026",
    },
  ],
  symptoms: [
    { slug: "skin-irritation", notes: "Used in Thailand as a cream for herpes and skin infections." },
    { slug: "eczema", notes: "A review found early evidence it may help atopic dermatitis." },
    { slug: "liver-disease", notes: "Traditionally used for liver disease and hepatitis; protected the liver in animal studies." },
  ],
  preparations: [
    { slug: "salve", notes: "A cream is widely used in Thailand for herpes; tested for genital warts.", source: "jiamton2022" },
  ],
});
