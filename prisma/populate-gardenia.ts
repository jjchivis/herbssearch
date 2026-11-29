import { run } from "./lib/populate-herb";

// Gardenia (Gardenia jasminoides), the Chinese medicine zhi zi (Gardeniae
// Fructus), from a 2024 review of its ethnopharmacology and toxicology (Wang
// et al.), a 2017 review of its chemistry and bioactivity (Xiao et al.) and a
// 2025 report of two cases of mesenteric phlebosclerosis linked to long-term
// gardenia-containing herbal medicine, with a literature review (Shang et al.).

run({
  name: "Gardenia",
  profile: {
    family: "Rubiaceae",
    genus: "Gardenia",
    species: "jasminoides",
    nativeRange: "Southern China and East Asia",
    partsUsed: "The dried ripe fruit",
  },
  sources: {
    wang2024: {
      title:
        "A comprehensive review of ethnopharmacology, chemical constituents, pharmacological effects, pharmacokinetics, toxicology, and quality control of gardeniae fructus",
      author: "Wang L, Chen S, Liu S, Biu AM, Han Y, Jin X, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2024-02-10",
      doi: "10.1016/j.jep.2023.117397",
      pmid: "37956915",
      url: "https://doi.org/10.1016/j.jep.2023.117397",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    xiao2017: {
      title: "Chemistry and bioactivity of Gardenia jasminoides",
      author: "Xiao W, Li S, Wang S, Ho CT",
      journal: "Journal of Food and Drug Analysis",
      publicationDate: "2017-01-01",
      doi: "10.1016/j.jfda.2016.11.005",
      pmid: "28911543",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9333430/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    shang2025: {
      title: "Clinical challenges in diagnosing idiopathic mesenteric phlebosclerotic colitis: two case reports and an up-to-date literature review",
      author: "Shang M, Yin L, Li Z, Gan J, Wang J",
      journal: "Frontiers in Gastroenterology",
      publicationDate: "2025-04-15",
      doi: "10.3389/fgstr.2025.1549662",
      pmid: "41822283",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12952368/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Zhi Zi", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Gardeniae Fructus", type: "TRADITIONAL_NAME" },
    { name: "Cape Jasmine", type: "COMMON_NAME" },
    { name: "Sanshishi", type: "REGIONAL_NAME", region: "Japan" },
  ],
  constituents: [
    { name: "Geniposide", slug: "geniposide", type: "iridoid glycoside" },
    { name: "Crocin", slug: "crocin", type: "carotenoid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as zhi zi. Used to \"clear heat\" and \"cool the blood\", usually with other herbs, for fever and jaundice.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "The dried fruit of gardenia (zhi zi) is used in traditional Chinese medicine to \"clear heat\", increase urine and \"cool the blood\". It's usually combined with other herbs for fever and jaundice.\n\nTechnical detail: traditional actions include purging fire, eliminating restlessness, clearing heat and promoting diuresis; used for damp-heat syndrome.",
      source: "wang2024",
    },
    {
      category: "TRADITIONAL",
      summary: "Gardenia fruit is also commonly used as a natural yellow dye.",
      source: "xiao2017",
    },
    {
      category: "PRECLINICAL",
      summary:
        "More than 215 compounds have been found in the fruit, including iridoids such as geniposide and the yellow pigment crocin. In lab and animal studies, it reduced inflammation, acted as an antioxidant, eased fatigue, prevented blood clots and protected the liver and gallbladder. Other studies report effects on blood sugar, low mood and sleep quality.\n\nTechnical detail: genipin and crocin are the two major bioactive phytochemical series.",
      source: "wang2024",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Long-term use of gardenia can cause side effects and toxic reactions. Some processing methods reduce these.",
      source: "wang2024",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Long-term use of Chinese herbal medicines containing gardenia fruit has been linked to mesenteric phlebosclerosis. This is a rare condition in which the veins of the bowel harden and the right side of the colon loses blood supply. In two reported cases, stopping the herbal medicine and managing other health conditions kept it from getting worse.\n\nTechnical detail: idiopathic mesenteric phlebosclerotic colitis (IMP); mesenteric venous sclerosis and calcification.",
      source: "shang2025",
    },
  ],
  symptoms: [
    {
      slug: "fever",
      notes: "Used in traditional Chinese medicine, with other herbs, for fever.",
    },
  ],
});
