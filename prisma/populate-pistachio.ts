import { run } from "./lib/populate-herb";

// Pistachio (Pistacia vera), from two meta-analyses of trials (Hadi et al.
// 2023 on blood fats; Baghery et al. 2022 on metabolic syndrome), a trial in
// prediabetes funded by the American Pistachio Growers (Riley et al. 2024), an
// allergy review (Costa et al. 2019), a cashew-pistachio allergy treatment
// study (Elizur et al. 2022), an aflatoxin survey (Alajlouni et al. 2025) and
// the RHS plant profile.

run({
  name: "Pistachio",
  profile: {
    family: "Anacardiaceae",
    genus: "Pistacia",
    species: "vera",
    partsUsed: "The seed (nut)",
  },
  sources: {
    hadi: {
      title: "Consumption of pistachio nuts positively affects lipid profiles: A systematic review and meta-analysis of randomized controlled trials",
      author: "Hadi A, Asbaghi O, Kazemi M, Haghighian HK, et al.",
      journal: "Critical Reviews in Food Science and Nutrition",
      publicationDate: "2023-01-01",
      doi: "10.1080/10408398.2021.2018569",
      pmid: "34933637",
      url: "https://doi.org/10.1080/10408398.2021.2018569",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    baghery: {
      title: "The effect of pistachio supplementation on metabolic syndrome and its components in adults: a systematic review and meta-analysis of randomized controlled trials",
      author: "Baghery F, Mohammadifard N, Khanamani Falahati-Pour S",
      journal: "Nutrition Reviews",
      publicationDate: "2022-09-05",
      doi: "10.1093/nutrit/nuac027",
      pmid: "35689651",
      url: "https://doi.org/10.1093/nutrit/nuac027",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    riley: {
      title: "Intake of Pistachios as a Nighttime Snack Has Similar Effects on Short- and Longer-Term Glycemic Control Compared with Education to Consume 1-2 Carbohydrate Exchanges in Adults with Prediabetes: A 12-Wk Randomized Crossover Trial",
      author: "Riley TM, Kris-Etherton PM, Hart TL, Petersen KS",
      journal: "The Journal of Nutrition",
      publicationDate: "2024-04-01",
      doi: "10.1016/j.tjnut.2024.01.021",
      pmid: "38278217",
      url: "https://doi.org/10.1016/j.tjnut.2024.01.021",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    costa: {
      title: "Pistachio nut allergy: An updated overview",
      author: "Costa J, Silva I, Vicente AA, Oliveira MBPP, et al.",
      journal: "Critical Reviews in Food Science and Nutrition",
      publicationDate: "2019-01-01",
      doi: "10.1080/10408398.2017.1379947",
      pmid: "28925724",
      url: "https://doi.org/10.1080/10408398.2017.1379947",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    elizur: {
      title: "Cashew oral immunotherapy for desensitizing cashew-pistachio allergy (NUT CRACKER study)",
      author: "Elizur A, Appel MY, Nachshon L, Levy MB, et al.",
      journal: "Allergy",
      publicationDate: "2022-06-01",
      doi: "10.1111/all.15212",
      pmid: "35000223",
      url: "https://doi.org/10.1111/all.15212",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    alajlouni: {
      title: "Assessing aflatoxin exposure risk from imported nuts in the Jordan market",
      author: "Alajlouni AM, Alkadri D, Abu-Hardan MS, Al-Sakaji AA",
      journal: "Toxicology Reports",
      publicationDate: "2025-12-16",
      doi: "10.1016/j.toxrep.2025.102190",
      pmid: "41502778",
      url: "https://doi.org/10.1016/j.toxrep.2025.102190",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Pistacia vera (fustuq)",
      organization: "Royal Horticultural Society",
      url: "https://www.rhs.org.uk/plants/121998/pistacia-vera/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Fustuq", type: "COMMON_NAME" },
    { name: "Green Almond", type: "COMMON_NAME" },
  ],
  constituents: [],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Pistachio is the best-known member of its genus, a group of shrubs and small trees in the cashew family. It's grown for its edible seeds.",
      source: "rhs",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 12 trials found that eating pistachios lowered total cholesterol, LDL (\"bad\") cholesterol and triglycerides in adults. HDL (\"good\") cholesterol didn't change. The authors called for larger studies.\n\nTechnical detail: total cholesterol −7.5 mg/dL; LDL −3.8 mg/dL; triglycerides −11.2 mg/dL.",
      source: "hadi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 17 trials (940 adults) found that pistachios slightly lowered systolic blood pressure, triglycerides and fasting blood sugar, and slightly raised HDL cholesterol. Waist size, diastolic blood pressure and body weight didn't change.\n\nTechnical detail: systolic BP −2.9 mmHg; triglycerides −16.8 mg/dL; fasting glucose −3.6 mg/dL; HDL +1.4 mg/dL.",
      source: "baghery",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 66 adults with prediabetes, eating 57 g of pistachios as a bedtime snack for 12 weeks didn't improve blood sugar, cholesterol or blood pressure compared with advice to eat a small carbohydrate snack. Diet quality improved. The trial was funded by the American Pistachio Growers.",
      source: "riley",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Pistachio is a tree nut that can cause moderate to severe allergic reactions. Pistachio allergy is closely tied to cashew allergy, and seems to be becoming more common worldwide.",
      source: "costa",
    },
    {
      category: "ALLERGY",
      description:
        "In a study of people aged 4 and up with cashew allergy, 35 were also allergic to pistachio. After treatment to build tolerance to cashew, all 35 could also tolerate pistachio.",
      source: "elizur",
    },
    {
      category: "CONTAMINATION",
      description:
        "In a survey of 180 nut samples from markets in Jordan, 13% contained aflatoxins (toxins), and pistachios had the highest contamination rate. The estimated exposure suggested a possible health risk.",
      source: "alajlouni",
    },
  ],
  symptoms: [
    { slug: "high-cholesterol", notes: "Reviews of trials found modest drops in total and LDL cholesterol and triglycerides." },
    { slug: "high-blood-pressure", notes: "A review of trials found a small drop in systolic blood pressure." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Eaten as a snack nut; trials used roasted, unsalted pistachios.",
      source: "riley",
    },
  ],
});
