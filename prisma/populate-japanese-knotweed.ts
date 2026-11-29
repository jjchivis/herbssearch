import { run } from "./lib/populate-herb";

// Japanese Knotweed (Reynoutria japonica, syn. Fallopia japonica, Polygonum
// cuspidatum), from a 2022 systematic review of trials in acute respiratory
// tract infections (Wang et al.) and a 2025 review of its compounds in
// cholestatic liver injury (Zhang et al.).

run({
  name: "Japanese Knotweed",
  profile: {
    family: "Polygonaceae",
    genus: "Reynoutria",
    species: "japonica",
    nativeRange: "East Asia (Japan, China and Korea); invasive in Europe and North America",
    partsUsed: "The rhizome and root",
  },
  sources: {
    wang2022: {
      title: "Reynoutria japonica Houtt for Acute Respiratory Tract Infections in Adults and Children: A Systematic Review",
      author: "Wang ZJ, Trill J, Tan LL, Chang WJ, Zhang Y, Willcox M, et al.",
      journal: "Frontiers in Pharmacology",
      doi: "10.3389/fphar.2022.787032",
      pmid: "35281919",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8911541/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    zhang2025: {
      title: "Protective effects of Polygonum cuspidatum bioactive constituents against cholestatic liver injury: A mechanistic review",
      author: "Zhang Z, Yang X, Fu Y, Wei H, Chen Y, Dai A, et al.",
      journal: "Fitoterapia",
      publicationDate: "2025-10-15",
      doi: "10.1016/j.fitote.2025.106938",
      pmid: "41106787",
      url: "https://doi.org/10.1016/j.fitote.2025.106938",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Hu Zhang", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Polygonum cuspidatum", type: "SCIENTIFIC_SYNONYM" },
    { name: "Fallopia japonica", type: "SCIENTIFIC_SYNONYM" },
    { name: "Itadori", type: "TRADITIONAL_NAME", region: "Japan" },
    { name: "Mexican Bamboo", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Resveratrol", slug: "resveratrol", type: "stilbene" },
    { name: "Polydatin", slug: "polydatin", type: "stilbene" },
    { name: "Emodin", slug: "emodin", type: "anthraquinone" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as hu zhang, the root is used to clear heat, improve blood and energy (qi) flow, clear phlegm and ease cough, and for jaundice and hepatitis.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Japanese knotweed is a tall, fast-spreading plant with bamboo-like stems. It's a serious invasive weed in Europe and North America, but in China its root is a common herbal medicine. In traditional Chinese medicine, it's used to clear heat, improve blood and energy (qi) flow, clear phlegm and ease cough. It has also long been used for jaundice, hepatitis and blocked bile flow.",
      source: "zhang2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2022 review found 8 trials with 1,123 people with acute chest, throat or sinus infections. Every trial used knotweed as part of a herbal mixture, and nearly all gave it with antibiotics. The mixtures improved symptoms slightly more often than the comparison treatments. The evidence is limited, and knotweed hasn't been tested on its own.\n\nTechnical detail: symptom improvement rate RR 1.14 (95% CI 1.09–1.20), I² = 0%; PROSPERO CRD42020188604; only one trial used the mixture without antibiotics.",
      source: "wang2022",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The root is rich in resveratrol (the compound also found in red grapes) and its relative polydatin, as well as emodin. In animals with blocked bile flow from the liver, these compounds reduced liver damage, inflammation and scarring. Clinical trials are needed.\n\nTechnical detail: regulated bile-acid synthesis and transport via FXR, PXR and BSEP; activated Nrf2; suppressed NF-κB and TGF-β; ANIT, bile-duct-ligation and genetic cholestasis models.",
      source: "zhang2025",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In the respiratory trials, herbal mixtures containing knotweed appeared safe. Its safety when taken on its own hasn't been tested in trials.",
      source: "wang2022",
    },
  ],
  symptoms: [
    { slug: "cough", notes: "Traditionally used to ease cough and clear phlegm." },
    { slug: "colds-and-congestion", notes: "Herbal mixtures with knotweed slightly improved acute respiratory infections in trials." },
    { slug: "liver-disease", notes: "Traditionally used for jaundice and hepatitis; its compounds protected the liver in animals." },
  ],
  preparations: [
    { slug: "decoction", notes: "The root is boiled as part of traditional Chinese herbal formulas.", source: "wang2022" },
  ],
});
