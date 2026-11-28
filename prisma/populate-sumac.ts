import { run } from "./lib/populate-herb";

// Sumac, the Middle Eastern spice (Rhus coriaria), from a 2026 meta-analysis
// of 15 trials on metabolic health (Jafari et al.), a 2025 meta-analysis of 7
// trials on C-reactive protein (Jazinaki et al.), a 2024 randomized trial of a
// sumac gel for mouth ulcers (Rezvani et al.), a 2026 study noting its use as a
// spice and remedy in the Middle East (Fumagalli et al.) and a 2026 trial
// protocol describing its place in Persian medicine (Mojahedi et al.).
// Not the same plant as Smooth Sumac (Rhus glabra) or poison sumac.
// No illustration yet: imageUrl is left empty until the user sends one.

run({
  name: "Sumac",
  profile: {
    family: "Anacardiaceae",
    genus: "Rhus",
    species: "coriaria",
    nativeRange: "The Mediterranean and the Middle East",
    partsUsed: "The dried, ground red fruits (the spice)",
  },
  sources: {
    jafari2026: {
      title: "Sumac (Rhus coriaria L.) and Human Metabolic Health: A Systematic Review and Meta-Analysis",
      author: "Jafari A, ParsiNezhad B, AhmadianMoghaddam M, Hasani M, Rasaei N, Saeedi-Boroujeni A, et al.",
      journal: "Endocrinology, Diabetes & Metabolism",
      publicationDate: "2026-01-01",
      doi: "10.1002/edm2.70135",
      pmid: "41329614",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12671535/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    jazinaki2025: {
      title: "Sumac (Rhus coriaria L.) Supplementation on High-Sensitivity C-Reactive Protein Concentrations in Adults: A Systematic Review and Dose-Response Meta-Analysis",
      author: "Jazinaki MS, Bahari H, Rahnama I, Safarian M, Malekahmadi M",
      journal: "Current Developments in Nutrition",
      publicationDate: "2025-09-07",
      doi: "10.1016/j.cdnut.2025.107555",
      pmid: "41069418",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12504994/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    rezvani2024: {
      title: "Comparison of Two Oral Pastes Containing Triamcinolone and Rhus Coriaria L. for Treating Minor Aphthous Lesions",
      author: "Rezvani Z, Cheshme Soltani MT, Mirzadeh M, Gheibi N, Mokhlesi A, Mokhlesi A, Zarabadipour M",
      journal: "International Dental Journal",
      publicationDate: "2024-10-08",
      doi: "10.1016/j.identj.2024.09.008",
      pmid: "39379281",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11976610/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    fumagalli2026: {
      title: "In vivo and in vitro investigation of skin anti-inflammatory effect of Sumac (Rhus coriaria L.)",
      author: "Fumagalli M, Martinelli G, Sosa S, Tang Z, Carlin M, El Haddad SM, et al.",
      journal: "Inflammopharmacology",
      publicationDate: "2026-08-26",
      doi: "10.1007/s10787-026-02368-2",
      pmid: "42645720",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13558293/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mojahedi2026: {
      title: "Sumac (Rhus coriaria L.) Capsules for the management of hypermenorrhea: Protocol for a randomized triple-blind trial",
      author: "Mojahedi M, Rezaei A, Fili R, Behmanesh F, Memariani Z, Nikpour M, et al.",
      journal: "PLoS One",
      publicationDate: "2026-11-11",
      doi: "10.1371/journal.pone.0361956",
      pmid: "43013501",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13754152/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Sicilian Sumac", type: "COMMON_NAME" },
    { name: "Tanner's Sumac", type: "COMMON_NAME" },
    { name: "Elm-leaved Sumac", type: "COMMON_NAME" },
    { name: "Sumaq", type: "REGIONAL_NAME", region: "Middle East" },
  ],
  constituents: [
    { name: "Gallic Acid", slug: "gallic-acid", type: "phenolic acid" },
    { name: "Tannins", slug: "tannins", type: "polyphenol" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Sumac is a shrub from the Mediterranean and Middle East. Its tangy, dark red ground fruit is a popular spice. It's also used as a medicinal remedy in Middle Eastern countries, including on skin injuries.\n\nTechnical detail: the fruit is rich in flavonoids, tannins, polyphenols and organic acids.",
      source: "fumagalli2026",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In traditional Persian medicine, sumac is valued for being astringent (tightening tissues) and for helping to stop bleeding. It's currently being tested in a trial for heavy menstrual periods.\n\nTechnical detail: these properties are attributed to its tannins and flavonoids.",
      source: "mojahedi2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In mice with inflamed skin, sumac fruit extracts applied to the skin reduced the inflammation. Earlier lab work had shown the same effect in human skin cells.\n\nTechnical detail: acetone and ethanol fruit extracts tested in a croton oil-induced dermatitis model; prior in vitro anti-inflammatory activity in HaCaT keratinocytes.",
      source: "fumagalli2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review pooled 15 trials with 917 people who took sumac for 4 to 12 weeks. Sumac improved blood sugar and blood fats (cholesterol and triglycerides). It didn't change weight, waist size or inflammation markers.\n\nTechnical detail: random-effects meta-analysis with dose-response modelling; glycemic outcomes (fasting glucose, HOMA-IR, insulin) and lipid outcomes improved; anthropometric and inflammatory outcomes did not. Risk of bias: low in 9 trials, moderate in 4, high in 2.",
      source: "jafari2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review of 7 trials found that sumac slightly lowered C-reactive protein, a blood marker of inflammation. Results varied between trials. The drop was clearest in people with fatty liver disease.\n\nTechnical detail: hs-CRP SMD −0.33 (95% CI −0.64 to −0.02; P = 0.03); I² = 60.2%.",
      source: "jazinaki2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial with 60 people with mouth ulcers (canker sores), a sumac gel healed the ulcers fastest. It also shrank them most and eased pain more than a steroid paste or a placebo. The authors say more studies are needed.\n\nTechnical detail: triple-blind randomized trial comparing sumac adhesive gel, Triadent (triamcinolone) oral paste and placebo; outcomes were healing time, lesion size and VAS pain.",
      source: "rezvani2024",
    },
  ],
  safety: [
    {
      category: "DOSAGE",
      description:
        "In trials, people took sumac powder in capsules for 4 to 12 weeks, often at 3 g a day or more. There's no established dose.",
      source: "jafari2026",
    },
  ],
  symptoms: [
    {
      slug: "high-blood-sugar",
      notes: "A review of 15 trials found sumac improved fasting blood sugar and insulin sensitivity.",
    },
    {
      slug: "high-cholesterol",
      notes: "A review of 15 trials found sumac improved cholesterol and triglycerides.",
    },
  ],
});
