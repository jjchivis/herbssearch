import { run } from "./lib/populate-herb";

// Jerusalem artichoke (Helianthus tuberosus), from the Native American
// Ethnobotany Database, the NC State Extension Plant Toolbox, the Burke
// Herbarium, a gut bacteria trial
// (Kleessen et al. 2007), a blood sugar study in older adults (Kim et al.
// 2020), a pilot study in intensive care (Chittawatanarat et al. 2020) and a
// type 2 diabetes trial of a combined supplement (Teparak et al. 2025).

run({
  name: "Jerusalem Artichoke",
  profile: {
    family: "Asteraceae",
    genus: "Helianthus",
    species: "tuberosus",
    nativeRange: "Central and eastern North America",
    partsUsed: "The tubers",
  },
  sources: {
    naeb: {
      title: "Helianthus tuberosus (Jerusalem artichoke), Native American Ethnobotany Database",
      author: "Moerman DE",
      organization: "Botanical Research Institute of Texas",
      url: "http://naeb.brit.org/uses/search/?string=Helianthus+tuberosus",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    ncsu: {
      title: "Helianthus tuberosus (Earth Apple, Jerusalem Artichoke, Sunchoke, Sunroot)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/helianthus-tuberosus/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Helianthus tuberosus",
      author: "Knoke D, Giblin D",
      organization: "Burke Herbarium Image Collection, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Helianthus%20tuberosus",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    kleessen: {
      title: "Jerusalem artichoke and chicory inulin in bakery products affect faecal microbiota of healthy volunteers",
      author: "Kleessen B, Schwarz S, Boehm A, Fuhrmann H, et al.",
      journal: "British Journal of Nutrition",
      publicationDate: "2007-09-01",
      doi: "10.1017/S0007114507730751",
      pmid: "17445348",
      url: "https://doi.org/10.1017/S0007114507730751",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kim: {
      title: "Ingestion of Helianthus tuberosus at Breakfast Rather Than at Dinner Is More Effective for Suppressing Glucose Levels and Improving the Intestinal Microbiota in Older Adults",
      author: "Kim HK, Chijiki H, Nanba T, Ozaki M, et al.",
      journal: "Nutrients",
      publicationDate: "2020-10-03",
      doi: "10.3390/nu12103035",
      pmid: "33022987",
      url: "https://doi.org/10.3390/nu12103035",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chittawatanarat: {
      title: "Jerusalem Artichoke Powder Mixed in Enteral Feeding for Patients Who have Diarrhea in Surgical Intensive Care Unit: A Method of Preparation and a Pilot Study",
      author: "Chittawatanarat K, Surawang S, Simapaisan P, Judprasong K",
      journal: "Indian Journal of Critical Care Medicine",
      publicationDate: "2020-11-01",
      doi: "10.5005/jp-journals-10071-23575",
      pmid: "33384510",
      url: "https://doi.org/10.5005/jp-journals-10071-23575",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    teparak: {
      title: "Diabetes Therapeutics of Prebiotic Soluble Dietary Fibre and Antioxidant Anthocyanin Supplement in Patients with Type 2 Diabetes: Randomised Placebo-Controlled Clinical Trial",
      author: "Teparak C, Uriyapongson J, Phoemsapthawee J, Tunkamnerdthai O, et al.",
      journal: "Nutrients",
      publicationDate: "2025-03-21",
      doi: "10.3390/nu17071098",
      pmid: "40218856",
      url: "https://doi.org/10.3390/nu17071098",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Sunchoke", type: "COMMON_NAME" },
    { name: "Sunroot", type: "COMMON_NAME" },
    { name: "Earth Apple", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Inulin", slug: "inulin", type: "prebiotic fiber" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "Many peoples, including the Cherokee, Chippewa, Iroquois, Lakota, Omaha and Pawnee, ate the tubers raw, boiled, roasted or fried, and some relied on them during famines.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Native Americans across much of North America ate the tubers raw, boiled, roasted or fried. The Huron and Lakota relied on them during famines. The Dakota said eating too many caused gas.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Native Americans were the first to grow it, and it was taken to Europe in the 1600s. The tubers are crisp like water chestnuts with a nutty flavor, and store their energy as inulin (a fiber) rather than starch.",
      source: "ncsu",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 45 healthy volunteers, snack bars with Jerusalem artichoke inulin for 3 weeks raised levels of helpful bifidobacteria in the gut and slightly increased how often people had a bowel movement.\n\nTechnical detail: double-blind, placebo-controlled; 7.7 g fructan a day, then two bars a day; bifidobacteria rose by 1.2 log10 in 21 days.",
      source: "kleessen",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 37 healthy older adults in Japan, 5 g of Jerusalem artichoke powder a day for a week lowered blood sugar levels across the day, measured by a continuous monitor. Taking it before breakfast worked better than before dinner.",
      source: "kim",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small pilot study of 11 intensive care patients with diarrhea on tube feeding, adding Jerusalem artichoke powder to the feed improved diarrhea in 7 of them within 5 days. There was no comparison group.",
      source: "chittawatanarat",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 60 people with type 2 diabetes, a capsule of fiber from rice bran and Jerusalem artichoke plus an antioxidant from purple rice lowered fasting blood sugar, HbA1c and LDL cholesterol over 60 days compared with a placebo. The effect of Jerusalem artichoke alone isn't known.",
      source: "teparak",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Jerusalem artichoke inulin caused mild, and sometimes moderate, gas in a few people compared with a placebo, and slightly changed stool consistency at the higher dose.",
      source: "kleessen",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In the intensive care pilot study, three tube-fed patients had food building up in the stomach. There were no other complications.\n\nTechnical detail: gastric residual volume over 200 mL.",
      source: "chittawatanarat",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "It can become a weed in gardens. It spreads by underground stems and seed, and any small piece left in the soil can sprout a new plant.",
      source: "ncsu",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Outside its native range it escapes from gardens. In Washington State it grows on roadsides, fields, ditches and waste ground.",
      source: "burke",
    },
  ],
  symptoms: [
    { slug: "high-blood-sugar", notes: "Jerusalem artichoke powder lowered daily blood sugar in older adults in a short study." },
    { slug: "constipation", notes: "Its inulin slightly increased how often people had a bowel movement." },
    { slug: "diarrhea", notes: "Added to tube feeds, it improved diarrhea in a small uncontrolled pilot study." },
    { slug: "bloating", notes: "Its inulin can cause gas, especially in large amounts." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "The tubers are eaten raw or cooked.",
      source: "ncsu",
    },
    {
      slug: "powder",
      notes: "Dried tuber powder (about 5 g a day) was used in studies.",
      source: "kim",
    },
  ],
});
