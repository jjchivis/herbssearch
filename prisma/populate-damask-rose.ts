import { run } from "./lib/populate-herb";

// Damask Rose (Rosa damascena), from a review of its traditional uses and
// pharmacology (Boskabady et al. 2011), a systematic review of its human
// trials (Nayebi et al. 2017), and meta-analyses of randomized trials for
// period symptoms (Koohpayeh et al. 2021), anxiety, depression and stress
// (Rasooli et al. 2021) and sleep (Ghorbani Rami et al. 2021). Named
// "Damask Rose" because the site already has a separate Rosehips page.
// Boskabady's claim that North American tribes used the root for coughs is
// left out: Rosa damascena isn't native there, so it likely refers to a
// different rose.

run({
  name: "Damask Rose",
  profile: {
    family: "Rosaceae",
    genus: "Rosa",
    species: "damascena",
    nativeRange: "The Middle East; grown widely in Iran, Bulgaria, Turkey, India and Europe",
    partsUsed: "The flowers and petals, made into rose water, rose oil and extracts",
  },
  sources: {
    boskabady: {
      title: "Pharmacological effects of Rosa damascena",
      author: "Boskabady MH, Shafei MN, Saberi Z, Amini S",
      journal: "Iranian Journal of Basic Medical Sciences",
      publicationDate: "2011-07-01",
      pmid: "23493250",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3586833/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    nayebi: {
      title: "A systematic review of the efficacy and safety of Rosa damascena Mill. with an overview on its phytopharmacological properties",
      author: "Nayebi N, Khalili N, Kamalinejad M, Emtiazy M",
      journal: "Complementary Therapies in Medicine",
      publicationDate: "2017-10-01",
      doi: "10.1016/j.ctim.2017.08.014",
      pmid: "28917365",
      url: "https://doi.org/10.1016/j.ctim.2017.08.014",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    koohpayeh: {
      title: "Effects of Rosa damascena (Damask rose) on menstruation-related pain, headache, fatigue, anxiety, and bloating: A systematic review and meta-analysis of randomized controlled trials",
      author: "Koohpayeh SA, Hosseini M, Nasiri M, Rezaei M",
      journal: "Journal of Education and Health Promotion",
      publicationDate: "2021-07-30",
      doi: "10.4103/jehp.jehp_18_21",
      pmid: "34485569",
      url: "https://doi.org/10.4103/jehp.jehp_18_21",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    rasooli: {
      title: "Rosa Damascena mill for treating adults' anxiety, depression, and stress: A systematic review and dose-response meta-analysis of randomized controlled trials",
      author: "Rasooli T, Nasiri M, Kargarzadeh Aliabadi Z, Rajabi MR, et al.",
      journal: "Phytotherapy Research",
      publicationDate: "2021-12-01",
      doi: "10.1002/ptr.7243",
      pmid: "34405933",
      url: "https://doi.org/10.1002/ptr.7243",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    ghorbani: {
      title: "Effect of Rosa damascena on improvement of adults' sleep quality: a systematic review and meta-analysis of randomized controlled trials",
      author: "Ghorbani Rami MS, Nasiri M, Aghili Nasab MS, Jafari Z, et al.",
      journal: "Sleep Medicine",
      publicationDate: "2021-11-01",
      doi: "10.1016/j.sleep.2021.07.017",
      pmid: "34508987",
      url: "https://doi.org/10.1016/j.sleep.2021.07.017",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Gole Mohammadi", type: "REGIONAL_NAME", region: "Iran" },
    { name: "Damascus Rose", type: "COMMON_NAME" },
    { name: "Rose Water", type: "COMMON_NAME" },
    { name: "Rose Oil", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Citronellol", slug: "citronellol", type: "monoterpene alcohol" },
    { name: "Geraniol", slug: "geraniol", type: "monoterpene alcohol" },
    { name: "Phenylethyl Alcohol", slug: "phenylethyl-alcohol", type: "aromatic alcohol" },
    { name: "Quercetin", slug: "quercetin", type: "flavonoid" },
  ],
  // No tradition link: the traditional uses come from Iranian (Persian)
  // medicine, which has no matching tradition on the site.
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "In traditional medicine, damask rose was used for:\n- belly and chest pain\n- strengthening the heart\n- menstrual bleeding and digestive problems\n- inflammation, especially of the neck\n- as a gentle laxative\nRose oil has been used for low mood, grief and nervous tension, for wound healing and skin health, and breathed in for headaches and migraine. Rose water is used at religious ceremonies in Iran to calm and relax people.",
      source: "boskabady",
    },
    {
      category: "TRADITIONAL",
      summary: "Damask rose has traditionally been used as an astringent (to tighten tissues), for pain, and as a heart and gut tonic.",
      source: "nayebi",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In mice, damask rose extracts lengthened sleep caused by a sleeping drug, about as much as the sleep and anxiety medicine diazepam did. Some extracts eased pain in mice. In guinea pigs, extracts reduced coughing and relaxed the airways. A boiled extract acted as a laxative in rats.\n\nTechnical detail: ethanolic and aqueous extracts at 500 and 1000 mg/kg increased pentobarbital-induced sleeping time; ethanolic and hydroalcoholic extracts were analgesic, the essential oil was not; antitussive in the citric acid cough test; relaxant effect on tracheal chains comparable to theophylline.",
      source: "boskabady",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab studies, damask rose extracts or oil killed some bacteria, acted against HIV in cells, worked as antioxidants and blocked an enzyme that digests sugar. These are lab results, not evidence that it treats these conditions in people.",
      source: "boskabady",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 7 trials in women aged 18 to 35 with period pain or premenstrual syndrome (PMS) used rose aromatherapy, skin products or rose taken by mouth. Rose didn't clearly ease period pain or period-related anxiety. It did reduce period-related headache, tiredness and bloating.\n\nTechnical detail: 276 treated vs 272 comparison; pain WMD −0.47 (95% CI −1.25 to 0.31, P = 0.234); headache WMD −0.42 (P = 0.008); fatigue WMD −0.48 (P = 0.015); bloating WMD −0.72 (P = 0.005).",
      source: "koohpayeh",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 32 trial reports found that damask rose, in any form, reduced short-term anxiety, depression and stress in adults. It didn't change long-standing (trait) anxiety. For anxiety and depression, higher doses or longer use didn't give bigger effects. The quality of the evidence was very low to moderate.\n\nTechnical detail: state anxiety SMD −1.74 (95% CI −2.29 to −1.20); depression SMD −0.87; stress SMD −1.33; trait anxiety WMD −0.75 (P = 0.214).",
      source: "rasooli",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 10 trials found that breathing in damask rose scent improved sleep quality in adults. Taking it by mouth also improved some sleep measures. Most trials were of only fair quality.\n\nTechnical detail: inhalation aromatherapy, pooled from 7 effect sizes, SMD 2.24 (95% CI 1.01–3.48).",
      source: "ghorbani",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 12 trials of single damask rose products found promising evidence that it is effective and safe for pain relief. The authors call for confirming studies with standardized products.",
      source: "nayebi",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In sleep trials, reported side effects included headache, nausea, vomiting and frequent sneezing.",
      source: "ghorbani",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Trials used rose in different forms: scent breathed in (aromatherapy), products put on the skin, and rose taken by mouth.",
      source: "koohpayeh",
    },
  ],
  symptoms: [
    {
      slug: "anxiety",
      notes:
        "Reduced short-term anxiety in a review of 32 trial reports, mostly of fair quality; it didn't change long-standing anxiety.",
    },
    { slug: "stress", notes: "Reduced stress in a review of trials; the evidence quality was very low to moderate." },
    {
      slug: "occasional-sleeplessness",
      notes: "Breathing in rose scent improved sleep quality in a review of 10 trials, mostly of fair quality.",
    },
    {
      slug: "premenstrual-syndrome",
      notes: "Eased period-related headache, tiredness and bloating in a review of 7 trials, but not pain or anxiety.",
    },
    {
      slug: "menstrual-discomfort",
      notes: "Didn't clearly ease period pain in a review of 7 trials. Traditionally used for heavy menstrual bleeding.",
    },
    { slug: "constipation", notes: "Traditionally used as a gentle laxative; a boiled extract was laxative in rats." },
    { slug: "headache", notes: "Rose oil has traditionally been breathed in for headaches and migraine." },
  ],
  preparations: [
    {
      slug: "essential-oil",
      notes: "Rose oil is distilled from fresh flowers. It is among the most expensive oils in the world, partly because the flowers contain little oil.",
      source: "boskabady",
    },
    { slug: "extract", notes: "Extracts of the flowers were used in lab and animal studies.", source: "boskabady" },
    { slug: "culinary-preparation", notes: "Rose water is used in cooking and some traditional foods.", source: "boskabady" },
  ],
});
