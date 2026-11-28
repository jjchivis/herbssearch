import { run } from "./lib/populate-herb";

// Banaba (Lagerstroemia speciosa), from a 2012 review of its efficacy and
// safety (Stohs et al.), a 2026 review of corosolic acid (Xu et al.), a 2021
// randomized trial in metabolic syndrome (López-Murillo et al.) and a 2010
// case report of kidney injury with corosolic acid (Zheng et al.).

run({
  name: "Banaba",
  profile: {
    family: "Lythraceae",
    genus: "Lagerstroemia",
    species: "speciosa",
    nativeRange: "Tropical Asia, including India, Southeast Asia and the Philippines",
    partsUsed: "The leaves",
  },
  sources: {
    stohs2012: {
      title: "A review of the efficacy and safety of banaba (Lagerstroemia speciosa L.) and corosolic acid",
      author: "Stohs SJ, Miller H, Kaats GR",
      journal: "Phytotherapy Research",
      publicationDate: "2012-03-01",
      doi: "10.1002/ptr.3664",
      pmid: "22095937",
      url: "https://doi.org/10.1002/ptr.3664",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    xu2026: {
      title: "A review of the pharmacological mechanism of corosolic acid",
      author: "Xu X, Zhao Z, Zhang J, Shi L, Gao W, Yang X, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2026-03-18",
      doi: "10.3389/fphar.2026.1723882",
      pmid: "41929254",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13038982/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    lopez2021: {
      title: "Effect of Banaba (Lagerstroemia speciosa) on Metabolic Syndrome, Insulin Sensitivity, and Insulin Secretion",
      author: "López-Murillo LD, González-Ortiz M, Martínez-Abundis E, Cortez-Navarrete M, Pérez-Rubio KG",
      journal: "Journal of Medicinal Food",
      publicationDate: "2021-11-02",
      doi: "10.1089/jmf.2021.0039",
      pmid: "34726501",
      url: "https://doi.org/10.1089/jmf.2021.0039",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    zheng2010: {
      title: "Corosolic acid-induced acute kidney injury and lactic acidosis in a patient with impaired kidney function",
      author: "Zheng JQ, Zheng CM, Lu KC",
      journal: "American Journal of Kidney Diseases",
      publicationDate: "2010-08-01",
      doi: "10.1053/j.ajkd.2010.06.002",
      pmid: "20659629",
      url: "https://doi.org/10.1053/j.ajkd.2010.06.002",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Queen's Crape Myrtle", type: "COMMON_NAME" },
    { name: "Pride of India", type: "COMMON_NAME" },
    { name: "Jarul", type: "REGIONAL_NAME", region: "India and Bangladesh" },
  ],
  constituents: [
    { name: "Corosolic Acid", slug: "corosolic-acid", type: "triterpene" },
    { name: "Ellagitannins", slug: "ellagitannins", type: "polyphenol" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Banaba is a flowering tree. Its leaf extracts have been used for many years in folk medicine to treat diabetes. The first research study on it was published in 1940.",
      source: "stohs2012",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The leaves' blood-sugar-lowering effect is linked to corosolic acid and to tannins called ellagitannins. In lab and animal studies, corosolic acid has also been studied for effects on blood fats, inflammation, germs and cancer. It seems to work in several ways, such as helping cells take up sugar and slowing the breakdown of starches.\n\nTechnical detail: proposed mechanisms include enhanced cellular glucose uptake, impaired hydrolysis of sucrose and starch, decreased gluconeogenesis and lipid regulation via PPAR, MAPK and NF-κB.",
      source: "stohs2012",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Corosolic acid is sometimes called \"plant insulin\". A 2026 review found promising lab and animal results, but a big gap remains between these findings and solid proof in people.\n\nTechnical detail: reported preclinical activities are hypoglycemic, anticancer, anti-inflammatory, antioxidant and cardiovascular-protective, via pathways including AMPK, NF-κB and YAP.",
      source: "xu2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Pure corosolic acid has been reported to lower blood sugar within 60 minutes in people.",
      source: "stohs2012",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial with 24 people with metabolic syndrome, banaba (500 mg twice a day) lowered fasting blood sugar, systolic blood pressure and triglycerides compared with the start. 8 of the 12 people taking banaba no longer met the criteria for metabolic syndrome. The trial was very small.\n\nTechnical detail: randomized, double-blind, placebo-controlled (NCT02767869). Systolic BP 121.5 → 116.3 mmHg; fasting glucose 5.9 → 5.7 mmol/L; triglycerides 2.3 → 1.7 mmol/L; insulin AUC and total insulin secretion also fell.",
      source: "lopez2021",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description: "A 2012 review found no side effects reported in animal studies or controlled human trials of banaba.",
      source: "stohs2012",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Corosolic acid, the main active compound in banaba supplements, was linked to sudden kidney damage and lactic acidosis (a dangerous build-up of acid in the blood) in a person who already had poor kidney function.",
      source: "zheng2010",
    },
  ],
  symptoms: [
    {
      slug: "high-blood-sugar",
      notes: "A traditional diabetes remedy; small trials found banaba and corosolic acid lowered blood sugar.",
    },
    {
      slug: "high-blood-pressure",
      notes: "Systolic blood pressure fell in a small 12-week trial in people with metabolic syndrome.",
    },
  ],
});
