import { run } from "./lib/populate-herb";

// Smooth Sumac (Rhus glabra), a North American shrub. From two 1990s screens
// of medicinal plants used by British Columbian native peoples (McCutcheon et
// al. 1992 antibacterial, 1994 antifungal), a 1994 study isolating its
// antibacterial compounds (Saxena et al.), a 2020 residue analysis of a
// ~1,430-year-old pipe (Brownstein et al.) and a 2026 lab study of its leaf
// tannins (Okła et al.). No human trials exist.
// The Native American Ethnobotany Database was unreachable when this page was
// written (DNS failure, 2026-11-28); add its records when it's back.

run({
  name: "Smooth Sumac",
  profile: {
    family: "Anacardiaceae",
    genus: "Rhus",
    species: "glabra",
    nativeRange: "North America",
    partsUsed: "The branches, leaves and red fruit clusters",
  },
  sources: {
    saxena1994: {
      title: "Antimicrobial constituents of Rhus glabra",
      author: "Saxena G, McCutcheon AR, Farmer S, Towers GH, Hancock RE",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "1994-04-01",
      doi: "10.1016/0378-8741(94)90102-3",
      pmid: "8072309",
      url: "https://doi.org/10.1016/0378-8741(94)90102-3",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mccutcheon1992: {
      title: "Antibiotic screening of medicinal plants of the British Columbian native peoples",
      author: "McCutcheon AR, Ellis SM, Hancock RE, Towers GH",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "1992-10-01",
      doi: "10.1016/0378-8741(92)90036-q",
      pmid: "1453710",
      url: "https://doi.org/10.1016/0378-8741(92)90036-q",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mccutcheon1994: {
      title: "Antifungal screening of medicinal plants of British Columbian native peoples",
      author: "McCutcheon AR, Ellis SM, Hancock RE, Towers GH",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "1994-12-01",
      doi: "10.1016/0378-8741(94)01183-4",
      pmid: "7898123",
      url: "https://doi.org/10.1016/0378-8741(94)01183-4",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    brownstein2020: {
      title: "An Ancient Residue Metabolomics-Based Method to Distinguish Use of Closely Related Plant Species in Ancient Pipes",
      author: "Brownstein KJ, Tushingham S, Damitio WJ, Nguyen T, Gang DR",
      journal: "Frontiers in Molecular Biosciences",
      publicationDate: "2020-06-26",
      doi: "10.3389/fmolb.2020.00133",
      pmid: "32671097",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7332879/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    okla2026: {
      title: "Rhus glabra L. and Pistacia vera L. Leaf Extracts as Rich Sources of Tannins with Antioxidant, Anticancer and Antimicrobial Activities",
      author: "Okła E, Olchowik-Grabarek E, Rycharska P, Makhmudov R, Rakhimov R, Abdulladjanova N, et al.",
      journal: "Molecules",
      publicationDate: "2026-10-18",
      doi: "10.3390/molecules31203739",
      pmid: "42943808",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13707481/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Scarlet Sumac", type: "COMMON_NAME" },
    { name: "Smooth Upland Sumac", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Gallic Acid", slug: "gallic-acid", type: "phenolic acid" },
    { name: "Methyl Gallate", slug: "methyl-gallate", type: "phenolic ester" },
    { name: "Tannins", slug: "tannins", type: "polyphenol" },
  ],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes: "Used in folk medicine by Native North American peoples, including those of British Columbia, and smoked in pipes for at least 1,400 years.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Smooth sumac is a North American shrub. Native North American peoples have used it in folk medicine.",
      source: "saxena1994",
    },
    {
      category: "TRADITIONAL",
      summary:
        "A pipe about 1,430 years old from central Washington State held residue showing that smooth sumac was smoked together with a native wild tobacco.\n\nTechnical detail: residue metabolomics identified Nicotiana quadrivalvis and Rhus glabra in a pre-contact pipe.",
      source: "brownstein2020",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Researchers tested 100 plants used as medicine by First Nations peoples in British Columbia. Smooth sumac branches were among the extracts that worked against the widest range of bacteria. In a second study, they also slowed all 9 fungi tested.\n\nTechnical detail: methanolic extracts screened against 11 bacterial strains and 9 fungal species; 75 of the 100 extracts were active against MRSA.",
      source: "mccutcheon1992",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Scientists isolated three bacteria-fighting compounds from smooth sumac, including methyl gallate and gallic acid.\n\nTechnical detail: bioassay-guided fractionation of a methanol extract tested against 11 microorganisms; isolated methyl gallate, 4-methoxy-3,5-dihydroxybenzoic acid (MIC 25 µg/mL) and gallic acid (MIC > 1000 µg/mL).",
      source: "saxena1994",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, a tannin-rich leaf extract was a strong antioxidant. It killed cervical cancer cells while barely affecting normal cells, and slowed the growth of several bacteria, including a tooth-decay germ. These are early lab findings only.\n\nTechnical detail: DPPH antiradical activity comparable to or exceeding vitamin C and Trolox; cytotoxic to HeLa cells with little effect on MRC-5 fibroblasts; MIC 2–125 µg/mL for Gram-positive and 125–500 µg/mL for Gram-negative bacteria, including Streptococcus mutans.",
      source: "okla2026",
    },
  ],
  safety: [],
  symptoms: [],
});
