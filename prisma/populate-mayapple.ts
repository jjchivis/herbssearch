import { run } from "./lib/populate-herb";

// Mayapple (Podophyllum peltatum), from the Native American Ethnobotany
// Database, a history of William Bartram's records of Creek and Cherokee use
// (Ray 2009), a review of podophyllotoxin (Canel et al. 2000), the NIH LiverTox
// entry on etoposide (2018), a BMJ Clinical Evidence review of genital wart
// treatments (Buck 2010) and poisoning case reports (Cassidy et al. 1982;
// Frasca et al. 1997; Thekkayil et al. 2024).

run({
  name: "Mayapple",
  profile: {
    family: "Berberidaceae",
    genus: "Podophyllum",
    species: "peltatum",
    partsUsed: "The root and underground stem, and a resin made from them",
  },
  sources: {
    naeb: {
      title: "Native American Ethnobotany Database: Podophyllum peltatum",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Podophyllum+peltatum",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    ray: {
      title: "Podophyllum peltatum and observations on the Creek and Cherokee Indians: William Bartram's preservation of Native American pharmacology",
      author: "Ray LE",
      journal: "The Yale Journal of Biology and Medicine",
      publicationDate: "2009-03-01",
      pmid: "19325943",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2660592/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    canel: {
      title: "Podophyllotoxin",
      author: "Canel C, Moraes RM, Dayan FE, Ferreira D",
      journal: "Phytochemistry",
      publicationDate: "2000-05-01",
      doi: "10.1016/s0031-9422(00)00094-7",
      pmid: "10872202",
      url: "https://doi.org/10.1016/s0031-9422(00)00094-7",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    livertox: {
      title: "Etoposide",
      organization: "LiverTox, National Institute of Diabetes and Digestive and Kidney Diseases (NIH)",
      publicationDate: "2018-02-25",
      pmid: "31643432",
      url: "https://pubmed.ncbi.nlm.nih.gov/31643432/",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    buck: {
      title: "Warts (genital)",
      author: "Buck HW Jr",
      journal: "BMJ Clinical Evidence",
      publicationDate: "2010-08-13",
      pmid: "21418685",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3217761/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    cassidy: {
      title: "Podophyllum toxicity: a report of a fatal case and a review of the literature",
      author: "Cassidy DE, Drewry J, Fanning JP",
      journal: "Journal of Toxicology. Clinical Toxicology",
      publicationDate: "1982-03-01",
      doi: "10.3109/15563658208990364",
      pmid: "6759681",
      url: "https://doi.org/10.3109/15563658208990364",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    frasca: {
      title: "Mandrake toxicity. A case of mistaken identity",
      author: "Frasca T, Brett AS, Yoo SD",
      journal: "Archives of Internal Medicine",
      publicationDate: "1997-09-22",
      doi: "10.1001/archinte.157.17.2007",
      pmid: "9308513",
      url: "https://doi.org/10.1001/archinte.157.17.2007",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    thekkayil: {
      title: "Podophyllin Toxicity: Case Report of a Rare Poisoning",
      author: "Thekkayil SSM, Golani M, Mahalakshmi M, Golani D, et al.",
      journal: "The Journal of the Association of Physicians of India",
      publicationDate: "2024-07-01",
      doi: "10.59556/japi.72.0406",
      pmid: "38990594",
      url: "https://doi.org/10.59556/japi.72.0406",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "May Apple", type: "COMMON_NAME" },
    { name: "Wild Lemon", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Podophyllotoxin", slug: "podophyllotoxin", type: "lignan" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "The Cherokee, Iroquois, Meskwaki and Delaware used the root as a strong laxative or purge. The Cherokee also used it for worms, and both the Cherokee and Iroquois considered the root poisonous.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Native American uses include:\n- the root as a purge or laxative, boiled, powdered or chewed raw (Cherokee, Iroquois, Delaware)\n- the root for worms (Cherokee)\n- powdered root on ulcers and sores (Cherokee)\n- the root for rheumatism, sometimes soaked in whiskey (Cherokee, Meskwaki)\n- a root decoction to cause vomiting (Meskwaki)\n- a spring tonic (Delaware)\nThe Cherokee and Iroquois considered the root poisonous.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In the 1700s, the naturalist William Bartram recorded Creek and Cherokee use of the root to cause vomiting, empty the bowels and expel worms. The roots were dug in autumn and winter, dried and powdered. The dried root and its resin were later listed in the US Pharmacopeia, the official list of American medicines, for many decades.\n\nTechnical detail: dried rhizome and roots listed 1820–1841 and from 1955 to the 1970s; resin listed 1863–1942 and from 1955 to the 1970s.",
      source: "ray",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Podophyllin, an alcohol extract of mayapple or Himalayan mayapple root, is rich in podophyllotoxin. Podophyllotoxin and related compounds strongly fight viruses and cancer cells. Scientists are still developing new versions with better effects.",
      source: "canel",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "The cancer drugs etoposide and teniposide are made in the lab from podophyllotoxin, mayapple's main compound. They are used, usually with other drugs, for several solid cancers, leukemia and lymphoma. They often raise liver enzymes, and high doses have caused liver injury. These are prescription drugs, not mayapple itself.",
      source: "livertox",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of genital wart treatments found that podophyllotoxin clears warts better than a placebo and probably as well as podophyllin resin. Podophyllotoxin is preferred because podophyllin isn't standardized and may contain compounds that damage DNA. These are medical products applied to the warts, not home remedies.",
      source: "buck",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Mayapple root and its resin are poisonous. A 59-year-old man who swallowed 10 g of podophyllum in a suicide attempt had no symptoms for 10 hours. He then lost his reflexes, fell into a coma and developed severe acid buildup in the blood. He died 39 hours after swallowing it, despite treatment to filter his blood.\n\nTechnical detail: marked lactic acidosis; hemoperfusion.",
      source: "cassidy",
    },
    {
      category: "TOXICITY",
      description:
        "A 23-year-old man who swallowed podophyllin by accident first had severe nerve symptoms, then failure of several organs, and died within 4 days. Symptoms can start late and may be mistaken for a brain infection or stroke, which can delay treatment.",
      source: "thekkayil",
    },
    {
      category: "CONTAMINATION",
      description:
        "Mayapple is sometimes sold as \"mandrake,\" a name it shares with a different poisonous plant, European mandrake (Mandragora). A 31-year-old man bought \"mandrake\" at a health food store, thinking it was the European plant. It was almost certainly mayapple. He had severe nausea and vomiting and was hospitalized overnight, but recovered.",
      source: "frasca",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Podophyllotoxin wart treatments can cause burning and bleeding where they're applied.",
      source: "buck",
    },
    {
      category: "TOXICITY",
      description: "The Cherokee and Iroquois considered mayapple root poisonous.",
      source: "naeb",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "The root and resin are poisonous; swallowing them has caused coma and death." },
    { slug: "cancer-research", notes: "Its compound podophyllotoxin is the starting point for the cancer drugs etoposide and teniposide." },
    { slug: "constipation", notes: "A traditional Native American purge; dangerous, because the root is poisonous." },
    { slug: "sibo-and-parasites", notes: "Used by the Cherokee and Creek to expel worms; dangerous, because the root is poisonous." },
  ],
  preparations: [
    { slug: "powder", notes: "The root was dried and powdered for use.", source: "ray" },
    { slug: "decoction", notes: "A root decoction was boiled into a syrup and made into pills as a purge (Cherokee).", source: "naeb" },
  ],
});
