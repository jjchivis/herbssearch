import { run } from "./lib/populate-herb";

// Broadleaf plantain (Plantago major), from the Native American Ethnobotany
// Database, the NC State Extension Plant Toolbox, the Burke Herbarium and the
// RHS, a cough trial (Naderi et al. 2024), a pressure ulcer trial (Ghiasian et
// al. 2021), a diabetic kidney disease trial of the seeds (Haider et al. 2024)
// and a systematic review of animal wound studies (Cardoso et al. 2021). A
// different species from English plantain (Plantago lanceolata), which has its
// own page.

run({
  name: "Broadleaf Plantain",
  profile: {
    family: "Plantaginaceae",
    genus: "Plantago",
    species: "major",
    nativeRange: "Europe and Central Asia",
    partsUsed: "The leaves and seeds",
  },
  sources: {
    naeb: {
      title: "Plantago major (common plantain), Native American Ethnobotany Database",
      author: "Moerman DE",
      organization: "Botanical Research Institute of Texas",
      url: "http://naeb.brit.org/uses/search/?string=Plantago+major",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    ncsu: {
      title: "Plantago major (Broad-leaved plantain, Cart Track Plant, Cuckoo's bread, Doorweed)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/plantago-major/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Plantago major",
      author: "Giblin D",
      organization: "Burke Herbarium Image Collection, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Plantago%20major",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    naderi: {
      title: "Effect of Plantago major on cough severity in acute bronchitis: A double-blind randomized clinical trial",
      author: "Naderi A, Mozaffarpur SA, Shirafkan H, Bayani M, et al.",
      journal: "Caspian Journal of Internal Medicine",
      publicationDate: "2024-09-07",
      doi: "10.22088/cjim.15.4.651",
      pmid: "39359439",
      url: "https://doi.org/10.22088/cjim.15.4.651",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ghiasian: {
      title: "Clinical and phytochemical studies of Plantago major in pressure ulcer treatment: A randomized controlled trial",
      author: "Ghiasian M, Niroomandi Z, Dastan D, Poorolajal J, et al.",
      journal: "Complementary Therapies in Clinical Practice",
      publicationDate: "2021-05-01",
      doi: "10.1016/j.ctcp.2021.101325",
      pmid: "33548748",
      url: "https://doi.org/10.1016/j.ctcp.2021.101325",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    haider: {
      title: "Efficacy and safety of Plantago major seeds in patients with diabetic nephropathy: A randomized open-labeled controlled clinical trial",
      author: "Haider R, Asghari M, Aliasl F, Aghaali M, et al.",
      journal: "Explore",
      publicationDate: "2024-11-01",
      doi: "10.1016/j.explore.2024.05.003",
      pmid: "38797623",
      url: "https://doi.org/10.1016/j.explore.2024.05.003",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    cardoso: {
      title: "The Effect of Plantago major on Wound Healing in Preclinical Studies: A Systematic Review",
      author: "Cardoso FCI, Breder JC, Apolinário PP, Oliveia HC, et al.",
      journal: "Wound Management & Prevention",
      publicationDate: "2021-01-01",
      pmid: "33448940",
      url: "https://pubmed.ncbi.nlm.nih.gov/33448940/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Common Plantain", type: "COMMON_NAME" },
    { name: "Great Plantain", type: "COMMON_NAME" },
    { name: "Broad-leaved Plantain", type: "COMMON_NAME" },
    { name: "Doorweed", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Quercetin", slug: "quercetin", type: "flavonoid" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "Many peoples, including the Cherokee, Chippewa, Algonquin and Iroquois, put the leaves on burns, wounds, sores, stings and snakebites. Others drank it for coughs, stomach trouble and constipation, and ate the young leaves as greens.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Native Americans widely used the leaves as a poultice: on burns (Cherokee, Algonquin, Meskwaki), on wounds, sores and bruises (Algonquin, Delaware, Iroquois), to draw pus from cuts (Hesquiat), and on snakebites and stings (Cherokee, Chippewa).",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "It was also taken by mouth: the Carrier drank a decoction for coughs, stomach problems and constipation, and the Cherokee used it for diarrhea and bowel complaints. The Cherokee and Acoma ate the young leaves as greens.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "It used to be a highly valued medicinal herb. The leaves were used for bites, stings, cuts, sore feet and problems of the eyes, tongue and mouth. It's also a nutritious wild green, high in calcium and vitamins A, C and K.",
      source: "ncsu",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A review of animal studies of plantain on skin wounds found only 4 suitable studies, all at high risk of bias. It concluded there's no good evidence yet that plantain helps wounds heal.",
      source: "cardoso",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 80 adults with acute bronchitis in Iran, plantain syrup for 10 days eased cough, phlegm and chest pain and improved quality of life compared with a placebo.\n\nTechnical detail: double-blind randomized trial, 30 mL a day; Bronchitis Severity Scale score was lower than placebo (P=0.001).",
      source: "naderi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 130 patients with early (stage 1) pressure sores, a plantain cream for 14 days resolved the skin damage better than the control treatment.\n\nTechnical detail: triple-blind randomized trial; the cream was standardized to its quercetin content.",
      source: "ghiasian",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 60 people with diabetic kidney disease taking losartan, adding plantain seed powder for 60 days lowered protein in the urine and improved quality of life compared with losartan alone. Blood sugar and kidney blood tests didn't change. The trial was small and not blinded.\n\nTechnical detail: 10 g twice a day, mixed with sweet almond; 24-hour urine protein fell from 165 to 136 mg.",
      source: "haider",
    },
  ],
  safety: [
    {
      category: "DOSAGE",
      description: "Eating large amounts can cause a drop in blood pressure.",
      source: "ncsu",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "No significant side effects were reported with plantain syrup in the bronchitis trial.",
      source: "naderi",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "No side effects were found with the plantain cream in the pressure sore trial.",
      source: "ghiasian",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "It's a common lawn weed that survives mowing because its leaves lie close to the ground. One plant can make up to 20,000 seeds.",
      source: "ncsu",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "In North America it was introduced from Europe and grows on roadsides, in fields and in other disturbed open ground.",
      source: "burke",
    },
  ],
  symptoms: [
    { slug: "cough", notes: "Plantain syrup eased cough in acute bronchitis in one trial; also a Native American cough remedy." },
    { slug: "wounds-and-burns", notes: "A traditional poultice for burns and wounds; a plantain cream helped early pressure sores in one trial." },
    { slug: "skin-irritation", notes: "Used traditionally on insect stings, bites and blisters." },
    { slug: "constipation", notes: "The Carrier and Costanoan used it as a laxative." },
    { slug: "diarrhea", notes: "The Cherokee used a root infusion for dysentery and babies' loose bowels." },
  ],
  preparations: [
    {
      slug: "poultice",
      notes: "Fresh, wilted or scalded leaves were laid on burns, wounds and stings.",
      source: "naeb",
    },
    {
      slug: "syrup",
      notes: "A plantain syrup (30 mL a day) was used in the bronchitis trial.",
      source: "naderi",
    },
    {
      slug: "salve",
      notes: "A topical plantain cream was used in the pressure sore trial.",
      source: "ghiasian",
    },
    {
      slug: "culinary-preparation",
      notes: "Young leaves can be eaten raw, older leaves boiled in stews, and the seeds are edible.",
      source: "ncsu",
    },
  ],
});
