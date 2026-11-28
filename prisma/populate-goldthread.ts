import { run } from "./lib/populate-herb";

// Goldthread (Coptis chinensis), the Chinese medicine huang lian. From a 2019
// review of Coptidis Rhizoma's traditional uses, chemistry, pharmacology and
// toxicology (Wang et al.), a 2022 meta-analysis of huang lian formulas added
// to metformin in type 2 diabetes (Pan et al.) and the NCCIH goldenseal fact
// sheet for berberine warnings.

run({
  name: "Goldthread",
  profile: {
    family: "Ranunculaceae",
    genus: "Coptis",
    species: "chinensis",
    nativeRange: "Central and southern China",
    partsUsed: "The yellow rhizome (underground stem)",
  },
  sources: {
    wang2019: {
      title: "Coptidis Rhizoma: a comprehensive review of its traditional uses, botany, phytochemistry, pharmacology and toxicology",
      author: "Wang J, Wang L, Lou GH, Zeng HR, Hu J, Huang QW, et al.",
      journal: "Pharmaceutical Biology",
      publicationDate: "2019-12-01",
      doi: "10.1080/13880209.2019.1577466",
      pmid: "30963783",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6461078/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    pan2022: {
      title:
        "Systematic review and meta-analysis of Coptis chinensis Franch.-containing traditional Chinese medicine as an adjunct therapy to metformin in the treatment of type 2 diabetes mellitus",
      author: "Pan L, Zhai X, Duan Z, Xu K, Liu G",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2022-09-08",
      doi: "10.3389/fphar.2022.956313",
      pmid: "36160405",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9492976/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    nccih: {
      title: "Goldenseal: Usefulness and Safety",
      organization: "National Center for Complementary and Integrative Health (NIH)",
      publicationDate: "2025-02-01",
      url: "https://www.nccih.nih.gov/health/goldenseal",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
  },
  synonyms: [
    { name: "Huang Lian", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Coptidis Rhizoma", type: "TRADITIONAL_NAME" },
    { name: "Chinese Goldthread", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Berberine", slug: "berberine", type: "alkaloid" }],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as huang lian. Used for bacterial dysentery, diabetes, whooping cough, sore throat, mouth ulcers and eczema.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Goldthread, known in China as huang lian, is a small plant whose bright yellow underground stem is a major Chinese medicine. It's widely used in China for:\n- Bacterial dysentery\n- Diabetes\n- Whooping cough\n- Sore throat and mouth ulcers\n- Eczema",
      source: "wang2019",
    },
    {
      category: "PRECLINICAL",
      summary:
        "128 natural compounds have been found in goldthread, mainly alkaloids. Berberine is its most important active compound. In lab and animal studies, its extracts and compounds acted against bacteria, viruses, fungi, diabetes and cancer, and protected the heart.",
      source: "wang2019",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2022 review pooled 33 Chinese trials with 2,846 people with type 2 diabetes. Adding goldthread-containing formulas to metformin improved blood sugar, long-term blood sugar (HbA1c), insulin and blood fats more than metformin alone. The quality of the evidence for fasting blood sugar was rated moderate, and there was some publication bias.\n\nTechnical detail: FBG MD −1.16; HbA1c −0.78%; HOMA-IR −0.77; LDL-C −0.70; TG −0.57 (units as reported). Funnel plot, Egger's test and trim-and-fill indicated moderate publication bias.",
      source: "pan2022",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description: "Berberine is both goldthread's most important active compound and its main toxic compound.",
      source: "wang2019",
    },
    {
      category: "PREGNANCY",
      description:
        "Berberine can harm newborns. The US National Institutes of Health advises that women who are pregnant or breastfeeding shouldn't use goldenseal, another berberine-rich plant, and that it shouldn't be given to infants, for this reason.",
      source: "nccih",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Berberine-containing herbs may change how the body processes many medicines. In one study, goldenseal extract lowered levels of the diabetes drug metformin by about 25%, enough to affect blood sugar control. If you take any medicine, talk with your health care provider before using goldthread.",
      source: "nccih",
    },
  ],
  symptoms: [
    {
      slug: "high-blood-sugar",
      notes: "Goldthread formulas added to metformin improved blood sugar in pooled Chinese trials.",
    },
    {
      slug: "diarrhea",
      notes: "A traditional Chinese remedy for bacterial dysentery.",
    },
    {
      slug: "sore-throat",
      notes: "Traditionally used in China for sore throat and mouth ulcers.",
    },
  ],
});
