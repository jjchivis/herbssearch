import { run } from "./lib/populate-herb";

// Andiroba (Carapa guianensis), from a 2014 review of its therapeutic
// properties (Henriques & Penido), a 2024 scoping review of andiroba oil in
// inflammation and wound healing (Fonseca et al.) and a 2026 review of copaiba
// and andiroba oils in nanoformulations (Magalhães et al.).

run({
  name: "Andiroba",
  profile: {
    family: "Meliaceae",
    genus: "Carapa",
    species: "guianensis",
    nativeRange: "The Amazon rainforest, Central America and the Caribbean",
    partsUsed: "The oil pressed from the seeds (also the bark and leaves)",
  },
  sources: {
    henriques2014: {
      title: "The therapeutic properties of Carapa guianensis",
      author: "Henriques MD, Penido C",
      journal: "Current Pharmaceutical Design",
      publicationDate: "2014-01-01",
      doi: "10.2174/13816128113199990048",
      pmid: "23701562",
      url: "https://doi.org/10.2174/13816128113199990048",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    fonseca2024: {
      title: "Effects of andiroba oil (Carapa guianensis Aublet) on the immune system in inflammation and wound healing: A scoping review",
      author: "Fonseca ASAD, Monteiro IS, Dos Santos CR, Carneiro MLB, Morais SS, Araújo PL, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2024-06-12",
      doi: "10.1016/j.jep.2024.118004",
      pmid: "38432579",
      url: "https://doi.org/10.1016/j.jep.2024.118004",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    magalhaes2026: {
      title: "Exploring Copaiba and Andiroba Oils: A Comprehensive Review of Composition, Physicochemical Properties and Pharmacological Activities in Advanced Delivery Systems",
      author: "Magalhães ALP, Moura NSP, Lemos JA, Ferreira CA, Townsend DM, Silva JO, et al.",
      journal: "Pharmaceutics",
      publicationDate: "2026-05-23",
      doi: "10.3390/pharmaceutics18060642",
      pmid: "42357260",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13304885/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Andiroba Oil", type: "COMMON_NAME" },
    { name: "Carapa Oil", type: "COMMON_NAME" },
    { name: "Andirobeira", type: "TRADITIONAL_NAME", region: "Brazil" },
  ],
  constituents: [
    { name: "Limonoids", slug: "limonoids", type: "tetranortriterpenoid" },
    { name: "Gedunin", slug: "gedunin", type: "tetranortriterpenoid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Andiroba is a tall rainforest tree of the mahogany family. Almost every part of it is used in folk medicine in Brazil and other Amazon countries. Its seed oil is the most important. Traditional peoples, especially in the Brazilian Amazon, use the oil for:\n- Wounds and skin problems\n- Inflammation and rheumatism (joint and muscle pain)\n- Infections\n- Fever",
      source: "fonseca2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A 2024 review of 22 studies, mostly in animals, found that andiroba oil reduced inflammation and helped wounds of many kinds heal. It reduced swelling, helped new skin and blood vessels form, and helped repair cells called fibroblasts recover. Some newer forms of the oil, such as gels, films and nanoemulsions, worked better than the plain oil.\n\nTechnical detail: reduced leukocyte infiltration and apoptotic cells; increased phagocytic activity and growth factors; stimulated glucocorticoid production; studies published 2005–2021.",
      source: "fonseca2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Andiroba's effects are thought to come from compounds called limonoids, such as gedunin. In rodents, the oil and these compounds reduced swelling and allergic reactions. They also calmed the immune cells that drive inflammation and allergy.\n\nTechnical detail: tetranortriterpenoids (6α-acetoxygedunin, 7-deacetoxy-7-oxogedunin, andirobin, gedunin, methyl angolensate) inhibited histamine-, bradykinin- and PAF-induced edema, IL-5, CCL11/eotaxin, TNF-α and IL-1β, via NF-κB.",
      source: "henriques2014",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Andiroba oil doesn't mix with water, which limits how well the body can use it. Packaging it in tiny particles (nanoencapsulation) improved its effects on inflammation, germs and wound healing in lab studies. Reported makeup of the oil varies between studies, because there are no standard methods to extract or test it.",
      source: "magalhaes2026",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Most andiroba research has been done in animals and cells. There are few studies in people, so its safety on the skin or taken by mouth hasn't been well established.",
      source: "fonseca2024",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "The makeup of andiroba oil varies between products, because there are no standard ways of extracting and testing it.",
      source: "magalhaes2026",
    },
  ],
  symptoms: [
    { slug: "wounds-and-burns", notes: "Traditionally applied to wounds; the oil helped wounds heal in animal studies." },
    { slug: "skin-irritation", notes: "Traditionally used for skin problems; reduced inflammation in animals." },
    { slug: "joint-discomfort", notes: "Traditionally used in the Amazon for rheumatism." },
  ],
  preparations: [
    { slug: "oil", notes: "The seed oil is rubbed on the skin; gels and nanoemulsions are being developed.", source: "fonseca2024" },
  ],
});
