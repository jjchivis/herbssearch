import { run } from "./lib/populate-herb";

// Forsythia (Forsythia suspensa), from a review of its chemistry and
// pharmacology (Wang et al. 2018), a review of forsythia leaves (Nishibe et al.
// 2021), a meta-analysis of animal studies (Zhou et al. 2024), a safety study of
// the leaves (Liu et al. 2022), a phase 1 study of forsythin (Li et al. 2023)
// and a placebo-controlled trial of the Lianhua Qingwen formula (Ma et al. 2024).

run({
  name: "Forsythia",
  profile: {
    family: "Oleaceae",
    genus: "Forsythia",
    species: "suspensa",
    partsUsed: "Mainly the fruit; also the leaves",
  },
  sources: {
    wang: {
      title: "Phytochemistry, pharmacology, quality control and future research of Forsythia suspensa (Thunb.) Vahl: A review",
      author: "Wang Z, Xia Q, Liu X, Liu W, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2018-01-10",
      doi: "10.1016/j.jep.2017.08.040",
      pmid: "28887216",
      url: "https://doi.org/10.1016/j.jep.2017.08.040",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    nishibe: {
      title: "The Biological Effects of Forsythia Leaves Containing the Cyclic AMP Phosphodiesterase 4 Inhibitor Phillyrin",
      author: "Nishibe S, Mitsui-Saitoh K, Sakai J, Fujikawa T",
      journal: "Molecules",
      publicationDate: "2021-04-19",
      doi: "10.3390/molecules26082362",
      pmid: "33921630",
      url: "https://doi.org/10.3390/molecules26082362",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    zhou: {
      title: "Efficacy of Forsythia suspensa (Thunb.) Vahl on mouse and rat models of inflammation-related diseases: a meta-analysis",
      author: "Zhou C, Xia Q, Hamezah HS, Fan Z, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2024-03-04",
      doi: "10.3389/fphar.2024.1288584",
      pmid: "38500762",
      url: "https://doi.org/10.3389/fphar.2024.1288584",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    liu: {
      title: "Mutagenic and teratogenic toxicity evaluation of Forsythia suspensa leaves aqueous extract",
      author: "Liu Y, Zhao J, Guo Y, Wang M, et al.",
      journal: "Drug and Chemical Toxicology",
      publicationDate: "2022-07-01",
      doi: "10.1080/01480545.2021.1883645",
      pmid: "33588684",
      url: "https://doi.org/10.1080/01480545.2021.1883645",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    li: {
      title: "Safety, tolerability and pharmacokinetics of forsythin in healthy subjects: a double-blinded, placebo-controlled single-dose and multiple-dose escalation and food effect study",
      author: "Li C, Wu M, Zhang H, Zhu X, et al.",
      journal: "Annals of Medicine",
      publicationDate: "2023-11-19",
      doi: "10.1080/07853890.2023.2274512",
      pmid: "37980573",
      url: "https://doi.org/10.1080/07853890.2023.2274512",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ma: {
      title: "Efficacy and safety of Lianhua Qingwen granule in the treatment of non-influenza viral pneumonia: a randomized, double-blind, placebo-controlled, multicenter clinical study",
      author: "Ma C, Chen B, Li Y, Gu L, et al.",
      journal: "Frontiers in Medicine",
      publicationDate: "2024-01-17",
      doi: "10.3389/fmed.2023.1302219",
      pmid: "38314028",
      url: "https://doi.org/10.3389/fmed.2023.1302219",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Lian Qiao", type: "TRADITIONAL_NAME", region: "China" },
  ],
  constituents: [
    { name: "Phillyrin (Forsythin)", slug: "phillyrin", type: "lignan" },
    { name: "Forsythiaside A", slug: "forsythiaside-a", type: "phenylethanoid glycoside" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes:
        "The fruit, called Lian Qiao, is a common medicine in China, Japan and Korea. It is described as \"clearing heat\" and was used for fever, inflammation, skin abscesses and the skin infection erysipelas.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Forsythia fruit, called Lian Qiao in Chinese, is a common traditional medicine in China, Japan and Korea. It has been used for fever, inflammation, gonorrhea, skin abscesses and erysipelas, a skin infection. Two forms are used: green fruits that are starting to ripen (Qingqiao) and fully ripe yellow fruits (Laoqiao).",
      source: "wang",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Japan, forsythia fruit is a common ingredient in Kampo (traditional Japanese) medicines for the common cold, flu and allergies.",
      source: "nishibe",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Scientists have identified more than 230 compounds in forsythia, mostly from the fruit. The main ones are lignans such as phillyrin and phenylethanoid glycosides such as forsythiaside. In lab studies, these compounds reduced inflammation and fought bacteria, viruses and cancer cells. The green fruits contain more of several of these compounds than the ripe fruits.",
      source: "wang",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A review of 11 studies in mice and rats found that forsythia fruit lowered blood markers of inflammation and oxidative stress. It also improved liver enzyme levels. These results haven't been tested in people.",
      source: "zhou",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Forsythia leaves contain more phillyrin and forsythiaside than the fruit. In the authors' animal studies, leaf extracts were studied for obesity, eczema-like skin inflammation and flu infection. The authors also looked at whether the leaves act as a plant estrogen.",
      source: "nishibe",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a safety study, healthy Chinese adults took single doses of forsythin (phillyrin), forsythia's main compound, or a placebo. Others took it 3 times a day for 5 days. Side effects were no more common than with the placebo. The study only tested safety, not whether it works for colds or flu.\n\nTechnical detail: phase 1a, double-blind, randomized; single doses 50–800 mg; multiple doses 50–200 mg three times daily; food raised exposure about 1.4-fold.",
      source: "li",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 7-day trial, 151 people with viral pneumonia (not flu) took Lianhua Qingwen granules or a placebo. This Chinese formula contains forsythia fruit and 12 other ingredients, including ephedra. More people's symptoms improved with the formula, especially cough and phlegm. Fever and other symptoms didn't differ. The maker supplied the granules. Forsythia alone wasn't tested.\n\nTechnical detail: multicenter, double-blind; symptom relief 82.98% vs 75.11% (full analysis set), p < 0.001; forsythia fruit is one of the five largest ingredients by weight, with honeysuckle, gypsum, isatis root, Dryopteris, Houttuynia, Ephedra sinica, licorice, patchouli, apricot seed, Rhodiola, rhubarb and mint; supplied by Yiling Pharmaceutical.",
      source: "ma",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "A 2018 review found no reports of toxicity from forsythia fruit, though Chinese publications described slight toxicity from its compound forsythiaside.",
      source: "wang",
    },
    {
      category: "PREGNANCY",
      description:
        "In animal studies, a water extract of forsythia leaves didn't damage genes and didn't harm pregnant rats or their unborn young. It hasn't been studied in pregnant women. Two of the authors work for a drug company.\n\nTechnical detail: Ames test, mouse micronucleus and spermatocyte chromosome tests up to 10 g/kg; rats given 1.04–4.17 g/kg on days 6–15 of pregnancy; authors from Shijiazhuang Yiling Pharmaceutical.",
      source: "liu",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In healthy adults, side effects from forsythin were no more common than with a placebo. Taking it with food raised the amount in the blood by about 40%.",
      source: "li",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Lianhua Qingwen, a popular Chinese cold and flu formula that contains forsythia, also contains ephedra. In a 7-day trial, side effects and blood tests for liver and kidney function didn't differ from a placebo.",
      source: "ma",
    },
  ],
  symptoms: [
    { slug: "fever", notes: "A traditional Chinese remedy for fever. In a formula trial, fever didn't improve more than with a placebo." },
    { slug: "colds-and-congestion", notes: "A common ingredient in Chinese and Japanese cold and flu medicines; forsythia alone hasn't been tested for colds." },
    { slug: "cough", notes: "A 13-ingredient formula containing forsythia eased cough and phlegm in people with viral pneumonia." },
  ],
  preparations: [],
});
