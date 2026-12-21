import { run } from "./lib/populate-herb";

// Black walnut (Juglans nigra), from verified sources: a chemical and lab study
// of its hull, bark and leaves (Osztie et al. 2024), a review of the tree in
// Europe (Nicolescu et al. 2021) and a chart review of herbal SIBO formulas
// containing black walnut hull (Ruscio et al. 2025). Family per GBIF /
// Catalogue of Life. Merged with the green walnut hull research (2026-12-20):
// the Native American Ethnobotany Database, the NC State Extension Plant
// Toolbox, a review of walnut husk (Jahanban-Esfahlan et al. 2019), a lab study
// against Candida (Asvar et al. 2026), a skin allergy case (Foti et al. 2015)
// and a horse study (Galey et al. 1991).

run({
  name: "Black Walnut",
  profile: {
    family: "Juglandaceae",
    genus: "Juglans",
    species: "nigra",
    nativeRange: "Native to North America; introduced into Europe in the early 1600s",
    partsUsed: "The nut hull (pericarp), especially the green, unripe husk",
  },
  sources: {
    osztie: {
      title: "Comprehensive Characterization of Phytochemical Composition, Membrane Permeability, and Antiproliferative Activity of Juglans nigra Polyphenols",
      author: "Osztie R, Czeglédi T, Ross S, Stipsicz B, Kalydi E, Béni S, Boldizsár I, Riethmüller E, Bősze SE, Alberti Á",
      journal: "International Journal of Molecular Sciences",
      organization: "International Journal of Molecular Sciences",
      publicationDate: "2024-06-25",
      doi: "10.3390/ijms25136930",
      pmid: "39000038",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11241769/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    nicolescu: {
      title: "A review of black walnut (Juglans nigra L.) ecology and management in Europe",
      author: "Nicolescu VN, Rédei K, Vor T, et al.",
      journal: "Trees",
      organization: "Trees",
      publicationDate: "2021-10-01",
      doi: "10.1007/s00468-020-01988-7",
      url: "https://doi.org/10.1007/s00468-020-01988-7",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ruscio: {
      title: "Biofilm Disruption Enhances Antimicrobial Therapy for Small Intestinal Bacterial Overgrowth and Intestinal Methanogen Overgrowth",
      author: "Ruscio M, Guard G, O'Dwyer D, Darville R, Klopf H, Abbott R, Spiridigliozzi S",
      journal: "Cureus",
      organization: "Cureus",
      publicationDate: "2025-12-13",
      doi: "10.7759/cureus.99116",
      pmid: "41394228",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12701763/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Juglans nigra (black walnut), Native American Ethnobotany Database",
      author: "Moerman DE",
      organization: "Botanical Research Institute of Texas",
      url: "http://naeb.brit.org/uses/search/?string=Juglans+nigra",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    ncsu: {
      title: "Juglans nigra (Black Walnut)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/juglans-nigra/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    jahanban: {
      title: "A Comprehensive Review on the Chemical Constituents and Functional Uses of Walnut (Juglans spp.) Husk",
      author: "Jahanban-Esfahlan A, Ostadrahimi A, Tabibiazar M, Amarowicz R",
      journal: "International Journal of Molecular Sciences",
      publicationDate: "2019-08-12",
      doi: "10.3390/ijms20163920",
      pmid: "31409014",
      url: "https://doi.org/10.3390/ijms20163920",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    asvar: {
      title: "In Vitro Antifungal Activity of Juglans nigra Green Husk Extract Against Candida albicans, and In Silico Analysis of Selected Phytochemicals",
      author: "Asvar Z, Keymaram M, Mousazadeh M, Lotfali E, et al.",
      journal: "MicrobiologyOpen",
      publicationDate: "2026-12-01",
      doi: "10.1002/mbo3.70460",
      pmid: "43120861",
      url: "https://doi.org/10.1002/mbo3.70460",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    foti: {
      title: "Allergic Contact Dermatitis to Walnut (Juglans Regia) Husk",
      author: "Foti C, Romita P, Angelini G, Bonamonte D",
      journal: "Indian Journal of Dermatology",
      publicationDate: "2015-11-01",
      doi: "10.4103/0019-5154.169146",
      pmid: "26677285",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4681210/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    galey: {
      title: "Black walnut (Juglans nigra) toxicosis: a model for equine laminitis",
      author: "Galey FD, Whiteley HE, Goetz TE, Kuenstler AR, et al.",
      journal: "Journal of Comparative Pathology",
      publicationDate: "1991-04-01",
      doi: "10.1016/s0021-9975(08)80043-6",
      pmid: "2061431",
      url: "https://doi.org/10.1016/s0021-9975(08)80043-6",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Black Walnut Hull", type: "COMMON_NAME" },
    { name: "Green Walnut Hull", type: "COMMON_NAME" },
    { name: "Green Walnut Husk", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Juglone", slug: "juglone", type: "naphthoquinone" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes: "The Delaware rubbed juice from green walnut hulls on ringworm.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "The Delaware rubbed juice from the green hulls of black walnuts on skin infected with ringworm. The Houma washed itchy skin with an infusion of the nut shells, and the Comanche rubbed crushed leaves on ringworm.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Black walnut is a large tree, 50 to 90 feet tall, native to central and eastern North America. Its nuts ripen in October inside a yellow-green husk that heavily stains skin and clothing, and the husk has been used to make dye. Native Americans once used the tree as medicine.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Juglone in black walnut leaves, stems and roots stops some plants from growing under the tree, including azaleas, peonies, tomatoes, apples and blueberries.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Green walnut husk has been widely used in traditional medicine for skin diseases and pain. In Chinese medicine, the green outer layer of walnuts was used for pain, inflammation and skin diseases. In Slovenia, the green husk is used to make a liqueur. This review covers walnut species in general, mostly the English walnut.",
      source: "jahanban",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In a lab study, black walnut green husk extract had only weak activity against Candida yeast, the cause of thrush. It didn't damage red blood cells at the amounts tested.\n\nTechnical detail: 50% and 90% growth inhibition at 62.5 and 250 mg/mL; Candida albicans ATCC 10231.",
      source: "asvar",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Researchers identified 161 plant compounds in black walnut bark, leaves and hulls. Juglone, from the hull, slowed the growth of human cancer cells in lab tests about as well as standard drugs. Juglone is found in all parts of the tree and is known for stopping other plants from growing near it.",
      source: "osztie",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Black walnut hull is an ingredient in several herbal formulas used for SIBO (bacterial overgrowth in the small intestine). In a small chart review of 13 people, these multi-herb formulas cleared SIBO in 60% to 100% of people, but the study was too small to draw conclusions, and black walnut's own effect isn't known.",
      source: "ruscio",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Unripe walnut husks contain a lot of juglone. Handling them commonly irritates the skin and stains it brown.",
      source: "foti",
    },
    {
      category: "ALLERGY",
      description:
        "An 80-year-old man developed severe eczema on his forearms and neck. Skin testing showed an allergy to walnut husk (English walnut), and the rash didn't return once he avoided the fruit.",
      source: "foti",
    },
    {
      category: "TOXICITY",
      description: "Black walnut is listed as a problem for horses and dogs.",
      source: "ncsu",
    },
    {
      category: "TOXICITY",
      description:
        "Horses given a black walnut extract by stomach tube developed laminitis, a painful hoof condition, within 8 to 12 hours. Four of the 12 horses were severely lame.",
      source: "galey",
    },
  ],
  symptoms: [
    {
      slug: "sibo-and-parasites",
      notes: "An ingredient in herbal SIBO formulas; it hasn't been tested on its own in people.",
    },
    { slug: "fungal-skin-infections", notes: "The Delaware rubbed green hull juice on ringworm; lab activity against Candida was weak." },
    { slug: "poisonous-plants", notes: "Black walnut is listed as a problem for horses and dogs." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "In Slovenia, the green husk is used to make a liqueur.", source: "jahanban" },
  ],
});
