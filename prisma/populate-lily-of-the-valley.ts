import { run } from "./lib/populate-herb";

// Lily of the valley (Convallaria majalis), from a report of three adults
// poisoned after mistaking it for ramps (Trebach et al. 2022), a study of
// telling its leaves from wild garlic (M-Hamvas et al. 2025), a Finnish review
// of plant poisonings in children (Lamminpää & Kinos 1996), two lab studies of
// convallatoxin and digoxin tests (Fink et al. 2014; Dasgupta & Bourgeois
// 2018), a dog poisoning case (Moxley et al. 1989), and the NC State
// Extension, Burke Herbarium and RHS plant profiles.

run({
  name: "Lily of the Valley",
  profile: {
    family: "Asparagaceae",
    genus: "Convallaria",
    species: "majalis",
    nativeRange: "Europe and Asia",
    partsUsed: "None for home use. Every part of the plant is poisonous.",
  },
  sources: {
    trebach: {
      title: "Detectable Digoxin Concentrations in 3 Patients with Ramps Misadventure",
      author: "Trebach J, Calleo V, Akbar S, Langston J, et al.",
      journal: "Wilderness & Environmental Medicine",
      publicationDate: "2022-09-01",
      doi: "10.1016/j.wem.2022.04.008",
      pmid: "35691768",
      url: "https://doi.org/10.1016/j.wem.2022.04.008",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hamvas: {
      title: "Histological Features Detected for Separation of the Edible Leaves of Allium ursinum L. from the Poisonous Leaves of Convallaria majalis L. and Colchicum autumnale L.",
      author: "M-Hamvas M, Tótik A, Freytag C, Gáspár A, et al.",
      journal: "Plants",
      publicationDate: "2025-08-01",
      doi: "10.3390/plants14152377",
      pmid: "40805725",
      url: "https://doi.org/10.3390/plants14152377",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    lamminpaa: {
      title: "Plant poisonings in children",
      author: "Lamminpää A, Kinos M",
      journal: "Human & Experimental Toxicology",
      publicationDate: "1996-03-01",
      doi: "10.1177/096032719601500310",
      pmid: "8839213",
      url: "https://doi.org/10.1177/096032719601500310",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    fink: {
      title: "Rapid detection of convallatoxin using five digoxin immunoassays",
      author: "Fink SL, Robey TE, Tarabar AF, Hodsdon ME",
      journal: "Clinical Toxicology",
      publicationDate: "2014-08-01",
      doi: "10.3109/15563650.2014.932366",
      pmid: "24980812",
      url: "https://doi.org/10.3109/15563650.2014.932366",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    moxley: {
      title: "Apparent toxicosis associated with lily-of-the-valley (Convallaria majalis) ingestion in a dog",
      author: "Moxley RA, Schneider NR, Steinegger DH, Carlson MP",
      journal: "Journal of the American Veterinary Medical Association",
      publicationDate: "1989-08-15",
      pmid: "2777690",
      url: "https://pubmed.ncbi.nlm.nih.gov/2777690/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Convallaria majalis (Lily of the Valley, Lily-of-the-valley)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/convallaria-majalis/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Convallaria majalis",
      author: "Knoke D, Giblin D",
      organization: "Burke Herbarium Image Collection, Burke Museum, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Convallaria%20majalis",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    rhs: {
      title: "Convallaria majalis (lily of the valley)",
      organization: "Royal Horticultural Society",
      url: "https://www.rhs.org.uk/plants/4327/convallaria-majalis/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "May Lily", type: "COMMON_NAME" },
    { name: "May Bells", type: "COMMON_NAME" },
    { name: "Our Lady's Tears", type: "COMMON_NAME" },
    { name: "Conval Lily", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Convallatoxin", slug: "convallatoxin", type: "cardiac glycoside" },
    { name: "Cardiac glycosides (cardenolides)", slug: "cardenolides", type: "cardiac glycoside" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Lily of the valley is a low, spreading plant from Europe and Asia with fragrant, white, bell-shaped flowers on one side of the stem and red berries. It's used in perfume and by the pharmaceutical industry. It spreads easily and is reported as invasive in Wisconsin and Arkansas.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In North America it came from Europe. It grows wild in forest understory and edges and on open slopes, often in disturbed ground, and is widespread in eastern North America.",
      source: "burke",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Lily of the valley is native to Britain and Ireland and ranges from Europe to the Caucasus. It forms large colonies in shady gardens and is grown for its scented flowers.",
      source: "rhs",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "All parts of the plant are poisonous, including the flowers, berries, leaves and roots. Poisoning can cause a slow, irregular pulse, stomach pain, diarrhea, low blood pressure, confusion, seizures and coma. NC State rates it as toxic only if large amounts are eaten. It's a problem for cats, dogs and horses.\n\nTechnical detail: the poisons are cardiac glycosides and saponins.",
      source: "ncsu",
    },
    {
      category: "TOXICITY",
      description: "The RHS lists lily of the valley as toxic if eaten, and toxic to pets.",
      source: "rhs",
    },
    {
      category: "TOXICITY",
      description:
        "Three adults foraged and ate a plant they thought was ramps (wild leeks), and arrived at the emergency room with low blood pressure and a slow heartbeat. Lily of the valley and false hellebore both look like ramps. Lab testing of the plant found a false hellebore poison, so these patients may not have eaten lily of the valley. All three recovered.\n\nTechnical detail: blood tests showed digoxin-like activity (0.08–0.13 ng/mL); one patient received 20 vials of digoxin antibody fragments. The plant tested positive for cyclopamine, a Veratrum alkaloid.",
      source: "trebach",
    },
    {
      category: "TOXICITY",
      description:
        "Without flowers, lily of the valley leaves look like wild garlic (ramsons). Mistaking them for wild garlic has repeatedly caused serious poisonings in people and animals.",
      source: "hamvas",
    },
    {
      category: "TOXICITY",
      description:
        "In Helsinki, lily of the valley was among the plants most often involved in children's plant poisonings. Only 11% of children treated in hospital for any plant turned out to be clearly poisoned.",
      source: "lamminpaa",
    },
    {
      category: "TOXICITY",
      description:
        "Its main poison, convallatoxin, works like the heart drug digoxin and shows up on many hospital digoxin tests. In lab tests, the digoxin antidote didn't bind convallatoxin, so it's unlikely to help in lily of the valley poisoning.",
      source: "fink",
    },
    {
      category: "TOXICITY",
      description:
        "A one-year-old dog collapsed suddenly and died after eating lily of the valley leaves. Its heart showed signs of shock.",
      source: "moxley",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "Contains heart-affecting poisons; easily mistaken for ramps or wild garlic. Toxic to pets." },
  ],
  preparations: [],
});
