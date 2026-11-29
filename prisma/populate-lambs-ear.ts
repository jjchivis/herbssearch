import { run } from "./lib/populate-herb";

// Lamb's Ear (Stachys byzantina, syn. S. lanata), from a 2024 review of the
// genus Stachys (Pashova et al.), a 2025 lab study of skin-ageing and
// pigmentation activity (Leite et al.), a 2026 lab study of leaf fatty acids
// and cancer cells (Brites et al.), a 2025 leaf-extract characterization (Dias
// et al.) and a 2025 food study using it as a natural antioxidant in sausages
// (da Silva et al.). No human studies exist. Folk bandage use from a People's
// Pharmacy column (Graedon); eating, skin-irritation and mullein look-alike
// notes from a web article the user supplied, which appears to be hosted on
// projectxeros.org (its exact page address wasn't available). The article's
// unsupported claims (battlefield history, blood-stopping, antiseptic, eczema
// and respiratory uses) were deliberately left out.

run({
  name: "Lamb's Ear",
  profile: {
    family: "Lamiaceae",
    genus: "Stachys",
    species: "byzantina",
    nativeRange: "Turkey, the Caucasus, Armenia and northern Iran; grown in gardens worldwide",
    partsUsed: "The woolly leaves (aerial parts)",
  },
  sources: {
    pashova2024: {
      title: "Genus Stachys—Phytochemistry, Traditional Medicinal Uses, and Future Perspectives",
      author: "Pashova S, Karcheva-Bahchevanska D, Ivanov K, Ivanova S",
      journal: "Molecules",
      publicationDate: "2024-11-13",
      doi: "10.3390/molecules29225345",
      pmid: "39598736",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11597018/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    leite2025: {
      title: "Stachys byzantina K. Koch (Lamiaceae) as a potential ingredient for delaying skin ageing and treating hyperpigmentation disorders in pharmaceutical products",
      author: "Leite VC, Lima JADS, Silva JP, Freitas PHS, Santos LPMD, Guarnieri AP, et al.",
      journal: "The Journal of Pharmacy and Pharmacology",
      publicationDate: "2025-03-01",
      doi: "10.1093/jpp/rgae138",
      pmid: "39446692",
      url: "https://doi.org/10.1093/jpp/rgae138",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    brites2026: {
      title: "Bioactive fatty acids and anticancer potential of leaf extracts from Stachys byzantina K. Koch",
      author: "Brites BF, Theodoro ÂCC, Candido CJ, Inada AC, Miyagusku L, Hiane PA, et al.",
      journal: "Brazilian Journal of Biology",
      publicationDate: "2026-01-30",
      doi: "10.1590/1519-6984.300070",
      pmid: "41637297",
      url: "https://doi.org/10.1590/1519-6984.300070",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    dias2025: {
      title: "Ethanolic Extract of Stachys byzantina Leaf: Optimization of Ultrasonic Probe-Assisted Extraction and Characterization",
      author: "Dias SLG, Raspe DT, Júnior OOS, Agneis MLG, Seiva FRF, Garcia VADS, et al.",
      journal: "Plants",
      publicationDate: "2025-11-28",
      doi: "10.3390/plants14233636",
      pmid: "41375346",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12694022/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    peoplespharmacy: {
      title: "Sore Infected Finger Responds to Lambs Ear Leaf",
      author: "Graedon J",
      organization: "The People's Pharmacy",
      url: "https://www.peoplespharmacy.com/articles/sore-infected-finger-responds-to-lambs-ear-leaf",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    projectxeros: {
      title: "Lambs ear: the biological bandage (web article; exact page address not available)",
      organization: "projectxeros.org",
      url: "https://projectxeros.org/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    dasilva2025: {
      title: "Lipid Oxidative Stability of Fresh Pork Sausages Enriched With Peixinho Da Horta (Stachys byzantina K. Koch) Extracts Obtained via Natural Deep Eutectic Solvents (NADES)",
      author: "da Silva MGC, Almeida VC, Brito NLH, Trelha SG, Cardoso FAR, Droval AA",
      journal: "Journal of Food Science",
      publicationDate: "2025-07-01",
      doi: "10.1111/1750-3841.70345",
      pmid: "40616346",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12228051/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Lambs Ear", type: "COMMON_NAME" },
    { name: "Woolly Hedgenettle", type: "COMMON_NAME" },
    { name: "Peixinho da Horta", type: "TRADITIONAL_NAME", region: "Brazil" },
    { name: "Stachys lanata", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [
    { name: "Verbascoside", slug: "verbascoside", type: "phenylethanoid glycoside" },
    { name: "Chlorogenic acid", slug: "chlorogenic-acid", type: "phenolic acid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Lamb's ear is a low-growing plant of the mint family, named for its thick, silvery leaves that feel as soft as a lamb's ear. It belongs to the genus Stachys, whose plants are often called \"woundworts\" because they were applied to heal wounds in ancient traditions.\n\nIn Iran, a decoction of lamb's ear is used to treat infected wounds. In Brazil, it's drunk as a tea to reduce inflammation.",
      source: "pashova2024",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Brazil, where lamb's ear is called peixinho da horta (\"little garden fish\"), its leaf extract has been tested as a natural antioxidant to keep fresh pork sausages from spoiling, working about as well as a synthetic additive.\n\nTechnical detail: 0.5% extract gave TBARS values similar to the synthetic antioxidant control over 16 days.",
      source: "dasilva2025",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Lamb's ear's soft, woolly leaves have long been laid on cuts and sore skin as a natural bandage, sometimes crushed first into a poultice. In one reader's report, a fresh leaf placed on a sore, infected finger eased the pain within minutes. This is folk use and personal experience, not tested treatment.",
      source: "peoplespharmacy",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The leaves are edible. Young leaves can be eaten raw in salads, and larger ones steamed as a green or battered and fried. Their flavor is described as mild, somewhat like cucumber.\n\nThis comes from a general web article, not from research.",
      source: "projectxeros",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, lamb's ear extracts blocked tyrosinase, the enzyme that makes skin pigment, and slowed enzymes that break down the skin's support structure. They also acted as antioxidants and absorbed UV light. The authors suggest it could be a cosmetic ingredient for dark spots and skin ageing, but it hasn't been tested on people.\n\nTechnical detail: dichloromethane fraction IC50 63.5 µg/mL (tyrosinase), 369 µg/mL (hyaluronidase), 40% elastase inhibition at 500 µg/mL; rich in verbascoside (204 mg/g) and chlorogenic acid (24 mg/g).",
      source: "leite2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Lamb's ear is used in cooking as well as in folk medicine. In lab tests, leaf extracts slowed the growth of brain tumor (glioma), breast cancer and melanoma cells, without harming normal cells. The leaves contain healthy fats such as alpha-linolenic acid, along with vitamin E and carotenoids.\n\nTechnical detail: hexane extract active against glioma, breast adenocarcinoma and murine melanoma; hydroethanolic and hydroacetone extracts active against melanoma; sulforhodamine B assay.",
      source: "brites2026",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "In lab tests, lamb's ear leaf extracts weren't toxic to human skin cells or other normal cells at the strengths tested. However, there are no safety studies in people.\n\nTechnical detail: no cytotoxicity in HaCaT keratinocytes up to 200 µg/mL; none in umbilical cord cells or murine fibroblasts.",
      source: "dias2025",
    },
    {
      category: "ALLERGY",
      description:
        "The woolly hairs on the leaves may irritate sensitive skin, and some people may be allergic. Try it on a small patch of skin first. Don't rely on it for deep wounds or wounds showing signs of infection.\n\nThis advice comes from a general web article, not from research.",
      source: "projectxeros",
    },
    {
      category: "CONTAMINATION",
      description:
        "Lamb's ear can be confused with mullein, another plant with soft, silvery, fuzzy leaves. Lamb's ear grows low and spreads into mats, with tongue-shaped leaves and purple-pink flowers. Mullein grows a tall spike of yellow flowers in its second year and has much bigger leaves.",
      source: "projectxeros",
    },
  ],
  symptoms: [
    { slug: "wounds-and-burns", notes: "Used in Iran as a decoction for infected wounds; its genus is known as woundwort." },
    { slug: "scars-and-skin-aging", notes: "Lab tests suggest it may help dark spots and skin ageing." },
    { slug: "cancer-research", notes: "Leaf extracts slowed several cancer cell types in the lab." },
  ],
  preparations: [
    { slug: "poultice", notes: "Fresh leaves are crushed and laid on minor cuts and stings as a folk bandage.", source: "peoplespharmacy" },
    { slug: "decoction", notes: "Used in Iran as a decoction for infected wounds.", source: "pashova2024" },
    { slug: "tea-infusion", notes: "Drunk as a tea in Brazil to reduce inflammation.", source: "pashova2024" },
    { slug: "culinary-preparation", notes: "Used in cooking and valued as a source of nutrients.", source: "brites2026" },
  ],
});
