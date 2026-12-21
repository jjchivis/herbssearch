import { run } from "./lib/populate-herb";

// Water hemlock (Cicuta maculata and the western C. douglasii), from a review
// of water hemlock poisoning (Schep et al. 2009), case reports (Starreveld &
// Hope 1975; Arsenova et al. 2022), USDA Poisonous Plant Research Laboratory
// studies in cattle and goats (Panter et al. 2011; Welch et al. 2020; Green et
// al. 2022), the Native American Ethnobotany Database, and the NC State
// Extension and Burke Herbarium plant profiles. Not to be confused with poison
// hemlock (Conium maculatum), a different plant.

run({
  name: "Water Hemlock",
  profile: {
    family: "Apiaceae",
    genus: "Cicuta",
    species: "maculata",
    nativeRange: "North America, from Alaska to California and east to the Atlantic coast",
    partsUsed: "None safe to use; all parts are poisonous, especially the roots",
  },
  sources: {
    schep: {
      title: "Poisoning due to water hemlock",
      author: "Schep LJ, Slaughter RJ, Becket G, Beasley DM",
      journal: "Clinical Toxicology",
      publicationDate: "2009-04-01",
      doi: "10.1080/15563650902904332",
      pmid: "19514873",
      url: "https://doi.org/10.1080/15563650902904332",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    starreveld: {
      title: "Cicutoxin poisoning (water hemlock)",
      author: "Starreveld E, Hope E",
      journal: "Neurology",
      publicationDate: "1975-08-01",
      doi: "10.1212/wnl.25.8.730",
      pmid: "1171406",
      url: "https://doi.org/10.1212/wnl.25.8.730",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    arsenova: {
      title: "Beware of Neurotoxins in Common Plants: Water Hemlock Poisoning Presenting as Convulsive Status Epilepticus",
      author: "Arsenova R, Prager C, Becker LL, Scholtis S, et al.",
      journal: "Pediatric Neurology",
      publicationDate: "2022-02-01",
      doi: "10.1016/j.pediatrneurol.2021.11.011",
      pmid: "34954473",
      url: "https://doi.org/10.1016/j.pediatrneurol.2021.11.011",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    panter: {
      title: "Water hemlock poisoning in cattle: Ingestion of immature Cicuta maculata seed as the probable cause",
      author: "Panter KE, Gardner DR, Stegelmeier BL, Welch KD, et al.",
      journal: "Toxicon",
      publicationDate: "2011-01-01",
      doi: "10.1016/j.toxicon.2010.11.009",
      pmid: "21094658",
      url: "https://doi.org/10.1016/j.toxicon.2010.11.009",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    welch: {
      title: "The acute toxicity of water hemlock (Cicuta douglasii) in a goat model",
      author: "Welch KD, Stonecipher CA, Lee ST, Cook D",
      journal: "Toxicon",
      publicationDate: "2020-03-01",
      doi: "10.1016/j.toxicon.2020.02.010",
      pmid: "32103796",
      url: "https://doi.org/10.1016/j.toxicon.2020.02.010",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    green: {
      title: "Evaluation of diazepam as a drug treatment for water hemlock (Cicuta species) poisoning in Spanish goats",
      author: "Green BT, Stonecipher CA, Welch KD, Lee ST, et al.",
      journal: "Toxicon",
      publicationDate: "2022-01-15",
      doi: "10.1016/j.toxicon.2021.12.003",
      pmid: "34871669",
      url: "https://doi.org/10.1016/j.toxicon.2021.12.003",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Cicuta maculata and Cicuta douglasii (water hemlock), Native American Ethnobotany Database",
      author: "Moerman DE",
      organization: "Botanical Research Institute of Texas",
      url: "http://naeb.brit.org/uses/search/?string=Cicuta",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    ncsu: {
      title: "Cicuta maculata (Beaver Poison, Cowbane, Water Hemlock)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/cicuta-maculata/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Cicuta maculata",
      author: "Giblin D",
      organization: "Burke Herbarium Image Collection, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Cicuta%20maculata",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Spotted Water Hemlock", type: "COMMON_NAME" },
    { name: "Cowbane", type: "COMMON_NAME" },
    { name: "Beaver Poison", type: "COMMON_NAME" },
    { name: "Western Water Hemlock", type: "COMMON_NAME" },
    { name: "Cicuta douglasii", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [{ name: "Cicutoxin", slug: "cicutoxin", type: "polyacetylene" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "Many peoples knew the roots as a deadly poison. Some, including the Paiute, Shoshoni and Iroquois, used root poultices on the skin for pain, swelling and sores; the Kutenai used it as an emetic only with great caution because of its poison.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Native Americans widely knew the roots as a deadly poison. The Iroquois and Montana peoples recorded it being used for suicide, and the Klamath mixed it into arrow poison.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "A few peoples used it on the skin only: the Paiute and Shoshoni applied roasted root poultices for muscle pain, swelling and rheumatic joints, and the Iroquois used smashed roots on sores and bruises. The Kutenai used a root infusion as an emetic, cautiously, because larger doses are poisonous.",
      source: "naeb",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Water hemlock is one of the most poisonous plants in North America. Eating even a small amount can cause severe poisoning. Seizures are the main danger and can be fatal without fast hospital care. Other effects include vomiting, diarrhea, a fast heartbeat, muscle breakdown, kidney failure, coma and breathing failure. With prompt care, most people recover.\n\nTechnical detail: cicutoxin is a noncompetitive GABA antagonist, so brain cells keep firing.",
      source: "schep",
    },
    {
      category: "TOXICITY",
      description:
        "All parts are highly toxic and may be fatal if eaten; the roots are the most poisonous. Symptoms include muscle spasms, dilated pupils, dizziness, stomach pain, diarrhea and convulsions. It grows in wet meadows, swamps, roadside ditches and floodplains.",
      source: "ncsu",
    },
    {
      category: "TOXICITY",
      description:
        "A 9-year-old boy had nausea, vomiting and nonstop seizures about an hour after biting into the root of a water plant in a city park. The seizures needed three drugs to stop. Tests confirmed water hemlock poisoning, and he recovered.",
      source: "arsenova",
    },
    {
      category: "TOXICITY",
      description:
        "A 54-year-old man had severe poisoning with violent, irregular body movements after eating water hemlock. Doctors controlled it with a continuous IV drip of a drug that calms the brain.",
      source: "starreveld",
    },
    {
      category: "TOXICITY",
      description:
        "The roots are well known to be highly toxic to people and animals. In Utah, nine cows died after eating its unripe seed heads, the first report of the seeds poisoning livestock.",
      source: "panter",
    },
    {
      category: "TOXICITY",
      description:
        "A USDA study in goats found that 1 to 2 fresh roots would be enough to kill a goat.",
      source: "welch",
    },
    {
      category: "TOXICITY",
      description:
        "In a USDA study in goats poisoned with water hemlock roots, the anti-seizure drug diazepam controlled the convulsions almost instantly.",
      source: "green",
    },
    {
      category: "TOXICITY",
      description:
        "The Burke Herbarium warns that it is extremely toxic, even in small amounts, to people and livestock. It grows in marshes, ditches and along shorelines.",
      source: "burke",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "One of the most poisonous plants in North America; a single bite of root can cause seizures." },
  ],
  preparations: [],
});
