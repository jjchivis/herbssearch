import { run } from "./lib/populate-herb";

// Greater Celandine (Chelidonium majus), from the EMA assessment report on
// Chelidonium majus herba (EMA/HMPC/369801/2009, final 13 September 2011),
// which found the benefit-risk of oral use negative because of liver injury; a
// 2024 review of its alkaloids (Li et al.); and liver-injury case reports from
// the United States (Power & Barritt 2024) and Greece (Adamidis et al. 2026).

run({
  name: "Greater Celandine",
  profile: {
    family: "Papaveraceae",
    genus: "Chelidonium",
    species: "majus",
    nativeRange: "Europe and western and central Asia; naturalized in North America",
    partsUsed: "The flowering aerial parts (herb); its orange sap has been used on the skin",
  },
  sources: {
    ema: {
      title: "Assessment report on Chelidonium majus L., herba (EMA/HMPC/369801/2009)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      publicationDate: "2011-09-13",
      url: "https://www.ema.europa.eu/en/documents/herbal-report/final-assessment-report-chelidonium-majus-l-herba_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    li2024: {
      title: "Alkaloids in Chelidonium majus L: a review of its phytochemistry, pharmacology and toxicology",
      author: "Li XL, Sun YP, Wang M, Wang ZB, Kuang HX",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2024-08-22",
      doi: "10.3389/fphar.2024.1440979",
      pmid: "39239653",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11374730/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    power2024: {
      title: "A Yellow Flower With Jaundice Power: Liver Injury Attributed to Greater Celandine",
      author: "Power S, Barritt AS",
      journal: "ACG Case Reports Journal",
      publicationDate: "2024-04-26",
      doi: "10.14309/crj.0000000000001347",
      pmid: "38682076",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11049761/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    adamidis2026: {
      title: "Chelidonium majus-Induced Hepatitis: A Case Report of Herb-Induced Liver Injury",
      author: "Adamidis N, Adamidi S, Georgakopoulou VE, Miliou S, Karampela A, Stratopoulos E, et al.",
      journal: "Cureus",
      publicationDate: "2026-05-24",
      doi: "10.7759/cureus.109572",
      pmid: "42359199",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13291174/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Celandine", type: "COMMON_NAME" },
    { name: "Swallowwort", type: "COMMON_NAME" },
    { name: "Tetterwort", type: "COMMON_NAME" },
    { name: "Bai Qu Cai", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Chelidonii Herba", type: "TRADITIONAL_NAME" },
  ],
  constituents: [
    { name: "Sanguinarine", slug: "sanguinarine", type: "alkaloid" },
    { name: "Chelerythrine", slug: "chelerythrine", type: "alkaloid" },
  ],
  traditions: [
    {
      slug: "european-folk-medicine",
      notes: "Used for centuries in Europe for stomach, gallbladder and bile complaints, taken as a tea or tincture; also applied to the skin.",
    },
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as bai qu cai, it's used to relieve coughs, asthma, spasms and pain.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Greater celandine is a poppy-family wildflower with yellow four-petaled flowers and an orange sap. For centuries, its leaf preparations have been used as a natural remedy for stomach and gut symptoms, and often for gallbladder and bile problems.",
      source: "power2024",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In China, where it's called bai qu cai, it's used to relieve coughs, asthma, spasms and pain. Scientists have found 94 alkaloids in the plant. In lab studies, they acted against germs, inflammation, viruses and tumors.\n\nTechnical detail: benzophenanthridine, protoberberine, aporphine and protopine alkaloids.",
      source: "li2024",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "European regulators reviewed greater celandine in 2011. They found that evidence it works is lacking. They also found that its traditional use by mouth is outweighed by many reports of liver and bile-duct harm, and by products being withdrawn in several European countries for safety reasons. They concluded that the risks of taking it by mouth outweigh the benefits, and that safer herbal medicines are available.\n\nTechnical detail: benefit-risk of oral use considered negative; no EU herbal monograph was issued; cutaneous use not sufficiently supported by market data on single-herb products.",
      source: "ema",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Greater celandine taken by mouth can cause hepatitis (liver inflammation). In one series, 10 people developed acute hepatitis over 2 years, probably caused by greater celandine, and 5 had marked blockage of bile flow. All recovered quickly after stopping it, with liver tests back to normal within 2 to 6 months.\n\nTechnical detail: other causes (viral, autoimmune, hereditary, alcohol) were excluded; liver biopsies were consistent with drug-induced damage. In probable cases, liver injury occurred within 90 days and the daily alkaloid dose exceeded 9 mg.",
      source: "ema",
    },
    {
      category: "TOXICITY",
      description:
        "A 72-year-old man in the United States developed acute hepatitis after taking a greater celandine supplement for nausea. Most earlier cases of liver injury were reported in Europe. Doctors seeing liver injury should ask about herbal supplements, especially those taken for common stomach symptoms.",
      source: "power2024",
    },
    {
      category: "TOXICITY",
      description:
        "A 60-year-old woman developed jaundice (yellow skin and eyes), nausea, loss of appetite and tiredness soon after starting a greater celandine preparation. Tests showed acute hepatitis, and other causes were ruled out. She gradually improved after stopping it.\n\nTechnical detail: raised AST, ALT, bilirubin and INR; biopsy showed portal inflammation, centrilobular necrosis and giant-cell transformation.",
      source: "adamidis2026",
    },
    {
      category: "TOXICITY",
      description:
        "Sanguinarine, one of its alkaloids, damaged DNA in mouse bone marrow cells and in some lab tests.\n\nTechnical detail: genotoxicity; DNA adducts with sanguinarine and chelerythrine in the presence of rat liver microsomes.",
      source: "ema",
    },
  ],
  symptoms: [
    { slug: "liver-safety-warnings", notes: "Taken by mouth, it has caused many cases of hepatitis; European regulators judged its risks to outweigh its benefits." },
    { slug: "poisonous-plants", notes: "Contains alkaloids that can injure the liver when taken by mouth." },
    { slug: "gallstones-and-bile-flow", notes: "Traditionally used for gallbladder and bile complaints, but no longer recommended because of liver injury." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "Traditionally taken as a tea; liver injury has been reported after tea use.", source: "ema" },
    { slug: "tincture", notes: "Traditionally taken as a tincture; not recommended by mouth because of liver injury.", source: "ema" },
  ],
});
