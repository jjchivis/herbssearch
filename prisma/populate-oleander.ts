import { run } from "./lib/populate-herb";

// Oleander (Nerium oleander), from the NC State Extension Plant Toolbox, the
// RHS and Oregon State plant profiles, a review of
// its toxicity (Farkhondeh et al. 2020), poisoning reports (Okuda et al. 2024;
// Ayyappan et al. 2024), a French study of child exposures (Legendre et al.
// 2026), an eye injury case (Tailor et al. 2022), a review of cardiac
// glycoside poisoning treatment (Roberts et al. 2016), three cancer trials of
// oleander extracts (Mekhail et al. 2006; Hong et al. 2014; Roth et al. 2020)
// and a horse poisoning study (Sykes et al. 2022). Yellow oleander (Thevetia
// peruviana) is a different plant and isn't covered here.

run({
  name: "Oleander",
  profile: {
    family: "Apocynaceae",
    genus: "Nerium",
    species: "oleander",
    nativeRange: "The Mediterranean region to the Arabian Peninsula, the Middle East, India and central China",
    partsUsed: "None safe to use; all parts are poisonous",
  },
  sources: {
    ncsu: {
      title: "Nerium oleander (Oleander, Rosebay, Rose Bay, Rose-bay, Rose Laurel)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/nerium-oleander/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    rhs: {
      title: "Nerium oleander L. (oleander)",
      organization: "Royal Horticultural Society",
      url: "https://www.rhs.org.uk/plants/98456/nerium-oleander-l/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    osu: {
      title: "Nerium oleander",
      author: "Breen P",
      organization: "Landscape Plants, Oregon State University Department of Horticulture",
      url: "https://landscapeplants.oregonstate.edu/plants/nerium-oleander",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    farkhondeh: {
      title: "Toxicity effects of Nerium oleander, basic and clinical evidence: A comprehensive review",
      author: "Farkhondeh T, Kianmehr M, Kazemi T, Samarghandian S, et al.",
      journal: "Human & Experimental Toxicology",
      publicationDate: "2020-06-01",
      doi: "10.1177/0960327120901571",
      pmid: "31971021",
      url: "https://doi.org/10.1177/0960327120901571",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    okuda: {
      title: "Fatal poisoning due to ingestion of boiled oleander leaf extract",
      author: "Okuda H, Fukushima H, Nakatsukasa T, Yamamoto K, et al.",
      journal: "Journal of Forensic Sciences",
      publicationDate: "2024-01-01",
      doi: "10.1111/1556-4029.15393",
      pmid: "37753820",
      url: "https://doi.org/10.1111/1556-4029.15393",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ayyappan: {
      title: "Accidental fatal poisoning in a child due to ingestion of Nerium oleander leaf",
      author: "Ayyappan S, N A, Toi PC",
      journal: "Forensic Science, Medicine and Pathology",
      publicationDate: "2024-12-01",
      doi: "10.1007/s12024-023-00771-7",
      pmid: "38133853",
      url: "https://doi.org/10.1007/s12024-023-00771-7",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    legendre: {
      title: "Unintentional Exposure to Nerium oleander in Children: A 12-Year Retrospective Study in France",
      author: "Legendre H, Dubois F, Brunet H, Paradis C, et al.",
      journal: "Pediatric Emergency Care",
      publicationDate: "2026-08-17",
      doi: "10.1097/PEC.0000000000003672",
      pmid: "42605237",
      url: "https://doi.org/10.1097/PEC.0000000000003672",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    tailor: {
      title: "Oleander-Associated Keratitis and Uveitis",
      author: "Tailor PD, Farazdaghi MK, Patel SV, Baratz KH",
      journal: "Cornea",
      publicationDate: "2022-10-01",
      doi: "10.1097/ICO.0000000000003032",
      pmid: "36107850",
      url: "https://doi.org/10.1097/ICO.0000000000003032",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    roberts: {
      title: "Pharmacological treatment of cardiac glycoside poisoning",
      author: "Roberts DM, Gallapatthy G, Dunuwille A, Chan BS",
      journal: "British Journal of Clinical Pharmacology",
      publicationDate: "2016-03-01",
      doi: "10.1111/bcp.12814",
      pmid: "26505271",
      url: "https://doi.org/10.1111/bcp.12814",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mekhail: {
      title: "Phase 1 trial of Anvirzel in patients with refractory solid tumors",
      author: "Mekhail T, Kaur H, Ganapathi R, Budd GT, et al.",
      journal: "Investigational New Drugs",
      publicationDate: "2006-09-01",
      doi: "10.1007/s10637-006-7772-x",
      pmid: "16763787",
      url: "https://doi.org/10.1007/s10637-006-7772-x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hong: {
      title: "First-in-human study of PBI-05204, an oleander-derived inhibitor of Akt, FGF-2, NF-κB and p70S6K, in patients with advanced solid tumors",
      author: "Hong DS, Henary H, Falchook GS, Naing A, et al.",
      journal: "Investigational New Drugs",
      publicationDate: "2014-12-01",
      doi: "10.1007/s10637-014-0127-0",
      pmid: "24919855",
      url: "https://doi.org/10.1007/s10637-014-0127-0",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    roth: {
      title: "A Phase II, Single-Arm, Open-Label, Bayesian Adaptive Efficacy and Safety Study of PBI-05204 in Patients with Stage IV Metastatic Pancreatic Adenocarcinoma",
      author: "Roth MT, Cardin DB, Borazanci EH, Steinbach M, et al.",
      journal: "The Oncologist",
      publicationDate: "2020-10-01",
      doi: "10.1634/theoncologist.2020-0440",
      pmid: "32452588",
      url: "https://doi.org/10.1634/theoncologist.2020-0440",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    sykes: {
      title: "Renal Lesions in Horses with Oleander (Nerium oleander) Poisoning",
      author: "Sykes CA, Uzal FA, Mete A, Ochoa J, et al.",
      journal: "Animals",
      publicationDate: "2022-06-03",
      doi: "10.3390/ani12111443",
      pmid: "35681907",
      url: "https://doi.org/10.3390/ani12111443",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Rosebay", type: "COMMON_NAME" },
    { name: "Rose Laurel", type: "COMMON_NAME" },
    { name: "Common Oleander", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Oleandrin", slug: "oleandrin", type: "cardiac glycoside" },
    { name: "Cardiac glycosides (cardenolides)", slug: "cardenolides", type: "cardiac glycoside" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Oleander is grown as an ornamental shrub, not as a medicine. It's widely planted in gardens, as hedges and screens, and along highway medians in California and Texas, because it withstands dry conditions and suits coastal areas.",
      source: "osu",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Lab and animal studies have reported that it may ease pain, reduce inflammation and fight cancer cells, but the same studies document serious damage to the heart, liver and lungs.",
      source: "farkhondeh",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Oleander extracts have been tested as cancer drugs. In a first trial of an oral extract (PBI-05204) in 46 people with advanced cancer, none had their tumors shrink, though 7 had stable disease for over 4 months. Common side effects were tiredness, nausea and diarrhea.\n\nTechnical detail: in the PBI-05204 trial, 10 patients developed first-degree heart block on ECG monitoring.",
      source: "hong",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 38 people with advanced pancreatic cancer, the oral oleander extract PBI-05204 failed its main goal of improving survival. Nearly two-thirds had serious side effects, mostly tiredness, vomiting, nausea, loss of appetite and diarrhea.",
      source: "roth",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 18 people with advanced cancer, injections of the oleander extract Anvirzel caused injection-site pain, tiredness, nausea and shortness of breath, and didn't shrink any tumors.",
      source: "mekhail",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Oleander is highly poisonous and may be fatal if eaten, fresh or dried. Every part is toxic, including the leaves, flowers, seeds, stems, roots and sap. Symptoms include nausea, vomiting, stomach pain, dizziness, a slow or irregular heartbeat, bloody diarrhea, drowsiness and death. Don't burn it: the smoke is harmful.",
      source: "ncsu",
    },
    {
      category: "TOXICITY",
      description:
        "An 80-year-old man died after drinking oleander leaves boiled in a kettle. He arrived at hospital with a heart rate of 30 and dangerously high potassium, and his heart stopped soon after.\n\nTechnical detail: serum oleandrin 33.4 ng/mL, higher than in earlier fatal cases.",
      source: "okuda",
    },
    {
      category: "TOXICITY",
      description:
        "A child died 36 hours after eating an oleander leaf mistaken for a guava leaf. The child had vomiting, shock, high potassium, kidney failure, heart damage and bleeding.",
      source: "ayyappan",
    },
    {
      category: "TOXICITY",
      description:
        "Oleander poisoning acts like an overdose of the heart drug digoxin, causing a slow heartbeat, heart block and dangerous heart rhythms. Treatments include activated charcoal, atropine, temporary pacing and digoxin antibodies, but doctors still debate which work best.",
      source: "roberts",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In France, 2,748 children were exposed to oleander by accident over 12 years, mostly at home. About 8% had symptoms, usually mild stomach upset or mouth and throat irritation. The plant also irritated eyes and skin, so wash the area well after contact.",
      source: "legendre",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "A woman struck in the eye by an oleander leaf developed a serious eye injury with swelling and inflammation inside the eye. She recovered after strong steroid treatment.",
      source: "tailor",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Wear gloves when handling oleander. It's toxic to pets if eaten.",
      source: "rhs",
    },
    {
      category: "TOXICITY",
      description:
        "Oleander poisons horses. A review of 21 horses diagnosed with oleander poisoning after death found kidney damage as well as the expected heart damage.",
      source: "sykes",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "Every part is poisonous to people and animals; eating it can be fatal." },
    { slug: "cancer-research", notes: "Oleander extracts failed to shrink tumors in early cancer trials." },
  ],
  preparations: [],
});
