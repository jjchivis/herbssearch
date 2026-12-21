import { run } from "./lib/populate-herb";

// Lobelia (Lobelia inflata), from Memorial Sloan Kettering's About Herbs page
// (2025), a Cochrane review of lobeline for smoking cessation (Stead & Hughes
// 2012), a phase 3 trial of lobeline sulfate (Glover et al. 2010), a pilot
// study of lobeline in adult ADHD (Martin et al. 2018) and the Native American
// Ethnobotany Database.

run({
  name: "Lobelia",
  profile: {
    family: "Campanulaceae",
    genus: "Lobelia",
    species: "inflata",
    partsUsed: "The parts above ground",
  },
  sources: {
    mskcc: {
      title: "Lobelia",
      organization: "Memorial Sloan Kettering Cancer Center, About Herbs",
      publicationDate: "2025-05-23",
      url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/lobelia",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    stead: {
      title: "Lobeline for smoking cessation",
      author: "Stead LF, Hughes JR",
      journal: "Cochrane Database of Systematic Reviews",
      publicationDate: "2012-02-15",
      doi: "10.1002/14651858.CD000124.pub2",
      pmid: "22336780",
      url: "https://doi.org/10.1002/14651858.CD000124.pub2",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    glover: {
      title: "A multicenter phase 3 trial of lobeline sulfate for smoking cessation",
      author: "Glover ED, Rath JM, Sharma E, Glover PN, et al.",
      journal: "American Journal of Health Behavior",
      publicationDate: "2010-01-01",
      doi: "10.5993/ajhb.34.1.12",
      pmid: "19663757",
      url: "https://doi.org/10.5993/ajhb.34.1.12",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    martin: {
      title: "Lobeline Effects on Cognitive Performance in Adult ADHD",
      author: "Martin CA, Nuzzo PA, Ranseen JD, Kleven MS, et al.",
      journal: "Journal of Attention Disorders",
      publicationDate: "2018-12-01",
      doi: "10.1177/1087054713497791",
      pmid: "23966351",
      url: "https://doi.org/10.1177/1087054713497791",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Native American Ethnobotany Database: Lobelia inflata",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Lobelia+inflata",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
  },
  synonyms: [
    { name: "Indian Tobacco", type: "COMMON_NAME" },
    { name: "Asthma Weed", type: "COMMON_NAME" },
    { name: "Pukeweed", type: "COMMON_NAME" },
    { name: "Gagroot", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Lobeline", slug: "lobeline", type: "piperidine alkaloid" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "The Cherokee took it for asthma and croup, chewed it for sore throat and smoked it to break the tobacco habit. The Iroquois drank an infusion to vomit and to cure a tobacco or whiskey habit.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Native American uses include:\n- asthma and croup, with small doses of a tincture to prevent croup and colic (Cherokee)\n- chewed for sore throat (Cherokee)\n- a root poultice for body aches, and leaves rubbed on a stiff neck (Cherokee)\n- smoked to break the tobacco habit (Cherokee)\n- a strong drink to cause vomiting, including to cure a tobacco or whiskey habit (Cherokee, Iroquois)\n- a wash or poultice for sores and abscesses (Iroquois)",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Lobelia is promoted for asthma, depression, drug withdrawal, inflammation and quitting smoking, and to cause vomiting. Current evidence doesn't show that it works for quitting smoking, asthma or any other condition.",
      source: "mskcc",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Lobelia's main compound, lobeline, acts on the same brain receptors as nicotine. At low doses it stimulates breathing; at higher doses it slows brain activity and breathing. In animal studies, lobeline raised levels of the brain chemicals dopamine and norepinephrine and had antidepressant-like effects. It also reduced alcohol drinking in mice and eased lung injury.",
      source: "mskcc",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A Cochrane review found no long-term trials showing that lobeline helps people quit smoking. One large trial found no effect even in the short term.",
      source: "stead",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a large trial, 750 smokers took lobeline tablets under the tongue or a placebo, along with brief counseling. Lobeline didn't help people quit.\n\nTechnical detail: multicenter, double-blind, placebo-controlled phase 3; sublingual lobeline sulfate; p = 0.62.",
      source: "glover",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small lab study, 9 adults with ADHD took single doses of lobeline. It modestly improved working memory but didn't improve attention. Some people had mild nausea.\n\nTechnical detail: sublingual lobeline 0, 7.5, 15 or 30 mg compared with methylphenidate 0, 15 or 30 mg by mouth.",
      source: "martin",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Lobelia can cause dizziness, nausea and vomiting. Lobeline tablets or lozenges can irritate the throat.",
      source: "mskcc",
    },
    {
      category: "TOXICITY",
      description:
        "At higher doses, lobeline slows brain activity and breathing. When healthy people were given lobeline into a vein, it caused coughing, brief pauses in breathing, a choking feeling and pressure in the throat and chest.",
      source: "mskcc",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Don't use lobelia with any product that contains nicotine. Their effects may add up and become toxic.",
      source: "mskcc",
    },
  ],
  symptoms: [
    { slug: "asthma-and-wheezing", notes: "A Cherokee asthma remedy, nicknamed asthma weed; not shown to work." },
    { slug: "cough", notes: "The Cherokee used it for croup. Lobeline given into a vein caused coughing in healthy people." },
    { slug: "sore-throat", notes: "Chewed by the Cherokee for sore throat; lobeline lozenges can irritate the throat." },
    { slug: "memory-and-thinking", notes: "Single doses of lobeline modestly improved working memory in 9 adults with ADHD." },
  ],
  preparations: [
    { slug: "tincture", notes: "Small doses of a tincture were a Cherokee remedy for croup and colic.", source: "naeb" },
    { slug: "tea-infusion", notes: "A cold infusion of the plant was taken to cause vomiting (Iroquois).", source: "naeb" },
    { slug: "poultice", notes: "A root poultice was used for body aches and sores.", source: "naeb" },
  ],
});
