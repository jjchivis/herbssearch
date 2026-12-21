import { run } from "./lib/populate-herb";

// Bugleweed (Lycopus virginicus, with research on its European relative
// L. europaeus), from the Native American Ethnobotany Database, lab and animal
// studies of thyroid effects (Auf'mkolk et al. 1985; Winterhoff et al. 1994;
// Vonhoff et al. 2006), an open study in mild hyperthyroidism (Beer et al.
// 2008) and a post-marketing study of a European bugleweed product (Eiling et
// al. 2013).

run({
  name: "Bugleweed",
  profile: {
    family: "Lamiaceae",
    genus: "Lycopus",
    species: "virginicus",
    partsUsed: "The parts above ground; the root in Native American use",
  },
  sources: {
    naeb: {
      title: "Native American Ethnobotany Database: Lycopus",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Lycopus",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    aufmkolk: {
      title: "Extracts and auto-oxidized constituents of certain plants inhibit the receptor-binding and the biological activity of Graves' immunoglobulins",
      author: "Auf'mkolk M, Ingbar JC, Kubota K, Amir SM, et al.",
      journal: "Endocrinology",
      publicationDate: "1985-05-01",
      doi: "10.1210/endo-116-5-1687",
      pmid: "2985357",
      url: "https://doi.org/10.1210/endo-116-5-1687",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    winterhoff: {
      title: "Endocrine effects of Lycopus europaeus L. following oral application",
      author: "Winterhoff H, Gumbinger HG, Vahlensieck U, Kemper FH, et al.",
      journal: "Arzneimittel-Forschung",
      publicationDate: "1994-01-01",
      pmid: "8135877",
      url: "https://pubmed.ncbi.nlm.nih.gov/8135877/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    vonhoff: {
      title: "Extract of Lycopus europaeus L. reduces cardiac signs of hyperthyroidism in rats",
      author: "Vonhoff C, Baumgartner A, Hegger M, Korte B, et al.",
      journal: "Life Sciences",
      publicationDate: "2006-02-02",
      doi: "10.1016/j.lfs.2005.06.014",
      pmid: "16150466",
      url: "https://doi.org/10.1016/j.lfs.2005.06.014",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    beer: {
      title: "Lycopus europaeus (Gypsywort): effects on the thyroidal parameters and symptoms associated with thyroid function",
      author: "Beer AM, Wiebelitz KR, Schmidt-Gayk H",
      journal: "Phytomedicine",
      publicationDate: "2008-01-01",
      doi: "10.1016/j.phymed.2007.11.001",
      pmid: "18083505",
      url: "https://doi.org/10.1016/j.phymed.2007.11.001",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    eiling: {
      title: "Improvement of symptoms in mild hyperthyroidism with an extract of Lycopus europaeus (Thyreogutt mono)",
      author: "Eiling R, Wieland V, Niestroj M",
      journal: "Wiener Medizinische Wochenschrift",
      publicationDate: "2013-02-01",
      doi: "10.1007/s10354-012-0167-z",
      pmid: "23247973",
      url: "https://doi.org/10.1007/s10354-012-0167-z",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Virginia Water Horehound", type: "COMMON_NAME" },
    { name: "Gypsywort", type: "COMMON_NAME", region: "Europe (Lycopus europaeus)" },
    { name: "European Bugleweed", type: "COMMON_NAME", region: "Europe (Lycopus europaeus)" },
  ],
  constituents: [{ name: "Rosmarinic Acid", slug: "rosmarinic-acid", type: "phenolic acid" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "The Cherokee chewed the root for snakebite and took an infusion at the Green Corn Ceremony. The Iroquois gave a decoction to children as a laxative but considered the roots and leaves poisonous. Some Plateau peoples ate the roots of northern bugleweed as food.",
    },
    {
      slug: "european-folk-medicine",
      notes: "European bugleweed (gypsywort) extracts are used for mild symptoms of an overactive thyroid.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Native American uses of bugleweeds include:\n- root chewed, partly swallowed and partly put on snakebites (Cherokee)\n- an infusion taken at the Green Corn Ceremony (Cherokee)\n- a decoction given to children as a laxative (Iroquois)\n- the whole plant in a remedy for stomach cramps (Meskwaki)\n- the roots of northern bugleweed steamed, baked or eaten as food (Okanagan, Thompson)\nThe Iroquois considered some bugleweeds poisonous.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Extracts of European bugleweed (Lycopus europaeus), a close relative, are traditionally used for mild forms of an overactive thyroid.",
      source: "vonhoff",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, freeze-dried extracts of Virginia and European bugleweed blocked the action of TSH, the hormone that tells the thyroid to work. They also blocked the antibodies that overstimulate the thyroid in Graves' disease, a common cause of an overactive thyroid.\n\nTechnical detail: extracts and their auto-oxidized constituents reduced TSH-binding inhibitory activity and thyroid-stimulating activity of Graves' IgG.",
      source: "aufmkolk",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats, a single oral dose of European bugleweed extract lowered thyroid hormone levels for more than 24 hours. It also lowered TSH and LH, hormones made by the pituitary gland. The authors concluded it acts partly on the brain's control of the thyroid.\n\nTechnical detail: ethanolic extract by gavage; T3 fell for over 24 h; T4, TSH and LH were reduced at 24 h.",
      source: "winterhoff",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats given thyroid hormone to make their thyroids overactive, European bugleweed extract lowered body temperature, heart rate and blood pressure, and reduced heart enlargement. It worked about as well as the heart drug atenolol. Thyroid hormone levels didn't change.",
      source: "vonhoff",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 3-month open study (no placebo), people with mildly overactive thyroid symptoms took European bugleweed. Some symptoms, such as a fast heart rate in the morning, improved, and the body got rid of more thyroid hormone in urine. The extract was well tolerated.\n\nTechnical detail: prospective two-armed open study; basal TSH < 1.0 mU/l; urinary T4 excretion increased (p = 0.032).",
      source: "beer",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a study of 403 people with mild, symptomatic overactive thyroid in general practice, more of those who took a European bugleweed product improved than those who took nothing. This was an observational study after the product went on sale, with no placebo. No side effects were reported.\n\nTechnical detail: open post-marketing surveillance of Thyreogutt mono; responders 72.6% (prospective, n = 146) and 96.5% (retrospective, n = 171) vs 41.2% in untreated controls (n = 86).",
      source: "eiling",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Bugleweed acts on the thyroid system. In rats, European bugleweed lowered thyroid hormones and TSH, the hormone that tells the thyroid to work.",
      source: "winterhoff",
    },
    {
      category: "PREGNANCY",
      description:
        "In rats, European bugleweed extract also lowered LH, a hormone that controls ovulation and sperm production. It hasn't been studied in pregnancy.",
      source: "winterhoff",
    },
    {
      category: "TOXICITY",
      description: "The Iroquois considered the roots and leaves of Virginia bugleweed, and the whole rough bugleweed plant, poisonous.",
      source: "naeb",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "No side effects were reported in a study of 317 people who took a European bugleweed product.",
      source: "eiling",
    },
  ],
  symptoms: [
    { slug: "heart-palpitations", notes: "Eased a fast morning heart rate in people with mild overactive thyroid in an open study." },
    { slug: "constipation", notes: "The Iroquois gave a decoction to children as a laxative." },
  ],
  preparations: [
    { slug: "decoction", notes: "A decoction of the plant was given to children as a laxative (Iroquois).", source: "naeb" },
    { slug: "tea-infusion", notes: "An infusion was taken at the Cherokee Green Corn Ceremony.", source: "naeb" },
    { slug: "extract", notes: "European bugleweed extracts in tablets or drops are sold for mild overactive thyroid.", source: "eiling" },
  ],
});
