import { run } from "./lib/populate-herb";

// Poison hemlock (Conium maculatum), from a toxicology review (Vetter 2004),
// two poisoning cases from Portugal (Nunes et al. 2025), a review of the death
// of Socrates (Dayan 2024), and the NC State Extension, Burke Herbarium and
// PlantNET (NSW) plant profiles.

run({
  name: "Poison Hemlock",
  profile: {
    family: "Apiaceae",
    genus: "Conium",
    species: "maculatum",
    nativeRange: "Europe and the Mediterranean",
    partsUsed: "None. Every part of the plant is poisonous.",
  },
  sources: {
    vetter: {
      title: "Poison hemlock (Conium maculatum L.)",
      author: "Vetter J",
      journal: "Food and Chemical Toxicology",
      publicationDate: "2004-09-01",
      doi: "10.1016/j.fct.2004.04.009",
      pmid: "15234067",
      url: "https://doi.org/10.1016/j.fct.2004.04.009",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    nunes: {
      title: "Acute Intoxication With Poison Hemlock (Conium maculatum)",
      author: "Nunes J, Pina S, Oliveira AC, Moreno J, et al.",
      journal: "Cureus",
      publicationDate: "2025-03-18",
      doi: "10.7759/cureus.80763",
      pmid: "40248547",
      url: "https://doi.org/10.7759/cureus.80763",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    dayan: {
      title: "Death of Socrates: a likely case of poison hemlock (Conium maculatum) poisoning",
      author: "Dayan AD",
      journal: "Clinical Toxicology",
      publicationDate: "2024-01-01",
      doi: "10.1080/15563650.2024.2309328",
      pmid: "38348840",
      url: "https://doi.org/10.1080/15563650.2024.2309328",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Conium maculatum (Deadly Hemlock, Poison Fool's Parsley, Poison Hemlock, Poison Parsley, Spotted Parsley)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/conium-maculatum/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Conium maculatum",
      author: "Knoke D, Giblin D",
      organization: "Burke Herbarium Image Collection, Burke Museum, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Conium%20maculatum",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    plantnet: {
      title: "Conium maculatum L.",
      author: "Powell JM",
      organization: "PlantNET (NSW Flora Online), Royal Botanic Gardens and Domain Trust, Sydney",
      url: "https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?page=nswfl&lvl=sp&name=Conium~maculatum",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Hemlock", type: "COMMON_NAME" },
    { name: "Deadly Hemlock", type: "COMMON_NAME" },
    { name: "Poison Parsley", type: "COMMON_NAME" },
    { name: "Spotted Parsley", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Coniine", slug: "coniine", type: "alkaloid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Poison hemlock is a tall weed, 6 to 10 feet high, with hollow, purple-spotted stems, leaves that look like parsley and a foul smell when crushed. It grows in disturbed ground, along roads and fences, on streambanks and in ditches. Many U.S. states list it as a noxious weed. Its seeds stay in the soil for years, which makes it hard to get rid of.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Poison hemlock came to North America from Europe and is now found across the continent. It grows in roadsides, fields and waste lots, often where the soil is moist.",
      source: "burke",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Australia, poison hemlock is a widespread weed of disturbed ground, often near stockyards, along roads and on riverbanks.",
      source: "plantnet",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The Greek philosopher Socrates was executed in 399 BCE by drinking a poison, which has almost always been said to be hemlock. A 2024 review concluded that Plato's account can be accepted as a limited case report of poison hemlock poisoning.",
      source: "dayan",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Portugal, poison hemlock has been used in an old method of river fishing.",
      source: "nunes",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Poison hemlock is highly toxic and may be fatal to people and livestock if eaten. Symptoms include drooling, vomiting, diarrhea, muscle weakness, trembling, wide pupils, a weak pulse, paralysis, convulsions and coma. Every part of the plant is poisonous.",
      source: "ncsu",
    },
    {
      category: "TOXICITY",
      description:
        "It's extremely toxic to people and livestock even in small amounts.",
      source: "burke",
    },
    {
      category: "TOXICITY",
      description:
        "Poison hemlock is one of the most poisonous plants in the world. It's easily mistaken for celery or parsnip (by its leaves) or carrot (by its root). Its poisons act like nicotine: first overstimulating the nerves, then shutting them down. Death comes from breathing failure and collapse of the circulation. Fast diagnosis and medical support are essential. In two cases treated in Portugal, both patients fully recovered.",
      source: "nunes",
    },
    {
      category: "TOXICITY",
      description:
        "All parts of the plant, including flowers and seeds, contain poisonous alkaloids, and the amounts vary with the plant's age and growing conditions. Poisoning causes vomiting, trembling, trouble moving, a slow then fast pulse, fast breathing, convulsions, coma and death. It also poisons cattle, sheep, goats, pigs, birds and other animals.\n\nTechnical detail: the main alkaloids are coniine, N-methylconiine, conhydrine, pseudoconhydrine and gamma-coniceine.",
      source: "vetter",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "People with very sensitive skin may get a rash from handling the plant.",
      source: "ncsu",
    },
    {
      category: "TOXICITY",
      description:
        "The plant is a problem for cats, dogs and horses.",
      source: "ncsu",
    },
    {
      category: "TOXICITY",
      description: "PlantNET describes this species as highly toxic.",
      source: "plantnet",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "One of the world's most poisonous plants; easily mistaken for parsley, celery, parsnip or carrot." },
  ],
  preparations: [],
});
