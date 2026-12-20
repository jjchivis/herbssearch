import { run } from "./lib/populate-herb";

// Borage (Borago officinalis), from Memorial Sloan Kettering's About Herbs page
// (2023), Cochrane reviews of herbal therapy for rheumatoid arthritis (Cameron
// et al. 2011) and of evening primrose and borage oil for eczema (Bamford et
// al. 2013), trials of borage seed oil in rheumatoid arthritis (Leventhal et al.
// 1993) and eczema (Henz et al. 1999), a seizure case report (Al-Khamees et al.
// 2011), a foxglove mix-up case report (Negroni et al. 2019) and a systematic
// review of pyrrolizidine alkaloid case reports (Avila et al. 2020).

run({
  name: "Borage",
  profile: {
    family: "Boraginaceae",
    genus: "Borago",
    species: "officinalis",
    partsUsed: "The seed oil, and the leaves and flowers",
  },
  sources: {
    mskcc: {
      title: "Borage",
      organization: "Memorial Sloan Kettering Cancer Center, About Herbs",
      publicationDate: "2023-09-26",
      url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/borage",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    cameron: {
      title: "Herbal therapy for treating rheumatoid arthritis",
      author: "Cameron M, Gagnier JJ, Chrubasik S",
      journal: "Cochrane Database of Systematic Reviews",
      publicationDate: "2011-02-16",
      doi: "10.1002/14651858.CD002948.pub2",
      pmid: "21328257",
      url: "https://doi.org/10.1002/14651858.CD002948.pub2",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    leventhal: {
      title: "Treatment of rheumatoid arthritis with gammalinolenic acid",
      author: "Leventhal LJ, Boyce EG, Zurier RB",
      journal: "Annals of Internal Medicine",
      publicationDate: "1993-11-01",
      doi: "10.7326/0003-4819-119-9-199311010-00001",
      pmid: "8214997",
      url: "https://doi.org/10.7326/0003-4819-119-9-199311010-00001",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    bamford: {
      title: "Oral evening primrose oil and borage oil for eczema",
      author: "Bamford JT, Ray S, Musekiwa A, van Gool C, et al.",
      journal: "Cochrane Database of Systematic Reviews",
      publicationDate: "2013-04-30",
      doi: "10.1002/14651858.CD004416.pub2",
      pmid: "23633319",
      url: "https://doi.org/10.1002/14651858.CD004416.pub2",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    henz: {
      title: "Double-blind, multicentre analysis of the efficacy of borage oil in patients with atopic eczema",
      author: "Henz BM, Jablonska S, van de Kerkhof PC, Stingl G, et al.",
      journal: "The British Journal of Dermatology",
      publicationDate: "1999-04-01",
      doi: "10.1046/j.1365-2133.1999.02771.x",
      pmid: "10233322",
      url: "https://doi.org/10.1046/j.1365-2133.1999.02771.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    alkhamees: {
      title: "Status epilepticus associated with borage oil ingestion",
      author: "Al-Khamees WA, Schwartz MD, Alrashdi S, Algren AD, et al.",
      journal: "Journal of Medical Toxicology",
      publicationDate: "2011-06-01",
      doi: "10.1007/s13181-011-0135-9",
      pmid: "21387119",
      url: "https://doi.org/10.1007/s13181-011-0135-9",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    negroni: {
      title: "A Case Report of Accidental Intoxication following Ingestion of Foxglove Confused with Borage: High Digoxinemia without Major Complications",
      author: "Negroni MS, Marengo A, Caruso D, Tayar A, et al.",
      journal: "Case Reports in Cardiology",
      publicationDate: "2019-11-29",
      doi: "10.1155/2019/9707428",
      pmid: "31871798",
      url: "https://doi.org/10.1155/2019/9707428",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    avila: {
      title: "A systematic review and quality assessment of case reports of adverse events for borage (Borago officinalis), coltsfoot (Tussilago farfara) and comfrey (Symphytum officinale)",
      author: "Avila C, Breakspear I, Hawrelak J, Salmond S, et al.",
      journal: "Fitoterapia",
      publicationDate: "2020-04-01",
      doi: "10.1016/j.fitote.2020.104519",
      pmid: "32105669",
      url: "https://doi.org/10.1016/j.fitote.2020.104519",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Starflower", type: "COMMON_NAME" },
    { name: "Bee Bread", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Gamma-Linolenic Acid (GLA)", slug: "gamma-linolenic-acid", type: "omega-6 fatty acid" },
    { name: "Lycopsamine", slug: "lycopsamine", type: "pyrrolizidine alkaloid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Borage has been used to cause sweating, loosen mucus, ease inflammation and increase breast milk. Today borage seed oil is mainly sold as a source of gamma-linolenic acid (GLA), an omega-6 fat. It is promoted for rheumatoid arthritis, eczema, diabetic nerve pain and menopause symptoms.\n\nTechnical detail: borage seed oil is about 25% GLA, compared with about 10% for evening primrose oil.",
      source: "mskcc",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In animal studies, diets rich in borage oil improved bone health in a model of age-related bone loss. Borage extract improved memory problems in animal models of Alzheimer's disease. These effects haven't been shown in people.",
      source: "mskcc",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A Cochrane review found moderate evidence that oils containing GLA, including borage seed oil, ease pain and disability in rheumatoid arthritis. Side effects were more common than with a placebo, but the difference could have been due to chance. The best dose and length of treatment aren't known.\n\nTechnical detail: 7 studies of GLA from evening primrose, borage or blackcurrant seed oil; pain MD −32.83 points on a 100-point scale (95% CI −56.25 to −9.42); disability MD −15.75%; side effects 20% vs 3% (RR 4.24, 95% CI 0.78 to 22.99).",
      source: "cameron",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 24-week trial, 37 people with active rheumatoid arthritis took borage seed oil or cottonseed oil as a placebo. The number of tender and swollen joints fell with borage oil but not with the placebo. No one stopped borage oil because of side effects. The dose was much higher than most supplements provide.\n\nTechnical detail: randomized, double-blind; 1.4 g/day GLA; tender joint count −36%, tender joint score −45%, swollen joint count −28%, swollen joint score −41%; p < 0.05.",
      source: "leventhal",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A Cochrane review found that borage oil taken by mouth didn't improve eczema more than a placebo. Side effects were mild, short-lived and mostly stomach and gut upset. The reviewers said more trials would be hard to justify.\n\nTechnical detail: 27 studies (1,596 participants), 8 of borage oil and 19 of evening primrose oil; borage oil results couldn't be pooled because studies reported them differently.",
      source: "bamford",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 24-week trial, 160 adults with moderate eczema took 500 mg of borage oil a day or a placebo. Overall, borage oil worked no better than the placebo, though a subgroup may have benefited. No side effects were linked to borage oil.\n\nTechnical detail: double-blind, multicentre; oil with at least 23% GLA; main outcome was the amount of steroid cream needed.",
      source: "henz",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Small studies suggest borage extract may improve some symptoms of moderate asthma, such as cough. In women past menopause with high blood pressure, short-term borage oil lowered blood pressure. These findings need confirming in larger trials.",
      source: "mskcc",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Borage contains small amounts of pyrrolizidine alkaloids (PAs), which can damage the liver. The risk grows with longer use and higher total amounts. Seed oil products should be certified free of these alkaloids.\n\nTechnical detail: 1–2 g/day of seed oil may supply close to 10 µg/day of unsaturated PAs; Germany's federal health agency limits intake to 1 µg/day; certified oils should contain no more than 0.5–1 µg per gram.",
      source: "mskcc",
    },
    {
      category: "CONTRAINDICATION",
      description: "Avoid borage if you have liver disease.",
      source: "mskcc",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Avoid borage if you take medicines that can harm the liver, such as anabolic steroids or ketoconazole, because its alkaloids may add to the harm.",
      source: "mskcc",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Borage oil may raise the risk of bleeding with blood thinners such as warfarin. This caution is based on a small study of a similar oil, evening primrose oil, in which 9 of 12 people bled for longer.",
      source: "mskcc",
    },
    {
      category: "PREGNANCY",
      description:
        "Avoid during pregnancy. Borage oil may cause birth defects and early labor through its effects on prostaglandins, hormone-like substances involved in labor.",
      source: "mskcc",
    },
    {
      category: "TOXICITY",
      description:
        "Borage is high in nitrates. In Spain, babies fed home-made purées containing borage developed \"blue baby syndrome,\" a blood disorder that reduces how much oxygen the blood carries.\n\nTechnical detail: diet-induced infant methemoglobinemia; other factors included breastfeeding and the time between making and serving the purée.",
      source: "mskcc",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Side effects are occasional and include headache, belly pain, nausea, belching and loose stools.",
      source: "mskcc",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "A person had continuous, prolonged seizures (status epilepticus) after taking borage oil for one week.",
      source: "alkhamees",
    },
    {
      category: "CONTAMINATION",
      description:
        "Borage leaves are often confused with foxglove, a poisonous plant that affects the heart. A 55-year-old woman became ill after eating a home-made pie made with 5 leaves of a plant sold to her at a garden nursery as borage. It was foxglove. She needed heart monitoring in intensive care but recovered without major complications.\n\nTechnical detail: serum digoxin-like activity 10.4 µg/L; episodes of advanced and second-degree AV block; gitoxin identified on day 11.",
      source: "negroni",
    },
    {
      category: "TOXICITY",
      description:
        "A systematic review of case reports of harm from pyrrolizidine alkaloids found no reports involving borage.",
      source: "avila",
    },
  ],
  symptoms: [
    { slug: "joint-discomfort", notes: "Borage seed oil eased rheumatoid arthritis pain and joint swelling in trials; moderate evidence overall." },
    { slug: "eczema", notes: "Didn't help: a Cochrane review found borage oil worked no better than a placebo for eczema." },
    { slug: "asthma-and-wheezing", notes: "A small study suggests borage extract may ease some symptoms of moderate asthma." },
    { slug: "high-blood-pressure", notes: "Short-term borage oil lowered blood pressure in a small study of women past menopause." },
    { slug: "breast-milk-supply", notes: "Traditionally used to increase breast milk; not studied." },
    { slug: "liver-safety-warnings", notes: "Contains small amounts of liver-damaging pyrrolizidine alkaloids; choose certified PA-free seed oil." },
  ],
  preparations: [
    { slug: "oil", notes: "Borage seed oil is sold as a source of GLA; choose products certified free of pyrrolizidine alkaloids.", source: "mskcc" },
    { slug: "capsule", notes: "Capsules of borage oil (500 mg a day) were used in an eczema trial.", source: "henz" },
  ],
});
