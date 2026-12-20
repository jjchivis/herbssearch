import { run } from "./lib/populate-herb";

// Cumin (Cuminum cyminum), from a review of Indian spices used in Ayurveda
// (Norouzkhani et al. 2022), a review of its traditional uses and pharmacology
// (Singh et al. 2021), meta-analyses of its effects on cholesterol (Hadi et al.
// 2018), blood sugar (Karimian et al. 2021) and metabolic syndrome (Liu et al.
// 2026), trials of cumin essential oil (Morovati et al. 2019) and cumin extract
// after abdominal surgery (Amin et al. 2024), an IBS case series (Agah et al.
// 2013) and a cumin anaphylaxis case report (Pessina et al. 2026).

run({
  name: "Cumin",
  profile: {
    family: "Apiaceae",
    genus: "Cuminum",
    species: "cyminum",
    partsUsed: "The seeds and the essential oil made from them",
  },
  sources: {
    norouzkhani: {
      title: "From kitchen to clinic: Pharmacotherapeutic potential of common spices in Indian cooking in age-related neurological disorders",
      author: "Norouzkhani N, Karimi AG, Badami N, Jalalifar E, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2022-11-10",
      doi: "10.3389/fphar.2022.960037",
      pmid: "36438833",
      url: "https://doi.org/10.3389/fphar.2022.960037",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    singh: {
      title: "A review on traditional uses, phytochemistry, pharmacology, and clinical research of dietary spice Cuminum cyminum L.",
      author: "Singh N, Yadav SS, Kumar S, Narashiman B",
      journal: "Phytotherapy Research",
      publicationDate: "2021-09-01",
      doi: "10.1002/ptr.7133",
      pmid: "33893678",
      url: "https://doi.org/10.1002/ptr.7133",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hadi: {
      title: "Cumin (Cuminum cyminum L.) is a safe approach for management of lipid parameters: A systematic review and meta-analysis of randomized controlled trials",
      author: "Hadi A, Mohammadi H, Hadi Z, Roshanravan N, et al.",
      journal: "Phytotherapy Research",
      publicationDate: "2018-11-01",
      doi: "10.1002/ptr.6162",
      pmid: "30088304",
      url: "https://doi.org/10.1002/ptr.6162",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    karimian: {
      title: "The effect of cumin (Cuminum cyminum L.) supplementation on glycemic indices: A systematic review and meta-analysis of randomized controlled trials",
      author: "Karimian J, Farrokhzad A, Jalili C",
      journal: "Phytotherapy Research",
      publicationDate: "2021-08-01",
      doi: "10.1002/ptr.7075",
      pmid: "33720457",
      url: "https://doi.org/10.1002/ptr.7075",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    liu: {
      title: "Potential benefits of Cuminum cyminum L supplementation on components of metabolic syndrome in adults with metabolic disorders: a GRADE-assessed systematic review and meta-analysis of randomized controlled trials",
      author: "Liu M, Wu S, Falahatzadeh M",
      journal: "Frontiers in Nutrition",
      publicationDate: "2026-01-13",
      doi: "10.3389/fnut.2025.1618108",
      pmid: "41608519",
      url: "https://doi.org/10.3389/fnut.2025.1618108",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    morovati: {
      title: "Effects of cumin (Cuminum cyminum L.) essential oil supplementation on metabolic syndrome components: A randomized, triple-blind, placebo-controlled clinical trial",
      author: "Morovati A, Pourghassem Gargari B, Sarbakhsh P",
      journal: "Phytotherapy Research",
      publicationDate: "2019-12-01",
      doi: "10.1002/ptr.6500",
      pmid: "31478290",
      url: "https://doi.org/10.1002/ptr.6500",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    amin: {
      title: "The effect of Cuminum cyminum on the return of bowel motility after abdominal surgery: a triple-blind randomized clinical trial",
      author: "Amin EA, Ismail E, Mahboobeh R, Tabandeh S",
      journal: "BMC Complementary Medicine and Therapies",
      publicationDate: "2024-07-04",
      doi: "10.1186/s12906-024-04530-1",
      pmid: "38965524",
      url: "https://doi.org/10.1186/s12906-024-04530-1",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    agah: {
      title: "Cumin extract for symptom control in patients with irritable bowel syndrome: a case series",
      author: "Agah S, Taleb AM, Moeini R, Gorji N, et al.",
      journal: "Middle East Journal of Digestive Diseases",
      publicationDate: "2013-10-01",
      pmid: "24829694",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3990147/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    pessina: {
      title: "Cumin anaphylaxis and allergy to spices in pediatrics: a case report and literature review",
      author: "Pessina B, Masiello E, Giovannini M, Bardasi MC, et al.",
      journal: "Frontiers in Immunology",
      publicationDate: "2026-07-06",
      doi: "10.3389/fimmu.2026.1838155",
      pmid: "42519315",
      url: "https://doi.org/10.3389/fimmu.2026.1838155",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  constituents: [{ name: "Cuminaldehyde", slug: "cuminaldehyde", type: "essential oil compound" }],
  traditions: [
    {
      slug: "ayurveda",
      notes: "One of the common Indian cooking spices widely used in Ayurveda.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Cumin seeds are a popular, strong-smelling spice, and cumin has been part of traditional medicine for ages. It is one of the Indian spices widely used in Ayurveda. Its traditional uses for toothache, seizures (epilepsy) and stomach and gut problems are the ones discussed most.",
      source: "norouzkhani",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Cumin's main active compound is cuminaldehyde. In lab and animal studies, cumin fought microbes, acted as an antioxidant and reduced inflammation. It also showed effects on diabetes, wound healing and cancer. The reviewers say well-designed human trials are still needed.",
      source: "singh",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 6 trials with 376 adults found that cumin supplements slightly lowered total and LDL (\"bad\") cholesterol and raised HDL (\"good\") cholesterol. Triglycerides didn't change overall, but they fell in people whose levels weren't high to begin with.\n\nTechnical detail: meta-analysis of randomized controlled trials; total cholesterol MD −10.90 mg/dL (95% CI −21.39 to −0.42); LDL −6.94 mg/dL (95% CI −11.53 to −2.35); HDL +3.35 mg/dL (95% CI 1.58 to 5.12); triglycerides −20.48 mg/dL, p = 0.053.",
      source: "hadi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Reviews disagree about cumin and blood sugar. A 2021 review of 8 trials with 552 adults found that cumin supplements didn't significantly change fasting blood sugar, insulin or insulin resistance.\n\nTechnical detail: meta-analysis of randomized controlled trials; fasting blood sugar WMD −17.77 mg/dL (95% CI −36.42 to 0.87, p = .06); insulin and HOMA-IR not significant.",
      source: "karimian",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 9 trials in adults with metabolic problems found that cumin slightly lowered fasting blood sugar, triglycerides and waist size, and raised HDL (\"good\") cholesterol. Results varied a lot between trials, and the reviewers called for larger, better trials.\n\nTechnical detail: GRADE-assessed meta-analysis; trials lasted 8–24 weeks; fasting blood sugar SMD −1.38 (95% CI −2.26 to −0.50, I² = 94.6%); triglycerides SMD −0.58; waist circumference SMD −0.46; HDL SMD 0.77.",
      source: "liu",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 8-week trial, 56 adults with metabolic syndrome took cumin essential oil capsules or a placebo. Cumin oil didn't change weight, blood sugar, cholesterol or insulin resistance. The only difference was a slightly lower bottom (diastolic) blood pressure number.\n\nTechnical detail: randomized, triple-blind, placebo-controlled; 75 mg cumin essential oil 3 times a day; end-of-study diastolic BP 81.41 vs 84.09 mmHg (MD −3.98 mmHg, 95% CI −7.60 to −0.35).",
      source: "morovati",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 74 people who had abdominal surgery, two capsules of cumin extract taken a few hours after surgery helped the bowels start working again sooner than a placebo. People passed gas about 3 hours sooner and had their first bowel movement about 9 hours sooner. They also had less belly pain, bloating, nausea and vomiting.\n\nTechnical detail: triple-blind; 250 mg extract at 4 and 5 hours after surgery; time to passing gas 9.03 vs 11.72 hours; time to first bowel movement 16.97 vs 26 hours.",
      source: "amin",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small study with no comparison group, 57 people with IBS took 20 drops of cumin essential oil a day for 4 weeks. Belly pain, bloating, urgency, feeling of incomplete emptying and mucus in the stool decreased during and after treatment. Without a placebo group, it's hard to know how much of this was due to cumin.\n\nTechnical detail: case series; Rome II criteria; symptoms rated before treatment, at 2 and 4 weeks, and 2 and 4 weeks after stopping. Stool consistency and frequency improved in constipation-predominant IBS.",
      source: "agah",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Cumin allergy is rare but can be serious. A 17-year-old girl had a severe allergic reaction (anaphylaxis) just from breathing in cumin while her mother cooked with it. Since age 3, cumin in the air had given her itching, sneezing and a flushed face. Spices are increasingly used in packaged foods, and labels don't always list them.",
      source: "pessina",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Don't confuse cumin with black cumin (black seed, Nigella sativa). Black cumin is a different plant from a different family, with its own research and cautions.",
      source: "norouzkhani",
    },
  ],
  symptoms: [
    { slug: "high-cholesterol", notes: "A review of 6 trials found cumin supplements slightly lowered total and LDL cholesterol and raised HDL." },
    { slug: "high-blood-sugar", notes: "Reviews disagree: one found no significant effect on fasting blood sugar, a newer one found a small drop." },
    { slug: "bloating", notes: "Cumin extract eased bloating after abdominal surgery in a trial; traditionally used for gut problems." },
    { slug: "ibs", notes: "Cumin oil eased IBS symptoms in a small study with no placebo group." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Cumin seeds are a popular, strong-smelling cooking spice.", source: "norouzkhani" },
    { slug: "capsule", notes: "Capsules of cumin extract (250 mg) were used in a trial after abdominal surgery.", source: "amin" },
    { slug: "essential-oil", notes: "Cumin essential oil was given as soft gel capsules (75 mg, 3 times a day) in a metabolic syndrome trial.", source: "morovati" },
  ],
});
