import { run } from "./lib/populate-herb";

// Lamb's Quarters (Chenopodium album), from the Native American Ethnobotany
// Database, the NC State Extension Plant Toolbox, the Royal Horticultural
// Society, the Burke Herbarium, a review of the plant as food (Singh et al.
// 2023), a study of oxalate in the leaves (Savage & Vanhanen 2018), a case of
// kidney injury (Demiray et al. 2024), a review of its pollen allergy
// (Villalba et al. 2014) and a rat liver study (Hussain et al. 2022).

run({
  name: "Lamb's Quarters",
  profile: {
    family: "Amaranthaceae",
    genus: "Chenopodium",
    species: "album",
    nativeRange: "Europe and Asia; possibly also parts of North America",
    partsUsed: "The young leaves and shoots, and the seeds",
  },
  sources: {
    naeb: {
      title: "Chenopodium album (lambsquarters), Native American Ethnobotany Database",
      author: "Moerman DE",
      organization: "Botanical Research Institute of Texas",
      url: "http://naeb.brit.org/uses/search/?string=Chenopodium+album",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    ncsu: {
      title: "Chenopodium album",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/chenopodium-album/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    rhs: {
      title: "Chenopodium album (white goosefoot)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/105499/chenopodium-album/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Chenopodium album, Burke Herbarium Image Collection",
      author: "Knoke D, Giblin D",
      organization: "Burke Museum Herbarium, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Chenopodium%20album",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    singh: {
      title: "A Compiled Update on Nutrition, Phytochemicals, Processing Effects, Analytical Testing and Health Effects of Chenopodium album: A Non-Conventional Edible Plant (NCEP)",
      author: "Singh S, Singh A, Hallan SS, Brangule A, et al.",
      journal: "Molecules",
      publicationDate: "2023-06-21",
      doi: "10.3390/molecules28134902",
      pmid: "37446567",
      url: "https://doi.org/10.3390/molecules28134902",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    savage: {
      title: "Oxalate Contents of Raw, Boiled, Wok-Fried and Pesto and Juice Made from Fat Hen (Chenopodium album) Leaves",
      author: "Savage G, Vanhanen L",
      journal: "Foods",
      publicationDate: "2018-12-21",
      doi: "10.3390/foods8010002",
      pmid: "30577599",
      url: "https://doi.org/10.3390/foods8010002",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    demiray: {
      title: "A case of acute tubulointerstitial nephritis following the use of chenopodium album L.",
      author: "Demiray A, Yılmaz T, Demiray S, Akgün H, et al.",
      journal: "International Journal of Emergency Medicine",
      publicationDate: "2024-12-18",
      doi: "10.1186/s12245-024-00790-3",
      pmid: "39695924",
      url: "https://doi.org/10.1186/s12245-024-00790-3",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    villalba: {
      title: "Amaranthaceae pollens: review of an emerging allergy in the mediterranean area",
      author: "Villalba M, Barderas R, Mas S, Colás C, et al.",
      journal: "Journal of Investigational Allergology and Clinical Immunology",
      publicationDate: "2014-01-01",
      pmid: "25668889",
      url: "https://pubmed.ncbi.nlm.nih.gov/25668889/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hussain: {
      title: "Chenopodium album extract ameliorates carbon tetrachloride induced hepatotoxicity in rat model",
      author: "Hussain S, Asrar M, Rasul A, Sultana S, et al.",
      journal: "Saudi Journal of Biological Sciences",
      publicationDate: "2022-05-01",
      doi: "10.1016/j.sjbs.2022.02.014",
      pmid: "35844414",
      url: "https://doi.org/10.1016/j.sjbs.2022.02.014",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Lambsquarters", type: "COMMON_NAME" },
    { name: "Fat Hen", type: "COMMON_NAME" },
    { name: "White Goosefoot", type: "COMMON_NAME" },
    { name: "Pigweed", type: "COMMON_NAME" },
    { name: "Bathua", type: "REGIONAL_NAME" },
  ],
  constituents: [
    { name: "Saponins", slug: "saponins", type: "saponin" },
    { name: "Oxalic Acid", slug: "oxalic-acid", type: "organic acid" },
    { name: "Ascaridole", slug: "ascaridole", type: "monoterpene peroxide" },
  ],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes: "Eaten as cooked greens and ground seed by many peoples, and used by the Iroquois for diarrhea and burns.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Many Native American peoples ate lamb's quarters. The Apache, Cherokee, Dakota, Lakota, Ojibwa, Miwok and others cooked the young plants as greens. The Hopi ground the seeds into mush, and the Navajo dried the seeds and used them like corn.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The Iroquois drank a cold infusion of the whole plant for diarrhea and used a mixture containing it as a salve on burns. The Carrier drank a decoction to improve the blood, and the Meskwaki used a root infusion for urethral itching.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Lamb's quarters is a fast-growing summer annual up to about 6 feet tall, with gray-green, mealy leaves. It is one of the first weeds to appear on newly disturbed soil and makes huge amounts of seed. The young leaves and shoots are edible, and Native Americans made flour from the dried seeds.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary: "Lamb's quarters spreads rapidly and is generally considered a weed. Its seed stays alive in the soil for many years.",
      source: "rhs",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Washington state and across North America, lamb's quarters grows in fields, roadsides and waste ground. It was introduced from Europe, though some Midwest populations may be native.",
      source: "burke",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Also called bathua, lamb's quarters is rich in nutrients, including vitamins, minerals and plant compounds. Despite its long history as food, it is eaten much less than it used to be.",
      source: "singh",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats given a chemical that damages the liver, a lamb's quarters extract lowered blood markers of liver damage over 28 days. This hasn't been tested in people.\n\nTechnical detail: methanolic whole-plant extract, 100–300 mg/kg; CCl4 model; silymarin as positive control.",
      source: "hussain",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Lamb's quarters is mildly poisonous in large amounts. Eating a lot may cause stomach upset and disturb the nervous system. The leaves, seeds and stems contain saponins and oxalic acid. Older parts are mildly toxic raw, so cook, steam or freeze the greens first.",
      source: "ncsu",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "The leaves are high in oxalate. Boiling cut the oxalate by nearly 40%, and wok-frying removed less. Making pesto or juice from cooked leaves lowered it further.\n\nTechnical detail: total oxalate 1,112 mg/100 g dry matter raw, 683 boiled, 884 wok-fried.",
      source: "savage",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "A 68-year-old woman developed nausea, vomiting, flank pain and kidney injury after using lamb's quarters. A biopsy showed kidney inflammation (tubulointerstitial nephritis). She recovered with steroids and dialysis.",
      source: "demiray",
    },
    {
      category: "ALLERGY",
      description:
        "Pollen from lamb's quarters and related weeds in the same family is a major cause of hay fever in southern Europe, the western United States and desert areas of the Middle East.",
      source: "villalba",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "Mildly poisonous raw and in large amounts because of saponins and oxalic acid." },
    { slug: "hay-fever", notes: "Its pollen is a common cause of seasonal allergy." },
    { slug: "diarrhea", notes: "The Iroquois drank a cold infusion for diarrhea; not tested in trials." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Young leaves and shoots are cooked as greens, and seeds were ground into flour or mush.", source: "naeb" },
  ],
});
