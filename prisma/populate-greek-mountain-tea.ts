import { run } from "./lib/populate-herb";

// Greek Mountain Tea (Sideritis scardica and related species), from the EMA
// European Union herbal monograph on Sideritis herba (EMA/HMPC/39453/2015), a
// 2018 trial in older adults (Wightman et al.), a 2024 trial in healthy adults
// (Papanikolaou et al.) and a 2026 review of Sideritis compounds (Çitaku &
// Harasym).

run({
  name: "Greek Mountain Tea",
  profile: {
    family: "Lamiaceae",
    genus: "Sideritis",
    species: "scardica",
    nativeRange: "Mountains of the Balkans and the eastern Mediterranean",
    partsUsed: "The dried flowering tops (aerial parts)",
  },
  sources: {
    ema: {
      title: "European Union herbal monograph on Sideritis scardica Griseb.; Sideritis clandestina (Bory & Chaub.) Hayek; Sideritis raeseri Boiss. & Heldr.; Sideritis syriaca L., herba (EMA/HMPC/39453/2015)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-sideritis-scardica-griseb-sideritis-clandestina-bory-chaub-hayek-sideritis-raeseri-boiss-heldr-sideritis-syriaca-l-herba_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    wightman2018: {
      title: "The Acute and Chronic Cognitive and Cerebral Blood Flow Effects of a Sideritis scardica (Greek Mountain Tea) Extract: A Double Blind, Randomized, Placebo Controlled, Parallel Groups Study in Healthy Humans",
      author: "Wightman EL, Jackson PA, Khan J, Forster J, Heiner F, Feistel B, et al.",
      journal: "Nutrients",
      publicationDate: "2018-07-24",
      doi: "10.3390/nu10080955",
      pmid: "30042362",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6116054/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    papanikolaou2024: {
      title: "Characterization of the Sideritis scardica Extract SidTea+TM and Its Effect on Physiological Profile, Metabolic Health and Redox Biomarkers in Healthy Adults: A Randomized, Double-Blind, Placebo-Controlled Study",
      author: "Papanikolaou K, Kouloridas K, Rosvoglou A, Gatsas A, Georgakouli K, Deli CK, et al.",
      journal: "Molecules",
      publicationDate: "2024-03-01",
      doi: "10.3390/molecules29051113",
      pmid: "38474625",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10934388/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    citaku2026: {
      title: "Bioactive Compounds of Sideritis Species in Inflammation, Neuroprotection and Cardiometabolic Health: A Review",
      author: "Çitaku GK, Harasym J",
      journal: "International Journal of Molecular Sciences",
      publicationDate: "2026-07-12",
      doi: "10.3390/ijms27146217",
      pmid: "42511561",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13412040/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Ironwort", type: "COMMON_NAME" },
    { name: "Shepherd's Tea", type: "COMMON_NAME" },
    { name: "Mountain Tea", type: "COMMON_NAME" },
    { name: "Tsai tou vounou", type: "TRADITIONAL_NAME", region: "Greece" },
    { name: "Sideritis Herba", type: "TRADITIONAL_NAME" },
  ],
  constituents: [{ name: "Verbascoside", slug: "verbascoside", type: "phenylethanoid glycoside" }],
  traditions: [
    {
      slug: "mediterranean-folk-medicine",
      notes: "Drunk as a herbal tea in Greece and the Balkans for coughs and colds and for mild stomach upsets.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Greek mountain tea comes from several kinds of Sideritis, aromatic plants of the mint family from the mountains of the Mediterranean and Balkans. Based on long-standing use, European regulators accept it as a traditional herbal medicine for:\n- Relief of cough that comes with a cold\n- Relief of mild stomach and gut discomfort\n\nThis is based on long use, not on clinical trials.\n\nTechnical detail: traditional-use indications covering S. scardica, S. clandestina, S. raeseri and S. syriaca, herba.",
      source: "ema",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The European guidance for adults is 2 to 4 g of the cut dried herb steeped in 150 to 200 mL of hot water as a tea, 2 to 3 times a day, up to 12 g a day. See a doctor if a cough lasts more than 1 week, or stomach discomfort more than 2 weeks.",
      source: "ema",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 155 healthy adults aged 50 to 70, people took a Greek mountain tea extract (475 or 950 mg), ginkgo or a placebo every day for 28 days. After 28 days, the higher dose reduced anxiety compared with both placebo and ginkgo, and led to fewer errors on an attention task. On the first day, both doses raised oxygen levels in the front of the brain during demanding tasks.\n\nTechnical detail: randomized, double-blind, placebo-controlled, parallel groups; fewer false alarms on the Rapid Visual Information Processing task; state anxiety reduced; prefrontal oxygenated haemoglobin measured by near-infrared spectroscopy.",
      source: "wightman2018",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small trial, 28 healthy adults took 1,500 mg a day of a Greek mountain tea extract or a placebo for 4 weeks. The authors reported improvements in blood pressure, fitness, liver measures and the body's antioxidant status, and found the extract safe to use.\n\nTechnical detail: SidTea+ extract; VO2max rose by 1.1 mL/kg/min; randomized, double-blind, placebo-controlled.",
      source: "papanikolaou2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Sideritis plants are rich in plant compounds such as verbascoside and flavonoids. In lab and animal studies, these compounds reduced inflammation, acted as antioxidants and protected brain cells. In lab tests, extracts also slowed the brain's recycling of the chemical messengers serotonin, noradrenaline and dopamine.\n\nTechnical detail: NF-κB and NLRP3 inflammasome modulation; triple monoamine reuptake inhibition in vitro; ADAM10 upregulation and amyloid-β clearance in transgenic mice.",
      source: "citaku2026",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Don't use it if you're allergic to Sideritis or to other plants in the mint family, such as mint, sage, thyme or lavender.\n\nTechnical detail: hypersensitivity to plants of the Lamiaceae (Labiatae) family.",
      source: "ema",
    },
    {
      category: "PREGNANCY",
      description:
        "Its safety in pregnancy and breastfeeding hasn't been established, so it isn't recommended at these times. It isn't recommended for children and teenagers under 18 either, because of a lack of data.",
      source: "ema",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "No side effects or medicine interactions are known. See a doctor if your symptoms get worse while using it.",
      source: "ema",
    },
  ],
  symptoms: [
    { slug: "cough", notes: "Accepted in Europe as a traditional remedy for cough with a cold." },
    { slug: "indigestion", notes: "Accepted in Europe as a traditional remedy for mild stomach and gut discomfort." },
    { slug: "anxiety", notes: "In one trial in older adults, a daily extract reduced anxiety after 28 days." },
    { slug: "memory-and-thinking", notes: "One trial found small improvements in attention in healthy older adults." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "2 to 4 g of the dried herb steeped in 150 to 200 mL of hot water, 2 to 3 times a day.", source: "ema" },
    { slug: "extract", notes: "Dried extracts of 475 to 1,500 mg a day were used in trials.", source: "wightman2018" },
  ],
});
