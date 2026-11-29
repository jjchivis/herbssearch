import { run } from "./lib/populate-herb";

// Sacred Lotus (Nelumbo nucifera), from a 2009 review of its traditional uses,
// chemistry and therapeutic reports (Mukherjee et al.), a 2024 review of its
// cultural, ecological and nutritional significance (Yang et al.) and a 2026
// mouse study of nuciferine (Qin et al.).

run({
  name: "Sacred Lotus",
  profile: {
    family: "Nelumbonaceae",
    genus: "Nelumbo",
    species: "nucifera",
    nativeRange: "Asia, from India to China and Japan, and northern Australia",
    partsUsed: "The seeds, rhizome (root), leaves and flowers",
  },
  sources: {
    mukherjee2009: {
      title: "The sacred lotus (Nelumbo nucifera) – phytochemical and therapeutic profile",
      author: "Mukherjee PK, Mukherjee D, Maji AK, Rai S, Heinrich M",
      journal: "The Journal of Pharmacy and Pharmacology",
      publicationDate: "2009-04-01",
      doi: "10.1211/jpp/61.04.0001",
      pmid: "19298686",
      url: "https://doi.org/10.1211/jpp/61.04.0001",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    yang2024: {
      title: "Lotus (Nelumbo nucifera): a multidisciplinary review of its cultural, ecological, and nutraceutical significance",
      author: "Yang H, He S, Feng Q, Liu Z, Xia S, Zhou Q, et al.",
      journal: "Bioresources and Bioprocessing",
      publicationDate: "2024-01-27",
      doi: "10.1186/s40643-024-00734-y",
      pmid: "38647851",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10991372/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    qin2026: {
      title: "Anti-bladder cancer effects of nuciferine, a bioactive compound extracted from Nelumbo nucifera leaves",
      author: "Qin B, Liang H, Kuang T, Wei C, Qin M, Li J, et al.",
      journal: "Frontiers in Nutrition",
      publicationDate: "2026-10-20",
      doi: "10.3389/fnut.2026.1881388",
      pmid: "42978773",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13727535/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Lotus", type: "COMMON_NAME" },
    { name: "Indian Lotus", type: "COMMON_NAME" },
    { name: "Lotus Root", type: "COMMON_NAME" },
    { name: "Lotus Seed", type: "COMMON_NAME" },
    { name: "Lian Zi", type: "TRADITIONAL_NAME", region: "China (seed)" },
    { name: "He Ye", type: "TRADITIONAL_NAME", region: "China (leaf)" },
    { name: "Kamala", type: "TRADITIONAL_NAME", region: "India (Sanskrit)" },
  ],
  constituents: [
    { name: "Nuciferine", slug: "nuciferine", type: "alkaloid" },
    { name: "Flavonoids", slug: "flavonoids", type: "flavonoid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Different parts of the lotus, including the seed, leaf and flower, are used as separate medicines.",
    },
    {
      slug: "ayurveda",
      notes: "A well-known medicinal plant in India, where the seeds, rhizome, leaves and flowers are all used.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "The sacred lotus is a water plant with large round leaves and pink or white flowers, honored in Hinduism and Buddhism. Almost every part is used. The seeds, rhizome (root), leaves and flowers each have their own traditional medicinal uses.",
      source: "mukherjee2009",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Lotus root and seeds are widely eaten as food. They're rich in fiber, vitamins and minerals. Lotus leaves repel water and dirt so well that the \"lotus effect\" is copied to make self-cleaning materials.",
      source: "yang2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Scientists have found many plant compounds in lotus, including alkaloids, flavonoids and triterpenoids. In lab and animal studies, lotus extracts have reduced inflammation, acted as antioxidants and slowed cancer cells. These results haven't yet been confirmed in people.",
      source: "yang2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In mice with bladder cancer, nuciferine, an alkaloid from lotus leaves, slowed tumor growth and increased the death of cancer cells. This is an animal study only.\n\nTechnical detail: STAT3 identified by molecular docking; TUNEL-positive cells increased, Ki67 decreased; Bcl-2 and STAT3 reduced, Bax increased.",
      source: "qin2026",
    },
  ],
  safety: [
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "The root and seeds are common foods. Most medicinal claims for lotus come from lab and animal studies, and the safety of concentrated extracts hasn't been well studied in people.",
      source: "mukherjee2009",
    },
  ],
  symptoms: [
    { slug: "cancer-research", notes: "A lotus-leaf alkaloid, nuciferine, slowed bladder tumors in mice." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "The rhizome (lotus root) and seeds are widely cooked and eaten.", source: "yang2024" },
  ],
});
