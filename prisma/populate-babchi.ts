import { run } from "./lib/populate-herb";

// Babchi (Psoralea corylifolia, also Cullen corylifolium), from a 2026
// meta-analysis of animal studies in postmenopausal osteoporosis with a
// liver-toxicity assessment (Yang et al.), a 2026 case report of severe liver
// injury in a child (Wang et al.) and a 2026 review of furocoumarin-rich plants
// for vitiligo (Dadhich et al.).

run({
  name: "Babchi",
  profile: {
    family: "Fabaceae",
    genus: "Psoralea",
    species: "corylifolia",
    nativeRange: "India, China and other parts of tropical and subtropical Asia",
    partsUsed: "The seeds (fruits)",
  },
  sources: {
    yang2026: {
      title: "Efficacy and hepatotoxicity of Psoralea corylifolia L.: A meta-analysis and machine learning assessment in postmenopausal osteoporosis",
      author: "Yang H, Tang R, Ren Y, Chen Z, Zhan T, Chen K, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2026-06-22",
      doi: "10.1016/j.jep.2026.122099",
      pmid: "42331197",
      url: "https://doi.org/10.1016/j.jep.2026.122099",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    wang2026: {
      title: "Severe hepatic injury following suspected inadvertent oral exposure to topical psoralea tincture applied periorally in a 3-year-old boy: a case report and literature review",
      author: "Wang X, Lin H, Guo Y, Lin M",
      journal: "BMC Complementary Medicine and Therapies",
      publicationDate: "2026-08-17",
      doi: "10.1186/s12906-026-05504-1",
      pmid: "43021223",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13761147/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    dadhich2026: {
      title: "Furocoumarin-Rich Medicinal Plants for Vitiligo: Phytochemistry, Melanogenic Mechanisms, and Nano-Encapsulation Strategies",
      author: "Dadhich A, Dhar I, Padalia D, Sharma V, Sharma S, Chandrasekaran M, et al.",
      journal: "Pharmaceutics",
      publicationDate: "2026-11-15",
      doi: "10.3390/pharmaceutics18111475",
      pmid: "43093759",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13807882/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Bakuchi", type: "TRADITIONAL_NAME", region: "India" },
    { name: "Bu Gu Zhi", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Psoralea", type: "COMMON_NAME" },
    { name: "Scurfy Pea", type: "COMMON_NAME" },
    { name: "Cullen corylifolium", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [{ name: "Psoralen", slug: "psoralen", type: "furocoumarin" }],
  traditions: [
    {
      slug: "ayurveda",
      notes: "Babchi seed is a classic Ayurvedic and Unani remedy for vitiligo (patches of skin that have lost their color).",
    },
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as bu gu zhi, it's used for bone-related disorders.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Babchi is a small plant in the pea family whose seeds are widely used in China, India and other countries. Traditional uses include:\n- Vitiligo (patches of skin that have lost their color)\n- Osteoporosis (thinning bones)\n- Rheumatoid arthritis\n- Inflammatory bowel disease\n- Cancer",
      source: "wang2026",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The seeds are rich in furocoumarins, such as psoralen, which make skin very sensitive to light. Egyptian, Unani and Ayurvedic medicine all used these compounds for vitiligo, centuries before anyone understood how they worked. At controlled doses combined with light, they can bring color back to the skin. At uncontrolled doses, they can cause severe light-induced burns.\n\nTechnical detail: clinical trial evidence is concentrated almost entirely in a single compound; the review found no controlled human trial for several of the best-documented plant species.",
      source: "dadhich2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A 2026 analysis of 23 studies in rats and mice with bone loss like that after menopause found that babchi greatly improved bone density and bone structure. The authors suggested a possible dose range, but say it must be tested in people before it can be relied on.\n\nTechnical detail: bone mineral density SMD 4.32 (I² = 89%); 7 separate toxicity studies assessed ALT and AST; model-informed reference of 4.5 mg/kg psoralen (human-equivalent dose) for 7 weeks.",
      source: "yang2026",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Babchi can damage the liver, and possibly the kidneys. Liver injury after taking babchi preparations by mouth has been reported, mainly in adults. Concerns about liver toxicity limit its wider use.\n\nTechnical detail: hepatotoxicity and nephrotoxicity attributed to active constituents; processing may reduce the toxicity of some oral formulations.",
      source: "wang2026",
    },
    {
      category: "TOXICITY",
      description:
        "A 3-year-old boy developed vomiting, jaundice (yellow skin and eyes) and severe liver injury after a psoralea tincture was put around his mouth for vitiligo for about a month. He probably swallowed some of it. The tincture had a high level of psoralen. His liver took about 9 months to recover.\n\nTechnical detail: psoralen estimated at 9.6–15.5 mg/mL; treated with intravenous methylprednisolone and hepatoprotective therapy.",
      source: "wang2026",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "Be especially careful with children. Herbal products put on the skin can harm children if applied near the mouth or where they might lick or swallow them.",
      source: "wang2026",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Babchi's furocoumarins make skin very sensitive to sunlight. At uncontrolled doses, they can cause severe light-induced skin injury.\n\nTechnical detail: phototoxicity.",
      source: "dadhich2026",
    },
  ],
  symptoms: [
    { slug: "liver-safety-warnings", notes: "Can cause liver injury, including a severe case in a child exposed to a skin tincture." },
  ],
  preparations: [
    { slug: "tincture", notes: "Psoralea tinctures are applied to the skin for vitiligo; a concentrated one poisoned a child.", source: "wang2026" },
  ],
});
