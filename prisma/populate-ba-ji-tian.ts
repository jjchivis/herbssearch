import { run } from "./lib/populate-herb";

// Ba Ji Tian (Morinda officinalis), from a 2021 meta-analysis of Morinda
// officinalis oligosaccharide capsules for depression (Du et al.), a 2025
// randomized trial with probiotics in major depression (Zhou et al.) and a 2026
// review of its use for osteoporosis (Wei et al.).

run({
  name: "Ba Ji Tian",
  profile: {
    family: "Rubiaceae",
    genus: "Morinda",
    species: "officinalis",
    nativeRange: "Southern China",
    partsUsed: "The root",
  },
  sources: {
    du2021: {
      title: "Efficacy and safety of Morinda officinalis oligosaccharide capsules for depressive disorder: a systematic review and meta-analysis",
      author: "Du Y, Zheng Q, Ou ZH, Cao YJ, Su XP, Li C, et al.",
      journal: "Revista Brasileira de Psiquiatria",
      publicationDate: "2021-05-01",
      doi: "10.1590/1516-4446-2020-0945",
      pmid: "32997072",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8136385/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    zhou2025: {
      title: "Efficacy and Safety of Morinda Officinalis Oligosaccharides Combined with Probiotics as a Therapeutic Strategy for Major Depressive Disorder with Gastrointestinal Symptoms: A Randomized, Double-Blind, Controlled Clinical Trial",
      author: "Zhou J, Wang X, Wang R, Deng Y, Lyu N, Li R, et al.",
      journal: "Neuropsychiatric Disease and Treatment",
      doi: "10.2147/NDT.S534858",
      pmid: "41050503",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12495917/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    wei2026: {
      title: "Morinda officinalis in the prevention and treatment of osteoporosis: A comprehensive review",
      author: "Wei LX, Lv YL, Xiao HM, Shi BL, Chen JB, Gao Z, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2026-08-12",
      doi: "10.1016/j.jep.2026.122296",
      pmid: "42586395",
      url: "https://doi.org/10.1016/j.jep.2026.122296",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Bajitian", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Morinda Root", type: "COMMON_NAME" },
    { name: "Morindae Officinalis Radix", type: "TRADITIONAL_NAME" },
  ],
  constituents: [{ name: "Morinda officinalis oligosaccharides", slug: "morinda-oligosaccharides", type: "oligosaccharide" }],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Ba ji tian root is used as both food and medicine to strengthen (\"tonify\") the kidneys, and is believed to help bones by supporting the kidneys and liver.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Ba ji tian is the root of a climbing vine in the coffee family, a relative of noni. In traditional Chinese medicine, it's used as both food and medicine to strengthen (\"tonify\") the kidneys. It's believed to help bones by supporting the kidneys and liver, and is used for osteoporosis (thinning bones).",
      source: "wei2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2021 review of 7 trials with 1,384 people with mild to moderate depression compared capsules of sugars from ba ji tian root with standard antidepressants. The capsules worked about as well as the antidepressants, with no difference in side effects. The quality of the evidence on side effects was low.\n\nTechnical detail: Morinda officinalis oligosaccharide (MOO) capsules; response RR 0.99 (95% CI 0.92–1.06); adverse events RR 0.84 (0.65–1.07); GRADE assessed.",
      source: "du2021",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 8-week trial, 108 people with major depression and gut symptoms all took ba ji tian capsules, plus either probiotics or a placebo. Adding probiotics didn't improve depression overall, but it eased sleep problems more at week 2. Side effects were mild, mainly diarrhea or constipation.\n\nTechnical detail: randomized, double-blind; MOO 2 capsules twice daily; primary outcome HAMD-17 change (p = 0.983); insomnia sub-score p = 0.028.",
      source: "zhou2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 215 publications found 11 clinical trials in osteoporosis, mostly of herbal mixtures containing ba ji tian. They reported benefits in people with osteoporosis, but the effect of ba ji tian on its own is unclear.",
      source: "wei2026",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In a review of 7 trials, side effects of ba ji tian capsules were no more common than with standard antidepressants. The quality of this evidence was low.",
      source: "du2021",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In an 8-week trial, side effects were mild, mainly stomach and gut upsets such as diarrhea or constipation.",
      source: "zhou2025",
    },
  ],
  preparations: [
    { slug: "capsule", notes: "Capsules of sugars from the root (oligosaccharides) were tested in depression trials.", source: "du2021" },
    { slug: "decoction", notes: "The root is used in traditional Chinese herbal formulas.", source: "wei2026" },
  ],
});
