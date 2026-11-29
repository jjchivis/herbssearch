import { run } from "./lib/populate-herb";

// Chirata (Swertia chirayita, syn. S. chirata), from a 2022 review of its
// traditional uses, chemistry and pharmacology (Swati et al.), a 2017 review
// including toxicology and adulteration (Jauhari et al.) and a 2026 rat study
// in fatty liver disease (Gou et al.).

run({
  name: "Chirata",
  profile: {
    family: "Gentianaceae",
    genus: "Swertia",
    species: "chirayita",
    nativeRange: "The temperate Himalayas of India, Nepal and Bhutan",
    partsUsed: "The whole dried plant",
  },
  sources: {
    swati2022: {
      title: "Swertia chirayita: A comprehensive review on traditional uses, phytochemistry, quality assessment and pharmacology",
      author: "Swati K, Bhatt V, Sendri N, Bhatt P, Bhandari P",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2022-09-13",
      doi: "10.1016/j.jep.2022.115714",
      pmid: "36113678",
      url: "https://doi.org/10.1016/j.jep.2022.115714",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jauhari2017: {
      title: "Swertia chirata: A Comprehensive Review with Recent Advances",
      author: "Jauhari N, Bharadvaja N, Sharma N",
      journal: "Current Pharmaceutical Biotechnology",
      publicationDate: "2017-01-01",
      doi: "10.2174/1389201018666171026153515",
      pmid: "29076426",
      url: "https://doi.org/10.2174/1389201018666171026153515",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gou2026: {
      title: "Swertia chirayita ameliorates MAFLD by improving intestinal microenvironment and hepatic lipogenesis",
      author: "Gou X, Shen Y, Liu F, Wang Y, Zong Y, Qu, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2026-03-07",
      doi: "10.1016/j.jep.2026.121471",
      pmid: "41802510",
      url: "https://doi.org/10.1016/j.jep.2026.121471",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Chiretta", type: "COMMON_NAME" },
    { name: "Chirayita", type: "TRADITIONAL_NAME", region: "India" },
    { name: "Kiratatikta", type: "TRADITIONAL_NAME", region: "India (Sanskrit)" },
    { name: "Swertia chirata", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [{ name: "Xanthones", slug: "xanthones", type: "xanthone" }],
  traditions: [
    {
      slug: "ayurveda",
      notes: "A famous bitter herb of India and Nepal, traditionally used for fever, malaria, liver problems, digestive upsets, diabetes and skin diseases.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Chirata is an intensely bitter herb of the gentian family from the Himalayas. It has traditionally been used for:\n- Fever and malaria\n- Vomiting, jaundice and digestive problems\n- Diabetes\n- Heart disease\n- Skin diseases\n- Scorpion stings",
      source: "swati2022",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Chirata is famous in China, India and Nepal. In traditional Tibetan medicine, it has long been used for liver disorders.",
      source: "gou2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "About 123 plant compounds have been found in chirata, mainly xanthones and other bitter compounds. In lab and animal studies, extracts and compounds reduced inflammation, acted as antioxidants and protected the liver. They also acted against tumors, viruses, bacteria and the malaria parasite. These effects haven't been tested in clinical trials.\n\nTechnical detail: xanthones, seco-iridoids, terpenoids, alkaloids and flavonoids.",
      source: "swati2022",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats with fatty liver from an 8-week high-fat diet, chirata reduced body fat, liver fat and insulin resistance. It also improved liver enzymes, blood fats and inflammation, and restored a healthier balance of gut microbes. This is an animal study only.\n\nTechnical detail: metabolic-associated fatty liver disease (MAFLD) model; lowered AST, ALT, TG, TC and LDL-C; raised fecal short-chain fatty acids and gut-barrier proteins ZO-1, occludin and claudin-1.",
      source: "gou2026",
    },
  ],
  safety: [
    {
      category: "CONTAMINATION",
      description:
        "Chirata is often adulterated (mixed or replaced) with other similar-looking Swertia species.",
      source: "jauhari2017",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "One review says the available data suggest chirata is safe, but its effects still need to be confirmed in clinical studies and human trials.",
      source: "jauhari2017",
    },
  ],
  symptoms: [
    { slug: "fever", notes: "Traditionally used for fever and malaria." },
    { slug: "indigestion", notes: "Traditionally used as a bitter for digestive problems and vomiting." },
    { slug: "fatty-liver", notes: "Reduced liver fat and inflammation in rats on a high-fat diet." },
    { slug: "high-blood-sugar", notes: "Traditionally used for diabetes; improved insulin resistance in rats." },
  ],
});
