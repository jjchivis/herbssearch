import { run } from "./lib/populate-herb";

// White Kwao Krua (Pueraria candollei var. mirifica, usually sold as Pueraria
// mirifica), from a 2026 critical review of its ethnobotany, pharmacology and
// safety (Zeng et al.), a 2018 systematic review of menopause trials (Kongkaew
// et al.), a 2007 placebo-controlled trial of capsules for vaginal health
// (Manonai et al.) and a 2022 placebo-controlled trial of a vaginal gel
// (Warinsiriruk et al.). It's a potent plant estrogen: keep safety prominent.

run({
  name: "White Kwao Krua",
  profile: {
    family: "Fabaceae",
    genus: "Pueraria",
    species: "candollei var. mirifica",
    nativeRange: "Thailand (also reported in Myanmar, Laos and Vietnam)",
    partsUsed: "The tuberous root",
  },
  sources: {
    zeng2026: {
      title: "Pueraria mirifica: a critical review of the ethnobotany, phytochemistry, pharmacology and challenges in standardization and safety",
      author: "Zeng H, Wen J, Chen M, Qiu Z, Huang S, Hao E, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2026-06-05",
      doi: "10.3389/fphar.2026.1820644",
      pmid: "42328653",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13279689/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kongkaew2018: {
      title:
        "Efficacy and safety of Pueraria candollei var. mirifica (Airy Shaw & Suvat.) Niyomdham for menopausal women: A systematic review of clinical trials and the way forward",
      author: "Kongkaew C, Scholfield NC, Dhippayom T, Dilokthornsakul P, Saokaew S, Chaiyakunapruk N",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2018-02-06",
      doi: "10.1016/j.jep.2018.01.028",
      pmid: "29409850",
      url: "https://doi.org/10.1016/j.jep.2018.01.028",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    manonai2007: {
      title: "Effect of Pueraria mirifica on vaginal health",
      author: "Manonai J, Chittacharoen A, Theppisai U, Theppisai H",
      journal: "Menopause",
      publicationDate: "2007-09-01",
      doi: "10.1097/gme.0b013e3180399486",
      pmid: "17415017",
      url: "https://doi.org/10.1097/gme.0b013e3180399486",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    warinsiriruk2022: {
      title: "Effects of Pueraria mirifica on vaginal artery vascularization in postmenopausal women with genitourinary syndrome of menopause",
      author: "Warinsiriruk P, Tantitham C, Cherdshewasart W, Shobeiri SA, Manonai J",
      journal: "Maturitas",
      publicationDate: "2022-01-21",
      doi: "10.1016/j.maturitas.2022.01.005",
      pmid: "35550707",
      url: "https://doi.org/10.1016/j.maturitas.2022.01.005",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Pueraria mirifica", type: "SCIENTIFIC_SYNONYM" },
    { name: "White Kudzu", type: "COMMON_NAME" },
    { name: "Kwao Krua Khao", type: "REGIONAL_NAME", region: "Thailand" },
    { name: "Sâm tố nữ", type: "REGIONAL_NAME", region: "Vietnam" },
  ],
  constituents: [
    { name: "Miroestrol", slug: "miroestrol", type: "phytoestrogen" },
    { name: "Puerarin", slug: "puerarin", type: "isoflavone" },
    { name: "Daidzein", slug: "daidzein", type: "isoflavone" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "White kwao krua is a climbing plant with a large root, mainly from Thailand. For more than a century, the root has been used as a rejuvenating tonic, especially for age-related problems in women around menopause. It may be taken on its own or mixed with milk, honey or other Thai herbs.\n\nTraditional uses include:\n- Rejuvenation and physical strength\n- Better sleep and appetite\n- Breast enlargement\n- Preventing hair loss or graying\n- Improving memory",
      source: "zeng2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The root contains more than 100 compounds, including some of the strongest known plant estrogens (substances that act like the hormone estrogen). In lab and animal studies, it had strong estrogen-like effects and helped prevent bone loss.\n\nTechnical detail: 106 secondary metabolites, including isoflavones (puerarin, daidzein) and the potent phytoestrogen miroestrol; reported estrogenic, anti-osteoporotic, antioxidant, neuroprotective and immunomodulatory activity.",
      source: "zeng2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2018 review of 8 trials with 309 women around menopause found that menopause symptom scores fell by about half from the start in 5 studies. But the trials were poorly designed and the products weren't standardized. So whether it really works for menopause symptoms is still unclear.\n\nTechnical detail: high risk of bias and low quality scores; placebo effects in self-reported questionnaires could not be excluded; bone alkaline phosphatase halved.",
      source: "kongkaew2018",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 24-week trial, 71 healthy women after menopause took capsules (20, 30 or 50 mg a day) or a placebo. Vaginal dryness and pain during sex improved, and the vaginal lining showed signs of estrogen activity. Side effects were no more common than with placebo.\n\nTechnical detail: randomized, double-blind, placebo-controlled; vaginal maturation index shifted from 46:43:11 to 11:65:24 (parabasal:intermediate:superficial).",
      source: "manonai2007",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial with 72 women after menopause who had vaginal dryness and urinary symptoms, a 6% white kwao krua vaginal gel improved blood flow to the vagina and the health of the vaginal lining, compared with a placebo gel.\n\nTechnical detail: randomized, double-blind, placebo-controlled (TCTR20200624007); 63 completed. Doppler pulsatility index at week 12 3.03 vs 6.88 (p = 0.002); vaginal maturation index 55.19 vs 20.29 (p = 0.012).",
      source: "warinsiriruk2022",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "White kwao krua acts strongly like estrogen. In animal studies, high doses:\n- Overstimulated the womb lining and breast tissue\n- Disrupted menstrual cycles in monkeys\n- Reduced fertility in female mice and sperm quality in male mice\n- Promoted breast cancer in rats when given long term\n\nThe review says long-term safety in people hasn't been defined.\n\nTechnical detail: findings include endometrial hyperplasia, mammary lobular hyperplasia, suppressed FSH and LH, persistent estrus, reduced sperm motility at 100 mg/kg in mice, micronucleus increases at 600–800 mg/kg in rats, and promotion of DMBA-induced breast cancer with long-term extract in Donryu rats.",
      source: "zeng2026",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In menopause trials, side effects included breast pain, vaginal spotting and dizziness. These were about as common as with estrogen cream or placebo. A marker of inflammation in the blood (C-reactive protein) doubled.",
      source: "kongkaew2018",
    },
  ],
  symptoms: [
    {
      slug: "menopause-symptoms",
      notes: "Small trials suggest it may ease menopause symptoms and vaginal dryness, but study quality is poor; it acts strongly like estrogen.",
    },
    {
      slug: "sexual-health",
      notes: "Capsules and a vaginal gel improved vaginal dryness and pain during sex in postmenopausal women in small trials.",
    },
  ],
});
