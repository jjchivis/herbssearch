import { run } from "./lib/populate-herb";

// Buckwheat (Fagopyrum esculentum), from two meta-analyses of heart and
// metabolic markers (Li et al. 2018; Llanaj et al. 2022), a trial of buckwheat
// herb tea in chronic venous insufficiency (Ihme et al. 1996), a review of
// buckwheat allergy (Norbäck & Wieslander 2021), a review of buckwheat's
// light-sensitizing compounds (Benković & Kreft 2015) and the Royal
// Horticultural Society plant profile.

run({
  name: "Buckwheat",
  profile: {
    family: "Polygonaceae",
    genus: "Fagopyrum",
    species: "esculentum",
    nativeRange: "China",
    partsUsed: "The seeds (groats and flour); also the leaves and flowers (buckwheat herb)",
  },
  sources: {
    li: {
      title: "Buckwheat and CVD Risk Markers: A Systematic Review and Meta-Analysis",
      author: "Li L, Lietz G, Seal C",
      journal: "Nutrients",
      publicationDate: "2018-05-15",
      doi: "10.3390/nu10050619",
      pmid: "29762481",
      url: "https://doi.org/10.3390/nu10050619",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    llanaj: {
      title: "Buckwheat and Cardiometabolic Health: A Systematic Review and Meta-Analysis",
      author: "Llanaj E, Ahanchi NS, Dizdari H, Taneri PE, et al.",
      journal: "Journal of Personalized Medicine",
      publicationDate: "2022-11-22",
      doi: "10.3390/jpm12121940",
      pmid: "36556161",
      url: "https://doi.org/10.3390/jpm12121940",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    ihme: {
      title: "Leg oedema protection from a buckwheat herb tea in patients with chronic venous insufficiency: a single-centre, randomised, double-blind, placebo-controlled clinical trial",
      author: "Ihme N, Kiesewetter H, Jung F, Hoffmann KH, et al.",
      journal: "European Journal of Clinical Pharmacology",
      publicationDate: "1996-01-01",
      doi: "10.1007/s002280050138",
      pmid: "8858269",
      url: "https://doi.org/10.1007/s002280050138",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    norback: {
      title: "A Review on Epidemiological and Clinical Studies on Buckwheat Allergy",
      author: "Norbäck D, Wieslander G",
      journal: "Plants (Basel)",
      publicationDate: "2021-03-23",
      doi: "10.3390/plants10030607",
      pmid: "33806876",
      url: "https://doi.org/10.3390/plants10030607",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    benkovic: {
      title: "Fagopyrins and Protofagopyrins: Detection, Analysis, and Potential Phototoxicity in Buckwheat",
      author: "Benković ET, Kreft S",
      journal: "Journal of Agricultural and Food Chemistry",
      publicationDate: "2015-06-24",
      doi: "10.1021/acs.jafc.5b01163",
      pmid: "26024291",
      url: "https://doi.org/10.1021/acs.jafc.5b01163",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Fagopyrum esculentum (buckwheat)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/131493/fagopyrum-esculentum/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Common Buckwheat", type: "COMMON_NAME" },
    { name: "Saracen's Corn", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Rutin", slug: "rutin", type: "flavonoid" },
    { name: "Fagopyrin", slug: "fagopyrin", type: "naphthodianthrone" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Buckwheat, also called Saracen's corn, belongs to the Polygonaceae family. Its genus has about 16 species, including two edible buckwheats.",
      source: "rhs",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Two kinds of buckwheat are grown for food, common buckwheat and tartary buckwheat, both from China. They are eaten as grain and flour, and the husks are used to fill pillows.",
      source: "norback",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2018 review of 13 controlled trials found that eating buckwheat lowered blood sugar, total cholesterol and triglycerides. The results varied a lot between studies. Effects on weight, blood pressure, insulin and LDL cholesterol were unclear.\n\nTechnical detail: glucose −0.85 mmol/L (95% CI −1.31 to −0.39); total cholesterol −0.50 mmol/L (95% CI −0.80 to −0.20); triglycerides −0.25 mmol/L (95% CI −0.49 to −0.02).",
      source: "li",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2022 review of 16 studies in people with high cholesterol, diabetes or overweight found smaller effects. Buckwheat slightly lowered total cholesterol and blood sugar, but the changes weren't statistically significant. Two-thirds of the studies had quality concerns. A supplement company paid one author and the publication fee.\n\nTechnical detail: 8 studies (n = 464) meta-analyzed; total cholesterol −0.14 mmol/L (95% CI −0.30 to 0.02); glucose −0.18 mmol/L (95% CI −0.36 to 0.003).",
      source: "llanaj",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 3-month trial, 67 people with chronic venous insufficiency (poor blood return from the legs) drank buckwheat herb tea or a placebo tea. Leg swelling stayed the same with buckwheat but increased with the placebo. Symptoms improved in both groups. No side effects were linked to the tea.\n\nTechnical detail: randomized, double-blind; lower leg volume by ultrasound, 2,041 to 2,073 mL with buckwheat vs 1,972 to 2,082 mL with placebo.",
      source: "ihme",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Buckwheat can cause serious allergic reactions, including anaphylaxis. People can react by eating it, by handling it at work or by sleeping on buckwheat husk pillows. About 1 to 4 in 1,000 people are allergic in Japan, Korea and buckwheat-eating areas of China.",
      source: "norback",
    },
    {
      category: "ALLERGY",
      description:
        "People allergic to buckwheat may also react to peanut, latex, coconut, quinoa or poppy seed.",
      source: "norback",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Buckwheat contains fagopyrins, compounds that can make the skin sensitive to sunlight. Seeds, flour and teas are generally safe in normal amounts. Diets heavy in buckwheat sprouts, leaves or especially flowers, or in fagopyrin-rich extracts, may cause this reaction (fagopyrism).",
      source: "benkovic",
    },
  ],
  symptoms: [
    { slug: "high-cholesterol", notes: "Reviews disagree: one found lower cholesterol and triglycerides, a later one found no significant change." },
    { slug: "high-blood-sugar", notes: "Lowered blood sugar in a 2018 review; the effect wasn't significant in a 2022 review." },
    { slug: "poor-circulation", notes: "Buckwheat herb tea prevented leg swelling from getting worse in people with chronic venous insufficiency." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "Buckwheat herb tea was tested for leg swelling for 3 months.", source: "ihme" },
    { slug: "culinary-preparation", notes: "Eaten as grain and flour.", source: "norback" },
  ],
});
