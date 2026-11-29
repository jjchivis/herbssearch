import { run } from "./lib/populate-herb";

// Açaí (Euterpe oleracea), from a 2026 review of its science and uses
// (Delphim et al.), a 2025 meta-analysis of its effect on blood fats
// (Candeloro et al.), a 2026 systematic review of food-borne Chagas disease
// outbreaks (Useche et al.) and a 2026 study linking acute Chagas disease in
// Pará, Brazil, to the açaí production chain (Oliveira et al.).

run({
  name: "Açaí",
  profile: {
    family: "Arecaceae",
    genus: "Euterpe",
    species: "oleracea",
    nativeRange: "The Amazon basin",
    partsUsed: "The fruit pulp (as juice, frozen pulp or powder)",
  },
  sources: {
    delphim2026: {
      title: "Bibliometric Insights and Recent Advances in the Science, Technology, and Sustainability of Açaí (Euterpe oleracea) from Amazonian Staple to Global Superfruit",
      author: "Delphim AC, Teixeira GL, Pereira-Netto AB",
      journal: "Foods",
      publicationDate: "2026-06-18",
      doi: "10.3390/foods15122203",
      pmid: "42354171",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13298187/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    candeloro2025: {
      title: "Investigating the Impact of Açai (Euterpe oleracea) on Lipid Profile: A Comprehensive Systematic Review and Meta-Analysis",
      author: "Candeloro BM, Bitencourt THB, Elias SFR, Rauli MC, Brandão IB, Barbalho SM, et al.",
      journal: "Nutrition Bulletin",
      publicationDate: "2025-02-17",
      doi: "10.1111/nbu.12735",
      pmid: "39960343",
      url: "https://doi.org/10.1111/nbu.12735",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    useche2026: {
      title: "Orally transmitted Chagas disease outbreaks in Latin America: a comprehensive systematic review and public health implications",
      author: "Useche YM, Dinatale B, Bottasso OA, Pérez AR, Savino W",
      journal: "Frontiers in Public Health",
      publicationDate: "2026-09-08",
      doi: "10.3389/fpubh.2026.1911186",
      pmid: "42774413",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13593863/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    oliveira2026: {
      title: "Epidemiology of Acute Chagas Disease in the Amazon: Association between the açaí production chain and case reports in Pará state, Brazil",
      author: "Oliveira MG, Walsh-Monteiro A, Araújo JF, Oliveira MA",
      journal: "Revista da Sociedade Brasileira de Medicina Tropical",
      publicationDate: "2026-03-30",
      doi: "10.1590/0037-8682-0360-2025",
      pmid: "41920169",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13035243/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Acai", type: "COMMON_NAME" },
    { name: "Açaí Berry", type: "COMMON_NAME" },
    { name: "Açaí Palm", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Anthocyanins", slug: "anthocyanins", type: "flavonoid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Açaí is the small dark purple fruit of a palm native to the Amazon basin. Long a staple food in the Amazon, it's now sold worldwide as a \"superfruit\". The pulp is rich in anthocyanins (dark plant pigments), polyphenols, healthy fats and fiber.\n\nTechnical detail: main anthocyanin cyanidin-3-glucoside; fats include oleic and linoleic acids.",
      source: "delphim2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, açaí has acted as an antioxidant and reduced inflammation, and has been studied for protecting the heart and liver and against weight gain. Evidence in people is still limited.",
      source: "delphim2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review of 8 studies with 411 adults found that açaí didn't change LDL cholesterol, HDL cholesterol, total cholesterol or triglycerides.\n\nTechnical detail: LDL-C MD 6.06 mg/dL (95% CI −0.03 to 12.48; p = 0.06); HDL-C 0.30; total cholesterol 2.94; triglycerides 2.05 (all non-significant).",
      source: "candeloro2025",
    },
  ],
  safety: [
    {
      category: "CONTAMINATION",
      description:
        "Açaí pulp or juice can be contaminated with the parasite that causes Chagas disease, a serious infection. Açaí was the food most often linked to outbreaks of Chagas disease caught from food in Brazil (32 of 64 outbreaks). Across Latin America, these outbreaks have killed about 6 in 100 people affected.\n\nTechnical detail: Trypanosoma cruzi; 114 outbreaks, 1,293 cases and 77 deaths (case fatality 5.95%) from 1965 to 2024; mainly sylvatic TcI/TcIV lineages and Rhodnius vectors.",
      source: "useche2026",
    },
    {
      category: "CONTAMINATION",
      description:
        "In Pará, Brazil, 87% of acute Chagas disease cases from 2013 to 2023 were caught by mouth, and cases rose and fell with the açaí harvest. The authors call for food safety measures across the whole açaí production chain.",
      source: "oliveira2026",
    },
  ],
  symptoms: [
    {
      slug: "high-cholesterol",
      notes: "A review of 8 studies found açaí didn't change cholesterol or triglycerides.",
    },
  ],
});
