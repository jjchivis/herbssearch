import { run } from "./lib/populate-herb";

// Marcela (Achyrocline satureioides), from a 2025 randomized, placebo-
// controlled, open-label trial in mild viral respiratory infections (Bastos et
// al.) and a 2024 lab study of the traditional infusion on human neural cells
// (Mânica da Cruz et al.).

run({
  name: "Marcela",
  profile: {
    family: "Asteraceae",
    genus: "Achyrocline",
    species: "satureioides",
    nativeRange: "Southern Brazil, Uruguay, Argentina and Paraguay",
    partsUsed: "The flower heads (inflorescences)",
  },
  sources: {
    bastos2025: {
      title: "Validation of a Traditional Medicine, Achyrocline satureioides Infusion, for the Improvement of Mild Respiratory Infection Symptoms: A Randomized, Placebo-Controlled and Open-Label Clinical Trial",
      author: "Bastos CIM, Dani C, Cechinel LR, Neves AHDS, Rasia FB, Lamers ML, et al.",
      journal: "Pharmaceuticals",
      publicationDate: "2025-06-09",
      doi: "10.3390/ph18060861",
      pmid: "40573256",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12196206/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    manica2024: {
      title: "Achyrocline satureioides infusion, popularly prepared and consumed, has an in vitro protective effect on human neural cells exposed to rotenone",
      author: "Mânica da Cruz IB, Chelotti ME, Turra BO, Cardoso de Afonso Bonotto N, Pulcinelli DF, Kerkhoff Escher AL, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2024-05-17",
      doi: "10.1016/j.jep.2024.118350",
      pmid: "38763375",
      url: "https://doi.org/10.1016/j.jep.2024.118350",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Macela", type: "TRADITIONAL_NAME", region: "Brazil" },
    { name: "Marcela-do-campo", type: "TRADITIONAL_NAME", region: "Brazil" },
  ],
  constituents: [
    { name: "Quercetin", slug: "quercetin", type: "flavonoid" },
    { name: "Achyrobichalcone", slug: "achyrobichalcone", type: "flavonoid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Marcela is a small, aromatic plant of the daisy family from southern South America, with clusters of tiny straw-colored flower heads. A tea of the flowers is widely used in southern Brazil, Uruguay and Argentina for mild viral infections of the nose and throat, and for other conditions.",
      source: "bastos2025",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In some South American countries, marcela is traditionally harvested at dawn on Good Friday. The flower tea is used for many complaints, including mental and emotional ones. Pillows and cushions are stuffed with marcela to ease depression, anxiety and sleep problems.",
      source: "manica2024",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial in Brazil in 2021, 240 adults with mild viral respiratory infections (some with COVID-19) drank marcela tea or apple tea twice a day for 14 days. 138 people completed the study. Marcela helped sore throats and sneezing clear up faster. Unvaccinated people with COVID-19 recovered faster from sore throat, body aches, fever and cough. Participants knew which tea they had, which limits the results.\n\nTechnical detail: randomized, placebo-controlled, open-label; 1.5 g of flower heads in 150 mL of boiling water, infused 15 minutes (Brazilian Pharmacopoeia); control Malus domestica infusion; day 8 dyspnea recovery 64% vs 36.3% (p = 0.037), sneezing 65.8% vs 42.1% (p = 0.034).",
      source: "bastos2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, marcela tea prepared the traditional way protected human nerve cells exposed to rotenone, a toxin. Fewer cells died and there was less cell damage. Normal strengths weren't harmful to the cells, but the highest strength increased cell death.\n\nTechnical detail: SH-SY5Y cells; reduced lipid peroxidation, protein carbonylation and DNA damage (micronucleus assay); 300 µL/mL increased apoptosis.",
      source: "manica2024",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In the 14-day trial, there were no significant side effects. One person stopped taking marcela because of mild stomach discomfort. Its safety in pregnancy, while breastfeeding and alongside medicines hasn't been studied.",
      source: "bastos2025",
    },
  ],
  symptoms: [
    { slug: "sore-throat", notes: "In one trial, marcela tea helped sore throats clear up faster." },
    { slug: "colds-and-congestion", notes: "Traditionally used for mild respiratory infections; eased sneezing faster in a trial." },
    { slug: "anxiety", notes: "Marcela pillows are a folk remedy for anxiety, depression and sleep problems." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "1.5 g of flower heads in 150 mL of boiling water for 15 minutes, twice a day.", source: "bastos2025" },
  ],
});
