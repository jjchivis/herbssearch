import { run } from "./lib/populate-herb";

// Myrtle (Myrtus communis), from a review of its uses (Al-Snafi et al. 2024),
// trials in heavy periods (Umarami et al. 2020), reflux (Zohalinezhad et al.
// 2016; Paknejad et al. 2021) and hemorrhoids after childbirth (Malekuti et
// al. 2019), an Alzheimer's trial noting unchecked drug interactions (Kamali
// et al. 2026), the NC State Extension Plant Toolbox and Oregon State University
// Landscape Plants.

run({
  name: "Myrtle",
  profile: {
    family: "Myrtaceae",
    genus: "Myrtus",
    species: "communis",
    nativeRange: "The Mediterranean, North Africa and southwestern Asia",
    partsUsed: "The leaves, berries and essential oil",
  },
  sources: {
    alsnafi: {
      title: "The therapeutic value of Myrtus communis L.: an updated review",
      author: "Al-Snafi AE, Teibo JO, Shaheen HM, Akinfe OA, et al.",
      journal: "Naunyn-Schmiedeberg's Archives of Pharmacology",
      publicationDate: "2024-07-01",
      doi: "10.1007/s00210-024-02958-3",
      pmid: "38319389",
      url: "https://doi.org/10.1007/s00210-024-02958-3",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    umarami: {
      title: "Efficacy of Habbul aas (fruits of Myrtus communis) in menorrhagia: a single blinded randomized standard control study",
      author: "Umarami RBR, Roqaiya M, Quadri MA",
      journal: "Journal of Complementary and Integrative Medicine",
      publicationDate: "2020-08-27",
      doi: "10.1515/jcim-2018-0235",
      pmid: "32845864",
      url: "https://doi.org/10.1515/jcim-2018-0235",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    zohalinezhad: {
      title: "Myrtus communis L. Freeze-Dried Aqueous Extract Versus Omeprazol in Gastrointestinal Reflux Disease: A Double-Blind Randomized Controlled Clinical Trial",
      author: "Zohalinezhad ME, Hosseini-Asl MK, Akrami R, Nimrouzi M, et al.",
      journal: "Journal of Evidence-Based Complementary & Alternative Medicine",
      publicationDate: "2016-01-01",
      doi: "10.1177/2156587215589403",
      pmid: "26045552",
      url: "https://doi.org/10.1177/2156587215589403",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    paknejad: {
      title: "Myrtle (Myrtus communis L.) fruit syrup for gastroesophageal reflux disease in children: A double-blind randomized clinical trial",
      author: "Paknejad MS, Eftekhari K, Rahimi R, Vigeh M, et al.",
      journal: "Phytotherapy Research",
      publicationDate: "2021-11-01",
      doi: "10.1002/ptr.7288",
      pmid: "34533246",
      url: "https://doi.org/10.1002/ptr.7288",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    malekuti: {
      title: "Comparison of the effect of Myrtus communis herbal and anti-hemorrhoid ointments on the hemorrhoid symptoms and quality of life in postpartum women with grade I and II hemorrhoids",
      author: "Malekuti J, Mirghafourvand M, Samadi K, Abbasalizadeh F, et al.",
      journal: "Journal of Complementary and Integrative Medicine",
      publicationDate: "2019-08-21",
      doi: "10.1515/jcim-2018-0147",
      pmid: "31433782",
      url: "https://doi.org/10.1515/jcim-2018-0147",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kamali: {
      title: "Preliminary clinical evaluation of capsules containing standard hydroalcoholic extract of Myrtus communis L. in patients with mild to moderate Alzheimer' disease: a randomized, double-blind parallel-group clinical trial",
      author: "Kamali M, Ansari M, Nooraee P, Tajadini H, et al.",
      journal: "BMC Complementary Medicine and Therapies",
      publicationDate: "2026-01-05",
      doi: "10.1186/s12906-025-04994-9",
      pmid: "41491579",
      url: "https://doi.org/10.1186/s12906-025-04994-9",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Myrtus communis",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/myrtus-communis/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    oregon: {
      title: "Myrtus communis",
      organization: "Landscape Plants, Oregon State University Department of Horticulture",
      author: "Breen P",
      url: "https://landscapeplants.oregonstate.edu/plants/myrtus-communis",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Common Myrtle", type: "COMMON_NAME" },
    { name: "True Myrtle", type: "COMMON_NAME" },
    { name: "Sweet Myrtle", type: "COMMON_NAME" },
    { name: "Habbul Aas", type: "TRADITIONAL_NAME" },
  ],
  constituents: [{ name: "1,8-Cineole (Eucalyptol)", slug: "1-8-cineole", type: "volatile oil" }],
  traditions: [
    {
      slug: "mediterranean-folk-medicine",
      notes: "Myrtle grows wild along Mediterranean coasts, where its leaves, berries and oil have long been used in food and folk medicine.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Myrtle is an aromatic shrub of Mediterranean coasts. Its leaves, berries and oil have been used in food, spices and traditional medicine. A decoction (boiled tea) of the leafy parts was used for bleeding, diarrhea, stomach ulcers, hemorrhoids, coughs, skin problems and wounds.",
      source: "alsnafi",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Ancient peoples used myrtle leaves in medicine and cooking. Its white flowers have long been a symbol of love and are still used in British wedding bouquets. The berries are edible, the leaves can replace bay leaves, and oils from the bark, flowers and leaves are used in skin care products.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Myrtle is a shrub or small tree up to about 10 feet tall. Its glossy dark green leaves smell strongly when crushed. It has fragrant white flowers and blue-black berries.",
      source: "oregon",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 40 women with heavy periods, powdered myrtle fruit worked about as well as tranexamic acid, a standard medicine. Both reduced bleeding and improved quality of life. The authors said a larger trial is needed.\n\nTechnical detail: single-blind (patient), randomized, active-controlled; taken on the first 5 days of the cycle for two cycles; blood loss measured by PBAC score.",
      source: "umarami",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 6-week trial of 45 adults with acid reflux, myrtle berry extract worked about as well as the reflux medicine omeprazole. Symptoms improved in all groups, including the group taking both.\n\nTechnical detail: double-blind, randomized; freeze-dried aqueous berry extract 1,000 mg/day vs omeprazole 20 mg/day vs both; no significant difference in final FSSG scores.",
      source: "zohalinezhad",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In children aged 1 to 7 with acid reflux, adding myrtle fruit syrup to omeprazole didn't improve symptoms more than a placebo syrup after 8 weeks. Symptoms in the myrtle group held steady after treatment stopped, but that difference wasn't significant.",
      source: "paknejad",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 134 women with mild hemorrhoids after giving birth, a myrtle ointment worked as well as a standard hemorrhoid ointment over 4 weeks. The myrtle group had less anal itching and was more satisfied with treatment.\n\nTechnical detail: triple-blind, randomized; 67 per group; itching lower at 4 and 8 weeks (p < 0.05); satisfaction p = 0.019.",
      source: "malekuti",
    },
  ],
  safety: [
    {
      category: "DRUG_INTERACTION",
      description:
        "Myrtle hasn't been checked for interactions with medicines. In a trial of older adults with Alzheimer's disease, researchers watched for side effects but didn't formally study interactions with the patients' other medicines.",
      source: "kamali",
    },
  ],
  symptoms: [
    { slug: "menstrual-discomfort", notes: "Powdered myrtle fruit reduced heavy menstrual bleeding about as well as tranexamic acid in a small trial." },
    { slug: "indigestion", notes: "Myrtle berry extract eased acid reflux about as well as omeprazole in adults, but didn't add benefit in children." },
  ],
  preparations: [
    { slug: "powder", notes: "Powdered fruit was taken for heavy periods.", source: "umarami" },
    { slug: "extract", notes: "Freeze-dried berry extract, 1,000 mg a day, was used for reflux.", source: "zohalinezhad" },
    { slug: "syrup", notes: "A fruit syrup was tested in children with reflux.", source: "paknejad" },
    { slug: "salve", notes: "An ointment was applied for hemorrhoids after childbirth.", source: "malekuti" },
    { slug: "culinary-preparation", notes: "Leaves replace bay leaves, and dried fruit, flowers and leaves are used as flavorings.", source: "ncsu" },
  ],
});
