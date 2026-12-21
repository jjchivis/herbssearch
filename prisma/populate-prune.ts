import { run } from "./lib/populate-herb";

// Prune (dried Prunus domestica), from a systematic review of over-the-counter
// constipation treatments (Rao & Brenner 2021), a meta-analysis of foods for
// constipation (Van Der Schoot et al. 2024), a prune juice trial (Koyama et
// al. 2022), a US comparison with kiwifruit and psyllium (Chey et al. 2021),
// a 12-month bone trial (De Souza et al. 2022), a meta-analysis of prunes and
// bone density (Treister-Goltzman & Peleg 2026) and the NC State Extension and
// RHS plant profiles.

run({
  name: "Prune",
  profile: {
    family: "Rosaceae",
    genus: "Prunus",
    species: "domestica",
    nativeRange: "Transcaucasus to northern Iran",
    partsUsed: "The dried fruit and its juice",
  },
  sources: {
    rao: {
      title: "Efficacy and Safety of Over-the-Counter Therapies for Chronic Constipation: An Updated Systematic Review",
      author: "Rao SSC, Brenner DM",
      journal: "The American Journal of Gastroenterology",
      publicationDate: "2021-06-01",
      doi: "10.14309/ajg.0000000000001222",
      pmid: "33767108",
      url: "https://doi.org/10.14309/ajg.0000000000001222",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    vanderschoot: {
      title: "Systematic review and meta-analysis: Foods, drinks and diets and their effect on chronic constipation in adults",
      author: "Van Der Schoot A, Katsirma Z, Whelan K, Dimidi E",
      journal: "Alimentary Pharmacology & Therapeutics",
      publicationDate: "2024-01-01",
      doi: "10.1111/apt.17782",
      pmid: "37905980",
      url: "https://doi.org/10.1111/apt.17782",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    koyama: {
      title: "Prune Juice Containing Sorbitol, Pectin, and Polyphenol Ameliorates Subjective Complaints and Hard Feces While Normalizing Stool in Chronic Constipation: A Randomized Placebo-Controlled Trial",
      author: "Koyama T, Nagata N, Nishiura K, Miura N, et al.",
      journal: "The American Journal of Gastroenterology",
      publicationDate: "2022-10-01",
      doi: "10.14309/ajg.0000000000001931",
      pmid: "35971232",
      url: "https://doi.org/10.14309/ajg.0000000000001931",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chey: {
      title: "Exploratory Comparative Effectiveness Trial of Green Kiwifruit, Psyllium, or Prunes in US Patients With Chronic Constipation",
      author: "Chey SW, Chey WD, Jackson K, Eswaran S",
      journal: "The American Journal of Gastroenterology",
      publicationDate: "2021-06-01",
      doi: "10.14309/ajg.0000000000001149",
      pmid: "34074830",
      url: "https://doi.org/10.14309/ajg.0000000000001149",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    desouza: {
      title: "Prunes preserve hip bone mineral density in a 12-month randomized controlled trial in postmenopausal women: the Prune Study",
      author: "De Souza MJ, Strock NCA, Williams NI, Lee H, et al.",
      journal: "The American Journal of Clinical Nutrition",
      publicationDate: "2022-10-06",
      doi: "10.1093/ajcn/nqac189",
      pmid: "35798020",
      url: "https://doi.org/10.1093/ajcn/nqac189",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    treister: {
      title: "Effects of Prunes on Bone Density in Humans: A Systematic Review and Meta-Analysis of Randomized Controlled Trials",
      author: "Treister-Goltzman Y, Peleg R",
      journal: "Nutrients",
      publicationDate: "2026-04-23",
      doi: "10.3390/nu18091338",
      pmid: "42123941",
      url: "https://doi.org/10.3390/nu18091338",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    ncsu: {
      title: "Prunus domestica (Common Plum, European Plum, Plum, Prune Plum)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/prunus-domestica/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Dried Plum", type: "COMMON_NAME" },
    { name: "Prune Plum", type: "COMMON_NAME" },
    { name: "European Plum", type: "COMMON_NAME" },
    { name: "Prune Juice", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Sorbitol", slug: "sorbitol", type: "sugar alcohol" },
    { name: "Pectin", slug: "pectin", type: "soluble fiber" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Prunes are dried plums from the European plum tree. Prune plums are grown commercially on the US west coast and around the Great Lakes because of their high sugar content. The fruit is also eaten raw or cooked.",
      source: "ncsu",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of over-the-counter constipation treatments found moderate evidence supporting fruit-based laxatives, including prunes, kiwi, mango and figs. The evidence was strongest for polyethylene glycol and senna.",
      source: "rao",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 79 US adults with long-term constipation, prunes (100 g a day) worked about as well as kiwifruit or psyllium, increasing complete bowel movements and improving stool consistency and straining. More people were dissatisfied with prunes than with kiwifruit.",
      source: "chey",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In Japanese adults with long-term constipation, prune juice reduced hard, lumpy stools and eased constipation complaints compared with a placebo, without causing loose stools. The trial was partly funded by MIKI Corporation.",
      source: "koyama",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A pooled analysis of constipation trials found prunes did no better than psyllium fiber for how often people had a bowel movement. Kiwifruit did slightly better.",
      source: "vanderschoot",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 235 women past menopause, eating 50 g of prunes a day for a year prevented the loss of hip bone density seen in the control group. A larger dose (100 g) didn't have this effect, and 41% of women on that dose dropped out.",
      source: "desouza",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 11 trials (747 people) found only modest, borderline benefits of 50 to 100 g of prunes a day for spine bone density, and no clear effect at other sites. The authors called the research limited.",
      source: "treister",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In the prune juice trial, there were no side effects and no changes in liver or kidney blood tests.",
      source: "koyama",
    },
    {
      category: "DOSAGE",
      description:
        "In the year-long bone trial, 41% of women eating 100 g of prunes a day dropped out, compared with 15% on 50 g a day. The smaller amount was easier to stick with.",
      source: "desouza",
    },
    {
      category: "TOXICITY",
      description: "NC State lists the plum tree as a problem for cats, dogs and horses.",
      source: "ncsu",
    },
  ],
  symptoms: [
    { slug: "constipation", notes: "Prunes and prune juice eased constipation in trials, about as well as psyllium." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Eaten as dried fruit; 50 to 100 g a day was used in trials.",
      source: "chey",
    },
  ],
});
