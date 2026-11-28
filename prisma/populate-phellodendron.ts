import { run } from "./lib/populate-herb";

// Phellodendron, or Amur cork tree (Phellodendron amurense), from a 2026
// review of its bark (Li et al.), two placebo-controlled trials of a magnolia
// and phellodendron bark combination for stress (Kalman et al. 2008; Talbott
// et al. 2013) and the NCCIH goldenseal fact sheet for berberine warnings.

run({
  name: "Phellodendron",
  profile: {
    family: "Rutaceae",
    genus: "Phellodendron",
    species: "amurense",
    nativeRange: "Northeast Asia, including northeast China, Korea and the Russian Far East",
    partsUsed: "The dried bark",
  },
  sources: {
    li2026: {
      title:
        "An Updated and Comprehensive Review of Phellodendri amurensis Cortex: Ethnobotany, Geographical Distribution, Phytochemistry, Quality Control, and Pharmacology",
      author: "Li K, Song C, Tan X, Zhang Y, Zang H, Zhu X",
      journal: "Molecules",
      publicationDate: "2026-04-17",
      doi: "10.3390/molecules31081318",
      pmid: "42075995",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13118411/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kalman2008: {
      title: "Effect of a proprietary Magnolia and Phellodendron extract on stress levels in healthy women: a pilot, double-blind, placebo-controlled clinical trial",
      author: "Kalman DS, Feldman S, Feldman R, Schwartz HI, Krieger DR, Garrison R",
      journal: "Nutrition Journal",
      publicationDate: "2008-04-21",
      doi: "10.1186/1475-2891-7-11",
      pmid: "18426577",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2359758/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    talbott2013: {
      title: "Effect of Magnolia officinalis and Phellodendron amurense (Relora®) on cortisol and psychological mood state in moderately stressed subjects",
      author: "Talbott SM, Talbott JA, Pugh M",
      journal: "Journal of the International Society of Sports Nutrition",
      publicationDate: "2013-08-07",
      doi: "10.1186/1550-2783-10-37",
      pmid: "23924268",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3750820/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    nccih: {
      title: "Goldenseal: Usefulness and Safety",
      organization: "National Center for Complementary and Integrative Health (NIH)",
      publicationDate: "2025-02-01",
      url: "https://www.nccih.nih.gov/health/goldenseal",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
  },
  synonyms: [
    { name: "Amur Cork Tree", type: "COMMON_NAME" },
    { name: "Huang Bai", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Phellodendri Cortex", type: "TRADITIONAL_NAME" },
  ],
  constituents: [{ name: "Berberine", slug: "berberine", type: "alkaloid" }],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as huang bai. Used to \"clear heat and dry dampness\": for diarrhea and dysentery, jaundice, painful urination, vaginal discharge and itching, night sweats, sores and eczema.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Phellodendron, or Amur cork tree, has a corky bark with a bright yellow inner layer. In Chinese medicine the dried bark (huang bai) is used for:\n- Diarrhea and dysentery\n- Jaundice\n- Painful or difficult urination, and urinary infections\n- Vaginal discharge and itching\n- Night sweats and fevers\n- Sores, swellings and eczema\n\nTechnical detail: traditional actions are clearing heat, drying dampness, purging fire, relieving \"bone-steaming\" fever and detoxifying.",
      source: "li2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The bark's main active compounds are berberine, jatrorrhizine and phellodendrine. In lab and animal studies, it has acted as an antioxidant and against bacteria, inflammation and cancer cells, and has dampened the immune system.",
      source: "li2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Magnolia and phellodendron barks are both used as traditional remedies for stress and anxiety. In a 4-week trial with 56 moderately stressed adults, a combination supplement (Relora) lowered levels of the stress hormone cortisol in saliva by 18% compared with a placebo. People also reported less stress and tension, and better mood and energy.\n\nTechnical detail: Overall Stress −11%, Global Mood State +11%, Vigor +18% (all p < 0.05); 35 men and 21 women.",
      source: "talbott2013",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 6-week trial with 40 overweight women who tend to eat when stressed, the same combination (250 mg three times a day) reduced short-term anxiety compared with a placebo. It didn't reduce long-standing anxiety or depression, and didn't change cortisol, appetite, weight or sleep. Only 26 women completed the study. There were no significant side effects.\n\nTechnical detail: effective on the Spielberger STATE but not TRAIT anxiety inventory.",
      source: "kalman2008",
    },
  ],
  safety: [
    {
      category: "PREGNANCY",
      description:
        "Phellodendron bark contains berberine, which can harm newborns. The US National Institutes of Health advises that women who are pregnant or breastfeeding shouldn't use goldenseal, another berberine-rich plant, and that it shouldn't be given to infants, for this reason.",
      source: "nccih",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Berberine-containing herbs may change how the body processes many medicines. In one study, goldenseal extract lowered levels of the diabetes drug metformin by about 25%. If you take any medicine, talk with your health care provider before using phellodendron.",
      source: "nccih",
    },
  ],
  symptoms: [
    {
      slug: "stress",
      notes: "A magnolia and phellodendron combination lowered cortisol and perceived stress in a 4-week trial.",
    },
    {
      slug: "anxiety",
      notes: "The same combination reduced short-term, but not long-standing, anxiety in a small trial.",
    },
    {
      slug: "diarrhea",
      notes: "A traditional Chinese remedy for diarrhea and dysentery.",
    },
  ],
});
