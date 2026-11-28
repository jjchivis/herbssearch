import { run } from "./lib/populate-herb";

// Black Pepper (Piper nigrum), from a 2023 review of its traditional use and
// neuroprotective compounds (Balakrishnan et al.), the 1998 study of piperine
// and curcumin absorption (Shoba et al.), a 2006 randomized trial of black
// pepper oil inhalation for swallowing in older stroke survivors (Ebihara et
// al.), a 2026 review of piperine including its drug-interaction liability
// (Syailatussuraya et al.) and a 2026 systematic review of phenytoin food and
// herb interactions (Orellana-Paucar et al.).

run({
  name: "Black Pepper",
  profile: {
    family: "Piperaceae",
    genus: "Piper",
    species: "nigrum",
    nativeRange: "South India (Western Ghats)",
    partsUsed: "The dried unripe berries (peppercorns); the essential oil",
  },
  sources: {
    balakrishnan2023: {
      title: "Neuroprotective Effects of Black Pepper and Its Bioactive Compounds in Age-Related Neurological Disorders",
      author: "Balakrishnan R, Azam S, Kim IS, Choi DK",
      journal: "Aging and Disease",
      publicationDate: "2023-06-01",
      doi: "10.14336/AD.2022.1022",
      pmid: "37191428",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10187688/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    shoba1998: {
      title: "Influence of piperine on the pharmacokinetics of curcumin in animals and human volunteers",
      author: "Shoba G, Joy D, Joseph T, Majeed M, Rajendran R, Srinivas PS",
      journal: "Planta Medica",
      publicationDate: "1998-05-01",
      doi: "10.1055/s-2006-957450",
      pmid: "9619120",
      url: "https://doi.org/10.1055/s-2006-957450",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ebihara2006: {
      title: "A randomized trial of olfactory stimulation using black pepper oil in older people with swallowing dysfunction",
      author: "Ebihara T, Ebihara S, Maruyama M, Kobayashi M, Itou A, Arai H, Sasaki H",
      journal: "Journal of the American Geriatrics Society",
      publicationDate: "2006-09-01",
      doi: "10.1111/j.1532-5415.2006.00840.x",
      pmid: "16970649",
      url: "https://doi.org/10.1111/j.1532-5415.2006.00840.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    syailatussuraya2026: {
      title: "Piperine: From Green Extraction to Clinical Translation-A Review",
      author: "Syailatussuraya MS, Mutakin M, Asman S, Hasanah AN",
      journal: "Drug Design, Development and Therapy",
      publicationDate: "2026-09-21",
      doi: "10.2147/DDDT.S639169",
      pmid: "42800936",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13614875/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    orellana2026: {
      title: "Optimizing phenytoin therapy: a systematic review of clinically relevant food and herb interactions",
      author: "Orellana-Paucar AM, Mosquera-Lopez ET, Bustamante-Alvarez NM, Machado-Orellana MG, Vintimilla-Rojas DA, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2026-01-05",
      doi: "10.3389/fphar.2025.1676685",
      pmid: "41560756",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12812868/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Peppercorn", type: "COMMON_NAME" },
    { name: "Kali Mirch", type: "REGIONAL_NAME", region: "India" },
    { name: "Maricha", type: "TRADITIONAL_NAME", region: "India (Ayurveda)" },
  ],
  constituents: [{ name: "Piperine", slug: "piperine", type: "alkaloid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Black pepper, the dried fruit of a climbing vine, is one of the world's most important spices. It has long been used in traditional medicine to treat a variety of diseases.",
      source: "balakrishnan2023",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, black pepper and its main compound, piperine, acted as antioxidants and were tested for effects on blood sugar, weight, blood pressure, inflammation, cancer, and liver protection. Piperine has also shown promise in animal models of age-related brain diseases.\n\nTechnical detail: reported activities include antioxidant, antidiabetic, anti-obesity, antihypertensive, anti-inflammatory, anticancer, hepatoprotective and neuroprotective effects.",
      source: "balakrishnan2023",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Piperine helps the body absorb some other substances. In healthy volunteers, taking 20 mg of piperine with 2 g of curcumin (from turmeric) raised the amount of curcumin absorbed about 20-fold. No side effects were seen.\n\nTechnical detail: curcumin bioavailability increased by 2000% in humans and 154% in rats; piperine inhibits hepatic and intestinal glucuronidation.",
      source: "shoba1998",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 1-month trial with 105 nursing home residents who had trouble swallowing after a stroke, breathing in black pepper oil for 1 minute sped up their swallowing reflex. It worked better than lavender oil or water. A slow swallowing reflex raises the risk of pneumonia, and the authors suggest the oil might help older stroke survivors with swallowing problems.\n\nTechnical detail: randomized, controlled; nasal inhalation shortened the latency of the swallowing reflex and increased swallowing movements and serum substance P, with changes in insular and orbitofrontal cortex blood flow.",
      source: "ebihara2006",
    },
  ],
  safety: [
    {
      category: "DRUG_INTERACTION",
      description:
        "Piperine, the main compound in black pepper, can change how the body absorbs and breaks down some medicines. In the lab, it blocks enzymes and pumps that process many drugs, so its effect depends on the medicine.\n\nTechnical detail: piperine inhibits CYP3A4 and P-glycoprotein in vitro; PBPK models predict different effects across CYP3A4 substrates, so interaction risk is substrate-specific.",
      source: "syailatussuraya2026",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Small studies suggest piperine may raise blood levels of the epilepsy medicine phenytoin. If you take phenytoin, the review recommends checking your medicine levels when also taking piperine.\n\nTechnical detail: two very low-quality and one moderate-quality quasi-experimental studies; piperine increased phenytoin absorption and may delay its elimination by inhibiting microsomal metabolism.",
      source: "orellana2026",
    },
  ],
  symptoms: [],
});
