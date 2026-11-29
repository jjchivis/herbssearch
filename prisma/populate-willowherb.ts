import { run } from "./lib/populate-herb";

// Willowherb (Epilobium angustifolium, fireweed, and E. parviflorum), from the
// EMA European Union herbal monograph on Epilobium herba (EMA/HMPC/712511/2014),
// a 2025 lab study of fireweed leaf extracts and oenothein B (Uogintaite et al.)
// and a 2026 study of a willowherb-containing supplement for urinary symptoms
// (Chiavaroli et al.).

run({
  name: "Willowherb",
  profile: {
    family: "Onagraceae",
    genus: "Epilobium",
    species: "angustifolium",
    nativeRange: "Across the cooler parts of the Northern Hemisphere, including Europe, Asia and North America",
    partsUsed: "The dried flowering tops (aerial parts)",
  },
  sources: {
    ema: {
      title: "European Union herbal monograph on Epilobium angustifolium L. and/or Epilobium parviflorum Schreb., herba (EMA/HMPC/712511/2014)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-epilobium-angustifolium-l-andor-epilobium-parviflorum-schreb-herba_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    uogintaite2025: {
      title: "Effect of Fireweed (Chamerion angustifolium L.) Extracts and Oenothein B on Colon Cancer Cells: Impact of Leaf Fermentation on Viability and Mitochondrial Function",
      author: "Uogintaite D, Baniene R, Jasukaitiene A, Marksa M, Lasinskas M, Jariene E, et al.",
      journal: "Medicina",
      publicationDate: "2025-10-31",
      doi: "10.3390/medicina61111957",
      pmid: "41303794",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12654776/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chiavaroli2026: {
      title: "Protective Effects Induced by a Novel Food Supplement Based on Epilobium angustifolium, Ptychopetalum olacoides, Ginkgo biloba, and Equisetum arvense Extracts and Citrulline in the Lower Urinary Tract: Preclinical and Clinical Evidence",
      author: "Chiavaroli A, Acquaviva A, Simone SCD, Salvatore S, Messina S, Morgante C, et al.",
      journal: "Phytotherapy Research",
      publicationDate: "2026-09-01",
      doi: "10.1002/ptr.70438",
      pmid: "42680212",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13753675/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Fireweed", type: "COMMON_NAME" },
    { name: "Rosebay Willowherb", type: "COMMON_NAME" },
    { name: "Small-flowered Willowherb", type: "COMMON_NAME" },
    { name: "Ivan Chai", type: "TRADITIONAL_NAME", region: "Russia" },
    { name: "Chamerion angustifolium", type: "SCIENTIFIC_SYNONYM" },
    { name: "Epilobium parviflorum", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [{ name: "Oenothein B", slug: "oenothein-b", type: "ellagitannin" }],
  traditions: [
    {
      slug: "european-folk-medicine",
      notes: "Willowherb tea is a traditional European remedy for urinary symptoms in men with an enlarged prostate.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Willowherb includes fireweed (Epilobium angustifolium), a tall plant with spikes of pink-purple flowers, and the small-flowered willowherb (E. parviflorum). Based on long-standing use, European regulators accept either one as a traditional herbal medicine. It's used to relieve urinary symptoms caused by a benign (non-cancerous) enlarged prostate, after a doctor has ruled out anything serious.\n\nThis is based on long use, not on clinical trials.\n\nTechnical detail: traditional-use indication for lower urinary tract symptoms related to benign prostatic hyperplasia (BPH).",
      source: "ema",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The European guidance for adult men is 1.5 to 2 g of the cut dried herb in 250 mL of boiling water as a tea, twice a day. It can be used long term.",
      source: "ema",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a look back at 59 men with an enlarged prostate and urinary symptoms, a supplement containing fireweed and 4 other ingredients, mostly taken with standard medicines, was linked to better urine flow and symptoms. The study wasn't randomized and didn't test fireweed alone.\n\nTechnical detail: retrospective, multicentre; Oxyfil (E. angustifolium, Ptychopetalum olacoides, Ginkgo biloba, Equisetum arvense, citrulline); also reduced LPS-induced COX-2, iNOS, TNFα and IL-6 gene expression in isolated mouse prostate.",
      source: "chiavaroli2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests on colon cancer cells, water extracts of fireweed leaves, and their main compound oenothein B, reduced how many cells survived and how well their mitochondria (the cell's energy factories) worked. Fermenting the leaves made the extracts slightly weaker.\n\nTechnical detail: Caco-2 cells, 48 h; IC50 0.843 mg/mL (unfermented), 1.548 and 1.931 mg/mL (fermented 24 and 48 h), oenothein B 0.09 mg/mL (57 µM).",
      source: "uogintaite2025",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "See a doctor first to rule out serious conditions. See a doctor promptly if, while using it, you get:\n- Fever\n- Spasms\n- Blood in the urine\n- Pain when urinating\n- Difficulty passing urine\n\nAlso see a doctor if your symptoms get worse.",
      source: "ema",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "No side effects or medicine interactions are known. Don't use it if you're allergic to willowherb. It isn't meant for anyone under 18.",
      source: "ema",
    },
  ],
  symptoms: [
    { slug: "enlarged-prostate", notes: "Accepted in Europe as a traditional tea for urinary symptoms of a benign enlarged prostate." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "1.5 to 2 g of dried herb in 250 mL of boiling water, twice a day.", source: "ema" },
  ],
});
