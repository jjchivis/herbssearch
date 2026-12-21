import { run } from "./lib/populate-herb";

// Wasabi (Eutrema japonicum), from a memory trial in older adults (Nouchi et
// al. 2023), an open-label trial in ME/CFS (Oka et al. 2022), a lab study of
// root compounds (Park et al. 2022), a case report of takotsubo
// cardiomyopathy (Finkel-Oron et al. 2019) and the Royal Horticultural Society
// plant profile.

run({
  name: "Wasabi",
  profile: {
    family: "Brassicaceae",
    genus: "Eutrema",
    species: "japonicum",
    nativeRange: "East Asia",
    partsUsed: "The rhizome (underground stem) and roots",
  },
  sources: {
    nouchi: {
      title: "Benefits of Wasabi Supplements with 6-MSITC (6-Methylsulfinyl Hexyl Isothiocyanate) on Memory Functioning in Healthy Adults Aged 60 Years and Older: Evidence from a Double-Blinded Randomized Controlled Trial",
      author: "Nouchi R, Kawata NYS, Saito T, Nouchi H, et al.",
      journal: "Nutrients",
      publicationDate: "2023-10-30",
      doi: "10.3390/nu15214608",
      pmid: "37960261",
      url: "https://doi.org/10.3390/nu15214608",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    oka: {
      title: "Clinical effects of wasabi extract containing 6-MSITC on myalgic encephalomyelitis/chronic fatigue syndrome: an open-label trial",
      author: "Oka T, Yamada Y, Lkhagvasuren B, Nakao M, et al.",
      journal: "BioPsychoSocial Medicine",
      publicationDate: "2022-12-12",
      doi: "10.1186/s13030-022-00255-0",
      pmid: "36510244",
      url: "https://doi.org/10.1186/s13030-022-00255-0",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    park: {
      title: "Anticancer and Anti-Neuroinflammatory Constituents Isolated from the Roots of Wasabia japonica",
      author: "Park JE, Lee TH, Ham SL, Subedi L, et al.",
      journal: "Antioxidants (Basel)",
      publicationDate: "2022-02-28",
      doi: "10.3390/antiox11030482",
      pmid: "35326132",
      url: "https://doi.org/10.3390/antiox11030482",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    finkel: {
      title: "Takotsubo cardiomyopathy triggered by wasabi consumption: can sushi break your heart?",
      author: "Finkel-Oron A, Olchowski J, Jotkowitz A, Barski L",
      journal: "BMJ Case Reports",
      publicationDate: "2019-09-20",
      doi: "10.1136/bcr-2019-230065",
      pmid: "31540920",
      url: "https://doi.org/10.1136/bcr-2019-230065",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Eutrema japonicum (wasabi)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/349268/eutrema-japonicum/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Japanese Horseradish", type: "COMMON_NAME" },
    { name: "Wasabia japonica", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "6-Methylsulfinylhexyl Isothiocyanate (6-MSITC)", slug: "6-methylsulfinylhexyl-isothiocyanate", type: "isothiocyanate" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Wasabi is a pungent spice commonly eaten with sushi and sashimi.",
      source: "park",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Wasabi, also called Japanese horseradish, is native to East Asia. It belongs to the Brassicaceae family.",
      source: "rhs",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Scientists isolated 18 compounds from wasabi roots, including one new one, and tested them in the lab. Some slowed the growth of cancer cells and reduced inflammation in brain immune cells.",
      source: "park",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial, 72 healthy adults aged 60 and older took a wasabi supplement or a placebo. The wasabi group improved more on tests of working memory and episodic memory (remembering events). Other thinking skills, such as attention and processing speed, didn't improve. A wasabi company funded the study.\n\nTechnical detail: double-blind, randomized; supplement standardized to 6-MSITC; funded by KINJIRUSHI Co., Ltd.",
      source: "nouchi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small 12-week study with no placebo, 15 people with chronic fatigue syndrome (ME/CFS) took wasabi extract. Their daily functioning, headaches and muscle pain improved, but fatigue scores didn't change. The study was supported by a company, and two authors worked for companies.\n\nTechnical detail: open-label; 9.6 mg 6-MSITC/day; performance status p = 0.001; headaches 4.1 to 3.0 times/week; myalgia 4.1 to 2.4 times/week.",
      source: "oka",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "A 60-year-old woman ate a large amount of wasabi at a wedding, thinking it was avocado. She developed chest pain from takotsubo cardiomyopathy, a sudden weakening of the heart muscle usually triggered by intense stress. It was the first such report linked to wasabi.",
      source: "finkel",
    },
  ],
  symptoms: [
    { slug: "memory-and-thinking", notes: "A wasabi supplement improved working and episodic memory in older adults in a company-funded trial." },
    { slug: "fatigue", notes: "Wasabi extract eased headaches and muscle pain in a small open study of ME/CFS, but not fatigue scores." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Eaten as a pungent paste with sushi and sashimi.", source: "park" },
    { slug: "capsule", notes: "Supplements standardized to 6-MSITC were used in trials.", source: "nouchi" },
  ],
});
