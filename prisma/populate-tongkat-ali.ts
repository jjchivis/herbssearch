import { run } from "./lib/populate-herb";

// Tongkat Ali (Eurycoma longifolia), from a 2022 meta-analysis of testosterone
// trials (Leisegang et al.), a 2023 systematic review of "testosterone
// boosters" (Morgado et al.), a 2022 systematic review of its antimicrobial
// and antiparasitic activity noting traditional uses (Latip et al.), a 2006
// survey of mercury in Malaysian tongkat ali products (Ang & Lee) and a 2025
// case report of atrial flutter (Ali).

run({
  name: "Tongkat Ali",
  profile: {
    family: "Simaroubaceae",
    genus: "Eurycoma",
    species: "longifolia",
    nativeRange: "Southeast Asia, including Malaysia and Indonesia",
    partsUsed: "The root",
  },
  sources: {
    leisegang2022: {
      title: "Eurycoma longifolia (Jack) Improves Serum Total Testosterone in Men: A Systematic Review and Meta-Analysis of Clinical Trials",
      author: "Leisegang K, Finelli R, Sikka SC, Panner Selvam MK",
      journal: "Medicina",
      publicationDate: "2022-08-04",
      doi: "10.3390/medicina58081047",
      pmid: "36013514",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9415500/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    morgado2023: {
      title: "Do \"testosterone boosters\" really increase serum total testosterone? A systematic review",
      author: "Morgado A, Tsampoukas G, Sokolakis I, Schoentgen N, Urkmez A, Sarikaya S",
      journal: "International Journal of Impotence Research",
      publicationDate: "2023-09-11",
      doi: "10.1038/s41443-023-00763-9",
      pmid: "37697053",
      url: "https://doi.org/10.1038/s41443-023-00763-9",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    latip2022: {
      title: "A Systematic Review on Antimicrobial and Antiparasitic Activity of Eurycoma longifolia Jack (Tongkat Ali)",
      author: "Latip MQA, Noor MHM, Ahmad H, Hassim HA, Salleh A, Bejo MH, Zakaria AA",
      journal: "BioMed Research International",
      publicationDate: "2022-07-06",
      doi: "10.1155/2022/4999797",
      pmid: "35845951",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9279065/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ang2006: {
      title: "Contamination of mercury in tongkat Ali hitam herbal preparations",
      author: "Ang HH, Lee KL",
      journal: "Food and Chemical Toxicology",
      publicationDate: "2006-08-01",
      doi: "10.1016/j.fct.2006.01.014",
      pmid: "16567029",
      url: "https://doi.org/10.1016/j.fct.2006.01.014",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ali2025: {
      title: "Tongkat Ali-Induced Atrial Flutter: A Probable Case",
      author: "Ali M",
      journal: "Cureus",
      publicationDate: "2025-09-10",
      doi: "10.7759/cureus.92024",
      pmid: "41080360",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12514420/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Malaysian Ginseng", type: "COMMON_NAME" },
    { name: "Longjack", type: "COMMON_NAME" },
    { name: "Pasak Bumi", type: "REGIONAL_NAME", region: "Indonesia" },
    { name: "Tongkat Ali Hitam", type: "REGIONAL_NAME", region: "Malaysia" },
  ],
  constituents: [{ name: "Eurycomanone", slug: "eurycomanone", type: "quassinoid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Tongkat ali, sometimes called Malaysian ginseng, is a Southeast Asian tree whose root is used as medicine. It has traditionally been used for male sexual problems and infertility.",
      source: "leisegang2022",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Other traditional uses include jaundice and malaria, and as an antiseptic to prevent infection.",
      source: "latip2022",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A 2022 review of 20 lab and animal studies found that most showed tongkat ali extracts acting against germs and parasites. One study found no effect.",
      source: "latip2022",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2022 review found 9 trials of tongkat ali taken on its own by men. Pooling 5 of them, it raised total testosterone, both in healthy men and in men with low testosterone. Trials typically used 200 to 600 mg of extract a day, for 2 weeks to 6 months. The authors say more research is needed before it's used in medical practice.\n\nTechnical detail: random-effects SMD 1.352 (95% CI 0.565 to 2.138; p = 0.001), confirmed in the hypogonadism subgroup. Many trials used a standardized water extract (Physta).",
      source: "leisegang2022",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2023 review of 27 supplements sold as \"testosterone boosters\" found that most didn't raise testosterone. Tongkat ali was one of the few rated possibly effective, for men with age-related low testosterone and for healthy men.\n\nTechnical detail: 52 studies; Eurycoma longifolia was assessed in 3.",
      source: "morgado2023",
    },
  ],
  safety: [
    {
      category: "CONTAMINATION",
      description:
        "A survey of 100 tongkat ali products sold in Malaysia found that 26 contained more mercury than allowed. Most of these products weren't registered with the country's drug authority.\n\nTechnical detail: 0.53–2.35 ppm mercury, above Malaysia's 0.5 ppm limit for traditional medicines; 4 of the 26 were registered.",
      source: "ang2006",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "A 71-year-old man developed an irregular fast heartbeat (atrial flutter), with palpitations and dizziness, after starting tongkat ali. No other cause was found. This is a single case report, so it can't prove tongkat ali caused it.",
      source: "ali2025",
    },
  ],
  symptoms: [
    {
      slug: "sexual-health",
      notes: "Traditionally used for male sexual problems; a review of trials found it raised testosterone in men.",
    },
    {
      slug: "fertility",
      notes: "Traditionally used for male infertility.",
    },
  ],
});
