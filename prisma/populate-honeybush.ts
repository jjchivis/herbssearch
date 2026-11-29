import { run } from "./lib/populate-herb";

// Honeybush (Cyclopia intermedia and related Cyclopia species), from a 2009
// review of its botany, chemistry and biological activity (Kokotkiewicz &
// Luczkiewicz), a 2013 review of its estrogen-like polyphenols (Louw et al.)
// and a 2023 study in obese diabetic mice (Jack et al.).

run({
  name: "Honeybush",
  profile: {
    family: "Fabaceae",
    genus: "Cyclopia",
    species: "intermedia",
    nativeRange: "The Cape fynbos region of South Africa",
    partsUsed: "The leaves, stems and flowers, fermented or green, as a tea",
  },
  sources: {
    kokotkiewicz2009: {
      title: "Honeybush (Cyclopia sp.) – a rich source of compounds with high antimutagenic properties",
      author: "Kokotkiewicz A, Luczkiewicz M",
      journal: "Fitoterapia",
      publicationDate: "2009-01-01",
      doi: "10.1016/j.fitote.2008.11.001",
      pmid: "19032980",
      url: "https://doi.org/10.1016/j.fitote.2008.11.001",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    louw2013: {
      title: "Phytoestrogenic potential of Cyclopia extracts and polyphenols",
      author: "Louw A, Joubert E, Visser K",
      journal: "Planta Medica",
      publicationDate: "2013-05-01",
      doi: "10.1055/s-0032-1328463",
      pmid: "23609108",
      url: "https://doi.org/10.1055/s-0032-1328463",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jack2023: {
      title: "Cyclopia intermedia (Honeybush) Induces Uncoupling Protein 1 and Peroxisome Proliferator-Activated Receptor Alpha Expression in Obese Diabetic Female db/db Mice",
      author: "Jack BU, Ramharack P, Malherbe C, Gabuza K, Joubert E, Pheiffer C",
      journal: "International Journal of Molecular Sciences",
      publicationDate: "2023-02-15",
      doi: "10.3390/ijms24043868",
      pmid: "36835279",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9964215/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Honeybush Tea", type: "COMMON_NAME" },
    { name: "Heuningbos", type: "TRADITIONAL_NAME", region: "South Africa (Afrikaans)" },
    { name: "Bergtee", type: "TRADITIONAL_NAME", region: "South Africa (Afrikaans)" },
    { name: "Cyclopia subternata", type: "SCIENTIFIC_SYNONYM" },
    { name: "Cyclopia genistoides", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [{ name: "Polyphenols", slug: "polyphenols", type: "polyphenol" }],
  traditions: [
    {
      slug: "african-traditional-medicine",
      notes: "Brewed as a herbal tea in South Africa's Western and Eastern Cape since at least the early 1800s.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Honeybush is a group of shrubs in the pea family that grow only in the Cape fynbos of South Africa. Their yellow flowers smell of honey. Several species, mainly Cyclopia intermedia, are made into honeybush tea, produced since about the start of the 19th century. The tea is popular for its honey-like flavor. It has no caffeine and is low in tannins (the compounds that make tea bitter).",
      source: "kokotkiewicz2009",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Honeybush is rich in polyphenols. In lab tests, its extracts acted as antioxidants and protected DNA from damage.\n\nTechnical detail: antimutagenic activity.",
      source: "kokotkiewicz2009",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, some honeybush extracts and polyphenols acted like weak forms of the hormone estrogen. Scientists are studying whether this could be useful, but it hasn't been tested in people.\n\nTechnical detail: phytoestrogenic activity.",
      source: "louw2013",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In obese, diabetic female mice, a polyphenol-rich honeybush extract slowed weight gain. It switched on genes that help the body burn fat to make heat. This is an animal study only.\n\nTechnical detail: crude polyphenol-enriched fraction (CPEF) induced UCP1 3.4-fold and PPARα in db/db mice; earlier work showed reduced lipid content in 3T3-L1 fat cells.",
      source: "jack2023",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Some honeybush compounds act like weak estrogens in lab tests. Whether this matters for people with conditions affected by hormones, such as some breast cancers, hasn't been studied.",
      source: "louw2013",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Honeybush is mainly drunk as an everyday caffeine-free tea. There are no clinical trials of its health effects or of concentrated extracts in people.",
      source: "kokotkiewicz2009",
    },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "Brewed as a caffeine-free herbal tea with a honey-like flavor.", source: "kokotkiewicz2009" },
  ],
});
