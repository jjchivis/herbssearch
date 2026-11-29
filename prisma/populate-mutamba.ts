import { run } from "./lib/populate-herb";

// Mutamba (Guazuma ulmifolia), from a 2019 review of its chemistry and
// biological activities (Pereira et al.), a 2024 mouse study of stem-bark
// extracts on a high-fat diet (Rodrigues et al.) and a 2026 rat study of
// stem-bark and fruit teas in obesity (Rodrigues et al.).

run({
  name: "Mutamba",
  profile: {
    family: "Malvaceae",
    genus: "Guazuma",
    species: "ulmifolia",
    nativeRange: "Tropical America, from Mexico to Brazil",
    partsUsed: "The stem bark, leaves and fruit",
  },
  sources: {
    pereira2019: {
      title: "Phytochemicals and biological activities of mutamba (Guazuma ulmifolia Lam.): A review",
      author: "Pereira GA, Peixoto Araujo NM, Arruda HS, Farias DP, Molina G, Pastore GM",
      journal: "Food Research International",
      publicationDate: "2019-10-08",
      doi: "10.1016/j.foodres.2019.108713",
      pmid: "31732089",
      url: "https://doi.org/10.1016/j.foodres.2019.108713",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rodrigues2024: {
      title: "Use of Guazuma ulmifolia Lam. Stem Bark Extracts to Prevent High-Fat Diet Induced Metabolic Disorders in Mice",
      author: "Rodrigues EL, Santana LF, Nascimento VAD, Arakaki MA, Cardoso CAL, Filiú WFO, et al.",
      journal: "International Journal of Molecular Sciences",
      publicationDate: "2024-08-15",
      doi: "10.3390/ijms25168889",
      pmid: "39201576",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11354271/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rodrigues2026: {
      title: "Effect of Guazuma ulmifolia (Malvaceae) on the metabolic profile of obesity-induced Wistar rats",
      author: "Rodrigues EL, Roese FM, Aguena SM, Prado PR, Mirowski PS, Guimarães RCA, et al.",
      journal: "Brazilian Journal of Biology",
      publicationDate: "2026-02-13",
      doi: "10.1590/1519-6984.296969",
      pmid: "41711886",
      url: "https://doi.org/10.1590/1519-6984.296969",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Guácimo", type: "TRADITIONAL_NAME", region: "Mexico and Central America" },
    { name: "West Indian Elm", type: "COMMON_NAME" },
    { name: "Bay Cedar", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Proanthocyanidins", slug: "proanthocyanidins", type: "condensed tannin" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Mutamba is a tropical tree found across Latin America, especially in Brazil and Mexico. It's used in traditional medicine for:\n- Diarrhea\n- Coughs\n- Stomach and gut problems\n- Heart and circulation problems",
      source: "pereira2019",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, mutamba extracts acted against germs and parasites, acted as antioxidants, reduced diarrhea and protected the heart. These effects are linked mainly to its condensed tannins (proanthocyanidins). They haven't been tested in people.\n\nTechnical detail: proanthocyanidin dimer B and trimer C.",
      source: "pereira2019",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In obese rats on a high-fat diet, a tea made from mutamba stem bark reduced how much they ate and how much weight they gained. It also improved total cholesterol and triglycerides.\n\nTechnical detail: aqueous decoction of stem bark; 29 compounds identified by HPLC-DAD-MS, including flavonoids, coumarins and organic acids; VLDL-c also improved.",
      source: "rodrigues2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In another study, mice on a high-fat diet ate less when given mutamba bark extracts, but they didn't gain less weight or fat. Blood sugar and insulin weren't affected, and some inflammation and hormone measures got worse. The authors concluded that, in this study, mutamba didn't help.\n\nTechnical detail: C57BL/6 mice; aqueous and ethanolic stem-bark extracts containing gallocatechin, epigallocatechin and EGCG; leptin increased.",
      source: "rodrigues2024",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "There are no studies of mutamba in people, so its safety hasn't been established. In mice, bark extracts worsened some inflammation and hormone measures.",
      source: "rodrigues2024",
    },
  ],
  symptoms: [
    { slug: "diarrhea", notes: "Traditionally used for diarrhea; reduced diarrhea in animal studies." },
    { slug: "cough", notes: "Traditionally used for coughs in Latin America." },
    { slug: "high-cholesterol", notes: "A bark tea improved cholesterol and triglycerides in obese rats." },
  ],
  preparations: [
    { slug: "decoction", notes: "The stem bark is boiled into a tea, the traditional way of taking it.", source: "rodrigues2026" },
  ],
});
