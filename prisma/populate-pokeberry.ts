import { run } from "./lib/populate-herb";

// Pokeberry (Phytolacca americana, American pokeweed), from the Tennessee
// Poison Center (2002), the Northern New England Poison Center (2022) and a
// 2025 report of a fatal poisoning in China (Xu et al.). Pokeweed antiviral
// protein (PAP) research from a 2015 review (Domashevskiy & Goss), supplied by
// the user.

run({
  name: "Pokeberry",
  profile: {
    family: "Phytolaccaceae",
    genus: "Phytolacca",
    species: "americana",
    partsUsed: "Young leaves and shoots, eaten after repeated boiling; the root and berries are poisonous",
  },
  sources: {
    tennessee: {
      title: "What is the toxicity of pokeweed?",
      organization: "Tennessee Poison Center, Vanderbilt University Medical Center",
      publicationDate: "2002-06-10",
      url: "https://vumc.org/poison-control/node/473",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    nnepc: {
      title: "Pokeweed (Pokeberry)",
      organization: "Northern New England Poison Center",
      publicationDate: "2022-05-17",
      url: "https://www.nnepc.org/poisons/p/pokeweed-pokeberry",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    xu: {
      title: "Description of a fatal case of acute Phytolacca americana poisoning due to leaf ingestion in China",
      author: "Xu H, Zhou H, Wang Q, Wan S, Chen W, Hu J, Zhao S",
      journal: "Toxicon",
      publicationDate: "2025-07-01",
      doi: "10.1016/j.toxicon.2025.108476",
      pmid: "40602544",
      url: "https://pubmed.ncbi.nlm.nih.gov/40602544/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    domashevskiy2015: {
      title: "Pokeweed Antiviral Protein, a Ribosome Inactivating Protein: Activity, Inhibition and Prospects",
      author: "Domashevskiy AV, Goss DJ",
      journal: "Toxins",
      publicationDate: "2015-01-28",
      doi: "10.3390/toxins7020274",
      pmid: "25635465",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4344624/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Pokeweed", type: "COMMON_NAME" },
    { name: "American Pokeweed", type: "COMMON_NAME" },
    { name: "Poke Sallet", type: "COMMON_NAME" },
    { name: "Poke Salad", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Pokeweed antiviral protein (PAP)", slug: "pokeweed-antiviral-protein", type: "ribosome-inactivating protein" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Some people eat young pokeweed leaves, a dish known as poke sallet. The leaves are boiled for 5 minutes, the water is thrown away, and they're boiled again in fresh water. This double boiling is said to destroy the poison, but people have still become ill after eating leaves prepared this way.",
      source: "tennessee",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Pokeweed makes a protein called pokeweed antiviral protein (PAP). It belongs to the same family of plant toxins as ricin from castor beans: it shuts down ribosomes, the parts of a cell that make proteins. Unlike ricin, PAP can't easily get into animal cells on its own, so it's much less toxic to them. The plant stores PAP outside its own cells, probably as a defense against viruses and fungi.\n\nTechnical detail: type 1 ribosome-inactivating protein (RIP) of about 29 kDa; an RNA N-glycosidase that removes a specific adenine from the sarcin/ricin loop of large rRNA. Isoforms occur in spring and summer leaves (PAP-I, II, III), seeds (PAP-S1, S2) and roots (PAP-R).",
      source: "domashevskiy2015",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Pokeweed's antiviral effect was first noticed in 1925, when its juice blocked tobacco mosaic virus. In lab studies, PAP damaged the genetic material of many viruses or blocked their infection. These include HIV-1, polio, herpes simplex, influenza and several plant viruses. It also inhibited Japanese encephalitis virus in lab and animal studies. These results come from purified protein, not from eating or using the plant.\n\nTechnical detail: concentration-dependent depurination of viral RNA; PAP binds the mRNA cap and translation initiation factors eIF4G/eIFiso4G; a turnip mosaic virus protein (VPg) binds PAP tightly (Kd 29 nM) and blocks it.",
      source: "domashevskiy2015",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Scientists have joined PAP to antibodies that seek out particular cells, making \"immunotoxins\". In mice carrying human leukemia, a PAP immunotoxin aimed at leukemia cells, given with the chemotherapy drug cyclophosphamide, was effective. PAP joined to antibodies against immune cells also stopped HIV-1 from multiplying in human T cells in the lab. The main problem limiting such treatments is vascular leak syndrome, where fluid leaks out of blood vessels and can cause organ failure.\n\nTechnical detail: B43 (anti-CD19)-PAP immunotoxin in SCID mice with human B-lineage leukemia; anti-CD4, CD5 or CD7 PAP conjugates against HIV-1; TP-3-PAP against osteosarcoma cells.",
      source: "domashevskiy2015",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "All parts of pokeweed are poisonous to people and animals, especially the root. The ripe berries are the least toxic. As little as half a teaspoon of root, or 10 or more berries, may cause poisoning.\nPoisoning usually causes a burning mouth, vomiting and diarrhea, which can be bad enough to cause dehydration. Headache, drooling, vision problems and possibly seizures can also occur.",
      source: "tennessee",
    },
    {
      category: "TOXICITY",
      description:
        "Symptoms may take 2 to 3 hours to start. Even several rounds of boiling can't guarantee that pokeweed is safe to eat. Touching the plant can cause a skin rash. If you have young children or pets, consider removing pokeweed from your yard. If someone swallows pokeweed, call Poison Control (1-800-222-1222 in the US).",
      source: "nnepc",
    },
    {
      category: "TOXICITY",
      description: "Pokeweed leaves have caused a death. In China, where the plant has spread, a person died after eating them.",
      source: "xu",
    },
  ],
  symptoms: [
    { slug: "cancer-research", notes: "A purified pokeweed protein (PAP), joined to antibodies, was effective against human leukemia in mice." },
    { slug: "poisonous-plants", notes: "All parts are poisonous, especially the root." },
  ],
});
