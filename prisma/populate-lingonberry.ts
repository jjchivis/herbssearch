import { run } from "./lib/populate-herb";

// Lingonberry (Vaccinium vitis-idaea), from the Native American Ethnobotany
// Database, a Cree antidiabetic plant study (Beaulieu et al. 2010), a urinary
// infection trial of cranberry-lingonberry juice (Kontiokari et al. 2001), a
// blood sugar meal study (Törrönen et al. 2012), a skin trial (Uchiyama et al.
// 2019), a drug-enzyme study (Aurinsalo et al. 2026), an allergy case (Matheu
// et al. 2004), and the Oregon State plant profile.

run({
  name: "Lingonberry",
  profile: {
    family: "Ericaceae",
    genus: "Vaccinium",
    species: "vitis-idaea",
    nativeRange: "Boreal forests and Arctic tundra across the Northern Hemisphere",
    partsUsed: "The berries",
  },
  sources: {
    naeb: {
      title: "Vaccinium vitis-idaea (lingonberry), Native American Ethnobotany Database",
      author: "Moerman DE",
      organization: "Botanical Research Institute of Texas",
      url: "http://naeb.brit.org/uses/search/?string=Vaccinium+vitis-idaea",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    beaulieu: {
      title: "Inhibitory effect of the Cree traditional medicine wiishichimanaanh (Vaccinium vitis-idaea) on advanced glycation endproduct formation: identification of active principles",
      author: "Beaulieu LP, Harris CS, Saleem A, Cuerrier A, et al.",
      journal: "Phytotherapy Research",
      publicationDate: "2010-05-01",
      doi: "10.1002/ptr.3025",
      pmid: "19927274",
      url: "https://doi.org/10.1002/ptr.3025",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kontiokari: {
      title: "Randomised trial of cranberry-lingonberry juice and Lactobacillus GG drink for the prevention of urinary tract infections in women",
      author: "Kontiokari T, Sundqvist K, Nuutinen M, Pokka T, et al.",
      journal: "BMJ",
      publicationDate: "2001-06-30",
      doi: "10.1136/bmj.322.7302.1571",
      pmid: "11431298",
      url: "https://doi.org/10.1136/bmj.322.7302.1571",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    torronen: {
      title: "Postprandial glucose, insulin, and free fatty acid responses to sucrose consumed with blackcurrants and lingonberries in healthy women",
      author: "Törrönen R, Kolehmainen M, Sarkkinen E, Mykkänen H, et al.",
      journal: "The American Journal of Clinical Nutrition",
      publicationDate: "2012-09-01",
      doi: "10.3945/ajcn.112.042184",
      pmid: "22854401",
      url: "https://doi.org/10.3945/ajcn.112.042184",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    uchiyama: {
      title: "Oral intake of lingonberry and amla fruit extract improves skin conditions in healthy female subjects: A randomized, double-blind, placebo-controlled clinical trial",
      author: "Uchiyama T, Tsunenaga M, Miyanaga M, Ueda O, et al.",
      journal: "Biotechnology and Applied Biochemistry",
      publicationDate: "2019-09-01",
      doi: "10.1002/bab.1800",
      pmid: "31342566",
      url: "https://doi.org/10.1002/bab.1800",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    aurinsalo: {
      title: "Repeated Intake of Grapefruit Juice Inhibits CYP2B6, CYP2C9, CYP2C19, and CYP3A4 while Lingonberry Powder Does Not Induce Major CYP Enzymes in Humans",
      author: "Aurinsalo L, Lapatto-Reiniluoto O, Kurkela M, Neuvonen M, et al.",
      journal: "Clinical Pharmacology & Therapeutics",
      publicationDate: "2026-04-01",
      doi: "10.1002/cpt.70165",
      pmid: "41390976",
      url: "https://doi.org/10.1002/cpt.70165",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    matheu: {
      title: "Allergy to lingonberry: A case report",
      author: "Matheu V, Baeza ML, Zubeldia JM, Barrios Y",
      journal: "Clinical and Molecular Allergy",
      publicationDate: "2004-03-01",
      doi: "10.1186/1476-7961-2-2",
      pmid: "14992696",
      url: "https://doi.org/10.1186/1476-7961-2-2",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    osu: {
      title: "Vaccinium vitis-idaea",
      author: "Breen P",
      organization: "Landscape Plants, Oregon State University Department of Horticulture",
      url: "https://landscapeplants.oregonstate.edu/plants/vaccinium-vitis-idaea",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Cowberry", type: "COMMON_NAME" },
    { name: "Mountain Cranberry", type: "COMMON_NAME" },
    { name: "Foxberry", type: "COMMON_NAME" },
    { name: "Wiishichimanaanh", type: "TRADITIONAL_NAME", region: "Cree" },
  ],
  constituents: [
    { name: "Catechin", slug: "catechin", type: "flavonoid" },
    { name: "Cyanidin-3-Glucoside", slug: "cyanidin-3-glucoside", type: "anthocyanin" },
  ],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "The Upper Tanana of Alaska ate the berries or drank the juice for colds and coughs, and gargled it for sore throats. Inupiat and other northern peoples froze, preserved and cooked the berries as a staple food. The Cree use it as a remedy for diabetes.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "The Upper Tanana of Alaska ate raw lingonberries or drank the juice for colds and coughs, and chewed the berries or gargled the juice for sore throats.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The berries are a traditional food across the Arctic: frozen for winter, made into jams, and mixed with fish eggs, seal oil or fat.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Lingonberry is a low evergreen shrub that spreads by underground runners. Its dark red berries are edible but sour. A smaller, hardier variety (var. minus) is the lingonberry sold commercially.",
      source: "osu",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The Cree of Eeyou Istchee in Canada use lingonberry as a diabetes remedy. In lab tests, berry extracts blocked the formation of sugar-damaged proteins, which build up with high blood sugar.\n\nTechnical detail: inhibition of advanced glycation endproducts (AGEs); active compounds included catechin, quercetin-3-O-galactoside and cyanidin-3-O-glucoside.",
      source: "beaulieu",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 150 Finnish women with a recent bladder infection, drinking cranberry-lingonberry juice daily for 6 months cut repeat infections: 16% had one, compared with 36% of women who drank nothing. The juice was a mix, so the effect of lingonberry alone isn't known.\n\nTechnical detail: open randomized trial; 50 mL of juice concentrate a day; absolute risk reduction 20%.",
      source: "kontiokari",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 20 healthy women, eating sugar with lingonberry purée or nectar gave a gentler blood sugar and insulin response than sugar alone, and prevented the dip in blood sugar that came later.",
      source: "torronen",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 99 healthy women, a daily drink containing lingonberry and amla fruit extracts for 12 weeks improved skin elasticity, thickness, moisture and wrinkles compared with a placebo. The trial was run by a cosmetics company, and the drink contained two fruits.",
      source: "uchiyama",
    },
  ],
  safety: [
    {
      category: "DRUG_INTERACTION",
      description:
        "In 11 healthy volunteers, lingonberry powder taken three times a day for 9 days didn't change how the body processed any of seven test medicines. Unlike grapefruit juice, it's unlikely to cause the common type of food-drug interaction.\n\nTechnical detail: no effect on CYP1A2, 2B6, 2C8, 2C9, 2C19, 2D6 or 3A4, or on OATP1B1/1B3.",
      source: "aurinsalo",
    },
    {
      category: "ALLERGY",
      description:
        "A case of allergy to lingonberry has been reported, confirmed by skin and blood tests. The authors suggested earlier use of lingonberry products may have caused the sensitivity.",
      source: "matheu",
    },
  ],
  symptoms: [
    {
      slug: "urinary-tract-infections",
      notes: "Cranberry-lingonberry juice cut repeat bladder infections in women in one trial.",
    },
    { slug: "high-blood-sugar", notes: "Lingonberries eaten with sugar softened the blood sugar spike; the Cree use it for diabetes." },
    { slug: "sore-throat", notes: "The Upper Tanana gargled lingonberry juice for sore throats." },
    { slug: "cough", notes: "The Upper Tanana used the berries or juice for coughs and colds." },
    { slug: "scars-and-skin-aging", notes: "A lingonberry and amla drink improved skin elasticity and wrinkles in one company-run trial." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Eaten raw, frozen, or cooked into jams, sauces and puddings.",
      source: "naeb",
    },
    {
      slug: "powder",
      notes: "Lingonberry powder was used in the drug-interaction study.",
      source: "aurinsalo",
    },
  ],
});
