import { run } from "./lib/populate-herb";

// Cistanche (Cistanche deserticola and C. tubulosa), from a review of its
// place in Traditional Chinese Medicine (Li et al. 2016), a muscle-strength
// trial (Tao et al. 2025), a memory trial of a cistanche and ginkgo product
// (Gao et al. 2026), an open-label Alzheimer's study (Guo et al. 2013) and the
// Royal Horticultural Society plant profile.

run({
  name: "Cistanche",
  profile: {
    family: "Orobanchaceae",
    genus: "Cistanche",
    species: "deserticola",
    nativeRange: "Deserts and dry lands of northwestern China",
    partsUsed: "The dried fleshy stems",
  },
  sources: {
    li: {
      title: "Herba Cistanche (Rou Cong-Rong): One of the Best Pharmaceutical Gifts of Traditional Chinese Medicine",
      author: "Li Z, Lin H, Gu L, Gao J, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2016-03-01",
      doi: "10.3389/fphar.2016.00041",
      pmid: "26973528",
      url: "https://doi.org/10.3389/fphar.2016.00041",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    tao: {
      title: "Effects of Cistanche deserticola Y.C. Ma Supplementation on Muscle Strength and Recovery: A Randomized Controlled Trial",
      author: "Tao B, Lian W, Min R, Zhang X, et al.",
      journal: "Nutrients",
      publicationDate: "2025-09-16",
      doi: "10.3390/nu17182965",
      pmid: "41010491",
      url: "https://doi.org/10.3390/nu17182965",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gao: {
      title: "Cistanche tubulosa-Ginkgo biloba combination enhances memory via cortico-cerebellar reorganization: a randomized controlled trial",
      author: "Gao Y, Yang B, Wang W, Meng Y, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2026-03-02",
      doi: "10.3389/fphar.2026.1654013",
      pmid: "41847135",
      url: "https://doi.org/10.3389/fphar.2026.1654013",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    guo: {
      title: "An open-label, nonplacebo-controlled study on Cistanche tubulosa glycoside capsules (Memoregain) for treating moderate Alzheimer's Disease",
      author: "Guo Q, Zhou Y, Wang CJ, Huang YM, et al.",
      journal: "American Journal of Alzheimer's Disease & Other Dementias",
      publicationDate: "2013-06-01",
      doi: "10.1177/1533317513488907",
      pmid: "23687177",
      url: "https://doi.org/10.1177/1533317513488907",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Cistanche deserticola",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/157672/cistanche-deserticola/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Rou Cong Rong", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Herba Cistanche", type: "TRADITIONAL_NAME" },
    { name: "Cistanche tubulosa", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Echinacoside", slug: "echinacoside", type: "phenylethanoid glycoside" },
    { name: "Verbascoside", slug: "verbascoside", type: "phenylethanoid glycoside" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as Rou Cong Rong, it is used as a tonic and for impotence, infertility and constipation in older people.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Cistanche is a parasitic desert plant with no green leaves. It attaches to the roots of sand-binding shrubs such as saxaul (Haloxylon) in the dry lands of northwestern China. Wild cistanche is endangered.",
      source: "li",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Cistanche was first recorded in the Shennong Bencao Jing, the oldest surviving Chinese herbal classic, as the dried fleshy stems of the plant. In Traditional Chinese Medicine it is used as a tonic, and for long-term kidney disease, impotence, female infertility, abnormal vaginal discharge, heavy uterine bleeding and constipation in older people.",
      source: "li",
    },
    {
      category: "TRADITIONAL",
      summary: "Cistanche belongs to the broomrape family (Orobanchaceae).",
      source: "rhs",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Lab and animal research on cistanche has looked at protection against cell damage, nerve protection and anti-aging effects. Its compounds include phenylethanoid glycosides such as echinacoside and acteoside, along with iridoids, lignans, sugars and essential oils.",
      source: "li",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 8-week trial, 48 men doing strength training took cistanche extract or a placebo. The cistanche group gained more strength, both in men new to weight training and in experienced lifters, and markers of muscle damage and inflammation fell more. The company that supplied the extract sponsored the study.\n\nTechnical detail: randomized, double-blind, placebo-controlled; 5 g extract twice daily; sponsor Hohhot Shancheng Biotechnology Co., Ltd.",
      source: "tao",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 30-day trial, 117 healthy adults aged 30 to 65 took tablets combining cistanche and ginkgo, or a placebo. The tablet group scored better on several memory tests. The trial tested the combination, not cistanche alone, and some authors worked for the product's maker.\n\nTechnical detail: randomized, double-blind, placebo-controlled; all memory measures p < 0.01; authors from Amway (China) and Amway (Shanghai).",
      source: "gao",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 48-week study with no placebo group, 18 people with moderate Alzheimer's disease took capsules made from cistanche compounds. Their memory and daily living scores stayed about the same rather than getting worse. Without a comparison group, it's hard to know what this means.",
      source: "guo",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In a 48-week study of 18 people with Alzheimer's disease taking capsules made from cistanche compounds, all side effects were mild. Larger safety studies haven't been done.",
      source: "guo",
    },
  ],
  symptoms: [
    { slug: "memory-and-thinking", notes: "A cistanche and ginkgo product improved memory scores in healthy adults; tested as a combination." },
    { slug: "sexual-health", notes: "Used in Traditional Chinese Medicine for impotence; not tested for this in trials." },
  ],
  preparations: [
    { slug: "extract", notes: "Cistanche extract, 5 g twice a day, was used in a strength-training trial.", source: "tao" },
    { slug: "capsule", notes: "Capsules of cistanche compounds were used in an Alzheimer's study.", source: "guo" },
  ],
});
