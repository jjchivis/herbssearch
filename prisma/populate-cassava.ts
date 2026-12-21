import { run } from "./lib/populate-herb";

// Cassava (Manihot esculenta), from the FAO's "Roots, tubers, plantains and
// bananas in human nutrition" (1990), reviews of konzo (Kashala-Abotnes et al.
// 2019; Baguma et al. 2021), a case of cyanide poisoning from cassava leaves
// (Patel et al. 2019) and the NC State Extension Plant Toolbox.

run({
  name: "Cassava",
  profile: {
    family: "Euphorbiaceae",
    genus: "Manihot",
    species: "esculenta",
    nativeRange: "Brazil and western South America",
    partsUsed: "The starchy roots and the leaves, only after thorough processing",
  },
  sources: {
    faoToxic: {
      title: "Roots, tubers, plantains and bananas in human nutrition: Toxic substances and antinutritional factors",
      organization: "Food and Agriculture Organization of the United Nations (FAO)",
      publicationDate: "1990-01-01",
      url: "https://www.fao.org/4/t0207e/T0207E08.htm",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    faoProcessing: {
      title: "Roots, tubers, plantains and bananas in human nutrition: Methods of cooking and processing",
      organization: "Food and Agriculture Organization of the United Nations (FAO)",
      publicationDate: "1990-01-01",
      url: "https://www.fao.org/4/t0207e/T0207E06.htm",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    kashala: {
      title: "Konzo: a distinct neurological disease associated with food (cassava) cyanogenic poisoning",
      author: "Kashala-Abotnes E, Okitundu D, Mumba D, Boivin MJ, et al.",
      journal: "Brain Research Bulletin",
      publicationDate: "2019-02-01",
      doi: "10.1016/j.brainresbull.2018.07.001",
      pmid: "29981837",
      url: "https://doi.org/10.1016/j.brainresbull.2018.07.001",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    baguma: {
      title: "Konzo risk factors, determinants and etiopathogenesis: What is new? A systematic review",
      author: "Baguma M, Nzabara F, Maheshe Balemba G, Malembaka EB, et al.",
      journal: "NeuroToxicology",
      publicationDate: "2021-07-01",
      doi: "10.1016/j.neuro.2021.05.001",
      pmid: "33964344",
      url: "https://doi.org/10.1016/j.neuro.2021.05.001",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    patel: {
      title: "Case Report of Lethal Toxin Lurking in an Edible Plant",
      author: "Patel P, Konala VM, Adapa S, Gayam V, et al.",
      journal: "Journal of Population Therapeutics and Clinical Pharmacology",
      publicationDate: "2019-10-22",
      doi: "10.15586/jptcp.v26i3.633",
      pmid: "31904202",
      url: "https://doi.org/10.15586/jptcp.v26i3.633",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Manihot esculenta (Bitter Cassava, Cassava, Manioc, Tapioca, Yuca)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/manihot-esculenta/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Manioc", type: "COMMON_NAME" },
    { name: "Yuca", type: "COMMON_NAME" },
    { name: "Tapioca", type: "COMMON_NAME" },
    { name: "Bitter Cassava", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Linamarin", slug: "linamarin", type: "cyanogenic glucoside" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Cassava is a bushy shrub up to 10 feet tall, grown across the tropics for its starchy roots. The roots are boiled and eaten or made into tapioca. Bitter types are grown mainly for starch, and sweet types mainly as a vegetable.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Traditional soaking and fermenting methods were developed specifically to remove cassava's poison. How much cyanide is removed varies greatly with the method.",
      source: "faoProcessing",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Raw cassava roots are highly toxic and may be fatal if eaten. Raw roots and peelings cause weak, irregular breathing, weakness, staggering, spasms, convulsions and coma. They're edible only once properly prepared and cooked.",
      source: "ncsu",
    },
    {
      category: "TOXICITY",
      description:
        "Cassava contains linamarin, which releases cyanide in the gut. Eating raw or poorly processed cassava can cause dizziness, vomiting, collapse and sometimes death within one to two hours. The peel holds much more of the poison.\n\nTechnical detail: acute poisoning is treated with intravenous thiosulphate.",
      source: "faoToxic",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Good traditional processing can bring cyanide down to safe levels. Soaking works well: in one test, only about 3% of the cyanide remained after 5 days. Boiling alone doesn't destroy linamarin and isn't always reliable, and briefly sun-drying fresh pieces is a poor way to remove it.",
      source: "faoToxic",
    },
    {
      category: "TOXICITY",
      description:
        "Konzo is a permanent, disabling paralysis of the legs that has struck children and women of childbearing age in outbreaks across Africa, including the Democratic Republic of Congo, Mozambique, Tanzania and Zambia. Outbreaks are consistently linked to relying on poorly processed bitter cassava as a main food.",
      source: "kashala",
    },
    {
      category: "TOXICITY",
      description:
        "A review found that cyanide from cassava and protein malnutrition are the two best-documented risk factors for konzo, though a direct cause hasn't been proven.",
      source: "baguma",
    },
    {
      category: "TOXICITY",
      description:
        "A 79-year-old woman developed acute cyanide poisoning after eating improperly prepared cassava leaves.",
      source: "patel",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "Raw or poorly processed cassava releases cyanide and can be fatal; long-term reliance on it is linked to konzo paralysis." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Roots must be peeled and thoroughly processed (soaked, fermented) and cooked before eating.",
      source: "faoToxic",
    },
  ],
});
