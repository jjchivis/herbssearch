import { run } from "./lib/populate-herb";

// Chuan Xiong (Ligusticum chuanxiong), from a 2025 chemical, pharmacological
// and clinical review (Wang et al.) and a 2015 meta-analysis of Chuanxiong
// Chadiao Powder for headache (Li et al.).

run({
  name: "Chuan Xiong",
  profile: {
    family: "Apiaceae",
    genus: "Ligusticum",
    species: "chuanxiong",
    nativeRange: "Sichuan, China",
    partsUsed: "The dried, knobby rhizome (underground stem)",
  },
  sources: {
    wang2025: {
      title: "Ligusticum chuanxiong: a chemical, pharmacological and clinical review",
      author: "Wang Y, Wu L, Wang H, Jiang M, Chen Y, Zheng X, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2025-04-01",
      doi: "10.3389/fphar.2025.1523176",
      pmid: "40235541",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11996930/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    li2015: {
      title: "Chuanxiong chadiao powder, a famous Chinese herbal prescription, for headache: A systematic review and meta-analysis",
      author: "Li JH, Cao XP, Wei JJ, Song L, Liao FJ, Zheng GQ, Lin Y",
      journal: "Complementary Therapies in Medicine",
      publicationDate: "2015-08-01",
      doi: "10.1016/j.ctim.2015.06.012",
      pmid: "26275651",
      url: "https://doi.org/10.1016/j.ctim.2015.06.012",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Szechuan Lovage", type: "COMMON_NAME" },
    { name: "Chuanxiong Rhizoma", type: "TRADITIONAL_NAME" },
    { name: "Ligusticum wallichii", type: "SCIENTIFIC_SYNONYM" },
    { name: "Conioselinum anthriscoides", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [
    { name: "Ligustilide", slug: "ligustilide", type: "phthalide" },
    { name: "Tetramethylpyrazine", slug: "tetramethylpyrazine", type: "alkaloid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "A classic Chinese herb for heart and brain circulation problems, and the main herb in Chuanxiong Chadiao Powder, used for headache for over 1,000 years.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Chuan xiong is a traditional Chinese herb from the carrot family. It's widely used for many conditions, especially diseases of the heart and blood vessels in the heart and brain. It can be used alone or with other herbs or medicines.",
      source: "wang2025",
    },
    {
      category: "TRADITIONAL",
      summary: "Chuanxiong Chadiao Powder, a classic Chinese formula built around chuan xiong, has been used for headache for more than 1,000 years.",
      source: "li2015",
    },
    {
      category: "PRECLINICAL",
      summary:
        "More than 100 compounds have been found in chuan xiong. Key ones include ligustilide, senkyunolide A and tetramethylpyrazine. In lab and animal studies, it reduced clumping of blood-clotting cells, protected blood vessel linings, reduced inflammation and acted as an antioxidant. It's been studied for artery hardening, heart and brain damage from blocked blood flow, and high blood pressure.\n\nTechnical detail: mechanisms include antiplatelet, endothelial-protective, anti-inflammatory, antioxidant and anti-apoptotic activity.",
      source: "wang2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2015 review pooled 37 trials with 3,680 people with headache. Chuanxiong Chadiao Powder reduced how often headaches happened and how long they lasted, compared with standard medicine or a placebo. But most trials were of poor quality, with only one rated high quality. The authors call the evidence limited.\n\nTechnical detail: primary outcomes were headache frequency and duration, pain intensity and global assessment; 15 of the 37 studies didn't report adverse events.",
      source: "li2015",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Side effects are poorly documented: in a review of 37 headache trials of a chuan xiong formula, 15 trials didn't report on side effects at all.",
      source: "li2015",
    },
  ],
  symptoms: [
    {
      slug: "headache",
      notes: "A classic formula built around chuan xiong reduced headache frequency in pooled trials, though most were poor quality.",
    },
    {
      slug: "poor-circulation",
      notes: "Widely used in China for heart and brain circulation problems.",
    },
  ],
});
