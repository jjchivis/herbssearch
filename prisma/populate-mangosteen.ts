import { run } from "./lib/populate-herb";

// Mangosteen (Garcinia mangostana), from a 2026 study noting its traditional
// Southeast Asian use (Yang et al.), a 2025 review of its antibacterial effects
// (Eiselt et al.), a 2025 randomized trial in bipolar depression (Dean et al.),
// a 2025 meta-analysis in periodontitis (Ramesh et al.), a 2026 systematic
// review in type 2 diabetes (Purwoko et al.) and the 2026 EFSA opinion that
// the safety of mangosteen peel extract cannot be established.

run({
  name: "Mangosteen",
  profile: {
    family: "Clusiaceae",
    genus: "Garcinia",
    species: "mangostana",
    nativeRange: "Southeast Asia",
    partsUsed: "The fruit (eaten fresh); the thick purple rind (pericarp) in extracts",
  },
  sources: {
    yang2026: {
      title:
        "Insights into Bioactive Constituents from Pericarp of Garcinia mangostana: Anti-Inflammatory Effects via NF-κB/MAPK Modulation and M1/M2 Macrophage Polarization",
      author: "Yang CS, Li SM, Chen JJ",
      journal: "Antioxidants",
      publicationDate: "2026-01-19",
      doi: "10.3390/antiox15010128",
      pmid: "41596186",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12838342/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    eiselt2025: {
      title: "Recent evidence on prominent anti-bacterial capacities of compounds derived from the mangosteen fruit",
      author: "Eiselt VA, Bereswill S, Heimesaat MM",
      journal: "European Journal of Microbiology & Immunology",
      publicationDate: "2025-03-03",
      doi: "10.1556/1886.2025.00006",
      pmid: "40029327",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12208180/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    dean2025: {
      title:
        "The efficacy of adjunctive Garcinia mangostana Linn. (mangosteen) pericarp extract for bipolar depression: 24-week randomised controlled trial",
      author: "Dean OM, Cotton SM, Ashton MM, Turner A, Saunders L, Ng CH, et al.",
      journal: "The British Journal of Psychiatry",
      publicationDate: "2025-07-10",
      doi: "10.1192/bjp.2025.108",
      pmid: "40637133",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12628125/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ramesh2025: {
      title:
        "Efficacy of mangosteen as local drug delivery for improving periodontal health in adults with periodontitis: a systematic review and meta-analysis of randomized controlled trials",
      author: "Ramesh KSV, Ramalaxmi K, Sruthima NVSG, Swetha P, Anil B, PhaniKumar M, et al.",
      journal: "Journal of Complementary & Integrative Medicine",
      publicationDate: "2025-05-05",
      doi: "10.1515/jcim-2024-0463",
      pmid: "40314616",
      url: "https://doi.org/10.1515/jcim-2024-0463",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    purwoko2026: {
      title: "Effects of Garcinia mangostana Peel Extract on Glycemic Control in Type 2 Diabetes Mellitus: A Systematic Review of Human Studies",
      author: "Purwoko Y, Nugroho KH, Setiati S, Rachmawati B",
      journal: "Acta Medica Indonesiana",
      publicationDate: "2026-01-01",
      pmid: "41978307",
      url: "https://pubmed.ncbi.nlm.nih.gov/41978307/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    efsa2026: {
      title: "Safety of Garcinia mangostana L. (mangosteen) peel extract as a novel food pursuant to Regulation (EU) 2015/2283",
      organization: "European Food Safety Authority (EFSA) Panel on Nutrition, Novel Foods and Food Allergens",
      journal: "EFSA Journal",
      publicationDate: "2026-11-12",
      doi: "10.2903/j.efsa.2026.10393",
      pmid: "43023021",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13756837/",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
  },
  synonyms: [
    { name: "Purple Mangosteen", type: "COMMON_NAME" },
    { name: "Queen of Fruits", type: "COMMON_NAME" },
    { name: "Manggis", type: "REGIONAL_NAME", region: "Malaysia and Indonesia" },
    { name: "Mangkhut", type: "REGIONAL_NAME", region: "Thailand" },
  ],
  constituents: [
    { name: "Alpha-Mangostin", slug: "alpha-mangostin", type: "xanthone" },
    { name: "Gamma-Mangostin", slug: "gamma-mangostin", type: "xanthone" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Mangosteen is a tropical fruit tree from Southeast Asia, often called the \"queen of fruits\". The rind has long been used in traditional Southeast Asian medicine for conditions involving inflammation.",
      source: "yang2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A 2025 review of 23 studies found that mangosteen extracts and compounds, such as alpha-mangostin, killed or slowed bacteria in lab and animal tests. These included drug-resistant germs such as MRSA.\n\nTechnical detail: activity reported against methicillin-resistant Staphylococcus aureus and vancomycin-resistant Enterococcus species, in vitro and in vivo.",
      source: "eiselt2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review pooled trials in which a mangosteen gel was placed into the gum pockets of adults with gum disease (periodontitis). Compared with a placebo or usual care, the gel made the pockets shallower and helped the gums reattach to the teeth.\n\nTechnical detail: local drug delivery; periodontal pocket depth effect size −1.08 (95% CI −1.40 to −0.77); clinical attachment level −0.96 (95% CI −1.80 to −0.13).",
      source: "ramesh2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 24-week trial with 152 adults with bipolar depression, a mangosteen rind extract was added to their usual treatment. Overall, depression didn't improve more than with a placebo. Mood, overall illness severity and social functioning were better at 24 weeks, but the gains faded after stopping. The authors say the results need repeating.\n\nTechnical detail: randomized, double-blind, placebo-controlled (ACTRN12616000028404); 70 mangosteen vs 82 placebo, 114 analysed; no effect on manic symptoms or quality of life.",
      source: "dean2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review found only 2 small studies of mangosteen rind extract in people with type 2 diabetes. One trial found better insulin sensitivity after 26 weeks, and a short study found lower fasting blood sugar after 7 days. Larger trials are needed.\n\nTechnical detail: HOMA-IR −53.2% vs −15.2% (p = 0.004) in a randomized pilot trial; fasting glucose fell after 7 days of mangosteen peel decoction in a quasi-experimental study.",
      source: "purwoko2026",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "In 2026, Europe's food safety agency concluded that the safety of a mangosteen rind extract for supplements can't be established. In a rat study, it showed signs of liver damage even at the lowest dose, and signs of kidney damage at higher doses. A safe dose couldn't be set, and possible damage to genes couldn't be ruled out.\n\nThis is about concentrated rind extracts, not the fresh fruit.\n\nTechnical detail: hydro-alcoholic peel extract standardised to 44–52% total xanthones (26–34% α-mangostin), proposed at up to 200 mg/day. Raised ALT and bilirubin at the lowest dose; raised urea and BUN from the mid dose; lower body weight gain in all treated groups.",
      source: "efsa2026",
    },
  ],
  symptoms: [
    {
      slug: "high-blood-sugar",
      notes: "Two small studies in type 2 diabetes suggested benefit from rind extract; evidence is very limited, and Europe couldn't establish the extract's safety.",
    },
    {
      slug: "liver-safety-warnings",
      notes: "A concentrated rind extract showed signs of liver and kidney damage in rats, and Europe couldn't establish its safety.",
    },
  ],
});
