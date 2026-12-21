import { run } from "./lib/populate-herb";

// Asafoetida (Ferula assa-foetida), from a review of its traditional uses and
// pharmacology (Iranshahy & Iranshahi 2011), a trial in functional dyspepsia
// (Das et al. 2025), a systematic review of Western herbal medicines for IBS
// (Hawrelak et al. 2020), a pilot trial in PCOS (Dehparvar et al. 2024) and
// two reports of methemoglobinemia in infants (Kelly et al. 1984; Al-Qahtani
// et al. 2020).

run({
  name: "Asafoetida",
  profile: {
    family: "Apiaceae",
    genus: "Ferula",
    species: "assa-foetida",
    nativeRange: "Asia; grown commercially in Iran and Afghanistan",
    partsUsed: "A gum resin tapped from the roots",
  },
  sources: {
    iranshahy: {
      title: "Traditional uses, phytochemistry and pharmacology of asafoetida (Ferula assa-foetida oleo-gum-resin)-a review",
      author: "Iranshahy M, Iranshahi M",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2011-03-08",
      doi: "10.1016/j.jep.2010.11.067",
      pmid: "21130854",
      url: "https://doi.org/10.1016/j.jep.2010.11.067",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    das: {
      title: "Ferula asafoetida oleo-gum resin alleviates dyspepsia symptoms through modulation of microbiome-gut-brain axis: A randomized, double-blind, placebo-controlled study",
      author: "Das SS, Rm V, Aneesa PA, Joy Parappilly S, et al.",
      journal: "Medicine (Baltimore)",
      publicationDate: "2025-10-03",
      doi: "10.1097/MD.0000000000044590",
      pmid: "41054174",
      url: "https://doi.org/10.1097/MD.0000000000044590",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hawrelak: {
      title: "Western herbal medicines in the treatment of irritable bowel syndrome: A systematic review and meta-analysis",
      author: "Hawrelak JA, Wohlmuth H, Pattinson M, Myers SP, et al.",
      journal: "Complementary Therapies in Medicine",
      publicationDate: "2020-01-01",
      doi: "10.1016/j.ctim.2019.102233",
      pmid: "31987249",
      url: "https://doi.org/10.1016/j.ctim.2019.102233",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    dehparvar: {
      title: "A preliminary report comparing the effect of Asafoetida with oral contraceptive on polycystic ovarian syndrome in a double-blind randomized trial",
      author: "Dehparvar N, Garshasbi A, Niasari-Naslaji A, Alijaniha F, et al.",
      journal: "Avicenna Journal of Phytomedicine",
      publicationDate: "2024-05-01",
      doi: "10.22038/AJP.2023.23122",
      pmid: "39086865",
      url: "https://doi.org/10.22038/AJP.2023.23122",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    alqahtani: {
      title: "Severe Methemoglobinemia Secondary to Ferula asafoetida Ingestion in an Infant: A Case Report",
      author: "Al-Qahtani S, Abusham S, Alhelali I",
      journal: "Saudi Journal of Medicine & Medical Sciences",
      publicationDate: "2020-01-01",
      doi: "10.4103/sjmms.sjmms_5_18",
      pmid: "31929780",
      url: "https://doi.org/10.4103/sjmms.sjmms_5_18",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kelly: {
      title: "Methemoglobinemia in an infant treated with the folk remedy glycerited asafoetida",
      author: "Kelly KJ, Neu J, Camitta BM, Honig GR",
      journal: "Pediatrics",
      publicationDate: "1984-05-01",
      pmid: "6609339",
      url: "https://pubmed.ncbi.nlm.nih.gov/6609339/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Hingu", type: "TRADITIONAL_NAME", region: "India" },
    { name: "Heltit", type: "REGIONAL_NAME", region: "Saudi Arabia" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Asafoetida is a strong-smelling gum resin from the roots of Ferula plants. It is used as a cooking spice in many countries. It has also been used to treat asthma, digestive problems and intestinal worms.",
      source: "iranshahy",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Asafoetida has been widely used in traditional Indian, Chinese and Arab medicine for digestive problems. The resin is tapped as a milky sap from the roots of 4- to 5-year-old plants, from March to May.",
      source: "das",
    },
    {
      category: "TRADITIONAL",
      summary: "In Persian medicine, asafoetida was recommended for polycystic ovary syndrome (PCOS).",
      source: "dehparvar",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Asafoetida contains sugars, sulfur compounds and a group of compounds called sesquiterpene coumarins. In lab studies, it fought fungi and viruses, reduced inflammation and had effects on diabetes.",
      source: "iranshahy",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of placebo-controlled trials of herbal medicines for IBS found that asafoetida reduced overall IBS symptoms. It was one of only three herbs, with peppermint oil and aloe vera, whose positive results were repeated in more than one trial.\n\nTechnical detail: systematic review and meta-analysis of 33 double-blind, placebo-controlled trials of Western herbal medicines.",
      source: "hawrelak",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 14-day trial, 62 adults with ongoing indigestion took 250 mg a day of an asafoetida product or a placebo. Asafoetida reduced feeling full early, bloating and heartburn, and stools became less hard. Sleep and reaction times also improved. The product was made by a company whose staff helped run the study.\n\nTechnical detail: randomized, double-blind; functional dyspepsia; self-emulsifying hydrogel formulation (Asafin, Akay Natural Ingredients); Leuven Postprandial Distress Scale; p < .05.",
      source: "das",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small trial, 30 women with PCOS took 1 g of asafoetida a day or a low-dose birth control pill for two 21-day courses. Over the next 8 months, more women in the asafoetida group became pregnant, and their regular periods lasted longer. This was a preliminary study.\n\nTechnical detail: double-blind, randomized; pregnancy p = 0.019; regular cycles p = 0.001.",
      source: "dehparvar",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Don't give asafoetida to babies. A 3-month-old boy given an asafoetida remedy for colic turned grayish-blue and had severe trouble breathing. He had methemoglobinemia, a blood disorder that stops the blood carrying enough oxygen. He survived after treatment with high-flow oxygen. The doctors advise avoiding asafoetida remedies in infants.",
      source: "alqahtani",
    },
    {
      category: "TOXICITY",
      description:
        "An earlier report described another infant who developed methemoglobinemia after being treated with a folk remedy made from asafoetida in glycerin.",
      source: "kelly",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Asafoetida has a strong, unpleasant taste and can cause burping. The product tested in the indigestion trial was designed to avoid this, and no side effects were reported.",
      source: "das",
    },
  ],
  symptoms: [
    { slug: "indigestion", notes: "An asafoetida product eased early fullness, bloating and heartburn in a 14-day trial." },
    { slug: "bloating", notes: "Reduced bloating in a trial of people with ongoing indigestion." },
    { slug: "ibs", notes: "Reduced overall IBS symptoms in placebo-controlled trials, according to a systematic review." },
    { slug: "fertility", notes: "In a small trial of women with PCOS, more became pregnant with asafoetida than with a birth control pill." },
    { slug: "asthma-and-wheezing", notes: "A traditional asthma remedy; not studied in people." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Used as a cooking spice in many countries.", source: "iranshahy" },
    { slug: "glycerite", notes: "Asafoetida in glycerin was a folk remedy for babies; it has caused a dangerous blood disorder.", source: "kelly" },
  ],
});
