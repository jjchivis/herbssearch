import { run } from "./lib/populate-herb";

// Chaparral (Larrea tridentata), from Memorial Sloan Kettering's About Herbs
// page (2023), a review of 18 adverse event reports to the FDA (Sheikh et al.
// 1997), liver injury case reports (Batchelor et al. 1995; Gordon et al. 1995),
// a review of its compounds and pharmacology (Morales-Ubaldo et al. 2022), a
// phase II trial of its compound NDGA in prostate cancer (Friedlander et al.
// 2012) and the Native American Ethnobotany Database.

run({
  name: "Chaparral",
  profile: {
    family: "Zygophyllaceae",
    genus: "Larrea",
    species: "tridentata",
    nativeRange: "Deserts of the southwestern United States and Mexico",
    partsUsed: "The leaves",
  },
  sources: {
    mskcc: {
      title: "Chaparral",
      organization: "Memorial Sloan Kettering Cancer Center, About Herbs",
      publicationDate: "2023-09-26",
      url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/chaparral",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    sheikh: {
      title: "Chaparral-associated hepatotoxicity",
      author: "Sheikh NM, Philen RM, Love LA",
      journal: "Archives of Internal Medicine",
      publicationDate: "1997-04-28",
      pmid: "9129552",
      url: "https://pubmed.ncbi.nlm.nih.gov/9129552/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    batchelor: {
      title: "Chaparral-induced hepatic injury",
      author: "Batchelor WB, Heathcote J, Wanless IR",
      journal: "The American Journal of Gastroenterology",
      publicationDate: "1995-05-01",
      pmid: "7733101",
      url: "https://pubmed.ncbi.nlm.nih.gov/7733101/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gordon: {
      title: "Chaparral ingestion. The broadening spectrum of liver injury caused by herbal medications",
      author: "Gordon DW, Rosenthal G, Hart J, Sirota R, et al.",
      journal: "JAMA",
      publicationDate: "1995-02-08",
      doi: "10.1001/jama.273.6.489",
      pmid: "7837368",
      url: "https://doi.org/10.1001/jama.273.6.489",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    morales: {
      title: "Phytochemical Compounds and Pharmacological Properties of Larrea tridentata",
      author: "Morales-Ubaldo AL, Rivero-Perez N, Valladares-Carranza B, Madariaga-Navarrete A, et al.",
      journal: "Molecules",
      publicationDate: "2022-08-24",
      doi: "10.3390/molecules27175393",
      pmid: "36080156",
      url: "https://doi.org/10.3390/molecules27175393",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    friedlander: {
      title: "A phase II study of insulin-like growth factor receptor inhibition with nordihydroguaiaretic acid in men with non-metastatic hormone-sensitive prostate cancer",
      author: "Friedlander TW, Weinberg VK, Huang Y, Mi JT, et al.",
      journal: "Oncology Reports",
      publicationDate: "2012-01-01",
      doi: "10.3892/or.2011.1487",
      pmid: "21971890",
      url: "https://doi.org/10.3892/or.2011.1487",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Native American Ethnobotany Database: Larrea tridentata",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Larrea+tridentata",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
  },
  synonyms: [
    { name: "Creosote Bush", type: "COMMON_NAME" },
    { name: "Greasewood", type: "COMMON_NAME" },
    { name: "Gobernadora", type: "REGIONAL_NAME", region: "Mexico" },
    { name: "Hediondilla", type: "REGIONAL_NAME", region: "Mexico" },
  ],
  constituents: [{ name: "Nordihydroguaiaretic Acid (NDGA)", slug: "nordihydroguaiaretic-acid", type: "lignan" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "The Cahuilla took a leaf tea for bowel complaints and tuberculosis. The Hualapai took or steamed the leaves for colds, congestion and asthma. The Diegueño and Kawaiisu bathed aching limbs, bones and sprains in a leaf decoction.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Chaparral is a desert shrub with a long history of medicinal use. Native Americans used it for skin sores, inflammation, rheumatism, diabetes, tuberculosis, colds, sexually transmitted infections and cancer. The tea was used for kidney and gallbladder stones. It is promoted today for arthritis, colds, cancer and menstrual cramps, but it hasn't been shown to treat any condition.",
      source: "mskcc",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Native American uses include:\n- a leaf tea for bowel complaints and tuberculosis (Cahuilla)\n- leaves taken as tea or steamed for colds, congestion and asthma (Hualapai)\n- a leaf tea as a skin cleanser (Hualapai)\n- a leaf decoction as a bath or wash for rheumatism, aching bones, sore limbs and sprains (Diegueño, Kawaiisu)\n- heated leaves placed on aching limbs (Kawaiisu)",
      source: "naeb",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, chaparral and its compounds acted as antioxidants. They also showed effects against tumors, bacteria, viruses, fungi, worms and other parasites. The same review notes that some of its compounds may damage the liver and kidneys.",
      source: "morales",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Chaparral's main active compound is NDGA. In lab tests, NDGA slowed the growth of some breast cancer, prostate cancer and leukemia cells. In animals, it protected the brain and kidneys from some kinds of damage. These effects haven't been shown in people.",
      source: "mskcc",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Human studies are very limited. A 1970 trial found that chaparral didn't work as a cancer treatment.",
      source: "mskcc",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small trial, men with prostate cancer took 2,000 mg a day of NDGA, chaparral's main compound. It didn't significantly lower PSA, a blood marker of prostate cancer, and the trial was stopped early. One man had raised liver enzymes. This was NDGA alone, not chaparral itself.\n\nTechnical detail: phase II, non-metastatic hormone-sensitive prostate cancer; 28-day cycles; stopped after interim analysis of the first 12 patients; median PSA doubling time lengthened by 1.4 months; grade 3 events included nausea/vomiting, fainting from dehydration, raised liver tests (1 patient) and cognitive disturbance (1 patient).",
      source: "friedlander",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Chaparral can cause serious liver damage. Of 18 illnesses linked to chaparral and reported to the US FDA from 1992 to 1994, 13 involved the liver. Jaundice (yellow skin and eyes) began 3 to 52 weeks after people started taking it. Most recovered 1 to 17 weeks after stopping, but 4 developed liver scarring (cirrhosis) and 2 needed liver transplants.\n\nTechnical detail: predominantly toxic or drug-induced cholestatic hepatitis; 2 cases of acute fulminant liver failure.",
      source: "sheikh",
    },
    {
      category: "TOXICITY",
      description:
        "A 60-year-old woman who took chaparral for 10 months developed severe hepatitis with no other cause. Her liver failed and she needed a liver transplant.",
      source: "gordon",
    },
    {
      category: "TOXICITY",
      description:
        "Two people developed hepatitis 2 to 3 months after starting daily chaparral leaf, and both recovered after stopping. In one, the hepatitis came back when he took chaparral again, which strongly suggests chaparral caused it.",
      source: "batchelor",
    },
    {
      category: "TOXICITY",
      description:
        "Some people who regularly drank chaparral tea developed kidney cysts, kidney cancer and liver damage. Some liver cases needed a transplant. Memorial Sloan Kettering doesn't recommend chaparral products. The US FDA removed NDGA, chaparral's main compound, from its list of food substances \"generally recognized as safe.\"",
      source: "mskcc",
    },
  ],
  symptoms: [
    { slug: "liver-safety-warnings", notes: "Linked to severe liver damage, including liver failure needing a transplant." },
    { slug: "poisonous-plants", notes: "Has caused liver failure; tea drinkers have also developed kidney cysts and kidney cancer." },
    { slug: "colds-and-congestion", notes: "The Hualapai took or steamed the leaves for colds and congestion. Not shown to work." },
    { slug: "joint-discomfort", notes: "Leaf baths were a Native American remedy for rheumatism and aching bones. Not shown to work." },
    { slug: "cancer-research", notes: "A 1970 trial found chaparral ineffective against cancer; its compound NDGA didn't lower PSA in a prostate cancer trial." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "A leaf tea was taken for bowel complaints, tuberculosis and colds.", source: "naeb" },
    { slug: "decoction", notes: "A leaf decoction was used as a bath for rheumatism, aching bones and sprains.", source: "naeb" },
    { slug: "poultice", notes: "Heated leaves were placed on aching limbs.", source: "naeb" },
  ],
});
