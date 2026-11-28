import { run } from "./lib/populate-herb";

// Safflower (Carthamus tinctorius), from a 2025 review of its ethnomedicine,
// chemistry, pharmacology and clinical uses (Bai et al.), a 2018 network
// meta-analysis of oils and fats on blood lipids (Schwingshackl et al.) and
// the recovered Sydney Diet Heart Study data, in which replacing saturated fat
// with safflower oil increased deaths in men with heart disease (Ramsden et
// al. 2013). No sourced pregnancy warning was found; flag to the user.

run({
  name: "Safflower",
  profile: {
    family: "Asteraceae",
    genus: "Carthamus",
    species: "tinctorius",
    nativeRange: "Western Asia and the Middle East",
    partsUsed: "The dried flowers (in medicine and as dye) and the seeds (for oil)",
  },
  sources: {
    bai2025: {
      title: "Carthamus tinctorius L.: a comprehensive review of its ethnomedicine, phytochemistry, pharmacology, and clinical applications",
      author: "Bai H, Yang J, Wang R",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2025-08-21",
      doi: "10.3389/fphar.2025.1609299",
      pmid: "40918514",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12408597/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    schwingshackl2018: {
      title: "Effects of oils and solid fats on blood lipids: a systematic review and network meta-analysis",
      author: "Schwingshackl L, Bogensberger B, Benčič A, Knüppel S, Boeing H, Hoffmann G",
      journal: "Journal of Lipid Research",
      publicationDate: "2018-09-01",
      doi: "10.1194/jlr.P085522",
      pmid: "30006369",
      url: "https://doi.org/10.1194/jlr.P085522",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    ramsden2013: {
      title:
        "Use of dietary linoleic acid for secondary prevention of coronary heart disease and death: evaluation of recovered data from the Sydney Diet Heart Study and updated meta-analysis",
      author: "Ramsden CE, Zamora D, Leelarthaepin B, Majchrzak-Hong SF, Faurot KR, Suchindran CM, et al.",
      journal: "BMJ",
      publicationDate: "2013-02-04",
      doi: "10.1136/bmj.e8707",
      pmid: "23386268",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4688426/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Hong Hua", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Carthami Flos", type: "TRADITIONAL_NAME" },
    { name: "Dyer's Saffron", type: "COMMON_NAME" },
    { name: "Bastard Saffron", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Hydroxysafflor Yellow A", slug: "hydroxysafflor-yellow-a", type: "flavonoid (chalcone)" },
    { name: "Linoleic Acid", slug: "linoleic-acid", type: "omega-6 fatty acid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as hong hua. Used to promote blood circulation, remove \"blood stasis\", relieve pain and bring on periods, and for bruises and injuries.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Safflower is a thistle-like plant with orange-red flowers. In China it was first brought in from the west during the Han Dynasty, mainly as a dye. Its flowers have long been used as a dye, food coloring and flavoring, rouge and medicine. The species name tinctorius means \"used for dyeing\".",
      source: "bai2025",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In traditional Chinese medicine, safflower is used to improve blood circulation, relieve pain and bring on menstrual periods. It's used for heavy periods, painful periods, bruises and injuries.\n\nOther traditional uses include:\n- Scabies, arthritis and breast pain (Indian medicine)\n- Skin patches, baldness and colic (Iranian medicine)\n- Painful periods and constipation (water extract)\n\nTechnical detail: in TCM it acts on the liver and heart meridians, \"activating blood and dispersing stasis\".",
      source: "bai2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Safflower's main compounds are yellow and red pigments (flavonoids), especially hydroxysafflor yellow A. In lab and animal studies, its extracts have been studied as antioxidants and for protecting the liver, reducing inflammation, and preventing blood clots.\n\nTechnical detail: principal metabolites are flavonoids, polyacetylenes and alkaloids; hydroxysafflor yellows reduced thrombosis in vivo.",
      source: "bai2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2018 review compared 13 oils and fats across 54 trials. Safflower oil ranked best of all for lowering LDL (\"bad\") cholesterol and total cholesterol. Replacing butter with safflower oil, or several other plant oils, lowered LDL cholesterol.\n\nTechnical detail: network meta-analysis; safflower oil SUCRA 82% for LDL-C and 90% for total cholesterol. Plant oils lowered LDL-C by 0.23–0.42 mmol/L compared with butter.",
      source: "schwingshackl2018",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 1960s–70s trial in Sydney asked 458 men who'd recently had a heart attack or similar event to replace saturated fats with safflower oil and safflower margarine. Recovered data showed more deaths in this group than in men given no diet advice:\n- All causes: 17.6% vs 11.8%\n- Heart and blood vessel disease: 17.2% vs 11.0%\n\nThe authors say the heart benefits of linoleic acid, the main fat in safflower oil, haven't been established.\n\nTechnical detail: Sydney Diet Heart Study (NCT01621087); all-cause mortality HR 1.62 (95% CI 1.00 to 2.64); CVD HR 1.70; CHD HR 1.74. An updated meta-analysis showed no cardiovascular benefit of linoleic acid interventions.",
      source: "ramsden2013",
    },
  ],
  safety: [
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "In men with heart disease, replacing saturated fat with safflower oil was linked to more deaths, not fewer, in one long-term trial.",
      source: "ramsden2013",
    },
  ],
  symptoms: [
    {
      slug: "high-cholesterol",
      notes: "Safflower oil ranked best among cooking oils for lowering LDL cholesterol, though one trial in men with heart disease found more deaths.",
    },
    {
      slug: "menstrual-discomfort",
      notes: "Used in traditional Chinese, Indian and Persian medicine for painful or absent periods.",
    },
    {
      slug: "sprains-and-bruises",
      notes: "A traditional Chinese remedy for bruises and injuries.",
    },
  ],
});
