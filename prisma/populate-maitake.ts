import { run } from "./lib/populate-herb";

// Maitake (Grifola frondosa), from a 2009 phase I/II trial of a maitake
// extract in breast cancer survivors (Deng et al.), a 2026 trial of maitake
// bread and cold symptoms (Masuda et al.) and a 2026 trial of maitake bread
// and memory in older adults (Jogi et al.).

run({
  name: "Maitake Mushroom",
  profile: {
    family: "Meripilaceae",
    genus: "Grifola",
    species: "frondosa",
    nativeRange: "Temperate forests of Japan, China, Europe and North America",
    partsUsed: "The fruiting body (eaten as food, or as extracts)",
  },
  sources: {
    deng2009: {
      title: "A phase I/II trial of a polysaccharide extract from Grifola frondosa (Maitake mushroom) in breast cancer patients: immunological effects",
      author: "Deng G, Lin H, Seidman A, Fornier M, D'Andrea G, Wesa K, et al.",
      journal: "Journal of Cancer Research and Clinical Oncology",
      publicationDate: "2009-03-01",
      doi: "10.1007/s00432-009-0562-z",
      pmid: "19253021",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3751581/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    masuda2026: {
      title:
        "Maitake mushroom supplementation modulates upper respiratory symptoms and immune responses in healthy adults: a randomized, double-blind, placebo-controlled trial",
      author: "Masuda Y, Nakayama Y, Shimizu R, Jogi EM, Kato MC, Yamasaki K, et al.",
      journal: "Food & Function",
      publicationDate: "2026-09-21",
      doi: "10.1039/d6fo01593j",
      pmid: "42627298",
      url: "https://doi.org/10.1039/d6fo01593j",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jogi2026: {
      title: "Maitake Mushroom (Grifola frondosa) Enhances Cognitive Function in Healthy Older Japanese: A Randomized, Double-Blind, Placebo-Controlled Trial",
      author: "Jogi EM, Kato MC, Masuda Y, Konishi M, Kuwabara N, Sato S, et al.",
      journal: "Journal of Nutritional Science and Vitaminology",
      publicationDate: "2026-01-01",
      doi: "10.3177/jnsv.72.163",
      pmid: "42055721",
      url: "https://doi.org/10.3177/jnsv.72.163",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Maitake", type: "COMMON_NAME" },
    { name: "Hen of the Woods", type: "COMMON_NAME" },
    { name: "Dancing Mushroom", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Beta-Glucans", slug: "beta-glucans", type: "polysaccharide" }],
  evidence: [
    {
      category: "PRECLINICAL",
      summary: "In lab and animal studies, a polysaccharide (complex carbohydrate) extract of maitake affected the immune system.",
      source: "deng2009",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 3-week trial, 34 women who'd finished breast cancer treatment took a maitake extract at different doses. No dose caused serious side effects. Blood tests showed the extract could both boost and dampen different parts of the immune system. The authors say cancer patients should know that herbs can have more complex effects than expected.\n\nTechnical detail: phase I/II dose escalation, 0.1–5 mg/kg twice daily; no dose-limiting toxicity.",
      source: "deng2009",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a Japanese trial, healthy adults ate bread containing one of two maitake strains, or plain bread, for 11 to 18 weeks. Maitake didn't reduce how often people caught colds. But one strain (Y10M) was linked to fewer days of fever and runny nose, and to changes in immune cells.\n\nTechnical detail: randomized, double-blind, placebo-controlled; young adults (18–20) and middle-aged/older adults (40–85). Y10M increased plasmacytoid dendritic cells and type I interferon-related gene expression; strain C5304 showed limited effects.",
      source: "masuda2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 18-week trial with 47 healthy Japanese adults aged 60 or older, eating bread containing 50 g of one maitake strain (Y10M) improved scores on a memory and thinking test compared with plain bread. Natural killer (immune) cell activity also rose. The other strain had no effect. No one stopped because of side effects.\n\nTechnical detail: randomized, double-blind, placebo-controlled; outcome was the Japanese Montreal Cognitive Assessment (MoCA-J).",
      source: "jogi2026",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In a trial of maitake extract, two people stopped because of mild side effects that may have been caused by it: nausea and joint swelling in one, and rash and itching in the other.",
      source: "deng2009",
    },
  ],
  symptoms: [
    {
      slug: "colds-and-congestion",
      notes: "One maitake strain eaten in bread was linked to fewer days of fever and runny nose, though not fewer colds.",
    },
    {
      slug: "memory-and-thinking",
      notes: "One maitake strain improved memory test scores in older adults in an 18-week trial.",
    },
    {
      slug: "cancer-research",
      notes: "A small trial in breast cancer survivors found a maitake extract both boosted and dampened immune measures.",
    },
  ],
});
