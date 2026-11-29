import { run } from "./lib/populate-herb";

// African Potato (Hypoxis hemerocallidea), from a 2020 systematic review of
// its chemistry, pharmacology and ethnomedicinal uses (Matyanga et al.), a 2013
// review of the genus Hypoxis (Ncube et al.) and a 2013 lab study of herb-drug
// interactions (Fasinu et al.).

run({
  name: "African Potato",
  profile: {
    family: "Hypoxidaceae",
    genus: "Hypoxis",
    species: "hemerocallidea",
    nativeRange: "Southern Africa",
    partsUsed: "The corm (a swollen, potato-like underground stem)",
  },
  sources: {
    matyanga2020: {
      title: "African potato (Hypoxis hemerocallidea): a systematic review of its chemistry, pharmacology and ethno medicinal properties",
      author: "Matyanga CMJ, Morse GD, Gundidza M, Nhachi CFB",
      journal: "BMC Complementary Medicine and Therapies",
      publicationDate: "2020-06-11",
      doi: "10.1186/s12906-020-02956-x",
      pmid: "32527245",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7289225/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    ncube2013: {
      title: "Hypoxis (Hypoxidaceae) in African traditional medicine",
      author: "Ncube B, Ndhlala AR, Okem A, Van Staden J",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2013-12-12",
      doi: "10.1016/j.jep.2013.10.032",
      pmid: "24184189",
      url: "https://doi.org/10.1016/j.jep.2013.10.032",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    fasinu2013: {
      title: "The potential of Hypoxis hemerocallidea for herb-drug interaction",
      author: "Fasinu PS, Gutmann H, Schiller H, Bouic PJ, Rosenkranz B",
      journal: "Pharmaceutical Biology",
      publicationDate: "2013-12-01",
      doi: "10.3109/13880209.2013.796393",
      pmid: "23844611",
      url: "https://doi.org/10.3109/13880209.2013.796393",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Hypoxis", type: "COMMON_NAME" },
    { name: "Star Flower", type: "COMMON_NAME" },
    { name: "Inkomfe", type: "TRADITIONAL_NAME", region: "South Africa (Zulu)" },
    { name: "Hypoxis rooperi", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [
    { name: "Hypoxoside", slug: "hypoxoside", type: "norlignan glycoside" },
    { name: "Rooperol", slug: "rooperol", type: "norlignan" },
  ],
  traditions: [
    {
      slug: "african-traditional-medicine",
      notes: "A popular southern African remedy to strengthen the immune system, and for wasting illness, infertility, impotence and urinary infections.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "African potato is a grass-like plant with yellow star-shaped flowers. It isn't related to the true potato. Its corm (a potato-like underground stem) is used across southern Africa to strengthen the immune system. Traditional uses also include:\n- Wasting illness\n- Infertility and impotence\n- Testicular tumors\n- Mental illness and bad dreams\n- Gut worms and urinary infections\n- Heart disease",
      source: "matyanga2020",
    },
    {
      category: "TRADITIONAL",
      summary:
        "A water decoction of the corm is widely taken in southern Africa by people living with HIV, some of whom also take antiretroviral and other medicines.",
      source: "fasinu2013",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The corm contains hypoxoside, which the gut quickly turns into rooperol, a strong antioxidant. In lab and animal studies, African potato has affected the immune system and reduced pain, inflammation, blood sugar, seizures, gut spasms and bacteria.\n\nTechnical detail: also contains sterols, sterol glycosides, stanols, terpenoids, saponins, cardiac glycosides and tannins; 15 mg/kg/day of hypoxoside is reported to be therapeutic.",
      source: "matyanga2020",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A review of the Hypoxis genus found promising results in lab and animal studies and a couple of clinical trials. It also found gaps in knowledge, especially about toxicity. The authors call for more safety research and for protecting wild plants.",
      source: "ncube2013",
    },
  ],
  safety: [
    {
      category: "DRUG_INTERACTION",
      description:
        "In lab tests, African potato extract blocked several liver enzymes and transporters that the body uses to process many medicines. Normal traditional doses could reach these levels in the gut. It may therefore change how some medicines work, including HIV medicines, but this hasn't been confirmed in people.\n\nTechnical detail: inhibited CYP1A2, 2A6, 2B6, 2C8, 2C9 and 3A4/5 (IC50 98.5–210.8 µg/mL) and OATP1B1 and OATP1B3 in human liver microsomes and transfected cells.",
      source: "fasinu2013",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "The most common side effects are nausea and vomiting, which settle down over time.",
      source: "matyanga2020",
    },
  ],
  symptoms: [
    { slug: "seasonal-immune-support", notes: "Used across southern Africa to strengthen the immune system." },
    { slug: "sexual-health", notes: "Traditionally used for impotence." },
    { slug: "urinary-tract-infections", notes: "Traditionally used for urinary infections." },
  ],
  preparations: [
    { slug: "decoction", notes: "The corm is boiled in water and the liquid is drunk.", source: "fasinu2013" },
  ],
});
