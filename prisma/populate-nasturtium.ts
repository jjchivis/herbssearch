import { run } from "./lib/populate-herb";

// Nasturtium (Tropaeolum majus), from a bronchitis trial (Albrecht et al.
// 2023) and urinary tract infection studies (Bieri et al. 2025; Kassner et al.
// 2024) of a nasturtium and horseradish product, a crossover study of
// nasturtium in healthy women (Pfäffle et al. 2024), the NC State Extension
// Plant Toolbox, the Royal Horticultural Society and the Flora of NSW.

run({
  name: "Nasturtium",
  profile: {
    family: "Tropaeolaceae",
    genus: "Tropaeolum",
    species: "majus",
    nativeRange: "South America",
    partsUsed: "The leaves, flowers, buds and seeds",
  },
  sources: {
    albrecht: {
      title: "A combination of Tropaeolum majus herb and Armoracia rusticana root for the treatment of acute bronchitis",
      author: "Albrecht U, Stefenelli U, Stange R",
      journal: "Phytomedicine",
      publicationDate: "2023-07-25",
      doi: "10.1016/j.phymed.2023.154838",
      pmid: "37167822",
      url: "https://doi.org/10.1016/j.phymed.2023.154838",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    bieri: {
      title: "Effects of a Prophylactic Treatment with Horseradish Root and Nasturtium Herb on Urinary Tract Infections in Individuals with Chronic Neurogenic Lower Urinary Tract Dysfunction",
      author: "Bieri AM, Wöllner J, Pannek J, Krebs J",
      journal: "Urologia Internationalis",
      publicationDate: "2025-01-01",
      doi: "10.1159/000541248",
      pmid: "39217981",
      url: "https://doi.org/10.1159/000541248",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kassner: {
      title: "Effectiveness of a Combination of Nasturtium Herb and Horseradish Root (Angocin Anti-Infekt N) Compared to Antibiotics in Managing Acute and Recurrent Urinary Tract Infections",
      author: "Kassner N, Wonnemann M, Ziegler Y, Vahlensieck W, et al.",
      journal: "Antibiotics (Basel)",
      publicationDate: "2024-11-02",
      doi: "10.3390/antibiotics13111036",
      pmid: "39596731",
      url: "https://doi.org/10.3390/antibiotics13111036",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    pfaffle: {
      title: "A 14-Day Double-Blind, Randomized, Controlled Crossover Intervention Study with Anti-Bacterial Benzyl Isothiocyanate from Nasturtium (Tropaeolum majus) on Human Gut Microbiome and Host Defense",
      author: "Pfäffle SP, Herz C, Brombacher E, Proietti M, et al.",
      journal: "Nutrients",
      publicationDate: "2024-01-26",
      doi: "10.3390/nu16030373",
      pmid: "38337658",
      url: "https://doi.org/10.3390/nu16030373",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Tropaeolum majus",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/tropaeolum-majus/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    rhs: {
      title: "Tropaeolum majus (garden nasturtium)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/85362/tropaeolum-majus/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    plantnet: {
      title: "Tropaeolum majus L.",
      organization: "PlantNET, Flora of New South Wales, Royal Botanic Gardens and Domain Trust",
      author: "Conn BJ",
      url: "https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?page=nswfl&lvl=sp&name=Tropaeolum~majus",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Garden Nasturtium", type: "COMMON_NAME" },
    { name: "Indian Cress", type: "COMMON_NAME" },
    { name: "Greater Indian-Cress", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Benzyl Isothiocyanate", slug: "benzyl-isothiocyanate", type: "isothiocyanate" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Nasturtium is a garden annual from Central and South America with round, umbrella-like leaves and spurred five-petaled flowers. Its leaves, buds, flowers, pods and seeds are edible and taste spicy and peppery. The flowers go in salads, and the seeds can be used like capers.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Garden nasturtium is a strong-growing climber with red, yellow or orange long-spurred flowers. The whole plant has a sharp smell.",
      source: "rhs",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Nasturtium is native to South America. It is widely grown as an ornamental and has run wild in disturbed areas in Australia.",
      source: "plantnet",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 384 people with acute bronchitis, a product combining nasturtium herb and horseradish root helped symptoms clear faster than a placebo. Coughing, mucus and chest pain improved from day 3, and the benefit lasted to day 10. The trial tested the combination, not nasturtium alone.\n\nTechnical detail: randomized, double-blind, placebo-controlled phase IV; treatment n = 195, placebo n = 189; primary endpoint Bronchitis Severity Score; product ANGOCIN Anti-Infekt N.",
      source: "albrecht",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A records review followed 43 people with long-term bladder problems from nerve damage who took a nasturtium and horseradish product for at least a year. Fewer had repeated urinary tract infections, and fewer antibiotics were prescribed. There was no comparison group.\n\nTechnical detail: retrospective cohort; recurrent UTIs (3 or more a year) fell from 58.1% to 23.3%, p < 0.0001.",
      source: "bieri",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A study of German medical records compared 2,277 people prescribed a nasturtium and horseradish product for a urinary tract infection with 11,385 people prescribed antibiotics. The herbal group was less likely to have the infection return. People weren't randomly assigned, and three authors work for Repha, a herbal medicine company.\n\nTechnical detail: retrospective, propensity-matched 5:1; early relapse (1–30 days) OR 0.74 (95% CI 0.62–0.87); recurrent UTI OR 0.63 (95% CI 0.48–0.82).",
      source: "kassner",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 14-day study, 30 healthy women took 3 g of nasturtium a day or a placebo. Their urine showed a weak effect against E. coli bacteria, and a natural defense protein rose in urine and breath. Overall gut bacteria didn't change. The study was partly funded by a herbal medicine company.\n\nTechnical detail: double-blind, randomized, controlled crossover; human beta defensin 1 increased; partly supported by Repha GmbH.",
      source: "pfaffle",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description: "Nasturtium can cause skin allergy. Wear gloves when handling the plant.",
      source: "rhs",
    },
    {
      category: "TOXICITY",
      description: "Nasturtium is listed as a problem for cats, dogs and horses.",
      source: "ncsu",
    },
  ],
  symptoms: [
    { slug: "urinary-tract-infections", notes: "A nasturtium and horseradish product was linked to fewer repeat infections in records studies." },
    { slug: "chest-congestion", notes: "A nasturtium and horseradish product sped recovery from acute bronchitis in a placebo-controlled trial." },
    { slug: "cough", notes: "Coughing eased faster with a nasturtium and horseradish product in a bronchitis trial." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Leaves and flowers are eaten in salads, and the seeds can replace capers.", source: "ncsu" },
  ],
});
