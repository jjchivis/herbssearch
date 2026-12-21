import { run } from "./lib/populate-herb";

// Ylang Ylang (Cananga odorata), from a review of traditional uses (Tan et
// al. 2015), inhalation studies (Hongratanaworakit & Buchbauer 2004; Jung et
// al. 2013), trials in labor (Sirkeci et al. 2023) and children at the dentist
// (Patil et al. 2025), a food-safety assessment (Burdock & Carabin 2008), a
// report of work-related skin allergy (Romaguera & Vilaplana 2000) and the
// Royal Horticultural Society plant profile.

run({
  name: "Ylang Ylang",
  profile: {
    family: "Annonaceae",
    genus: "Cananga",
    species: "odorata",
    nativeRange: "South and Southeast Asia",
    partsUsed: "The flowers, mainly as an essential oil",
  },
  sources: {
    tan: {
      title: "Traditional Uses, Phytochemistry, and Bioactivities of Cananga odorata (Ylang-Ylang)",
      author: "Tan LT, Lee LH, Yin WF, Chan CK, et al.",
      journal: "Evidence-Based Complementary and Alternative Medicine",
      publicationDate: "2015-01-01",
      doi: "10.1155/2015/896314",
      pmid: "26294929",
      url: "https://doi.org/10.1155/2015/896314",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hongratanaworakit: {
      title: "Evaluation of the harmonizing effect of ylang-ylang oil on humans after inhalation",
      author: "Hongratanaworakit T, Buchbauer G",
      journal: "Planta Medica",
      publicationDate: "2004-07-01",
      doi: "10.1055/s-2004-827186",
      pmid: "15303255",
      url: "https://doi.org/10.1055/s-2004-827186",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jung: {
      title: "Effects of Ylang-Ylang aroma on blood pressure and heart rate in healthy men",
      author: "Jung DJ, Cha JY, Kim SE, Ko IG, et al.",
      journal: "Journal of Exercise Rehabilitation",
      publicationDate: "2013-04-01",
      doi: "10.12965/jer.130007",
      pmid: "24278868",
      url: "https://doi.org/10.12965/jer.130007",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    sirkeci: {
      title: "The effect of ylang oil and lemon oil inhalation on labor pain and anxiety pregnant women: A randomized controlled trial",
      author: "Sirkeci I, Cagan O, Koc S",
      journal: "Complementary Therapies in Clinical Practice",
      publicationDate: "2023-08-01",
      doi: "10.1016/j.ctcp.2023.101748",
      pmid: "37054616",
      url: "https://doi.org/10.1016/j.ctcp.2023.101748",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    patil: {
      title: "Ylang-ylang and lavender aromatherapy for paediatric dental anxiety: A randomized control trial in first restorative appointment",
      author: "Patil AN, Kamble SN, Shelke P, Telang P, et al.",
      journal: "Bioinformation",
      publicationDate: "2025-10-31",
      doi: "10.6026/973206300213686",
      pmid: "41623781",
      url: "https://doi.org/10.6026/973206300213686",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    burdock: {
      title: "Safety assessment of Ylang-Ylang (Cananga spp.) as a food ingredient",
      author: "Burdock GA, Carabin IG",
      journal: "Food and Chemical Toxicology",
      publicationDate: "2008-02-01",
      doi: "10.1016/j.fct.2007.09.105",
      pmid: "17980945",
      url: "https://doi.org/10.1016/j.fct.2007.09.105",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    romaguera: {
      title: "Occupational contact dermatitis from ylang-ylang oil",
      author: "Romaguera C, Vilaplana J",
      journal: "Contact Dermatitis",
      publicationDate: "2000-10-01",
      pmid: "11011949",
      url: "https://pubmed.ncbi.nlm.nih.gov/11011949/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Cananga odorata (annona Asiatic)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/126782/cananga-odorata/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Ylang-Ylang", type: "COMMON_NAME" },
    { name: "Ilang-Ilang", type: "COMMON_NAME" },
    { name: "Cananga", type: "COMMON_NAME" },
    { name: "Macassa Oil", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Linalool", slug: "linalool", type: "volatile oil" },
    { name: "Benzyl Benzoate", slug: "benzyl-benzoate", type: "ester" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Ylang ylang is grown on a large scale for the oil steam-distilled from its flowers. The oil is an important raw material for perfumes and is also used in foods. Linalool gives it much of its floral smell. Traditionally, the plant was used for malaria, stomach complaints, asthma, gout and rheumatism.",
      source: "tan",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In aromatherapy, ylang ylang oil is believed to help with depression, high blood pressure and anxiety. These beliefs come from tradition, not from large trials.",
      source: "tan",
    },
    {
      category: "TRADITIONAL",
      summary: "Ylang ylang is a tree in the Annonaceae (custard apple) family, native to South and Southeast Asia.",
      source: "rhs",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a study of 24 healthy volunteers, breathing ylang ylang oil lowered blood pressure and pulse compared with an odorless placebo. People also felt more attentive and alert, not sleepier. The researchers thought the effects came mainly from how people experienced the smell.",
      source: "hongratanaworakit",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small study, 29 healthy men were split into a ylang ylang group and a control group. Breathing the aroma lowered blood pressure and heart rate.\n\nTechnical detail: YY group n = 15, control n = 14; systolic and diastolic blood pressure and heart rate (in 10 of 12 ECG leads) fell significantly.",
      source: "jung",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 45 women giving birth for the first time, breathing ylang ylang oil or lemon oil during labor lowered pain scores compared with no oil. It didn't reduce anxiety.\n\nTechnical detail: randomized, 15 per group; mean pain at 5–7 cm dilation 7.30 (ylang ylang) and 6.90 (lemon) vs 9.20 (control), p = 0.005; anxiety p = 0.663.",
      source: "sirkeci",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 60 children aged 6 to 10 at their first dental filling, ylang ylang or lavender oil reduced anxiety compared with a placebo. Ylang ylang lowered pulse rate the most.",
      source: "patil",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Ylang ylang oil can cause allergic skin reactions in people and animals. It isn't clear which part of the oil is to blame.",
      source: "burdock",
    },
    {
      category: "ALLERGY",
      description: "Skin allergy to ylang ylang oil has been reported as a work-related problem.",
      source: "romaguera",
    },
    {
      category: "DOSAGE",
      description:
        "As a food flavoring, ylang ylang oil is eaten in tiny amounts. A safety review found no sign of harm at these levels, and no reports of allergic reactions from food. There is almost no other toxicity data.\n\nTechnical detail: estimated intake from flavoring 0.0001 mg/kg/day.",
      source: "burdock",
    },
  ],
  symptoms: [
    { slug: "anxiety", notes: "Inhaled ylang ylang oil reduced dental anxiety in children, but not anxiety during labor." },
    { slug: "high-blood-pressure", notes: "Breathing the aroma lowered blood pressure in two small studies of healthy people." },
    { slug: "pregnancy-and-childbirth", notes: "Inhaled ylang ylang oil lowered labor pain scores in a small trial." },
  ],
  preparations: [
    { slug: "essential-oil", notes: "The oil is steam-distilled from fresh flowers and was inhaled in studies.", source: "tan" },
  ],
});
