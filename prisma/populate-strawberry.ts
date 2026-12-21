import { run } from "./lib/populate-herb";

// Strawberry (Fragaria × ananassa, with notes on the wild Fragaria
// virginiana), from a meta-analysis of trials (Hadi et al. 2019), three trials
// of freeze-dried strawberry powder (Schell et al. 2017; Huang et al. 2021;
// Delaney et al. 2025), the Native American Ethnobotany Database, and the
// NC State Extension and Burke Herbarium plant profiles.

run({
  name: "Strawberry",
  profile: {
    family: "Rosaceae",
    genus: "Fragaria",
    species: "× ananassa",
    nativeRange: "Garden strawberry arose in Europe from a cross of North and South American species",
    partsUsed: "The fruit; wild strawberry root and leaves in traditional use",
  },
  sources: {
    hadi: {
      title: "Effects of strawberry supplementation on cardiovascular risk factors: a comprehensive systematic review and meta-analysis of randomized controlled trials",
      author: "Hadi A, Askarpour M, Miraghajani M, Symonds ME, et al.",
      journal: "Food & Function",
      publicationDate: "2019-11-01",
      doi: "10.1039/c9fo01684h",
      pmid: "31637390",
      url: "https://doi.org/10.1039/c9fo01684h",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    schell: {
      title: "Strawberries Improve Pain and Inflammation in Obese Adults with Radiographic Evidence of Knee Osteoarthritis",
      author: "Schell J, Scofield RH, Barrett JR, Kurien BT, et al.",
      journal: "Nutrients",
      publicationDate: "2017-08-28",
      doi: "10.3390/nu9090949",
      pmid: "28846633",
      url: "https://doi.org/10.3390/nu9090949",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    huang: {
      title: "Strawberry Consumption, Cardiometabolic Risk Factors, and Vascular Function: A Randomized Controlled Trial in Adults with Moderate Hypercholesterolemia",
      author: "Huang L, Xiao D, Zhang X, Sandhu AK, et al.",
      journal: "The Journal of Nutrition",
      publicationDate: "2021-06-01",
      doi: "10.1093/jn/nxab034",
      pmid: "33758944",
      url: "https://doi.org/10.1093/jn/nxab034",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    delaney: {
      title: "Strawberries modestly improve cognition and cardiovascular health in older adults",
      author: "Delaney K, Tsang M, Kern M, Rayo VU, et al.",
      journal: "Nutrition, Metabolism and Cardiovascular Diseases",
      publicationDate: "2025-08-01",
      doi: "10.1016/j.numecd.2025.104018",
      pmid: "40199714",
      url: "https://doi.org/10.1016/j.numecd.2025.104018",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Native American Ethnobotany Database: Fragaria virginiana",
      author: "Moerman DE",
      organization: "Botanical Research Institute of Texas",
      url: "http://naeb.brit.org/uses/search/?string=Fragaria+virginiana",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    ncsu: {
      title: "Fragaria x ananassa (Strawberries, Strawberry)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/fragaria-x-ananassa/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    ncsuWild: {
      title: "Fragaria virginiana (Scarlet Strawberry, Wild Strawberry)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/fragaria-virginiana/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Fragaria virginiana",
      author: "Giblin D",
      organization: "Burke Herbarium Image Collection, Burke Museum, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Fragaria%20virginiana",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Garden Strawberry", type: "COMMON_NAME" },
    { name: "Wild Strawberry", type: "COMMON_NAME" },
    { name: "Virginia Strawberry", type: "COMMON_NAME" },
  ],
  constituents: [],
  traditions: [
    { slug: "native-american-ethnobotany", notes: "Wild strawberry fruit was widely eaten, and root and plant infusions were used for diarrhea, stomachache and bladder problems." },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "The garden strawberry began in Europe as an accidental cross between a North American species and one from Chile. The fruit is eaten raw or cooked, and the flower petals are edible too.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The wild strawberry is native to North America from Newfoundland and Alberta south to Georgia and Oklahoma. It spreads by runners and has small, sweet-tart red fruit.",
      source: "ncsuWild",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In the West, wild strawberry grows from Alaska to California and east to the Atlantic, in open woods and gravelly meadows. Bees, flies, butterflies, beetles and wasps pollinate it.",
      source: "burke",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Many Native American peoples ate wild strawberries fresh, dried, in preserves and in bread. The Cherokee took an infusion for dysentery and bladder disease, and held the fruit in the mouth to remove tartar from teeth. The Blackfoot used a root decoction for diarrhea, the Ojibwa a root infusion for babies' stomachaches, and the Micmac parts of the plant for irregular periods.",
      source: "naeb",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 14 trials found that strawberries modestly lowered total cholesterol, oxidized LDL, an inflammation marker (CRP) and diastolic blood pressure. They also slightly raised fasting blood sugar, and had no effect on other heart risk factors.\n\nTechnical detail: total cholesterol −6.5 mg/dL; diastolic BP −2.2 mmHg; CRP −0.47 mg/L; fasting glucose +2.1 mg/dL.",
      source: "hadi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 34 adults with high cholesterol, 4 weeks of strawberry powder drinks didn't lower LDL cholesterol, blood pressure or blood sugar. Blood vessel function improved 1 hour after a single strawberry drink.",
      source: "huang",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 35 healthy older adults, strawberry powder equal to about 2 cups of fresh strawberries a day for 8 weeks improved processing speed and slightly lowered systolic blood pressure. Memory improved during the placebo phase instead. The authors reported no conflicts of interest.",
      source: "delaney",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 17 adults with obesity and knee osteoarthritis, a daily strawberry drink for 12 weeks reduced knee pain and some inflammation markers compared with a control drink. The strawberry and control powders were supplied by the California Strawberry Commission.",
      source: "schell",
    },
  ],
  safety: [
    {
      category: "DOSAGE",
      description:
        "In a review of trials, strawberry supplementation slightly raised fasting blood sugar.",
      source: "hadi",
    },
    {
      category: "TOXICITY",
      description: "NC State lists strawberry as non-toxic to cats, dogs and horses.",
      source: "ncsu",
    },
  ],
  symptoms: [
    { slug: "high-cholesterol", notes: "A review of trials found a small drop in total cholesterol; a later trial found no change in LDL." },
    { slug: "joint-discomfort", notes: "One small trial found less knee pain in people with osteoarthritis." },
    { slug: "diarrhea", notes: "Wild strawberry root was a traditional Native American remedy for diarrhea and dysentery." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "The fruit is eaten raw or cooked; the flower petals are edible.",
      source: "ncsu",
    },
    {
      slug: "powder",
      notes: "Trials used freeze-dried strawberry powder mixed into drinks.",
      source: "huang",
    },
  ],
});
