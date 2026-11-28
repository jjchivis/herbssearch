import { run } from "./lib/populate-herb";

// Sweet Wormwood (Artemisia annua), the source of the malaria drug artemisinin.
// From Tu Youyou's 2011 account of the discovery (Nature Medicine), the WHO
// technical document on non-pharmaceutical forms of Artemisia (2019), a 2026
// systematic review of A. annua tea for malaria (Nkola et al.) and a 2026
// preclinical systematic review of its anticancer effects (Abdulsamad et al.).
// Keep the WHO warning prominent: the plant must not replace malaria treatment.

run({
  name: "Sweet Wormwood",
  profile: {
    family: "Asteraceae",
    genus: "Artemisia",
    species: "annua",
    nativeRange: "Temperate Asia, including China",
    partsUsed: "The leaves and flowering tops",
  },
  sources: {
    tu2011: {
      title: "The discovery of artemisinin (qinghaosu) and gifts from Chinese medicine",
      author: "Tu Y",
      journal: "Nature Medicine",
      publicationDate: "2011-10-11",
      doi: "10.1038/nm.2471",
      pmid: "21989013",
      url: "https://doi.org/10.1038/nm.2471",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    who2019: {
      title: "The use of non-pharmaceutical forms of Artemisia",
      organization: "World Health Organization, Global Malaria Programme (WHO/CDS/GMP/2019.14)",
      url: "https://www.who.int/publications/i/item/WHO-CDS-GMP-2019.14",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    nkola2026: {
      title:
        "Phytochemical synergy in artemisia annua herbal tea against malaria: a systematic review of its efficacy and safety in the context of emerging Pfkelch13 resistance",
      author: "Nkola JMW, Zalagile PA, Mbutshu HL, Munyemo SK, Eradi IRB, Camara A",
      journal: "Infectious Diseases of Poverty",
      publicationDate: "2026-08-13",
      doi: "10.1186/s40249-026-01486-x",
      pmid: "42596018",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13471599/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    abdulsamad2026: {
      title: "Anticancer power of Artemisia annua: A preclinical systematic review",
      author: "Abdulsamad M, Musa EB, Miftah E",
      journal: "Open Veterinary Journal",
      publicationDate: "2026-03-31",
      doi: "10.5455/ovj.2026.v16.i3.6",
      pmid: "42376075",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13313855/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Qinghao", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Sweet Annie", type: "COMMON_NAME" },
    { name: "Annual Wormwood", type: "COMMON_NAME" },
    { name: "Artemisia", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Artemisinin", slug: "artemisinin", type: "sesquiterpene lactone" },
    { name: "Luteolin", slug: "luteolin", type: "flavonoid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as qinghao. A 4th-century Chinese handbook recorded soaking it in cold water for fevers, which led to the discovery of artemisinin.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "In Chinese medicine, sweet wormwood is called qinghao. In the 1970s, Chinese scientist Tu Youyou searched old medical texts for malaria remedies. One, a handbook from around 340 CE by Ge Hong, said to soak the herb in cold water and drink the juice for fevers.\n\nThat clue led her team to extract artemisinin without heat. Artemisinin became one of the world's most important malaria medicines.\n\nTechnical detail: Ge Hong, A Handbook of Prescriptions for Emergencies; low-temperature ether extraction preserved artemisinin's activity.",
      source: "tu2011",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, the whole plant contains more than 40 compounds that act against malaria parasites in different ways. Some of them boost the effect of artemisinin. Whole-plant extracts worked at lower doses than the same amount of pure artemisinin, including against drug-resistant strains.\n\nIn mice, parasites became resistant to the whole plant more slowly than to purified artemisinin medicine. This hasn't been shown in people.\n\nTechnical detail: synergy (combination index below 1) for artemisinin with luteolin (0.36), quercetin (0.42) and casticin (0.58); whole-plant IC50 3–5 times lower than equivalent purified artemisinin on 3D7, chloroquine-resistant and multidrug-resistant strains; resistance in Pfkelch13-mutant rodent lines emerged three times more slowly than to dihydroartemisinin.",
      source: "nkola2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In animal studies, sweet wormwood extracts and artemisinin-type compounds slowed tumor growth. These results come from animals only and haven't been confirmed in people.\n\nTechnical detail: systematic review of preclinical in vivo studies published 2019 to August 2025 (PRISMA 2020, PROSPERO-registered).",
      source: "abdulsamad2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review looked at trials of sweet wormwood tea for malaria. The tea cleared parasites from the blood quickly at first. But in most people the infection came back:\n- In one trial, 1 in 9 people were cured after 28 days.\n- In another, none of 7 stayed cured.\n- Standard combination treatment cures about 96–99%.\n\nSide effects were mostly mild, such as a bitter taste and stomach upset. Safety in young children, pregnant or breastfeeding women, and people with liver or kidney disease hasn't been studied enough.\n\nTechnical detail: 30 studies (RCTs, quasi-experimental, in vitro and rodent). Mueller day-7 cure 74% vs 91% (quinine); Blanke day-28 cure 1/9 (11.1%) vs sulfadoxine-pyrimethamine 3/8; Magalhães 0/7 sustained cure. ACT benchmark band 95.5–98.6%.",
      source: "nkola2026",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Don't use sweet wormwood tea or other plant forms to prevent or treat malaria. After reviewing the evidence, the World Health Organization doesn't support using the plant in any form for malaria.\n\nMalaria can be fatal. It needs proper testing and approved medicine.",
      source: "who2019",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In trials of the tea, side effects were mostly mild, such as a bitter taste and passing stomach upset. No serious side effects were recorded.",
      source: "nkola2026",
    },
    {
      category: "PREGNANCY",
      description:
        "There isn't enough safety information for pregnant or breastfeeding women, children under 5, or people with liver or kidney disease.",
      source: "nkola2026",
    },
  ],
  symptoms: [
    {
      slug: "fever",
      notes: "A traditional Chinese remedy for fevers; the source of artemisinin. The WHO doesn't support using the plant itself for malaria.",
    },
    {
      slug: "cancer-research",
      notes: "Animal studies only: extracts and artemisinin-type compounds slowed tumor growth.",
    },
  ],
});
