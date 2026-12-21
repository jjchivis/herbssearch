import { run } from "./lib/populate-herb";

// Yaupon (Ilex vomitoria), from the Native American Ethnobotany Database, a
// chemical study of pottery from Cahokia (Crown et al. 2012), a review of
// caffeinated hollies (Gan et al. 2018), a study of caffeine in yaupon leaves
// (Palumbo et al. 2007), a lab study of its leaf compounds (Noratto et al.
// 2011) and the Royal Horticultural Society plant profile.

run({
  name: "Yaupon",
  profile: {
    family: "Aquifoliaceae",
    genus: "Ilex",
    species: "vomitoria",
    nativeRange: "Southeastern United States and Mexico",
    partsUsed: "The leaves",
  },
  sources: {
    naeb: {
      title: "Native American Ethnobotany Database: Ilex vomitoria",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Ilex+vomitoria",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    crown: {
      title: "Ritual Black Drink consumption at Cahokia",
      author: "Crown PL, Emerson TE, Gu J, Hurst WJ, et al.",
      journal: "Proceedings of the National Academy of Sciences of the United States of America",
      publicationDate: "2012-08-28",
      doi: "10.1073/pnas.1208404109",
      pmid: "22869743",
      url: "https://doi.org/10.1073/pnas.1208404109",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gan: {
      title: "Health Benefits of Bioactive Compounds from the Genus Ilex, a Source of Traditional Caffeinated Beverages",
      author: "Gan RY, Zhang D, Wang M, Corke H",
      journal: "Nutrients",
      publicationDate: "2018-11-05",
      doi: "10.3390/nu10111682",
      pmid: "30400635",
      url: "https://doi.org/10.3390/nu10111682",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    palumbo: {
      title: "Nitrogen fertilizer and gender effects on the secondary metabolism of yaupon, a caffeine-containing North American holly",
      author: "Palumbo MJ, Putz FE, Talcott ST",
      journal: "Oecologia",
      publicationDate: "2007-02-01",
      doi: "10.1007/s00442-006-0574-1",
      pmid: "17048011",
      url: "https://doi.org/10.1007/s00442-006-0574-1",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    noratto: {
      title: "Flavonol-rich fractions of yaupon holly leaves (Ilex vomitoria, Aquifoliaceae) induce microRNA-146a and have anti-inflammatory and chemopreventive effects in intestinal myofribroblast CCD-18Co cells",
      author: "Noratto GD, Kim Y, Talcott ST, Mertens-Talcott SU",
      journal: "Fitoterapia",
      publicationDate: "2011-06-01",
      doi: "10.1016/j.fitote.2011.01.013",
      pmid: "21262328",
      url: "https://doi.org/10.1016/j.fitote.2011.01.013",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Ilex vomitoria (yaupon)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/81273/ilex-vomitoria/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Yaupon Holly", type: "COMMON_NAME" },
    { name: "Black-Drink Tree", type: "COMMON_NAME" },
    { name: "Cassina", type: "COMMON_NAME" },
    { name: "Carolina Tea", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Caffeine", slug: "caffeine", type: "alkaloid" },
    { name: "Theobromine", slug: "theobromine", type: "alkaloid" },
    { name: "Chlorogenic Acid", slug: "chlorogenic-acid", type: "phenolic acid" },
    { name: "Rutin", slug: "rutin", type: "flavonoid" },
  ],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "Brewed by Southeastern peoples, including the Creek, Cherokee and Alabama, into the \"black drink,\" taken in rituals to cleanse the body and cause vomiting. Chemical traces show it was drunk at Cahokia, in Illinois, around 1050 to 1250.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Native American uses include:\n- the \"black drink,\" taken to \"clear out the system\" (Creek)\n- a decoction of leaves and shoots, or of toasted leaves, taken to cause vomiting (Creek, Alabama)\n- taken for ceremonial purity (Alabama)\n- an infusion of the leaves to cause vomiting (Cherokee, Natchez)\n- the bark for \"old people's dance sickness,\" with nightmares and talking on waking (Seminole)",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Pottery beakers from Cahokia, a large ancient city in Illinois, contained chemical traces of holly used to make the Black Drink. They date from about 1050 to 1250, far north of where the holly grew. In historic times, men drank Black Drink in parts of the Southeast for ritual purification.\n\nTechnical detail: residues contained theobromine, caffeine and ursolic acid, biomarkers for Ilex.",
      source: "crown",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Yaupon is an evergreen, caffeine-containing shrub native to the southeastern United States. Native Americans and later European colonists brewed its leaves into a drink. Today it is sold as yaupon tea.",
      source: "gan",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Yaupon leaves contain caffeine, theobromine and theophylline, the same stimulants found in tea and coffee. Caffeine levels vary widely, from none to 1.91% of the dried leaf. Its main plant compounds are chlorogenic acids and rutin. Unlike green tea, it contains no catechins.",
      source: "gan",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Yaupon was historically brewed into a stimulating drink. In potted plants, adding nitrogen fertilizer raised caffeine levels 5 to 10 times. Male and female plants had similar caffeine levels.",
      source: "palumbo",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, flavonols from yaupon leaves slowed the growth of colon cancer cells more than normal colon cells. They also protected normal colon cells from oxidative damage and inflammation. This hasn't been tested in people.\n\nTechnical detail: quercetin and kaempferol 3-rutinosides; HT-29 and CCD-18Co cells; increased microRNA-146a.",
      source: "noratto",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "The red berries are ornamental and shouldn't be eaten by people or pets. Wear gloves when handling the plant.",
      source: "rhs",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Several Native American peoples drank yaupon decoctions and infusions to make themselves vomit.",
      source: "naeb",
    },
    {
      category: "DOSAGE",
      description:
        "Yaupon contains caffeine, but the amount varies a lot, from none to almost 2% of the dried leaf, depending partly on how the plant was grown.",
      source: "gan",
    },
  ],
  symptoms: [
    { slug: "fatigue", notes: "Contains caffeine and was historically brewed into a stimulating drink; not tested in trials." },
    { slug: "poisonous-plants", notes: "The red berries shouldn't be eaten; strong leaf drinks were used to cause vomiting." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "The leaves are brewed into a caffeinated tea.", source: "gan" },
    { slug: "decoction", notes: "Leaves and shoots, sometimes toasted, were boiled to make the Black Drink.", source: "naeb" },
  ],
});
