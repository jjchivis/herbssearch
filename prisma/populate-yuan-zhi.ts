import { run } from "./lib/populate-herb";

// Yuan Zhi (Polygala tenuifolia), the Chinese medicine Polygalae Radix, from
// a 2020 review of its traditional uses, pharmacology and toxicology (Zhao et
// al.) and a 2024 review of its compounds, pharmacology and toxicology (Liu et
// al.). No human trials of the herb on its own were found.

run({
  name: "Yuan Zhi",
  profile: {
    family: "Polygalaceae",
    genus: "Polygala",
    species: "tenuifolia",
    nativeRange: "Northern China, Korea, Mongolia and Siberia",
    partsUsed: "The dried root",
  },
  sources: {
    zhao2020: {
      title: "Polygalae Radix: A review of its traditional uses, phytochemistry, pharmacology, toxicology, and pharmacokinetics",
      author: "Zhao X, Cui Y, Wu P, Zhao P, Zhou Q, Zhang Z, et al.",
      journal: "Fitoterapia",
      publicationDate: "2020-11-01",
      doi: "10.1016/j.fitote.2020.104759",
      pmid: "33069838",
      url: "https://doi.org/10.1016/j.fitote.2020.104759",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    liu2024: {
      title: "Polygalae Radix: review of metabolites, pharmacological activities and toxicology",
      author: "Liu M, Wang X, Gao D",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2024-05-30",
      doi: "10.3389/fphar.2024.1420853",
      pmid: "38873413",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11169621/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Chinese Senega", type: "COMMON_NAME" },
    { name: "Thinleaf Milkwort", type: "COMMON_NAME" },
    { name: "Polygalae Radix", type: "TRADITIONAL_NAME" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Used to improve memory and thinking, and for insomnia, forgetfulness, low mood, cough and palpitations.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Yuan zhi is the dried root of a small Chinese milkwort plant. In traditional Chinese medicine it's used to improve memory and thinking. It's also widely used in China for:\n- Insomnia\n- Forgetfulness\n- Depression\n- Cough\n- Palpitations (a fast or pounding heartbeat)",
      source: "zhao2020",
    },
    {
      category: "PRECLINICAL",
      summary:
        "More than 160 compounds have been found in the root, including saponins, xanthones and oligosaccharide esters. In lab and animal studies, it protected the nervous, immune, heart and breathing systems, and acted as an antioxidant and against seizures.",
      source: "liu2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Other lab and animal studies report calming and sleep-promoting effects, and effects against depression, inflammation, viruses, tumors, aging and irregular heartbeat.\n\nTechnical detail: reported activities include neuroprotective, antidepressant, hypnotic-sedative, anti-inflammatory, antiviral, antitumor, antioxidant, antiaging and antiarrhythmic effects.",
      source: "zhao2020",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Raw yuan zhi root can irritate the throat. Large doses or long-term use can irritate the stomach and gut. Its saponins are the main irritating compounds, so it's usually processed or combined with other herbs to reduce this.",
      source: "liu2024",
    },
  ],
  symptoms: [
    {
      slug: "memory-and-thinking",
      notes: "Used in traditional Chinese medicine to improve memory; not yet tested on its own in well-designed human trials.",
    },
    {
      slug: "occasional-sleeplessness",
      notes: "A traditional Chinese remedy for insomnia; calming effects seen in animal studies.",
    },
  ],
});
