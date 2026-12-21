import { run } from "./lib/populate-herb";

// Bibhitaki (Terminalia bellirica), from a review of the plant (Gupta et al.
// 2020), a uric acid trial (Usharani et al. 2016), a mouth-rinse study
// (Saxena et al. 2017), Memorial Sloan Kettering Cancer Center's About Herbs
// page on Triphala and the Royal Horticultural Society plant profile.

run({
  name: "Bibhitaki",
  profile: {
    family: "Combretaceae",
    genus: "Terminalia",
    species: "bellirica",
    nativeRange: "South and Southeast Asia",
    partsUsed: "The dried fruit",
  },
  sources: {
    gupta: {
      title: "Terminalia bellirica (Gaertn.) roxb. (Bahera) in health and disease: A systematic and comprehensive review",
      author: "Gupta A, Kumar R, Bhattacharyya P, Bishayee A, et al.",
      journal: "Phytomedicine",
      publicationDate: "2020-10-01",
      doi: "10.1016/j.phymed.2020.153278",
      pmid: "32781393",
      url: "https://doi.org/10.1016/j.phymed.2020.153278",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    usharani: {
      title: "A randomized, double-blind, placebo-, and positive-controlled clinical pilot study to evaluate the efficacy and tolerability of standardized aqueous extracts of Terminalia chebula and Terminalia bellerica in subjects with hyperuricemia",
      author: "Usharani P, Nutalapati C, Pokuri VK, Kumar CU, et al.",
      journal: "Clinical Pharmacology: Advances and Applications",
      publicationDate: "2016-06-22",
      doi: "10.2147/CPAA.S100521",
      pmid: "27382337",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4922806/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    saxena: {
      title: "Anti Bacterial Efficacy of Terminalia Chebula, Terminalia Bellirica, Embilica Officinalis and Triphala on Salivary Streptococcus Mutans Count - A Linear Randomized Cross Over Trial",
      author: "Saxena S, Lakshminarayan N, Gudli S, Kumar M",
      journal: "Journal of Clinical and Diagnostic Research",
      publicationDate: "2017-02-01",
      doi: "10.7860/JCDR/2017/23558.9355",
      pmid: "28384980",
      url: "https://doi.org/10.7860/JCDR/2017/23558.9355",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mskcc: {
      title: "Triphala",
      organization: "Memorial Sloan Kettering Cancer Center, About Herbs",
      publicationDate: "2025-05-23",
      url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/triphala",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    rhs: {
      title: "Terminalia bellirica (myrobalan)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/190228/terminalia-bellrica/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Bahera", type: "TRADITIONAL_NAME" },
    { name: "Beleric Myrobalan", type: "COMMON_NAME" },
    { name: "Terminalia bellerica", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Gallic Acid", slug: "gallic-acid", type: "phenolic acid" },
    { name: "Tannins", slug: "tannins", type: "polyphenol" },
  ],
  traditions: [
    {
      slug: "ayurveda",
      notes: "One of the three fruits in Triphala, mixed in equal parts with haritaki and amla.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Bibhitaki is one of the oldest medicinal plants of India, Pakistan, Nepal, Bangladesh, Sri Lanka and Southeast Asia. It is described in Ayurveda, Unani, Siddha and Traditional Chinese Medicine.",
      source: "gupta",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Triphala, a traditional Ayurvedic formula, is made by mixing equal parts of three ground, dried fruits: bibhitaki, haritaki and amla.",
      source: "saxena",
    },
    {
      category: "TRADITIONAL",
      summary: "Bibhitaki is a tree in the Combretaceae family, also known as myrobalan.",
      source: "rhs",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Lab and animal studies suggest bibhitaki may protect the liver and kidneys, lower blood sugar and cholesterol, fight germs and reduce inflammation. Its active compounds include tannins, gallic acid, ellagic acid and chebulagic acid. The reviewers said clinical trials are needed.",
      source: "gupta",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 24-week trial, 110 people with high uric acid (a cause of gout) took bibhitaki extract, haritaki extract, the gout drug febuxostat or a placebo. Bibhitaki 500 mg twice a day lowered uric acid, though less than febuxostat. The company that makes the extract supplied all the capsules.\n\nTechnical detail: randomized, double-blind; serum uric acid 8.07 to 5.78 mg/dL with bibhitaki 500 mg BID vs 8.53 to 4.28 mg/dL with febuxostat 40 mg; product Ayuric (Natreon, Inc.).",
      source: "usharani",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a crossover study of people aged 15 to 40, each person rinsed with bibhitaki, haritaki, amla and Triphala in turn. Triphala reduced cavity-causing bacteria in saliva more than any of the single fruits.\n\nTechnical detail: 15 mL of 10% aqueous rinse; Streptococcus mutans counts at 5 and 60 minutes.",
      source: "saxena",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In a 24-week trial, no one taking bibhitaki extract reported side effects. The trial was small.",
      source: "usharani",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Triphala, which contains bibhitaki, may increase side effects of medicines processed by certain liver enzymes.\n\nTechnical detail: CYP3A4 and CYP2D6 substrates.",
      source: "mskcc",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "Triphala, which contains bibhitaki, rarely causes stomach or bowel side effects.",
      source: "mskcc",
    },
  ],
  symptoms: [
    { slug: "joint-discomfort", notes: "Lowered uric acid, which causes gout, in one company-supplied trial." },
  ],
  preparations: [
    { slug: "capsule", notes: "Capsules of 250 or 500 mg extract were taken twice a day.", source: "usharani" },
    { slug: "powder", notes: "Ground dried fruit is mixed with haritaki and amla to make Triphala.", source: "saxena" },
  ],
});
