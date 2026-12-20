import { run } from "./lib/populate-herb";

// Bay Laurel (Laurus nobilis), from a review of its botany and traditional uses
// (Paparella et al. 2022), a survey of folk medicine in Calabria (Passalacqua
// et al. 2007), a trial of ground bay leaves in type 2 diabetes (Khan et al.
// 2009), a mouse study of inflammation (Lee et al. 2019), a rat study of alcohol
// metabolism (Jung et al. 2023), and case reports of swallowed bay leaves
// (Ahmed & McCormick 1993; Bell & Mustard 1997) and of an allergic skin rash
// (Martínez-Fernández et al. 2023).

run({
  name: "Bay Laurel",
  profile: {
    family: "Lauraceae",
    genus: "Laurus",
    species: "nobilis",
    nativeRange: "Mediterranean region",
    partsUsed: "The leaves, and less often the berries and the essential oil",
  },
  sources: {
    paparella: {
      title: "A Review of the Botany, Volatile Composition, Biochemical and Molecular Aspects, and Traditional Uses of Laurus nobilis",
      author: "Paparella A, Nawade B, Shaltiel-Harpaz L, Ibdah M",
      journal: "Plants (Basel)",
      publicationDate: "2022-04-29",
      doi: "10.3390/plants11091209",
      pmid: "35567209",
      url: "https://doi.org/10.3390/plants11091209",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    passalacqua: {
      title: "Contribution to the knowledge of the folk plant medicine in Calabria region (Southern Italy)",
      author: "Passalacqua NG, Guarrera PM, De Fine G",
      journal: "Fitoterapia",
      publicationDate: "2007-01-01",
      doi: "10.1016/j.fitote.2006.07.005",
      pmid: "17084993",
      url: "https://doi.org/10.1016/j.fitote.2006.07.005",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    khan: {
      title: "Bay leaves improve glucose and lipid profile of people with type 2 diabetes",
      author: "Khan A, Zaman G, Anderson RA",
      journal: "Journal of Clinical Biochemistry and Nutrition",
      publicationDate: "2009-01-01",
      doi: "10.3164/jcbn.08-188",
      pmid: "19177188",
      url: "https://doi.org/10.3164/jcbn.08-188",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    lee: {
      title: "Laurus nobilis leaf extract controls inflammation by suppressing NLRP3 inflammasome activation",
      author: "Lee EH, Shin JH, Kim SS, Lee H, et al.",
      journal: "Journal of Cellular Physiology",
      publicationDate: "2019-05-01",
      doi: "10.1002/jcp.27434",
      pmid: "30387132",
      url: "https://doi.org/10.1002/jcp.27434",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jung: {
      title: "Aqueous extract of Laurus nobilis leaf accelerates the alcohol metabolism and prevents liver damage in single-ethanol binge rats",
      author: "Jung JI, Choi YJ, Kim J, Baek KS, et al.",
      journal: "Nutrition Research and Practice",
      publicationDate: "2023-12-01",
      doi: "10.4162/nrp.2023.17.6.1113",
      pmid: "38053830",
      url: "https://doi.org/10.4162/nrp.2023.17.6.1113",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ahmed: {
      title: "Bay-leaf: an unusual oesophageal foreign body",
      author: "Ahmed K, McCormick MS",
      journal: "The Journal of Laryngology and Otology",
      publicationDate: "1993-02-01",
      doi: "10.1017/s0022215100122492",
      pmid: "8496654",
      url: "https://doi.org/10.1017/s0022215100122492",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    bell: {
      title: "Bay leaf perforation of Meckel's diverticulum",
      author: "Bell CD, Mustard RA",
      journal: "Canadian Journal of Surgery",
      publicationDate: "1997-04-01",
      pmid: "9126131",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3952980/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    martinez: {
      title: "Erythema multiforme-like allergic contact dermatitis from bay leaves in a home-made natural remedy",
      author: "Martínez-Fernández A, Sánchez-Herreros C, Cabana-Navia R, Camino-Salvador JM, et al.",
      journal: "Contact Dermatitis",
      publicationDate: "2023-08-01",
      doi: "10.1111/cod.14327",
      pmid: "37105538",
      url: "https://doi.org/10.1111/cod.14327",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Sweet Bay", type: "COMMON_NAME" },
    { name: "True Bay", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "1,8-Cineole (Eucalyptol)", slug: "1-8-cineole", type: "essential oil compound" }],
  traditions: [
    {
      slug: "mediterranean-folk-medicine",
      notes:
        "Bay leaves and fruit have been valued as medicine since the ancient Greek physician Dioscorides. In Calabria, southern Italy, folk medicine used bay to increase breast milk.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Bay is an evergreen shrub native to the Mediterranean region. Its leaves and fruit have been valued as medicine since the time of the ancient Greek physician Dioscorides. Today the leaves are mainly a cooking herb for soups, stews, meat and fish. Bay also helps preserve food, and its essential oil is used in creams, perfumes and soaps.",
      source: "paparella",
    },
    {
      category: "TRADITIONAL",
      summary: "A survey of folk medicine in Calabria, southern Italy, recorded bay being used to increase breast milk.",
      source: "passalacqua",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Bay has been used in Mediterranean and European traditional medicine for immune-related problems. In mouse immune cells, bay leaf extract blocked a key switch that turns on inflammation. Its main compound, 1,8-cineole, did the same. In mice with lung injury, the extract lowered signs of inflammation.\n\nTechnical detail: inhibited NLRP3 inflammasome activation, caspase-1 activation and IL-1β secretion in mouse bone marrow-derived macrophages; acute lung injury mouse model.",
      source: "lee",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats given a single large dose of alcohol, a water-based bay leaf extract lowered blood levels of alcohol and of its toxic breakdown product, acetaldehyde. It also reduced signs of liver damage.\n\nTechnical detail: 100 and 300 mg/kg given 1 hour before ethanol 3 g/kg; increased liver ADH and ALDH activity; lowered ALT, AST and GGT.",
      source: "jung",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, bay essential oil acted as an antioxidant and killed some microbes. The reviewers note that much of this lab work used methods that give only rough, unreliable measurements.",
      source: "paparella",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small 30-day trial, 40 people with type 2 diabetes took 1, 2 or 3 g of ground bay leaves a day, or a placebo. All three doses lowered blood sugar, total cholesterol and LDL (\"bad\") cholesterol. The 1 g and 2 g doses also raised HDL (\"good\") cholesterol and lowered triglycerides. This is a single small study.\n\nTechnical detail: 10 people per group, capsules for 30 days then a 10-day washout; glucose −21% to −26%; total cholesterol −20% to −24%; LDL −32% to −40%; HDL +29% (1 g) and +20% (2 g); triglycerides −34% (1 g) and −25% (2 g); no significant changes with placebo.",
      source: "khan",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Swallowed whole bay leaves can get stuck. Doctors have reported two people whose food pipe (esophagus) was blocked by a bay leaf.",
      source: "ahmed",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "A swallowed bay leaf pierced a small pouch in a person's intestine (a Meckel's diverticulum).",
      source: "bell",
    },
    {
      category: "ALLERGY",
      description:
        "Bay leaves can cause allergic skin reactions. A person developed an allergic rash with target-shaped spots after using a home-made remedy containing bay leaves.\n\nTechnical detail: erythema multiforme-like allergic contact dermatitis.",
      source: "martinez",
    },
  ],
  symptoms: [
    { slug: "high-blood-sugar", notes: "Ground bay leaves lowered blood sugar in a small 30-day trial of people with type 2 diabetes." },
    { slug: "high-cholesterol", notes: "In the same small trial, bay leaves lowered total and LDL cholesterol." },
    { slug: "breast-milk-supply", notes: "Used in Calabrian folk medicine to increase breast milk; not studied." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "The leaves flavor soups, stews, meat and fish.", source: "paparella" },
    { slug: "capsule", notes: "Capsules of ground bay leaves (1–3 g a day) were used in a diabetes trial.", source: "khan" },
    { slug: "essential-oil", notes: "Bay essential oil is used in creams, perfumes and soaps.", source: "paparella" },
  ],
});
