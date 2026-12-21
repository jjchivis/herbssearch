import { run } from "./lib/populate-herb";

// Clary sage (Salvia sclarea), from a review of its compound sclareol (Zhou et
// al. 2022), inhalation trials (Seol et al. 2013; Son et al. 2025), a study in
// menopausal women (Lee et al. 2014), a pilot study in pregnant women
// (Tadokoro et al. 2017) and a menstrual cramp trial using an oil blend (Han et
// al. 2006).

run({
  name: "Clary Sage",
  profile: {
    family: "Lamiaceae",
    genus: "Salvia",
    species: "sclarea",
    partsUsed: "The essential oil from the flowering plant",
  },
  sources: {
    zhou: {
      title: "The bioactivities of sclareol: A mini review",
      author: "Zhou J, Xie X, Tang H, Peng C, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2022-10-03",
      doi: "10.3389/fphar.2022.1014105",
      pmid: "36263135",
      url: "https://doi.org/10.3389/fphar.2022.1014105",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    seol: {
      title: "Randomized controlled trial for Salvia sclarea or Lavandula angustifolia: differential effects on blood pressure in female patients with urinary incontinence undergoing urodynamic examination",
      author: "Seol GH, Lee YH, Kang P, You JH, et al.",
      journal: "Journal of Alternative and Complementary Medicine",
      publicationDate: "2013-07-01",
      doi: "10.1089/acm.2012.0148",
      pmid: "23360656",
      url: "https://doi.org/10.1089/acm.2012.0148",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    son: {
      title: "Differential effects of clary sage (Salvia sclarea L.) oil and linalyl acetate on depression levels in diabetic foot ulcer patients with T2DM: a randomized blinded controlled trial",
      author: "Son JW, Kang P, Min SS, Seol GH",
      journal: "Frontiers in Medicine",
      publicationDate: "2025-01-22",
      doi: "10.3389/fmed.2025.1523441",
      pmid: "39911870",
      url: "https://doi.org/10.3389/fmed.2025.1523441",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    lee: {
      title: "Changes in 5-hydroxytryptamine and cortisol plasma levels in menopausal women after inhalation of clary sage oil",
      author: "Lee KB, Cho E, Kang YS",
      journal: "Phytotherapy Research",
      publicationDate: "2014-11-01",
      doi: "10.1002/ptr.5163",
      pmid: "24802524",
      url: "https://doi.org/10.1002/ptr.5163",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    tadokoro: {
      title: "Changes in salivary oxytocin after inhalation of clary sage essential oil scent in term-pregnant women: a feasibility pilot study",
      author: "Tadokoro Y, Horiuchi S, Takahata K, Shuo T, et al.",
      journal: "BMC Research Notes",
      publicationDate: "2017-12-08",
      doi: "10.1186/s13104-017-3053-3",
      pmid: "29216912",
      url: "https://doi.org/10.1186/s13104-017-3053-3",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    han: {
      title: "Effect of aromatherapy on symptoms of dysmenorrhea in college students: A randomized placebo-controlled clinical trial",
      author: "Han SH, Hur MH, Buckle J, Choi J, et al.",
      journal: "Journal of Alternative and Complementary Medicine",
      publicationDate: "2006-07-01",
      doi: "10.1089/acm.2006.12.535",
      pmid: "16884344",
      url: "https://doi.org/10.1089/acm.2006.12.535",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [{ name: "Clary", type: "COMMON_NAME" }],
  constituents: [
    { name: "Linalyl Acetate", slug: "linalyl-acetate", type: "ester" },
    { name: "Sclareol", slug: "sclareol", type: "diterpene alcohol" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Clary sage is an herb and flavoring plant. In folk medicine, it was used for arthritis, mouth inflammation and digestive problems. Sclareol, its main compound, is used to flavor foods and cosmetics and to make Ambrox, a perfume ingredient.",
      source: "zhou",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, sclareol fought cancer cells, inflammation and germs, and had effects on diabetes and blood pressure. It has been suggested as a possible treatment for COVID-19 and Parkinson's disease, but this hasn't been tested in people.",
      source: "zhou",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 34 women with bladder leakage having a bladder test, those who breathed in clary sage oil for an hour had lower blood pressure and slower breathing than those who breathed in almond oil. Lavender oil didn't have this effect.\n\nTechnical detail: double-blind, randomized; 5% oil inhaled for 60 minutes; systolic BP vs control p = 0.048; respiratory rate vs control p < 0.001.",
      source: "seol",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 72 people with type 2 diabetes and foot ulcers, breathing in clary sage oil reduced stress and anxiety ratings in those with mild depression, compared with almond oil. It didn't help those with more severe depression.\n\nTechnical detail: randomized, blinded; 5% clary sage oil vs 5% linalyl acetate vs almond oil; mild depression group, 14 vs 15 participants.",
      source: "son",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 22 menopausal women in their 50s, breathing in clary sage oil lowered levels of cortisol, a stress hormone. The drop was larger in women prone to depression. The study had no comparison group.",
      source: "lee",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 67 college students with painful periods, a belly massage with lavender, clary sage and rose oils eased cramps more than a massage with almond oil alone or no treatment. Clary sage was only one of three oils, so its own effect is unknown.\n\nTechnical detail: randomized, placebo-controlled; 2 drops lavender, 1 drop clary sage and 1 drop rose oil in almond oil.",
      source: "han",
    },
  ],
  safety: [
    {
      category: "PREGNANCY",
      description:
        "Clary sage oil is thought to bring on labor by raising oxytocin, the hormone that causes contractions. In a tiny pilot study, 5 women at full term breathed in clary sage oil. Oxytocin rose in 3, but no contractions were seen. Its main compound, sclareol, is shaped like estrogen and may have estrogen-like effects.",
      source: "tadokoro",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "Breathing in clary sage oil for an hour lowered blood pressure in women having a bladder test.",
      source: "seol",
    },
  ],
  symptoms: [
    { slug: "stress", notes: "Inhaling the oil reduced stress ratings and the stress hormone cortisol in small studies." },
    { slug: "anxiety", notes: "Inhaling the oil eased anxiety in people with diabetic foot ulcers and mild depression." },
    { slug: "menstrual-discomfort", notes: "Part of an oil blend that eased period cramps in a massage trial." },
    { slug: "menopause-symptoms", notes: "Lowered the stress hormone cortisol in 22 menopausal women; symptoms weren't measured." },
    { slug: "high-blood-pressure", notes: "Inhaling the oil lowered blood pressure during a stressful medical test." },
  ],
  preparations: [
    { slug: "essential-oil", notes: "Inhaled as a 5% solution in trials, or blended into massage oil.", source: "seol" },
  ],
});
