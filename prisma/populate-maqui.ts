import { run } from "./lib/populate-herb";

// Maqui (Aristotelia chilensis), from a systematic review of human trials
// (Arce-Johnson et al. 2026), a review of its effects on metabolism and its
// use by the Mapuche (Martchenko et al. 2024), a blood sugar trial (Hidalgo et
// al. 2014), and two dry eye trials (Yamashita et al. 2018; Kundu et al. 2023). No source giving a drug interaction was found, so
// none is stated.

run({
  name: "Maqui",
  profile: {
    family: "Elaeocarpaceae",
    genus: "Aristotelia",
    species: "chilensis",
    nativeRange: "Chile",
    partsUsed: "The berries",
  },
  sources: {
    arce: {
      title: "Clinical Evidence on the Health Effects of Aristotelia chilensis (Maqui Berry) Supplementation: A Systematic Review of Human Trials",
      author: "Arce-Johnson P, Rodríguez-Alvarez Y, Vallejos Sierra CG, Romero-Romero JL, et al.",
      journal: "Antioxidants",
      publicationDate: "2026-05-22",
      doi: "10.3390/antiox15060654",
      pmid: "42351960",
      url: "https://doi.org/10.3390/antiox15060654",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    martchenko: {
      title: "Physiologic effects of the maqui berry (Aristotelia chilensis): a focus on metabolic homeostasis",
      author: "Martchenko A, Papaelias A, Bolz SS",
      journal: "Food & Function",
      publicationDate: "2024-05-07",
      doi: "10.1039/d3fo02524a",
      pmid: "38618933",
      url: "https://doi.org/10.1039/d3fo02524a",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hidalgo: {
      title: "Delphinol® standardized maqui berry extract reduces postprandial blood glucose increase in individuals with impaired glucose regulation by novel mechanism of sodium glucose cotransporter inhibition",
      author: "Hidalgo J, Flores C, Hidalgo MA, Perez M, et al.",
      journal: "Panminerva Medica",
      publicationDate: "2014-06-01",
      pmid: "24861886",
      url: "https://pubmed.ncbi.nlm.nih.gov/24861886/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    yamashita: {
      title: "Effects of MaquiBright® on improving eye dryness and fatigue in humans: A randomized, double-blind, placebo-controlled trial",
      author: "Yamashita SI, Suzuki N, Yamamoto K, Iio SI, et al.",
      journal: "Journal of Traditional and Complementary Medicine",
      publicationDate: "2018-11-22",
      doi: "10.1016/j.jtcme.2018.11.001",
      pmid: "31193920",
      url: "https://doi.org/10.1016/j.jtcme.2018.11.001",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kundu: {
      title: "Effect of maqui-berry extract in dry eye disease - A clinical and molecular analysis",
      author: "Kundu G, Shetty R, D'Souza S, Gorimanipalli B, et al.",
      journal: "Indian Journal of Ophthalmology",
      publicationDate: "2023-04-01",
      doi: "10.4103/IJO.IJO_2909_22",
      pmid: "37026311",
      url: "https://doi.org/10.4103/IJO.IJO_2909_22",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Maqui Berry", type: "COMMON_NAME" },
    { name: "Macqui", type: "COMMON_NAME" },
    { name: "Chilean Wineberry", type: "COMMON_NAME" },
    { name: "Aristotelia macqui", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [
    { name: "Anthocyanins", slug: "anthocyanins", type: "flavonoid" },
    { name: "Delphinidin", slug: "delphinidin", type: "anthocyanidin" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "The Mapuche people of Chile have used maqui berries for generations to treat a range of illnesses.",
      source: "martchenko",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 12 human trials found that maqui taken before a meal fairly consistently lowered the rise in blood sugar after eating. Taken for weeks or months, its effects on long-term blood sugar, cholesterol and heart markers were small and inconsistent. The trials were small and short, and the review called for larger ones.\n\nTechnical detail: certainty of evidence ranged from moderate to very low (GRADE). Two authors work for a Chilean berry-growing company that supported the review.",
      source: "arce",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 10 people with borderline high blood sugar, a maqui extract taken before a rice meal lowered the rise in blood sugar and insulin compared with a placebo.\n\nTechnical detail: double-blind crossover trial of Delphinol, standardized to at least 25% delphinidins. Lab work suggested delphinidin slows sugar uptake in the gut by blocking the sodium-glucose transporter.",
      source: "hidalgo",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 74 Japanese office workers with dry, tired eyes, a daily maqui extract capsule for 4 weeks increased tear production compared with a placebo and eased eye fatigue after screen work.\n\nTechnical detail: 60 mg/day MaquiBright; Schirmer's test rose by 6.4 mm. The trial was run by a contract research company.",
      source: "yamashita",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 20 people with dry eye disease, 2 months of maqui extract improved symptoms and tear production compared with a placebo, and lowered signs of inflammation in the tears. Tear film stability didn't change.",
      source: "kundu",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "No serious side effects were reported in the human trials, and liver and kidney blood tests generally stayed normal. Mild stomach upset or headache was uncommon. The trials were short, so rare or long-term side effects can't be ruled out.",
      source: "arce",
    },
  ],
  symptoms: [
    {
      slug: "high-blood-sugar",
      notes: "Taken before a meal, maqui lowered the rise in blood sugar in small trials; long-term effects were inconsistent.",
    },
  ],
  preparations: [
    {
      slug: "extract",
      notes: "Standardized maqui berry extracts (30 to 60 mg a day) were used in the eye trials.",
      source: "arce",
    },
    {
      slug: "capsule",
      notes: "The dry eye trials gave the extract as a daily capsule.",
      source: "yamashita",
    },
  ],
});
