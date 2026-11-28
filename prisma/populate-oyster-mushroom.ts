import { run } from "./lib/populate-herb";

// Oyster Mushroom (Pleurotus ostreatus), from a 2026 review of its
// polysaccharides (Tang et al.), three randomized trials of pleuran (its
// beta-glucan) in children (Jesenak et al. 2025 x2; Wzorek-Łyczko et al.
// 2025), a 2026 trial of eating oyster mushrooms in older adults (Cha et al.)
// and a 2023 study describing spore allergy in growers (Barh et al.).

run({
  name: "Oyster Mushroom",
  profile: {
    family: "Pleurotaceae",
    genus: "Pleurotus",
    species: "ostreatus",
    nativeRange: "Temperate forests worldwide",
    partsUsed: "The fruiting body (eaten as food, or as extracts of its beta-glucan, pleuran)",
  },
  sources: {
    tang2026: {
      title: "Preparation, Structural Features, Bioactivities, and Food Application of Oyster Mushroom Polysaccharides: A Review",
      author: "Tang W, Zhang Y, Yan L, Wu Y, Tang J, Liu D, et al.",
      journal: "Journal of Food Science",
      publicationDate: "2026-09-01",
      doi: "10.1111/1750-3841.71446",
      pmid: "42720047",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13559875/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jesenakRti2025: {
      title: "Novel Chewable Pleuran-Based Supplement Decreases Respiratory Tract Infections in Children: A Randomised Controlled Trial",
      author: "Jesenak M, Prokopova E, Bozensky J, Bonaci-Nikolic B, Milosevic K, Stankovic K, et al.",
      journal: "Advances in Therapy",
      publicationDate: "2025-10-14",
      doi: "10.1007/s12325-025-03393-3",
      pmid: "41085920",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12618377/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jesenakAsthma2025: {
      title: "Beneficial effects of pleuran on asthma control and respiratory tract-infection frequency in children with perennial asthma",
      author: "Jesenak M, Hrubisko M, Chudek J, Bystron J, Rennerova Z, Diamant Z, et al.",
      journal: "Scientific Reports",
      publicationDate: "2025-02-28",
      doi: "10.1038/s41598-025-91830-2",
      pmid: "40021713",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11871075/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    wzorek2025: {
      title: "A randomised trial of pleuran in paediatric acute gastroenteritis",
      author: "Wzorek-Łyczko K, Piwowarczyk A, Woźniak W, Kuchar E, Szymański H",
      journal: "Scientific Reports",
      publicationDate: "2025-05-15",
      doi: "10.1038/s41598-025-94893-3",
      pmid: "40374943",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12081596/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    cha2026: {
      title:
        "A randomised controlled study to investigate the cognitive, mood, metabolic and anti-inflammatory effects of chronic oyster mushroom intervention in healthy older adults",
      author: "Cha S, Bell L, Eastwood J, Fisher DR, Shukitt-Hale B, Zhang Z, et al.",
      journal: "Food & Function",
      publicationDate: "2026-06-22",
      doi: "10.1039/d5fo04951b",
      pmid: "42299921",
      url: "https://doi.org/10.1039/d5fo04951b",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    barh2023: {
      title: "Identification and morpho-molecular characterization of low spore strain in oyster mushroom",
      author: "Barh A, Kamal S, Sharma VP, Sharma K, Kumari B, Nath M",
      journal: "Molecular Biology Reports",
      publicationDate: "2023-04-25",
      doi: "10.1007/s11033-023-08452-y",
      pmid: "37095362",
      url: "https://doi.org/10.1007/s11033-023-08452-y",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Pearl Oyster Mushroom", type: "COMMON_NAME" },
    { name: "Hiratake", type: "REGIONAL_NAME", region: "Japan" },
    { name: "Pleuran", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Beta-Glucans", slug: "beta-glucans", type: "polysaccharide" },
    { name: "Ergothioneine", slug: "ergothioneine", type: "amino acid derivative" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Oyster mushrooms are widely grown and eaten. They are rich in fiber and in beta-glucans, a type of complex carbohydrate.\n\nTechnical detail: water-soluble oyster mushroom polysaccharides are mainly β-(1→3)(1→6)-linked glucans; glucose makes up 17.8–100% of the sugar content, depending on how they're extracted.",
      source: "tang2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, oyster mushroom carbohydrates have been tested as antioxidants and for effects against tumors, weight gain, and stomach and gut damage, and on the immune system. Results depend a lot on how pure the extract is and how it was tested.\n\nTechnical detail: reported activities are antioxidant, antitumor, anti-obesity, immunoregulatory and gastrointestinal-protective, dependent on purity, molecular weight, dose and model.",
      source: "tang2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial with 249 children who often caught colds and chest infections, a chewable pleuran supplement with vitamin D and zinc was compared with vitamin D and zinc alone for 3 months. Children taking pleuran had about 15% fewer respiratory infections and 19% fewer colds. Side effects were mild.\n\nTechnical detail: multicentre, double-blind, active-placebo-controlled (NCT06974747); 217 completed. Total RTIs 2.35 vs 2.77 (P = 0.042); common colds 1.53 vs 1.88 (P = 0.040); effects stronger in children over 6.",
      source: "jesenakRti2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial with 230 children aged 7 to 17 whose asthma wasn't fully controlled, pleuran with vitamin C was compared with vitamin C alone for 24 weeks, alongside usual asthma treatment. Children under 12 had better asthma control and fewer flare-ups. Children 12 and over had fewer chest infections. It was well tolerated.\n\nTechnical detail: double-blind, placebo-controlled, three countries; asthma control score 21.8 vs 20.3 (P = 0.02) under 12; RTIs 0.7 vs 1.9 (P = 0.002) aged 12+. At 48 weeks, asthma control improved in 84.7% vs 67.0% (P = 0.01).",
      source: "jesenakAsthma2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small trial with 27 children aged 2 to 10 in hospital with a stomach bug, pleuran didn't shorten their diarrhea or hospital stay. It was well tolerated.\n\nTechnical detail: multicentre, double-blind, placebo-controlled (NCT03988257).",
      source: "wzorek2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial, 80 healthy adults aged 60 to 80 ate either oyster mushrooms or a placebo food four times a week. The mushroom group did better on memory tests and had less anxiety and sadness than the placebo group.\n\nTechnical detail: OYSCOG study; improvements in RAVLT delayed word recall and recognition, PANAS-X sadness and shyness, and DASS-21 anxiety. Oyster mushrooms are rich in ergothioneine.",
      source: "cha2026",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Oyster mushrooms release huge numbers of spores. People who grow them can develop allergic reactions to the spores, including:\n- An itchy throat and breathing problems\n- Stiffness or pain in the arms and legs\n- Grogginess",
      source: "barh2023",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In trials in children, pleuran supplements were well tolerated, with only mild side effects reported.",
      source: "jesenakRti2025",
    },
  ],
  symptoms: [
    {
      slug: "colds-and-congestion",
      notes: "A pleuran supplement reduced colds and respiratory infections in children who caught them often.",
    },
    {
      slug: "asthma-and-wheezing",
      notes: "Added to usual treatment, pleuran improved asthma control in children under 12 in one trial.",
    },
    {
      slug: "seasonal-immune-support",
      notes: "Pleuran, its beta-glucan, has been tested in children for preventing respiratory infections.",
    },
    {
      slug: "memory-and-thinking",
      notes: "Eating oyster mushrooms four times a week improved memory scores in older adults in one 12-week trial.",
    },
  ],
});
