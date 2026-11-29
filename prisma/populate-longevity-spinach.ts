import { run } from "./lib/populate-herb";

// Longevity Spinach (Gynura procumbens), from a 2025 pharmacological overview
// (Bose et al.), a 2025 review of its antidiabetic potential in lab and animal
// studies (Mohd Nor et al.) and a 2026 systematic review of six Indonesian
// plants for cardiometabolic disorders, including safety (Saputri et al.).

run({
  name: "Longevity Spinach",
  profile: {
    family: "Asteraceae",
    genus: "Gynura",
    species: "procumbens",
    nativeRange: "Tropical East and Southeast Asia",
    partsUsed: "The leaves (also the stems)",
  },
  sources: {
    bose2025: {
      title: "Pharmacological Overview of Bioactive Natural Products from Gynura procumbens (Lour.) Merr.",
      author: "Bose PA, Sohag MMH, Rabbee MF, Zamee TM, Kona JU, Elora B, et al.",
      journal: "Plants",
      publicationDate: "2025-09-01",
      doi: "10.3390/plants14172714",
      pmid: "40941879",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12430178/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mohdnor2025: {
      title: "Antidiabetic potential of Gynura procumbens (Lour.) Merr.: a review of in vitro and in vivo studies",
      author: "Mohd Nor NH, Jaffar FHF, Kashim MIAM, Mokhtar MH",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2025-08-14",
      doi: "10.3389/fphar.2025.1646591",
      pmid: "40894207",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12390979/",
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
  },
  synonyms: [
    { name: "Sambung Nyawa", type: "TRADITIONAL_NAME", region: "Malaysia and Indonesia" },
    { name: "Gynura", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Kaempferol", slug: "kaempferol", type: "flavonoid" },
    { name: "Quercetin", slug: "quercetin", type: "flavonoid" },
    { name: "Astragalin", slug: "astragalin", type: "flavonoid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Longevity spinach is a leafy plant of the daisy family from tropical East and Southeast Asia. It's traditionally used for:\n- High blood pressure\n- Diabetes\n- Kidney problems\n- Constipation\n- Inflammation",
      source: "bose2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The leaves are rich in flavonoids such as kaempferol, quercetin, astragalin, myricetin and rutin. In lab and animal studies, they lowered blood sugar and blood pressure, and acted against germs, cancer cells and cell damage. Early studies also suggest a possible role in fertility.",
      source: "bose2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A 2025 review of 4 lab and 12 animal studies found that longevity spinach extracts lowered blood sugar and improved blood fats. Some studies found effects similar to the diabetes drug metformin, but results were mixed. There are no clinical studies in people.\n\nTechnical detail: extract doses 50–3,000 mg; mixed results attributed to lack of extract standardization and unclear active compounds.",
      source: "mohdnor2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A 2026 review of six Indonesian plants used for heart and metabolic problems found that longevity spinach had the broadest range of effects. These included lowering blood sugar, improving blood fats, relaxing blood vessels and reducing inflammation. Most of this evidence comes from lab and animal studies.",
      source: "saputri2026",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Of the six plants reviewed, longevity spinach had the most favorable short-term safety. Long-term safety, effects on reproduction and possible DNA damage haven't been well studied.",
      source: "saputri2026",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "It lowered blood sugar in animal studies. Whether it adds to the effect of diabetes medicines in people hasn't been studied.",
      source: "mohdnor2025",
    },
  ],
  symptoms: [
    { slug: "high-blood-sugar", notes: "Lowered blood sugar in animal studies; no human trials." },
    { slug: "high-blood-pressure", notes: "Traditionally used for high blood pressure; relaxed blood vessels in lab studies." },
    { slug: "high-cholesterol", notes: "Improved blood fats in animal studies." },
  ],
});
