import { run } from "./lib/populate-herb";

// Horny Goat Weed (Epimedium brevicornu and related Epimedium species), from
// Memorial Sloan Kettering's About Herbs entry (updated May 2025), a 24-month
// bone trial (Zhang et al. 2007), a 6-week safety trial (Yong et al. 2021) and
// a lab study of icariin and PDE5 (Dell'Agli et al. 2008). The two case
// reports (Partin & Pushkin 2004; Metz et al. 2009) are cited through MSK's
// summary, because neither has an abstract to check against.

run({
  name: "Horny Goat Weed",
  profile: {
    family: "Berberidaceae",
    genus: "Epimedium",
    species: "brevicornu",
  },
  sources: {
    mskcc: {
      title: "Epimedium",
      organization: "Memorial Sloan Kettering Cancer Center, About Herbs",
      url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/epimedium",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    zhang: {
      title:
        "Epimedium-derived phytoestrogen flavonoids exert beneficial effect on preventing bone loss in late postmenopausal women: a 24-month randomized, double-blind and placebo-controlled trial",
      author: "Zhang G, Qin L, Shi Y",
      journal: "Journal of Bone and Mineral Research",
      publicationDate: "2007-07-01",
      doi: "10.1359/jbmr.070405",
      pmid: "17419678",
      url: "https://doi.org/10.1359/jbmr.070405",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    yong: {
      title:
        "Randomized, double-blind, placebo-controlled trial to examine the safety, pharmacokinetics and effects of Epimedium prenylflavonoids, on bone specific alkaline phosphatase and the osteoclast adaptor protein TRAF6 in post-menopausal women",
      author: "Yong EL, Cheong WF, Huang Z, Thu WPP, Cazenave-Gassiot A, Seng KY, Logan S",
      journal: "Phytomedicine",
      publicationDate: "2021-10-01",
      doi: "10.1016/j.phymed.2021.153680",
      pmid: "34352588",
      url: "https://doi.org/10.1016/j.phymed.2021.153680",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    dellagli: {
      title: "Potent inhibition of human phosphodiesterase-5 by icariin derivatives",
      author: "Dell'Agli M, Galli GV, Dal Cero E, Belluti F, Matera R, Zironi E, Pagliuca G, Bosisio E",
      journal: "Journal of Natural Products",
      publicationDate: "2008-09-01",
      doi: "10.1021/np800049y",
      pmid: "18778098",
      url: "https://doi.org/10.1021/np800049y",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Epimedium", type: "COMMON_NAME" },
    { name: "Epimedium brevicornum", type: "SCIENTIFIC_SYNONYM" },
    { name: "Yin Yang Huo", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Herba Epimedii", type: "TRADITIONAL_NAME" },
    { name: "Inyokaku", type: "REGIONAL_NAME", region: "Japan" },
  ],
  constituents: [{ name: "Icariin", slug: "icariin", type: "flavonoid" }],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as yin yang huo. Used for tiredness, arthritis pain, nerve pain and sexual problems.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "In traditional Chinese medicine, horny goat weed has been used for:\n- tiredness\n- arthritis pain\n- nerve pain\n- sexual problems\nIt's thought to change hormone levels, and today it's sold as a supplement to boost sex drive. Products may come from several Epimedium species.",
      source: "mskcc",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Icariin is one of the plant's main compounds. In lab tests, it increased the making of estrogen, and other compounds from the plant also acted like estrogen. Icariin also mildly blocked an enzyme called PDE5 (see the next study).\nIn lab and animal studies, the plant or its compounds may have protected bones and nerves, affected the immune system, and acted against cancer cells and HIV.\n\nTechnical detail: icariin enhanced aromatase mRNA and protein expression and alkaline phosphatase activity in vitro; icaritin and desmethylicaritin have estrogen-like activity; icariin and icaritin induced apoptosis in esophageal, breast and endometrial cancer cell lines.",
      source: "mskcc",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, an extract of Epimedium brevicornu blocked 80% of PDE5 activity. PDE5 is the enzyme blocked by the erection medicine sildenafil. The plant's main compound, icariin, was much weaker than sildenafil. The researchers made a modified version of icariin that was about as strong as sildenafil in the lab.\n\nTechnical detail: 80% inhibition at 50 µg/mL extract; icariin IC50 5.9 µM; 3,7-bis(2-hydroxyethyl)icaritin IC50 75 nM versus 74 nM for sildenafil. Extracts of Tribulus terrestris, Ferula hermonis and Cinnamomum cassia were inactive.",
      source: "dellagli",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 2-year trial, 100 women who were 10 to 18 years past menopause and had thinning bones took either a daily mix of plant-estrogen compounds from horny goat weed or a placebo. Everyone also took calcium. Bone density held steady in the horny goat weed group but fell in the placebo group, at the spine and hip. Estrogen levels and the lining of the womb didn't change. 85 women finished the trial.\n\nTechnical detail: daily 60 mg icariin, 15 mg daidzein and 3 mg genistein plus 300 mg calcium; lumbar spine BMD +1.3% vs −2.4% at 24 months (between-group p = 0.006); femoral neck +1.6% vs −1.8% (p = 0.008); bone resorption marker deoxypyridinoline fell 39–43%.",
      source: "zhang",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 6-week trial, 58 women past menopause took a purified Epimedium extract (740 mg a day) or a placebo. The extract caused no significant side effects and didn't change liver, kidney or blood tests. A marker of bone building rose in the extract group. The study was mainly designed to test safety.\n\nTechnical detail: randomized, double-blind; main serum metabolites were desmethylicaritin, icaritin and icariside II; bone-specific alkaline phosphatase higher (p < 0.05); trend to lower TRAF6 in monocytes (p = 0.068).",
      source: "yong",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Overall, the evidence is limited. Small trials suggest it may help prevent bone loss after menopause, but it didn't help Gulf War illness symptoms. Its traditional use for tiredness hasn't been tested in clinical trials, and more study is needed for sexual problems. Many trials used it mixed with other herbs, so its own effect is hard to judge.",
      source: "mskcc",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Don't use horny goat weed if you have heart disease. A 66-year-old man with heart failure who took it daily for 2 weeks to boost sexual pleasure was hospitalized. He had shortness of breath, chest pain, a new irregular heartbeat and hypomania (an abnormally high, overexcited mood).",
      source: "mskcc",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "Avoid it if you have a hormone-sensitive cancer (such as some breast cancers), because it can act like estrogen.",
      source: "mskcc",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Reported side effects include:\n- sweating or feeling hot, at high doses\n- a fast, irregular heartbeat\n- more energy\n- mood changes\nIts toxicity and safety haven't been properly tested.",
      source: "mskcc",
    },
    {
      category: "ALLERGY",
      description:
        "Don't use it if you're sensitive to Epimedium. A 77-year-old man who took ginkgo and/or horny goat weed developed a painful, burning rash from inflamed blood vessels and spent 3 days in hospital. It cleared after he stopped the supplements.",
      source: "mskcc",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Long-term use may speed up how the liver breaks down many medicines (those processed by the liver enzyme CYP3A4), which could make them less effective. How much this matters in practice isn't known.",
      source: "mskcc",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Icariin may increase estrogen production, so horny goat weed may weaken breast cancer medicines called aromatase inhibitors: anastrozole, exemestane and letrozole. How much this matters in practice isn't known.",
      source: "mskcc",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "In a 6-week trial, a purified extract (740 mg a day) caused no significant side effects in 58 women past menopause.",
      source: "yong",
    },
  ],
  symptoms: [
    {
      slug: "sexual-health",
      notes: "Traditionally used for sexual problems and sold to boost sex drive; more research is needed. A compound in it mildly blocks the same enzyme as sildenafil in lab tests.",
    },
    { slug: "fatigue", notes: "Traditionally used for tiredness; this hasn't been tested in clinical trials." },
    { slug: "joint-discomfort", notes: "Traditionally used for arthritis pain." },
  ],
});
