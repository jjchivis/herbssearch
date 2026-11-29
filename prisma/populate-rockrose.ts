import { run } from "./lib/populate-herb";

// Rockrose (Cistus × incanus), from a 2009 placebo-controlled trial in upper
// respiratory infections (Kalus et al.), a 2024 chewing-gum trial in gingivitis
// with Scutellaria lateriflora (Di Minno et al.) and a 2025 review of the genus
// (Kielar et al.).

run({
  name: "Rockrose",
  profile: {
    family: "Cistaceae",
    genus: "Cistus",
    species: "× incanus",
    nativeRange: "The Mediterranean region",
    partsUsed: "The leaves and flowering shoots",
  },
  sources: {
    kalus2009: {
      title: "Cistus incanus (CYSTUS052) for treating patients with infection of the upper respiratory tract. A prospective, randomised, placebo-controlled clinical study",
      author: "Kalus U, Grigorov A, Kadecki O, Jansen JP, Kiesewetter H, Radtke H",
      journal: "Antiviral Research",
      publicationDate: "2009-12-01",
      doi: "10.1016/j.antiviral.2009.10.001",
      pmid: "19828122",
      url: "https://doi.org/10.1016/j.antiviral.2009.10.001",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    diminno2024: {
      title: "Efficacy and Tolerability of a Scutellaria lateriflora L. and Cistus × incanus L.-Based Chewing Gum on the Symptoms of Gingivitis: A Monocentric, Randomized, Double-Blind, Placebo-Controlled Clinical Trial",
      author: "Di Minno A, Ullah H, De Lellis LF, Buccato DG, Baldi A, Cuomo P, et al.",
      journal: "Nutrients",
      publicationDate: "2024-03-16",
      doi: "10.3390/nu16060862",
      pmid: "38542772",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10975933/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kielar2025: {
      title: "Biology, Antioxidant Activity, and Therapeutic Potential of Cistus sp.—A Comprehensive Review",
      author: "Kielar P, Kobylińska Z, Biesiadecki M, Mołoń M, Galiniak S",
      journal: "International Journal of Molecular Sciences",
      publicationDate: "2025-07-03",
      doi: "10.3390/ijms26136400",
      pmid: "40650177",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12250604/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Cistus", type: "COMMON_NAME" },
    { name: "Pink Rockrose", type: "COMMON_NAME" },
    { name: "Hoary Rockrose", type: "COMMON_NAME" },
    { name: "Cistus incanus", type: "SCIENTIFIC_SYNONYM" },
    { name: "Cistus creticus", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [{ name: "Polyphenols", slug: "polyphenols", type: "polyphenol" }],
  traditions: [
    {
      slug: "mediterranean-folk-medicine",
      notes: "Cistus leaf teas, extracts and essential oils have long been used for inflammation, chest infections, fevers and stomach complaints.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Rockrose (Cistus) is a sun-loving shrub of the Mediterranean with pink, papery flowers. For centuries, its leaf teas, extracts and essential oils have been used for inflammation, chest and throat infections, fevers and stomach complaints.",
      source: "kielar2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 160 people with a cold or other upper airway infection, symptoms eased more with a rockrose extract than with a placebo. A blood marker of inflammation (C-reactive protein) also fell in the rockrose group. Earlier lab and mouse studies found the extract acted against viruses and bacteria. Clinical studies of rockrose are still scarce.\n\nTechnical detail: CYSTUS052 extract, rich in highly polymeric polyphenols; prospective, randomized, placebo-controlled.",
      source: "kalus2009",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 3-month trial, 60 adults with gingivitis (inflamed, bleeding gums) chewed 2 gums a day containing rockrose and American skullcap, or placebo gums. Gum bleeding, gum inflammation, pain and oral health scores improved with the herbal gum but not with the placebo. The gum was well tolerated. The effect of rockrose alone wasn't tested.\n\nTechnical detail: Quantitative Gingival Bleeding Index, Modified Gingival Index, OH-15, VAS and CGI-S all decreased at 3 months; ISRCTN-registered.",
      source: "diminno2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Rockrose is rich in polyphenols, plant compounds that act as antioxidants. In lab studies, extracts have been studied for effects on cell damage, inflammation, aging and cancer.",
      source: "kielar2025",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Reviews describe rockrose as generally well tolerated, and it's sold as a herbal tea and supplement. However, there are few clinical studies, so little is known about its safety in pregnancy, while breastfeeding or alongside medicines.",
      source: "kielar2025",
    },
  ],
  symptoms: [
    { slug: "colds-and-congestion", notes: "In one trial, a rockrose extract eased cold symptoms more than placebo." },
    { slug: "sore-throat", notes: "Traditionally used for throat and chest infections." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "The leaves are drunk as a herbal tea.", source: "kielar2025" },
    { slug: "extract", notes: "A polyphenol-rich extract was tested in a cold trial.", source: "kalus2009" },
  ],
});
