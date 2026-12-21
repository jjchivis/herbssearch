import { run } from "./lib/populate-herb";

// Tamarind (Tamarindus indica), from a review of its use in traditional
// African medicine (Havinga et al. 2010), a trial in people living with HIV
// (Kiyimba et al. 2025), a fluoride excretion study (Khandare et al. 2002), a
// dry eye trial of tamarind seed polysaccharide (Rolando & Valente 2007), a
// report on lead in tamarind candy (Lynch et al. 2000) and a veterinary case
// series (Wegenast et al. 2022).

run({
  name: "Tamarind",
  profile: {
    family: "Fabaceae",
    genus: "Tamarindus",
    species: "indica",
    nativeRange: "Africa",
    partsUsed: "The fruit pulp; also the seeds, leaves and bark",
  },
  sources: {
    havinga: {
      title: "Tamarindus indica L. (Fabaceae): patterns of use in traditional African medicine",
      author: "Havinga RM, Hartl A, Putscher J, Prehsler S, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2010-02-17",
      doi: "10.1016/j.jep.2009.11.028",
      pmid: "19963055",
      url: "https://doi.org/10.1016/j.jep.2009.11.028",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kiyimba: {
      title: "Effect of tamarind (Tamarindus indica L.) on the cardiometabolic health of patients living with HIV and elevated triglyceride levels: a dose-response double-blind, randomized exploratory trial",
      author: "Kiyimba T, Kigozi F, Bamuwamye M, Yiga P, et al.",
      journal: "Food & Function",
      publicationDate: "2025-06-03",
      doi: "10.1039/d4fo03595j",
      pmid: "40264275",
      url: "https://doi.org/10.1039/d4fo03595j",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    khandare: {
      title: "Effect of tamarind ingestion on fluoride excretion in humans",
      author: "Khandare AL, Rao GS, Lakshmaiah N",
      journal: "European Journal of Clinical Nutrition",
      publicationDate: "2002-01-01",
      doi: "10.1038/sj.ejcn.1601287",
      pmid: "11840184",
      url: "https://doi.org/10.1038/sj.ejcn.1601287",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rolando: {
      title: "Establishing the tolerability and performance of tamarind seed polysaccharide (TSP) in treating dry eye syndrome: results of a clinical study",
      author: "Rolando M, Valente C",
      journal: "BMC Ophthalmology",
      publicationDate: "2007-03-29",
      doi: "10.1186/1471-2415-7-5",
      pmid: "17394642",
      url: "https://doi.org/10.1186/1471-2415-7-5",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    lynch: {
      title: "Lead-contaminated imported tamarind candy and children's blood lead levels",
      author: "Lynch RA, Boatright DT, Moss SK",
      journal: "Public Health Reports",
      publicationDate: "2000-11-01",
      doi: "10.1093/phr/115.6.537",
      pmid: "11354337",
      url: "https://doi.org/10.1093/phr/115.6.537",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    wegenast: {
      title: "Acute kidney injury in dogs following ingestion of cream of tartar and tamarinds and the connection to tartaric acid as the proposed toxic principle in grapes and raisins",
      author: "Wegenast CA, Meadows ID, Anderson RE, Southard T, et al.",
      journal: "Journal of Veterinary Emergency and Critical Care",
      publicationDate: "2022-11-01",
      doi: "10.1111/vec.13234",
      pmid: "35869755",
      url: "https://doi.org/10.1111/vec.13234",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  constituents: [{ name: "Tartaric Acid", slug: "tartaric-acid", type: "organic acid" }],
  traditions: [
    {
      slug: "african-traditional-medicine",
      notes:
        "Across the Sahel, the fruit is used as a laxative and to bring down fever. The bark and leaves are used on wounds, and for diarrhea in West and East Africa.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Tamarind is widely used in traditional African medicine. Uses include:\n- the fruit as a laxative and to bring down fever, especially across the Sahel\n- the bark and leaves for wounds, especially in central West Africa\n- the bark for diarrhea in West Africa, and the leaves for diarrhea in East Africa",
      source: "havinga",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 4-week trial, 50 adults living with HIV and high blood fats (triglycerides) drank 600 mL of tamarind juice a day. The stronger juice (30% fruit pulp) lowered triglycerides by about 17%. The weaker juice (10% pulp) lowered blood pressure instead. Neither changed cholesterol. The trial was small, and the authors called the results preliminary.\n\nTechnical detail: double-blind, two doses, no placebo group; triglycerides −39.8 mg/dL (95% CI −67.7 to −11.9) with 30% pulp; systolic BP −7.4 mmHg (95% CI −14.5 to −0.26) with 10% pulp.",
      source: "kiyimba",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a study of 18 boys in India, eating 10 g of tamarind a day for 18 days increased the fluoride they passed in urine. The researchers suggested this could help slow fluorosis, damage to teeth and bones from too much fluoride in drinking water. The boys also passed less magnesium and zinc.\n\nTechnical detail: randomized diet-control study; urinary fluoride 4.8 vs 3.5 mg/day (p < 0.001).",
      source: "khandare",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Eye drops made from a gel-like substance in tamarind seeds were tested in 30 people with dry eyes for 90 days. They worked about as well as standard hyaluronic acid drops, and were well tolerated. The stronger drops eased some symptoms, such as burning, better than hyaluronic acid.\n\nTechnical detail: open-label, randomized; tamarind seed polysaccharide 0.5% or 1% vs hyaluronic acid 0.2%.",
      source: "rolando",
    },
  ],
  safety: [
    {
      category: "CONTAMINATION",
      description:
        "Imported tamarind candy has been contaminated with lead. A child with high blood lead levels was linked to tamarind lollipops. When health officials tested two kinds, more than half the lollipops were over the FDA's level of concern for lead. The wrappers had high lead levels too, which may have leached into the candy.",
      source: "lynch",
    },
    {
      category: "TOXICITY",
      description:
        "Tamarinds are dangerous for dogs. Four dogs that ate tamarinds developed sudden kidney failure, similar to grape and raisin poisoning. Tartaric acid, found in both tamarinds and grapes, is the likely cause.",
      source: "wegenast",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Eating tamarind daily reduced how much magnesium and zinc boys passed in their urine.",
      source: "khandare",
    },
  ],
  symptoms: [
    { slug: "constipation", notes: "A traditional African laxative; not tested in trials." },
    { slug: "fever", notes: "Traditionally used to bring down fever across the Sahel; not tested in people." },
    { slug: "diarrhea", notes: "The bark and leaves are traditional diarrhea remedies in Africa; not tested in people." },
    { slug: "wounds-and-burns", notes: "Bark and leaves are used on wounds in traditional African medicine." },
    { slug: "high-cholesterol", notes: "Strong tamarind juice lowered triglycerides in a small trial, but not cholesterol." },
    { slug: "high-blood-pressure", notes: "A weaker tamarind juice lowered blood pressure in a small 4-week trial." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Tamarind juice with 10% or 30% fruit pulp was used in a 4-week trial.", source: "kiyimba" },
  ],
});
