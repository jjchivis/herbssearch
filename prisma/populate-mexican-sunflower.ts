import { run } from "./lib/populate-herb";

// Mexican Sunflower (Tithonia diversifolia), from a 2012 review of the
// ethnobotany, chemistry and biological activities of the genus Tithonia
// (Chagas-Paula et al.), a 2026 systematic review of six Indonesian plants for
// cardiometabolic disorders including safety (Saputri et al.) and a 2025 lab
// study of its leaves and flowers (Ngandjui et al.).

run({
  name: "Mexican Sunflower",
  profile: {
    family: "Asteraceae",
    genus: "Tithonia",
    species: "diversifolia",
    nativeRange: "Mexico and Central America; now widespread and invasive in the tropics of Africa and Asia",
    partsUsed: "The leaves and flowers",
  },
  sources: {
    chagaspaula2012: {
      title: "Ethnobotany, chemistry, and biological activities of the genus Tithonia (Asteraceae)",
      author: "Chagas-Paula DA, Oliveira RB, Rocha BA, Da Costa FB",
      journal: "Chemistry & Biodiversity",
      publicationDate: "2012-02-01",
      doi: "10.1002/cbdv.201100019",
      pmid: "22344901",
      url: "https://doi.org/10.1002/cbdv.201100019",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    saputri2026: {
      title: "Multitarget Pharmacological Mechanisms and Safety Profiles of Six Ethnobotanically Prioritized Indonesian Medicinal Plants for Cardiometabolic Disorders: A Systematic Review",
      author: "Saputri FA, Febriyanti RM, Zazuli Z, Mulyadi CA, Rahma CA, Putri MAND, et al.",
      journal: "Drug Design, Development and Therapy",
      publicationDate: "2026-09-11",
      doi: "10.2147/DDDT.S630547",
      pmid: "42746347",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13576854/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    ngandjui2025: {
      title: "Bioactive Potential of Tithonia diversifolia: Phytochemical Profiling and Multifunctional Activities",
      author: "Ngandjui YAT, Oladipo AO, Chigwada AD, Tekere M, Ngameni B, Lebelo SL, et al.",
      journal: "Chemistry & Biodiversity",
      publicationDate: "2025-12-08",
      doi: "10.1002/cbdv.202502969",
      pmid: "41355714",
      url: "https://doi.org/10.1002/cbdv.202502969",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Tree Marigold", type: "COMMON_NAME" },
    { name: "Japanese Sunflower", type: "COMMON_NAME" },
    { name: "Tithonia", type: "COMMON_NAME" },
    { name: "Kembang Bulan", type: "TRADITIONAL_NAME", region: "Indonesia" },
  ],
  constituents: [{ name: "Sesquiterpene lactones", slug: "sesquiterpene-lactones", type: "sesquiterpenoid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Mexican sunflower is a tall, shrubby plant of the daisy family with bright yellow-orange flowers. It's native to Mexico and Central America but has spread widely and become invasive in many tropical countries. In Indonesia, it's one of the plants traditionally used for heart and metabolic problems such as diabetes.",
      source: "saputri2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "About 150 compounds have been found in Mexican sunflower, especially sesquiterpene lactones (bitter compounds common in the daisy family). In lab and animal studies, extracts reduced inflammation, pain, diarrhea and spasms. They also acted against malaria, viruses, germs and diabetes, and repelled insects. Most studies used crude extracts rather than single compounds.",
      source: "chagaspaula2012",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, extracts of the leaves and flowers acted as antioxidants, slowed the growth of several cancer cell types and blocked enzymes that digest starch and sugar. Flowers were the stronger antioxidant; leaves blocked the sugar enzymes slightly better.\n\nTechnical detail: α-amylase IC50 38.99 µg/mL and α-glucosidase 49.62 µg/mL (leaves); liver, colon, breast and lung cancer cell lines.",
      source: "ngandjui2025",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "A 2026 review found that Mexican sunflower's strong effects on blood sugar in lab studies came with signs of possible harm to the liver, kidneys or reproduction in some studies. This may limit its use as a medicine.",
      source: "saputri2026",
    },
    {
      category: "TOXICITY",
      description:
        "Toxicity studies have been done, but how its compounds' effects relate to their toxicity remains unclear.",
      source: "chagaspaula2012",
    },
  ],
  symptoms: [
    { slug: "high-blood-sugar", notes: "Used in Indonesia for diabetes; blocked sugar-digesting enzymes in lab tests, but with toxicity signals." },
    { slug: "liver-safety-warnings", notes: "Studies have shown possible liver, kidney or reproductive toxicity." },
  ],
});
