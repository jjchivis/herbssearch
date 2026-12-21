import { run } from "./lib/populate-herb";

// Fava bean (Vicia faba), from a review of favism across ages (Beretta et al.
// 2023), a study of favism in children in Oman (Prashanth et al. 2025), a
// Health Canada review of foods for G6PD deficiency (La Vieille et al. 2019),
// two studies of broad beans in Parkinson's disease (Rabey et al. 1993;
// Kempster et al. 1993), a nutrition review (Martineau-Côté et al. 2022) and
// the NC State Extension and RHS plant profiles.

run({
  name: "Fava Bean",
  profile: {
    family: "Fabaceae",
    genus: "Vicia",
    species: "faba",
    nativeRange: "The Middle East",
    partsUsed: "The seeds (beans) and young pods",
  },
  sources: {
    beretta: {
      title: "Favism: Clinical Features at Different Ages",
      author: "Beretta A, Manuelli M, Cena H",
      journal: "Nutrients",
      publicationDate: "2023-01-10",
      doi: "10.3390/nu15020343",
      pmid: "36678214",
      url: "https://doi.org/10.3390/nu15020343",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    prashanth: {
      title: "Fava Bean- Versus Non-Fava Bean-Induced Acute Hemolytic Crisis in Children With Glucose-6-Phosphate Dehydrogenase Deficiency: A Prospective Comparative Study",
      author: "Prashanth GP, Al-Shafey M, Tandon A, Ismail S",
      journal: "Pediatric Blood & Cancer",
      publicationDate: "2025-05-01",
      doi: "10.1002/pbc.31609",
      pmid: "39956941",
      url: "https://doi.org/10.1002/pbc.31609",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    lavieille: {
      title: "Dietary restrictions for people with glucose-6-phosphate dehydrogenase deficiency",
      author: "La Vieille S, Lefebvre DE, Khalid AF, Decan MR, et al.",
      journal: "Nutrition Reviews",
      publicationDate: "2019-02-01",
      doi: "10.1093/nutrit/nuy053",
      pmid: "30380124",
      url: "https://doi.org/10.1093/nutrit/nuy053",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rabey: {
      title: "Broad bean (Vicia faba) consumption and Parkinson's disease",
      author: "Rabey JM, Vered Y, Shabtai H, Graff E, et al.",
      journal: "Advances in Neurology",
      publicationDate: "1993-01-01",
      pmid: "8420210",
      url: "https://pubmed.ncbi.nlm.nih.gov/8420210/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kempster: {
      title: "Motor effects of broad beans (Vicia faba) in Parkinson's disease: single dose studies",
      author: "Kempster PA, Bogetic Z, Secombei JW, Martin HD, et al.",
      journal: "Asia Pacific Journal of Clinical Nutrition",
      publicationDate: "1993-06-01",
      pmid: "24352104",
      url: "https://pubmed.ncbi.nlm.nih.gov/24352104/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    martineau: {
      title: "Faba Bean: An Untapped Source of Quality Plant Proteins and Bioactives",
      author: "Martineau-Côté D, Achouri A, Karboune S, L'Hocine L",
      journal: "Nutrients",
      publicationDate: "2022-04-07",
      doi: "10.3390/nu14081541",
      pmid: "35458103",
      url: "https://doi.org/10.3390/nu14081541",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Vicia faba (Bell Bean, Broad Bean, English Bean, Faba Bean, Fava Bean, Field Bean, Horse Bean, Windsor Bean)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/vicia-faba/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Broad Bean", type: "COMMON_NAME" },
    { name: "Faba Bean", type: "COMMON_NAME" },
    { name: "Horse Bean", type: "COMMON_NAME" },
    { name: "Windsor Bean", type: "COMMON_NAME" },
    { name: "Field Bean", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "L-DOPA", slug: "l-dopa", type: "amino acid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Dried fava beans are a staple in dishes across the Middle East, the Mediterranean, China and Ethiopia, and the green young beans and pods are eaten as a vegetable. It's also grown as animal feed and a cover crop.",
      source: "ncsu",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Fava beans are rich in protein and contain bioactive compounds, including L-DOPA and GABA. In lab studies, peptides released when the beans are digested showed antioxidant, blood sugar-lowering, blood pressure-lowering and cholesterol-lowering effects.",
      source: "martineau",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Broad beans naturally contain L-DOPA, the main drug for Parkinson's disease. In 6 people with Parkinson's who had stopped their medication, a meal of 250 g of cooked broad beans raised blood L-DOPA and clearly improved movement. Three of them developed severe involuntary movements (dyskinesias).",
      source: "rabey",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 6 people with Parkinson's, a broad bean pod mixture taken with carbidopa improved movement in 5, about as much as their usual L-DOPA tablets, and gave similar blood L-DOPA levels.",
      source: "kempster",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Fava beans are dangerous for people with G6PD deficiency, the world's most common enzyme deficiency. Fava beans are the only food with conclusive clinical evidence of triggering sudden destruction of red blood cells (hemolysis) in these people.",
      source: "lavieille",
    },
    {
      category: "TOXICITY",
      description:
        "Favism can cause jaundice, dark urine, paleness, a fast heartbeat, stomach pain, vomiting and dizziness. It's most severe in young children and pregnant women. Deaths were reported in exclusively breastfed babies, and kidney failure in adults.",
      source: "beretta",
    },
    {
      category: "TOXICITY",
      description:
        "In Oman, about half of 236 children hospitalized for G6PD-related hemolysis had eaten fava beans. These children were younger and had more severe anemia than those with other triggers.\n\nTechnical detail: mean hemoglobin on admission 4.8 vs 6.7 g/dL.",
      source: "prashanth",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Because broad beans contain L-DOPA, eating them can add to Parkinson's medication. In one study, a meal of beans caused severe involuntary movements in 3 of 6 patients.",
      source: "rabey",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "NC State Extension says favism occurs in genetically predisposed people after eating large amounts of raw seeds or breathing the pollen.",
      source: "ncsu",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "Dangerous for people with G6PD deficiency; can cause severe hemolytic anemia (favism)." },
    { slug: "pregnancy-and-childbirth", notes: "Favism is most severe in pregnant women and infants, including breastfed babies." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Dried beans are cooked in many dishes; young beans and pods are eaten as a vegetable.",
      source: "ncsu",
    },
  ],
});
