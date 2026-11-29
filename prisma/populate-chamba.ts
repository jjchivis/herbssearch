import { run } from "./lib/populate-herb";

// Chambá (Justicia pectoralis), from a 2026 preclinical efficacy and safety
// study of a standardized extract (Tolouei et al.), a 2010 lab study of its
// estrogenic effects (Locklear et al.), a 2010 mouse anxiety study (Venâncio
// et al.), a 2015 guinea-pig asthma study from Jamaica (Cameron et al.) and a
// 2020 rat pregnancy safety study (Carvalho et al.).

run({
  name: "Chambá",
  profile: {
    family: "Acanthaceae",
    genus: "Justicia",
    species: "pectoralis",
    nativeRange: "Central America, the Caribbean and tropical South America",
    partsUsed: "The leaves and stems (aerial parts)",
  },
  sources: {
    tolouei2026: {
      title: "Preclinical safety and anti-inflammatory activity of a standardized Justicia pectoralis Jacq. extract in experimental models of respiratory inflammation",
      author: "Tolouei SEL, Macedo Júnior SJ, Potrich FB, de Andrade EL, Dos Santos AÁ, Freitas CS, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2026-02-21",
      doi: "10.1016/j.jep.2026.121411",
      pmid: "41730399",
      url: "https://doi.org/10.1016/j.jep.2026.121411",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    locklear2010: {
      title: "Estrogenic and progestagenic effects of extracts of Justicia pectoralis Jacq., an herbal medicine from Costa Rica used for the treatment of menopause and PMS",
      author: "Locklear TD, Huang Y, Frasor J, Doyle BJ, Perez A, Gomez-Laurito J, et al.",
      journal: "Maturitas",
      publicationDate: "2010-05-07",
      doi: "10.1016/j.maturitas.2010.04.001",
      pmid: "20452152",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3001348/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    venancio2010: {
      title: "Anxiolytic-like effects of standardized extract of Justicia pectoralis (SEJP) in mice: Involvement of GABA/benzodiazepine in receptor",
      author: "Venâncio ET, Rocha NF, Rios ER, Feitosa ML, Linhares MI, Melo FH, et al.",
      journal: "Phytotherapy Research",
      publicationDate: "2010-08-25",
      doi: "10.1002/ptr.3274",
      pmid: "20737656",
      url: "https://doi.org/10.1002/ptr.3274",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    cameron2015: {
      title: "Preliminary Investigations of the Anti-asthmatic Properties of the Aqueous Extract of Justicia pectoralis (Fresh Cut)",
      author: "Cameron C, Jacob AS, Thomas EA, Levy AS",
      journal: "The West Indian Medical Journal",
      publicationDate: "2015-05-04",
      doi: "10.7727/wimj.2014.149",
      pmid: "26624581",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4909061/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    carvalho2020: {
      title: "Assessing the safety of using the dry extract of Justicia pectoralis Jacq. (Acanthaceae) during pregnancy of Wistar rats",
      author: "Carvalho M, Caixeta GAB, Lima ARS, Teófilo MNG, Cruvinel WM, Gomes CM, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2020-11-30",
      doi: "10.1016/j.jep.2020.113618",
      pmid: "33271244",
      url: "https://doi.org/10.1016/j.jep.2020.113618",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Chamba", type: "COMMON_NAME" },
    { name: "Tilo", type: "TRADITIONAL_NAME", region: "Latin America" },
    { name: "Anador", type: "TRADITIONAL_NAME", region: "Brazil" },
    { name: "Fresh Cut", type: "COMMON_NAME", region: "Jamaica" },
  ],
  constituents: [{ name: "Coumarin", slug: "coumarin", type: "coumarin" }],
  traditions: [
    {
      slug: "caribbean-folk-medicine",
      notes: "In Jamaica, a leaf extract of \"fresh cut\" is used to ease breathing difficulty and wheezing in people with asthma.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Chambá is a small herb of the acanthus family, with lilac-pink flowers, used widely in Latin American folk medicine. It's known there as tilo, chambá and anador. Traditional uses include:\n- Coughs and other breathing problems, to loosen mucus and open the airways\n- Calming nerves and anxiety, and to help with sleep\n- Menopause symptoms",
      source: "carvalho2020",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Costa Rica, chambá is used for menopause symptoms and painful periods. In lab tests, its extract acted on the body's estrogen and progesterone receptors and reduced inflammation. This may explain its traditional use, but it hasn't been tested in women.\n\nTechnical detail: methanol extract bound ERα, ERβ and the progesterone receptor and inhibited COX-2 (IC50 4.8 µg/mL); weakly enhanced MCF-7 cell growth, not statistically significant.",
      source: "locklear2010",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats, a standardized chambá extract was absorbed quickly. It helped clear mucus, calmed coughing, and reduced airway inflammation and damage in an asthma model.\n\nTechnical detail: extract TI-138; peak plasma coumarin about 1.5 µg/mL and o-coumaric acid 2.0 µg/mL at 0.25 h; suppressed Il4, Il13, Il17a, Tnf and other immune genes.",
      source: "tolouei2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In guinea pigs, a leaf extract reduced skin reactions to histamine (the chemical behind allergic reactions). In lab tests, it also relaxed airway muscle tightened by histamine. This supports its folk use for asthma and allergies.",
      source: "cameron2015",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In mice, a chambá extract reduced anxious behavior in a similar way to the anti-anxiety drug diazepam, without making them sleepy or less active.\n\nTechnical detail: 50–200 mg/kg; effect reversed by flumazenil, suggesting GABA-A/benzodiazepine receptor involvement.",
      source: "venancio2010",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "In formal animal safety tests, a standardized extract didn't damage DNA and had acceptable toxicity at normal doses. It hasn't been tested for safety in people.",
      source: "tolouei2026",
    },
    {
      category: "PREGNANCY",
      description:
        "In pregnant rats, a dry chambá extract didn't harm the mothers or cause birth defects. There are no studies in pregnant women.\n\nTechnical detail: 300, 600 or 1,200 mg/kg from gestational day 0 to 20.",
      source: "carvalho2020",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Chambá has estrogen-like activity in lab tests. Whether it affects hormone treatments or hormone-sensitive conditions hasn't been studied.",
      source: "locklear2010",
    },
  ],
  symptoms: [
    { slug: "cough", notes: "Traditionally used for coughs; calmed coughing and helped clear mucus in rats." },
    { slug: "asthma-and-wheezing", notes: "A Jamaican folk remedy for wheezing; reduced airway inflammation in animal studies." },
    { slug: "anxiety", notes: "Traditionally used as a calming herb; reduced anxious behavior in mice." },
    { slug: "menopause-symptoms", notes: "Used in Costa Rica for menopause; has estrogen-like activity in lab tests." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "The leaves are made into tea in Latin American folk medicine.", source: "carvalho2020" },
    { slug: "extract", notes: "A standardized extract is being developed for respiratory use.", source: "tolouei2026" },
  ],
});
