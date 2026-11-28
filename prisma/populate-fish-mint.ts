import { run } from "./lib/populate-herb";

// Fish Mint (Houttuynia cordata), from a 2021 ethnopharmacological review
// (Wu et al.), a 2022 comprehensive review of its pharmacology (Rafiq et al.)
// and a 2023 review of its use in inflammatory bowel disease that notes its
// aristolochic acid-type alkaloids (Wang et al.).

run({
  name: "Fish Mint",
  profile: {
    family: "Saururaceae",
    genus: "Houttuynia",
    species: "cordata",
    nativeRange: "East and Southeast Asia",
    partsUsed: "The leaves and stems (eaten fresh or used as medicine)",
  },
  sources: {
    wu2021: {
      title: "Houttuynia cordata Thunb: An Ethnopharmacological Review",
      author: "Wu Z, Deng X, Hu Q, Xiao X, Jiang J, Ma X, Wu M",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2021-09-01",
      doi: "10.3389/fphar.2021.714694",
      pmid: "34539401",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8440972/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rafiq2022: {
      title: "Pharmacological Effects of Houttuynia cordata Thunb (H. cordata): A Comprehensive Review",
      author: "Rafiq S, Hao H, Ijaz M, Raza A",
      journal: "Pharmaceuticals",
      publicationDate: "2022-08-29",
      doi: "10.3390/ph15091079",
      pmid: "36145299",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9501394/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    wang2023: {
      title: "Houttuynia cordata thunb. alleviates inflammatory bowel disease by modulating intestinal microenvironment: a research review",
      author: "Wang S, Li L, Chen Y, Liu Q, Zhou S, Li N, et al.",
      journal: "Frontiers in Immunology",
      publicationDate: "2023-11-22",
      doi: "10.3389/fimmu.2023.1306375",
      pmid: "38077358",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10702737/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Fish Leaf", type: "COMMON_NAME" },
    { name: "Chameleon Plant", type: "COMMON_NAME" },
    { name: "Yu Xing Cao", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Diếp Cá", type: "REGIONAL_NAME", region: "Vietnam" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as yu xing cao. Used for pneumonia and lung abscess, and with other herbs for dysentery, colds, fever and mumps.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Fish mint is a leafy plant that's also eaten as food. In China the stems and leaves have a long history as medicine for pneumonia and lung abscess. With other herbs, they're used for:\n- Dysentery\n- Colds and fever\n- Mumps",
      source: "wu2021",
    },
    {
      category: "TRADITIONAL",
      summary: "It's used against colds, cough, fever, pneumonia, mumps and tumors, and plays a role in traditional health care.",
      source: "rafiq2022",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Fish mint contains essential oils, flavonoids, alkaloids and phenolic acids. In lab and animal studies, it reduced lung injury and inflammation, acted against bacteria and viruses, strengthened protective barriers in the vagina, mouth and gut, and slowed several types of tumors.",
      source: "wu2021",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, its essential oils, carbohydrates and flavonoids eased inflammatory bowel disease by changing the gut environment.\n\nTechnical detail: mechanisms involve the intestinal microbiota and barrier; related formulas include Xiezhuo Jiedu Formula.",
      source: "wang2023",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Fish mint contains alkaloids related to aristolochic acid. A 2023 review says these compounds limit its development and use as a medicine, and discusses its safety as a food and medicine.\n\nTechnical detail: aristolochic acid-type alkaloids.",
      source: "wang2023",
    },
  ],
  symptoms: [
    {
      slug: "cough",
      notes: "A traditional Chinese remedy for pneumonia, lung abscess and cough.",
    },
    {
      slug: "colds-and-congestion",
      notes: "Used with other herbs in Chinese medicine for colds and fever.",
    },
    {
      slug: "fever",
      notes: "A traditional Chinese remedy for fever, usually combined with other herbs.",
    },
  ],
});
