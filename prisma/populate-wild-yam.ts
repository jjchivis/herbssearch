import { run } from "./lib/populate-herb";

// Wild Yam (Dioscorea villosa), from Memorial Sloan Kettering's About Herbs
// entry (updated May 2025), a 3-month trial of wild yam cream (Komesaroff et al.
// 2001), a 28-day rat study of kidney effects (Wojcikowski et al. 2008), the
// Cosmetic Ingredient Review panel's safety assessment (2023) and the Native
// American Ethnobotany Database (Meskwaki use). MSK's human studies that used
// a different yam (Dioscorea alata) or general dietary yam are left out.

run({
  name: "Wild Yam",
  profile: {
    family: "Dioscoreaceae",
    genus: "Dioscorea",
    species: "villosa",
    partsUsed: "The root of a twining vine",
  },
  sources: {
    mskcc: {
      title: "Wild Yam",
      organization: "Memorial Sloan Kettering Cancer Center, About Herbs",
      url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/wild-yam",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    komesaroff: {
      title: "Effects of wild yam extract on menopausal symptoms, lipids and sex hormones in healthy menopausal women",
      author: "Komesaroff PA, Black CV, Cable V, Sudhir K",
      journal: "Climacteric",
      publicationDate: "2001-06-01",
      pmid: "11428178",
      url: "https://pubmed.ncbi.nlm.nih.gov/11428178/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    wojcikowski: {
      title: "Dioscorea villosa (wild yam) induces chronic kidney injury via pro-fibrotic pathways",
      author: "Wojcikowski K, Wohlmuth H, Johnson DW, Gobe G",
      journal: "Food and Chemical Toxicology",
      publicationDate: "2008-09-01",
      doi: "10.1016/j.fct.2008.06.090",
      pmid: "18662738",
      url: "https://doi.org/10.1016/j.fct.2008.06.090",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    cir: {
      title: "Dioscorea Villosa (Wild Yam) Root Extract",
      author: "Raj PS, Bergfeld WF, Belsito DV, et al. (Expert Panel for Cosmetic Ingredient Safety)",
      journal: "International Journal of Toxicology",
      publicationDate: "2023-12-01",
      doi: "10.1177/10915818231204230",
      pmid: "37751575",
      url: "https://doi.org/10.1177/10915818231204230",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Native American Ethnobotany Database: Dioscorea villosa",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Dioscorea+villosa",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
  },
  synonyms: [
    { name: "Colic Root", type: "COMMON_NAME" },
    { name: "Rheumatism Root", type: "COMMON_NAME" },
    { name: "Devil's Bones", type: "COMMON_NAME" },
    { name: "Wild Yam Root", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Diosgenin", slug: "diosgenin", type: "steroidal saponin" }],
  traditions: [
    { slug: "native-american-ethnobotany", notes: "Meskwaki women used the root for pain in childbirth." },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Wild yam root has traditionally been used to ease cramps and inflammation. Uses include:\n- menopausal symptoms\n- stomach and gut complaints\n- muscle spasms\n- asthma\n- joint pain and rheumatoid arthritis",
      source: "mskcc",
    },
    {
      category: "TRADITIONAL",
      summary: "Meskwaki women used the root for pain in childbirth.",
      source: "naeb",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Wild yam contains diosgenin. In animal studies, diosgenin acted like the hormones estrogen and progesterone. In the lab, diosgenin can be turned into active steroid hormones, and it has been used as a raw material for making progesterone medicines. But there's no evidence that the human body can turn diosgenin into progesterone.",
      source: "mskcc",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, wild yam extract slowed the growth of human breast cancer cells, acting as a weak plant estrogen. This doesn't mean wild yam prevents or treats cancer.\nIn animal studies, wild yam may have eased pain and inflammation and lowered blood sugar. Diosgenin improved slow-moving sperm in mice.\n\nTechnical detail: antiproliferative and antimitotic effects in vitro; antinociceptive, anti-inflammatory and antidiabetic effects in animal models; estrogenic and progestogenic effects of diosgenin; in a docking study D. villosa bound strongly to the estrogen receptor.",
      source: "mskcc",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In a study in rats, a wild yam extract given in food for 28 days didn't cause sudden kidney or liver damage. But by 28 days, scar tissue was building up in the kidneys and there was inflammation in the liver. The authors suggest avoiding long-term use, especially for people with kidney problems or who take medicines that can affect the kidneys.\n\nTechnical detail: Sprague-Dawley rats, 0.79 g/kg/day rhizome extract for 7, 14 and 28 days (n = 4 per group); increased collagen, vimentin, TGF-β1, NF-κB, ED-1, CTGF and α-SMA in kidneys at 28 days.",
      source: "wojcikowski",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial, 23 women with troublesome menopausal symptoms used a wild yam cream for 3 months and a look-alike placebo cream for 3 months, in random order. Hot flashes and other symptoms improved slightly with both creams, with no real difference between them. The cream didn't change weight, blood pressure, cholesterol or hormone levels, including progesterone. No significant side effects were reported.\n\nTechnical detail: double-blind, placebo-controlled crossover; average age 53.3 years; no change in FSH, estradiol, or serum or salivary progesterone.",
      source: "komesaroff",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Overall, research in people is limited. A few small studies, using different yam species and formulas, have had mixed results for menopausal symptoms, and larger studies are needed. There's no good evidence for its use for coughs or rheumatoid arthritis.",
      source: "mskcc",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Because wild yam may act like estrogen, people with hormone-sensitive cancers (such as some breast cancers) should talk with their doctor before using it.",
      source: "mskcc",
    },
    {
      category: "TOXICITY",
      description:
        "In rats, eating wild yam extract for 28 days caused scarring in the kidneys and inflammation in the liver. The researchers suggest avoiding long-term use, especially if you have kidney problems or take medicines that can affect your kidneys.",
      source: "wojcikowski",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "In a 3-month trial of wild yam cream, no significant side effects were reported.",
      source: "komesaroff",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Diosgenin from wild yam has been used as a raw material for making progesterone in a lab. But there's no evidence the human body can turn diosgenin into progesterone.",
      source: "mskcc",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Wild yam creams are popular for menopausal symptoms, and the diosgenin in them has been claimed to affect the body's own hormone production. In a 3-month trial, wild yam cream didn't change progesterone or other hormone levels.",
      source: "komesaroff",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description: "A cosmetic safety panel found wild yam root extract safe as an ingredient in cosmetics, at the amounts used.",
      source: "cir",
    },
  ],
  symptoms: [
    {
      slug: "menopause-symptoms",
      notes:
        "Traditionally used for menopausal symptoms. A wild yam cream worked no better than a placebo cream in a 3-month trial of 23 women.",
    },
    { slug: "joint-discomfort", notes: "Traditionally used for joint pain and rheumatoid arthritis; there's no good evidence that it helps." },
    { slug: "pregnancy-and-childbirth", notes: "Meskwaki women traditionally used the root for pain in childbirth." },
    { slug: "indigestion", notes: "Traditionally used for stomach and gut complaints." },
  ],
  preparations: [
    { slug: "capsule", notes: "Sold as a dietary supplement.", source: "mskcc" },
    { slug: "extract", notes: "Sold as a liquid extract.", source: "mskcc" },
    { slug: "salve", notes: "Sold as a cream, often for menopause.", source: "mskcc" },
  ],
});
