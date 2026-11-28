import { run } from "./lib/populate-herb";

// Bupleurum (Bupleurum chinense), the Chinese medicine chai hu (Radix
// Bupleuri), from a 2017 review of its traditional uses, pharmacology and
// toxicology (Yang et al.) and a 2018 review of the pharmacology and
// toxicology of saikosaponins (Li et al.).

run({
  name: "Bupleurum",
  profile: {
    family: "Apiaceae",
    genus: "Bupleurum",
    species: "chinense",
    nativeRange: "China, Korea and Japan",
    partsUsed: "The dried root",
  },
  sources: {
    yang2017: {
      title: "Radix Bupleuri: A Review of Traditional Uses, Botany, Phytochemistry, Pharmacology, and Toxicology",
      author: "Yang F, Dong X, Yin X, Wang W, You L, Ni J",
      journal: "BioMed Research International",
      publicationDate: "2017-05-16",
      doi: "10.1155/2017/7597596",
      pmid: "28593176",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5448051/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    li2018: {
      title: "A comprehensive review and perspectives on pharmacology and toxicology of saikosaponins",
      author: "Li X, Li X, Huang N, Liu R, Sun R",
      journal: "Phytomedicine",
      publicationDate: "2018-11-15",
      doi: "10.1016/j.phymed.2018.09.174",
      pmid: "30466994",
      url: "https://doi.org/10.1016/j.phymed.2018.09.174",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Chai Hu", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Radix Bupleuri", type: "TRADITIONAL_NAME" },
    { name: "Thorowax", type: "COMMON_NAME" },
    { name: "Saiko", type: "REGIONAL_NAME", region: "Japan" },
  ],
  constituents: [{ name: "Saikosaponins", slug: "saikosaponins", type: "triterpenoid saponin" }],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as chai hu, first recorded about 200 AD. Used for colds with fever, influenza, malaria, hepatitis and menstrual disorders.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Bupleurum root (chai hu) has been used as medicine for more than 2,000 years in China, Japan and Korea. It was first recorded in the Shennong Bencao Jing around 200 AD. Traditional uses include:\n- Colds with fever, and influenza\n- Inflammation and pain\n- Malaria\n- Hepatitis\n- Menstrual disorders",
      source: "yang2017",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The root contains saponins (called saikosaponins), essential oils, flavonoids and other compounds. In lab and animal studies, its extracts and compounds reduced inflammation and fever, acted against cancer cells, germs and viruses, and protected the liver and nerves.\n\nTechnical detail: in mice, raw and vinegar-baked root (5 g/kg/day for 14 days) protected against CCl4 liver injury, with the processed root more effective.",
      source: "yang2017",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Saikosaponins, the main active compounds, have shown effects against inflammation, viruses and cancer in lab and animal studies, and both protective and harmful effects on liver scarring. Bupleurum is sold in China in tablets such as Chai Hu Shu Gan and Xiao Yao Wan.\n\nTechnical detail: mainly saikosaponins a, c and d; contradictory roles in apoptosis, oxidative stress and liver fibrosis.",
      source: "li2018",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Bupleurum can damage the liver, especially at high doses and with long-term use. Signs of liver injury from it have included raised liver enzymes, hepatitis and jaundice (yellowing of the skin and eyes).",
      source: "yang2017",
    },
    {
      category: "TOXICITY",
      description:
        "Both sudden liver damage from overdose and slowly building liver damage from long-term use have been reported with saikosaponins and bupleurum root.",
      source: "li2018",
    },
  ],
  symptoms: [
    {
      slug: "fever",
      notes: "A traditional remedy for colds with fever and influenza in China, Japan and Korea.",
    },
    {
      slug: "colds-and-congestion",
      notes: "Traditionally used for the common cold and influenza.",
    },
    {
      slug: "liver-safety-warnings",
      notes: "Can damage the liver, especially at high doses or with long-term use.",
    },
    {
      slug: "menstrual-discomfort",
      notes: "Traditionally used in Chinese medicine for menstrual disorders.",
    },
  ],
});
