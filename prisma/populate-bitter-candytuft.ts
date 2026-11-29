import { run } from "./lib/populate-herb";

// Bitter Candytuft (Iberis amara), from a 2002 profile of the medicinal plant
// (Reichling & Saller), a 2024 patient-data meta-analysis of the six-herb
// combination STW 5-II for functional dyspepsia (Andresen et al.), a 2025
// review of Iberogast (Lambiase et al.) and a 2015 rat study (Khayyal et al.).

run({
  name: "Bitter Candytuft",
  profile: {
    family: "Brassicaceae",
    genus: "Iberis",
    species: "amara",
    nativeRange: "Europe, mainly in sunny grain fields on chalky soil",
    partsUsed: "The whole fresh flowering plant, with its seeds",
  },
  sources: {
    reichling2002: {
      title: "Iberis amara L. (bitter candytuft) – profile of a medicinal plant",
      author: "Reichling J, Saller R",
      journal: "Forschende Komplementärmedizin und Klassische Naturheilkunde",
      publicationDate: "2002-12-01",
      doi: "10.1159/000068646",
      pmid: "12618547",
      url: "https://doi.org/10.1159/000068646",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    andresen2024: {
      title: "Efficacy and Safety of STW 5-II for Functional Dyspepsia Treatment: A Patient Data-Based Meta-Analysis",
      author: "Andresen V, Shah A, Fink C, Rabini S, Wargenau M, Holtmann G",
      journal: "Digestion",
      publicationDate: "2024-01-19",
      doi: "10.1159/000535672",
      pmid: "38246134",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11152030/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    lambiase2025: {
      title: "Iberogast in functional dyspepsia: yesterday, today, and tomorrow – a narrative review of a multitarget phytomedicine",
      author: "Lambiase C, Usai Satta P, Bassotti G, Giacomelli L, de Bortoli N, Bellini M",
      journal: "Expert Opinion on Pharmacotherapy",
      publicationDate: "2025-12-07",
      doi: "10.1080/14656566.2025.2597281",
      pmid: "41319263",
      url: "https://doi.org/10.1080/14656566.2025.2597281",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    khayyal2015: {
      title: "Mechanisms Involved in the Anti-inflammatory and Vascular Effects of Iberis amara Extract",
      author: "Khayyal MT, Agha AM, Zaki HF, El-Sahar A, Abdel-Aziz H",
      journal: "Planta Medica",
      publicationDate: "2015-08-19",
      doi: "10.1055/s-0035-1546244",
      pmid: "26287692",
      url: "https://doi.org/10.1055/s-0035-1546244",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Candytuft", type: "COMMON_NAME" },
    { name: "Rocket Candytuft", type: "COMMON_NAME" },
    { name: "Iberis", type: "COMMON_NAME" },
    { name: "Iberis amara totalis", type: "TRADITIONAL_NAME" },
  ],
  constituents: [
    { name: "Cucurbitacins", slug: "cucurbitacins", type: "triterpenoid" },
    { name: "Kaempferol", slug: "kaempferol", type: "flavonoid" },
  ],
  traditions: [
    {
      slug: "european-folk-medicine",
      notes: "Long known in Europe for its bitter, inflammation-reducing properties; today the fresh plant is a key ingredient of the stomach remedy Iberogast.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Bitter candytuft is a small annual of the cabbage family, with flat clusters of white flowers. It grows wild in European grain fields. An extract of the whole fresh flowering plant, with its seeds, is used in Iberogast, a herbal remedy for stomach and gut complaints.",
      source: "reichling2002",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Iberogast has been available for more than 50 years. The original version combines 9 herbs, and a newer version 6. It's used mainly for ongoing indigestion with no clear cause.\n\nTechnical detail: indicated for functional dyspepsia (FD); the nine-herb formula is STW 5; the six-herb version is STW 5-II.",
      source: "lambiase2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2024 review pooled patient data from trials of STW 5-II, a six-herb Iberogast mixture, in people with ongoing indigestion that has no clear cause. It found 4 trials with 613 patients. Over 4 to 8 weeks, the mixture eased overall symptoms more than a placebo, including fullness, feeling full early and upper stomach pain. Side effects were no more common than with placebo.\n\nTechnical detail: functional dyspepsia (FD); symptom sum score mean difference 1.74 (4 weeks) and 2.07 (8 weeks); 2 of 4 RCTs eligible for efficacy analysis; Rome IV criteria.",
      source: "andresen2024",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a double-blind trial, a bitter candytuft extract eased symptoms more than a placebo in people with irritable bowel syndrome (IBS). This included people with mainly diarrhea and those whose diarrhea and constipation alternated.\n\nTechnical detail: multicentre, prospective, randomized, parallel-group comparison.",
      source: "reichling2002",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and rat studies, the fresh plant extract made the muscles of the stomach and small intestine work more strongly. In rats it also protected against stomach ulcers about as well as the ulcer drug cimetidine, and lowered stomach acid.\n\nTechnical detail: tonicising effect on guinea pig ileum and rat stomach; indomethacin-induced ulcer model; lowered leukotrienes and raised prostaglandin E2.",
      source: "reichling2002",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats with arthritis, a bitter candytuft extract reduced joint swelling and inflammation markers and improved how blood vessels worked.\n\nTechnical detail: carrageenan paw edema and adjuvant-induced arthritis; reduced TNF-α, IL-1β, PGE2 and malondialdehyde; aortic ring reactivity tested ex vivo.",
      source: "khayyal2015",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "In lab and animal tests, the fresh plant extract at normal doses wasn't toxic and didn't damage DNA.\n\nTechnical detail: no cytotoxic or acute toxic action in cell lines, rats and mice; no genotoxic or mutagenic potential.",
      source: "reichling2002",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Reviews describe Iberogast mixtures as having a favorable safety profile. Bitter candytuft has mainly been studied as part of these mixtures, not on its own.",
      source: "lambiase2025",
    },
  ],
  symptoms: [
    { slug: "indigestion", notes: "Part of the Iberogast herbal mixture, which eased ongoing indigestion in trials." },
    { slug: "ibs", notes: "A candytuft extract eased IBS symptoms more than placebo in one trial." },
    { slug: "bloating", notes: "Iberogast mixtures eased fullness and feeling full early in trials." },
  ],
  preparations: [
    { slug: "tincture", notes: "Taken as an alcoholic extract of the fresh plant, usually in Iberogast drops.", source: "reichling2002" },
  ],
});
