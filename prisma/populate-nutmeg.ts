import { run } from "./lib/populate-herb";

// Nutmeg (Myristica fragrans), from a 2025 review of its botany, traditional
// uses, chemistry and pharmacology (Luo et al.) and a 2026 case report with an
// analysis of 10 years of Swiss poison centre enquiries (Bleisch et al.).

run({
  name: "Nutmeg",
  profile: {
    family: "Myristicaceae",
    genus: "Myristica",
    species: "fragrans",
    nativeRange: "The Banda Islands (Maluku) of Indonesia; now grown across the tropics",
    partsUsed: "The seed (nutmeg); its red seed covering is sold as mace",
  },
  sources: {
    luo2025: {
      title: "Myristica fragrans: A comprehensive review of its botanical characterization, traditional uses, phytochemistry, and pharmacological properties",
      author: "Luo J, Yang X, Bai M, Xie J, He Y, Gan Z, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2025-11-21",
      doi: "10.1016/j.jep.2025.120916",
      pmid: "41275940",
      url: "https://doi.org/10.1016/j.jep.2025.120916",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    bleisch2026: {
      title: "Intoxication with nutmeg: A case presentation and analysis of Swiss poisons information center (Tox Info Suisse) enquiries 2014-2023",
      author: "Bleisch A, Späni S, Schumann R, Dongre K, Degrandi C, Leuppi-Taegtmeyer A",
      journal: "Toxicology Reports",
      publicationDate: "2026-05-10",
      doi: "10.1016/j.toxrep.2026.102274",
      pmid: "42205531",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13206746/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Rou Dou Kou", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Jaiphal", type: "TRADITIONAL_NAME", region: "India" },
    { name: "Mace", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Lignans", slug: "lignans", type: "lignan" }],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Introduced to China around the 3rd to 4th centuries CE; classical texts describe it as warming the digestion and stopping diarrhea.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Nutmeg is the seed of a tropical evergreen tree and a familiar kitchen spice. It's also a long-standing medicine in Asia. It reached China around the 3rd to 4th centuries CE. Classical Chinese medical texts say it warms the digestion, helps energy (qi) flow and stops diarrhea.\n\nTechnical detail: \"warming the middle jiao to promote qi flow, and astringing the intestines to relieve diarrhea.\"",
      source: "luo2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Nutmeg's main active compounds are lignans and terpenoids. In lab and animal research, they affected the digestive system and protected nerve cells, which may help explain its traditional uses. These effects haven't been tested in people.",
      source: "luo2025",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Nutmeg is a common kitchen spice, but in large amounts it can make you high and cause hallucinations, and it can poison you. Over 10 years, the Swiss poison center was asked about 236 people (aged 0 to 85) who may have been poisoned by nutmeg. Enquiries peaked in 2020 and 2021, when a TikTok \"nutmeg challenge\" was popular.",
      source: "bleisch2026",
    },
    {
      category: "TOXICITY",
      description:
        "A 23-year-old man who ate 75 g of nutmeg developed a racing heart and wide pupils 4 hours later. He became very drowsy after about 14 hours. All symptoms went away by themselves within 26 hours. Most nutmeg poisonings are mild.\n\nTechnical detail: tachycardia and mydriasis; monitored in intensive care; he was taking fluoxetine and quetiapine long term.",
      source: "bleisch2026",
    },
  ],
  symptoms: [
    { slug: "diarrhea", notes: "Traditionally used in Chinese medicine to stop diarrhea." },
    { slug: "poisonous-plants", notes: "Large amounts of nutmeg cause poisoning, with a racing heart, hallucinations and drowsiness." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Grated or ground as a spice, in small amounts.", source: "bleisch2026" },
  ],
});
