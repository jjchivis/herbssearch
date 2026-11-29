import { run } from "./lib/populate-herb";

// Pata de Vaca (Bauhinia forficata), from a 2021 randomized trial in type 2
// diabetes (Tonelli et al.) and a 2022 review of southern South American
// Bauhinia species (Fortunato & Nores).

run({
  name: "Pata de Vaca",
  profile: {
    family: "Fabaceae",
    genus: "Bauhinia",
    species: "forficata",
    nativeRange: "Southern Brazil, Paraguay, Uruguay and northern Argentina",
    partsUsed: "The leaves",
  },
  sources: {
    tonelli2021: {
      title: "Clinical efficacy of capsules containing standardized extract of Bauhinia forficata Link (pata-de-vaca) as adjuvant treatment in type 2 diabetes patients: A randomized, double blind clinical trial",
      author: "Tonelli CA, de Oliveira SQ, Silva Vieira AAD, Biavatti MW, Ritter C, Reginatto FH, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2021-09-07",
      doi: "10.1016/j.jep.2021.114616",
      pmid: "34506937",
      url: "https://doi.org/10.1016/j.jep.2021.114616",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    fortunato2022: {
      title: "\"Cow's Hoof\" (Bauhinia L., Leguminosae): A Review on Pharmacological Properties of Austral South American Species",
      author: "Fortunato RH, Nores MJ",
      journal: "Plants",
      publicationDate: "2022-12-21",
      doi: "10.3390/plants12010031",
      pmid: "36616160",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9823647/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Cow's Hoof", type: "COMMON_NAME" },
    { name: "Cow's Foot", type: "COMMON_NAME" },
    { name: "Pata-de-vaca", type: "TRADITIONAL_NAME", region: "Brazil" },
    { name: "Unha de boi", type: "TRADITIONAL_NAME", region: "Brazil" },
    { name: "Brazilian Orchid Tree", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Flavonoids", slug: "flavonoids", type: "flavonoid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Pata de vaca (\"cow's paw\") is a small tree named for its two-lobed leaves, shaped like a cloven hoof. In Brazil, tea made from the leaves is widely used to treat diabetes. Across southern South America, 10 of the 14 local Bauhinia species are drunk as leaf teas to help control blood sugar and blood fats, and for pain and inflammation.",
      source: "fortunato2022",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 4-month trial, 92 adults with type 2 diabetes took capsules of a pata de vaca leaf extract or a placebo alongside their usual diabetes medicines. Fasting blood sugar and HbA1c (a measure of average blood sugar over 2 to 3 months) were both lower in the pata de vaca group. This is one trial, and the extract was used as an add-on, not on its own.\n\nTechnical detail: randomized, double-blind; capsules of 300 mg standardized extract with 2% total flavonoids; primary outcomes glycated hemoglobin and fasting plasma glucose at 4 months.",
      source: "tonelli2021",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, pata de vaca has lowered blood sugar and acted as an antioxidant. It has also been reported to thin the blood, lower blood pressure, increase urine flow and act against germs and tumor cells. Its flavonoids may help explain the antioxidant effects.\n\nTechnical detail: reported activities include antioxidant, anticoagulant, antihypertensive, diuretic, antimicrobial and antitumor.",
      source: "fortunato2022",
    },
  ],
  safety: [
    {
      category: "DRUG_INTERACTION",
      description:
        "In the diabetes trial, pata de vaca lowered blood sugar further when taken with diabetes tablets. Lab studies also report blood-thinning activity. Whether this matters for people taking blood thinners hasn't been studied.",
      source: "fortunato2022",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Studies in people are limited to small trials, so its long-term safety, and its safety in pregnancy and breastfeeding, haven't been established.",
      source: "tonelli2021",
    },
  ],
  symptoms: [
    { slug: "high-blood-sugar", notes: "In one trial, a leaf extract added to diabetes medicines lowered blood sugar and HbA1c." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "The leaves are made into a tea, the traditional way of taking it.", source: "fortunato2022" },
    { slug: "capsule", notes: "Capsules of 300 mg standardized leaf extract were used in a trial.", source: "tonelli2021" },
  ],
});
