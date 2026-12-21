import { run } from "./lib/populate-herb";

// Carob (Ceratonia siliqua), from a review of carob and male reproductive
// health (Firouzabadi 2024), cholesterol trials (Zunft et al. 2003; Ruiz-Roso
// et al. 2010), a meta-analysis in infertile men (Karaahmet et al. 2024), an
// infant diarrhea trial (Loeb et al. 1989), a study of locust bean gum-
// thickened formula (Tounian et al. 2020) and allergy reports (Fiocchi et al.
// 1999; Savino et al. 1999; Komericki & Kränke 2009).

run({
  name: "Carob",
  profile: {
    family: "Fabaceae",
    genus: "Ceratonia",
    species: "siliqua",
    nativeRange: "Western Asia and the Mediterranean",
    partsUsed: "The pods (pulp) and seeds",
  },
  sources: {
    firouzabadi: {
      title: "Ceratonia Siliqua L: A Natural Compound with Big Impact on Male Reproductive System",
      author: "Firouzabadi AM",
      journal: "American Journal of Men's Health",
      publicationDate: "2024-09-01",
      doi: "10.1177/15579883241290835",
      pmid: "39434540",
      url: "https://doi.org/10.1177/15579883241290835",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    zunft: {
      title: "Carob pulp preparation rich in insoluble fibre lowers total and LDL cholesterol in hypercholesterolemic patients",
      author: "Zunft HJ, Lüder W, Harde A, Haber B, et al.",
      journal: "European Journal of Nutrition",
      publicationDate: "2003-10-01",
      doi: "10.1007/s00394-003-0438-y",
      pmid: "14569404",
      url: "https://doi.org/10.1007/s00394-003-0438-y",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ruizroso: {
      title: "Insoluble carob fiber rich in polyphenols lowers total and LDL cholesterol in hypercholesterolemic subjects",
      author: "Ruiz-Roso B, Quintela JC, de la Fuente E, Haya J, et al.",
      journal: "Plant Foods for Human Nutrition",
      publicationDate: "2010-03-01",
      doi: "10.1007/s11130-009-0153-9",
      pmid: "20094802",
      url: "https://doi.org/10.1007/s11130-009-0153-9",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    karaahmet: {
      title: "The Effect of Carob (Ceratonia Siliqua) on Sperm Parameters of Infertile Men: Systematic Review and Meta-Analysis of Randomized Controlled Trials",
      author: "Karaahmet AY, Gençtürk N, Kınık E",
      journal: "Reproductive Sciences",
      publicationDate: "2024-08-01",
      doi: "10.1007/s43032-024-01534-7",
      pmid: "38637477",
      url: "https://doi.org/10.1007/s43032-024-01534-7",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    loeb: {
      title: "Tannin-rich carob pod for the treatment of acute-onset diarrhea",
      author: "Loeb H, Vandenplas Y, Würsch P, Guesry P",
      journal: "Journal of Pediatric Gastroenterology and Nutrition",
      publicationDate: "1989-05-01",
      doi: "10.1097/00005176-198905000-00010",
      pmid: "2723939",
      url: "https://doi.org/10.1097/00005176-198905000-00010",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    tounian: {
      title: "Effectiveness and Tolerance of a Locust Bean Gum-Thickened Formula: A Real-Life Study",
      author: "Tounian P, Meunier L, Speijers G, Oozeer R, et al.",
      journal: "Pediatric Gastroenterology, Hepatology & Nutrition",
      publicationDate: "2020-11-01",
      doi: "10.5223/pghn.2020.23.6.511",
      pmid: "33215022",
      url: "https://doi.org/10.5223/pghn.2020.23.6.511",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    fiocchi: {
      title: "Carob is not allergenic in peanut-allergic subjects",
      author: "Fiocchi A, Restani P, Travaini M, Decet E, et al.",
      journal: "Clinical and Experimental Allergy",
      publicationDate: "1999-03-01",
      doi: "10.1046/j.1365-2222.1999.00495.x",
      pmid: "10202350",
      url: "https://doi.org/10.1046/j.1365-2222.1999.00495.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    savino: {
      title: "Allergy to carob gum in an infant",
      author: "Savino F, Muratore MC, Silvestro L, Oggero R, et al.",
      journal: "Journal of Pediatric Gastroenterology and Nutrition",
      publicationDate: "1999-10-01",
      doi: "10.1097/00005176-199910000-00020",
      pmid: "10512412",
      url: "https://doi.org/10.1097/00005176-199910000-00020",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    komericki: {
      title: "Immediate hypersensitivity to carob pods",
      author: "Komericki P, Kränke B",
      journal: "Contact Dermatitis",
      publicationDate: "2009-10-01",
      doi: "10.1111/j.1600-0536.2009.01614.x",
      pmid: "19825099",
      url: "https://doi.org/10.1111/j.1600-0536.2009.01614.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [{ name: "Locust Bean", type: "COMMON_NAME" }],
  constituents: [{ name: "Tannins", slug: "tannins", type: "polyphenol" }],
  traditions: [
    {
      slug: "mediterranean-folk-medicine",
      notes: "For centuries, carob has been credited with boosting male fertility in traditional medicine in some regions.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Carob is an evergreen pod-bearing tree native to western Asia. After it was domesticated, it spread across the Mediterranean and later to the Americas, South Africa and Australia. For centuries, traditional medicine in some regions has credited carob with boosting male fertility.",
      source: "firouzabadi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 6-week trial, 58 adults with high cholesterol ate bread and a fruit bar with or without 15 g a day of carob fiber. Carob fiber lowered LDL (\"bad\") cholesterol by about 10%, and lowered triglycerides in women.\n\nTechnical detail: randomized, double-blind, placebo-controlled; LDL −10.5% (p = 0.010); triglycerides in women −11.3% (p = 0.030).",
      source: "zunft",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 4-week trial, 88 adults with high cholesterol took a polyphenol-rich carob fiber or a placebo. Total and LDL cholesterol and triglycerides fell in the carob group compared with their starting levels, while the placebo group didn't change.\n\nTechnical detail: randomized, double-blind; 4 g twice daily; within-group total cholesterol −17.8% and LDL −22.5% vs baseline.",
      source: "ruizroso",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Babies aged 3 to 21 months in hospital with sudden diarrhea got rehydration fluid plus carob pod powder or a placebo. Diarrhea lasted 2 days with carob compared with 3.75 days with placebo. Temperature, weight and stools returned to normal faster, and vomiting stopped sooner. The powder was well tolerated.\n\nTechnical detail: randomized; n = 41; tannin-rich carob pod powder 1.5 g/kg/day, up to 15 g, for up to 6 days; p < 0.001.",
      source: "loeb",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 4 trials with 236 infertile men found that carob supplements improved sperm movement and amount compared with no treatment. The reviewers said better trials are needed.\n\nTechnical detail: sperm motility MD 11.30 (95% CI 5.97 to 16.64); semen quantity MD 5.42 (95% CI 1.58 to 9.42).",
      source: "karaahmet",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Locust bean gum, made from carob seeds, is used to thicken baby formula for spit-up. In a 1-month study of 2,604 infants with frequent spit-up, a thickened formula reduced how often and how much babies spat up, and stopped it completely in about half. There was no comparison group, and the formula maker funded the study.\n\nTechnical detail: open, prospective, observational; mean age 9.3 weeks; funded by Laboratoires Gallia (Danone).",
      source: "tounian",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Allergy to carob gum (locust bean gum) has been reported in a baby.",
      source: "savino",
    },
    {
      category: "ALLERGY",
      description:
        "In 12 children with severe peanut allergy, some showed signs of sensitivity to raw carob on testing. But none reacted when they actually ate raw or cooked carob in a controlled test. Cooking reduced carob's allergy-causing potential.",
      source: "fiocchi",
    },
    {
      category: "ALLERGY",
      description: "Immediate allergic reactions to carob pods have been reported.",
      source: "komericki",
    },
  ],
  symptoms: [
    { slug: "high-cholesterol", notes: "Carob fiber lowered LDL cholesterol in two small trials." },
    { slug: "diarrhea", notes: "Carob pod powder shortened sudden diarrhea in babies in a hospital trial." },
    { slug: "fertility", notes: "Carob supplements improved sperm movement in a review of 4 small trials." },
  ],
  preparations: [
    { slug: "powder", notes: "Carob pod powder, 1.5 g/kg a day, was used for infant diarrhea.", source: "loeb" },
    { slug: "culinary-preparation", notes: "Carob fiber was baked into bread and fruit bars in a cholesterol trial.", source: "zunft" },
  ],
});
