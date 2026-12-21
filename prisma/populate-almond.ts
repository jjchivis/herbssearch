import { run } from "./lib/populate-herb";

// Almond (Prunus dulcis), from two meta-analyses of almonds and blood fats
// (Lee-Bravatti et al. 2019; Musa-Veloso et al. 2025, Almond Board-funded), a
// 5-month trial in prediabetes (Gravesteijn et al. 2023), a gut trial
// (Creedon et al. 2022, part-funded by the Almond Board), a meal study
// (Josse et al. 2007), a European tree-nut allergy meta-analysis
// (Spolidoro et al. 2024), a bitter-almond poisoning case (Arabizadeh et al.
// 2024) and the RHS plant profile.

run({
  name: "Almond",
  profile: {
    family: "Rosaceae",
    genus: "Prunus",
    species: "dulcis",
    nativeRange: "Southern Europe and southwest Asia",
    partsUsed: "The seed (nut)",
  },
  sources: {
    leebravatti: {
      title: "Almond Consumption and Risk Factors for Cardiovascular Disease: A Systematic Review and Meta-analysis of Randomized Controlled Trials",
      author: "Lee-Bravatti MA, Wang J, Avendano EE, King L, et al.",
      journal: "Advances in Nutrition",
      publicationDate: "2019-11-01",
      doi: "10.1093/advances/nmz043",
      pmid: "31243439",
      url: "https://doi.org/10.1093/advances/nmz043",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    musaveloso: {
      title: "Blood Lipid Levels in Response to Almond Consumption: A Systematic Review and Meta-Analysis of Randomized Controlled Trials",
      author: "Musa-Veloso K, Gauntlett C, Geronimo K, Vicente I, et al.",
      journal: "Nutrients",
      publicationDate: "2025-08-28",
      doi: "10.3390/nu17172791",
      pmid: "40944180",
      url: "https://doi.org/10.3390/nu17172791",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    gravesteijn: {
      title: "The effects of long-term almond consumption on whole-body insulin sensitivity, postprandial glucose responses, and 48 h continuous glucose concentrations in males and females with prediabetes",
      author: "Gravesteijn E, Mensink RP, Plat J",
      journal: "European Journal of Nutrition",
      publicationDate: "2023-09-01",
      doi: "10.1007/s00394-023-03178-w",
      pmid: "37258943",
      url: "https://doi.org/10.1007/s00394-023-03178-w",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    creedon: {
      title: "The impact of almonds and almond processing on gastrointestinal physiology, luminal microbiology, and gastrointestinal symptoms: a randomized controlled trial and mastication study",
      author: "Creedon AC, Dimidi E, Hung ES, Rossi M, et al.",
      journal: "The American Journal of Clinical Nutrition",
      publicationDate: "2022-12-19",
      doi: "10.1093/ajcn/nqac265",
      pmid: "36130222",
      url: "https://doi.org/10.1093/ajcn/nqac265",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    josse: {
      title: "Almonds and postprandial glycemia--a dose-response study",
      author: "Josse AR, Kendall CW, Augustin LS, Ellis PR, et al.",
      journal: "Metabolism: Clinical and Experimental",
      publicationDate: "2007-03-01",
      doi: "10.1016/j.metabol.2006.10.024",
      pmid: "17292730",
      url: "https://doi.org/10.1016/j.metabol.2006.10.024",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    spolidoro: {
      title: "Prevalence of tree nut allergy in Europe: A systematic review and meta-analysis",
      author: "Spolidoro GCI, Lisik D, Nyassi S, Ioannidou A, et al.",
      journal: "Allergy",
      publicationDate: "2024-02-01",
      doi: "10.1111/all.15905",
      pmid: "37792850",
      url: "https://doi.org/10.1111/all.15905",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    arabizadeh: {
      title: "Cyanide poisoning after bitter almond ingestion: \"A rare case report\"",
      author: "Arabizadeh N, Mahmoudi M, Gandomani LM, Eizadi-Mood N",
      journal: "Clinical Case Reports",
      publicationDate: "2024-01-08",
      doi: "10.1002/ccr3.8418",
      pmid: "38197062",
      url: "https://doi.org/10.1002/ccr3.8418",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Prunus dulcis (almond)",
      organization: "Royal Horticultural Society",
      url: "https://www.rhs.org.uk/plants/13964/prunus-dulcis/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Sweet Almond", type: "COMMON_NAME" },
    { name: "Prunus amygdalus", type: "SCIENTIFIC_SYNONYM" },
    { name: "Amygdalus communis", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "The almond is a small, spreading tree from southern Europe and southwest Asia. Its scented pink or white blossom comes very early in the year, and is followed by green fruits that hold the edible nut.",
      source: "rhs",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 15 trials (534 people) found that eating almonds lowered total and LDL (\"bad\") cholesterol and body weight a little. It slightly lowered HDL (\"good\") cholesterol too. Triglycerides and blood pressure didn't change. Almond amounts differed a lot between trials.\n\nTechnical detail: LDL −5.8 mg/dL; total cholesterol −10.7 mg/dL; weight −1.4 kg; doses near 42.5 g a day.",
      source: "leebravatti",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A larger review of 48 almond comparisons (2,485 adults without heart disease) also found modest drops in LDL and total cholesterol. This review was funded by the Almond Board of California, and the authors' company does paid work for the Almond Board.\n\nTechnical detail: LDL −0.13 mmol/L; total cholesterol −0.16 mmol/L.",
      source: "musaveloso",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 43 adults with prediabetes and overweight, eating 50 g of almonds a day for 5 months, without detailed diet advice, made blood sugar control worse. Insulin sensitivity dropped and blood sugar after meals rose. People also gained weight because almonds were added to, rather than replacing, other foods. The authors had no conflicts of interest.",
      source: "gravesteijn",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small study of 9 healthy adults, adding almonds to a white bread meal lowered the rise in blood sugar afterward. More almonds gave a bigger effect.",
      source: "josse",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 79 healthy adults, swapping usual snacks for whole or ground almonds (56 g a day) for 4 weeks raised butyrate, a helpful compound made by gut bacteria, without causing gut symptoms. Gut bacteria types didn't change. The trial was part-funded by the Almond Board of California.",
      source: "creedon",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Almond is a tree nut and can cause allergic reactions. Across European studies, about 2% of people reported a current almond allergy.",
      source: "spolidoro",
    },
    {
      category: "TOXICITY",
      description:
        "Bitter almonds can cause cyanide poisoning. A 36-year-old woman who ate about 40 bitter almonds developed vomiting, confusion and severe acid buildup in the blood, and became unconscious. She needed a breathing tube and the antidote sodium nitrite, and recovered.",
      source: "arabizadeh",
    },
    {
      category: "DOSAGE",
      description:
        "Almonds are energy-dense. In a 5-month trial, people who added 50 g a day without cutting back other foods gained weight, and their blood sugar control got worse.",
      source: "gravesteijn",
    },
  ],
  symptoms: [
    { slug: "high-cholesterol", notes: "Reviews of trials found modest drops in LDL and total cholesterol." },
    { slug: "high-blood-sugar", notes: "Mixed: almonds lowered the blood sugar rise after one meal, but 5 months of added almonds worsened blood sugar control in prediabetes." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Whole or ground almonds are eaten as a snack or used in cooking.",
      source: "creedon",
    },
  ],
});
