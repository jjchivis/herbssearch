import { run } from "./lib/populate-herb";

// Round-leaved sundew (Drosera rotundifolia), from a review of sundew
// chemistry and traditional use (Egan & van der Kooy 2013), a pharmacy
// quality study (Gerschler et al. 2024), a review of cough remedies (Ciprandi
// & Tosca 2021), the Native American Ethnobotany Database, and the NC State
// Extension, Burke Herbarium and RHS plant profiles.

run({
  name: "Sundew",
  profile: {
    family: "Droseraceae",
    genus: "Drosera",
    species: "rotundifolia",
    nativeRange: "Bogs across Europe, northern Asia and North America",
    partsUsed: "The whole plant",
  },
  sources: {
    egan: {
      title: "Phytochemistry of the carnivorous sundew genus Drosera (Droseraceae) - future perspectives and ethnopharmacological relevance",
      author: "Egan PA, van der Kooy F",
      journal: "Chemistry & Biodiversity",
      publicationDate: "2013-10-01",
      doi: "10.1002/cbdv.201200359",
      pmid: "24130022",
      url: "https://doi.org/10.1002/cbdv.201200359",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gerschler: {
      title: "Quality parameters for the medicinal plant Drosera rotundifolia L.: A new approach with established techniques",
      author: "Gerschler S, Neumann N, Schultze N, Guenther S, et al.",
      journal: "Archiv der Pharmazie",
      publicationDate: "2024-01-01",
      doi: "10.1002/ardp.202300436",
      pmid: "37922526",
      url: "https://doi.org/10.1002/ardp.202300436",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ciprandi: {
      title: "Non-pharmacological remedies for post-viral acute cough",
      author: "Ciprandi G, Tosca MA",
      journal: "Monaldi Archives for Chest Disease",
      publicationDate: "2021-08-10",
      doi: "10.4081/monaldi.2021.1821",
      pmid: "34461702",
      url: "https://doi.org/10.4081/monaldi.2021.1821",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Native American Ethnobotany Database: Drosera rotundifolia",
      author: "Moerman DE",
      organization: "Botanical Research Institute of Texas",
      url: "http://naeb.brit.org/uses/search/?string=Drosera+rotundifolia",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    ncsu: {
      title: "Drosera rotundifolia (Common Sundew, Roundleaf Sundew)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/drosera-rotundifolia/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Drosera rotundifolia",
      author: "Giblin D",
      organization: "Burke Herbarium Image Collection, Burke Museum, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Drosera%20rotundifolia",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    rhs: {
      title: "Drosera rotundifolia (round-leaved sundew)",
      organization: "Royal Horticultural Society",
      url: "https://www.rhs.org.uk/plants/31937/drosera-rotundifolia/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Round-leaved Sundew", type: "COMMON_NAME" },
    { name: "Roundleaf Sundew", type: "COMMON_NAME" },
    { name: "Common Sundew", type: "COMMON_NAME" },
    { name: "Rosa Solis", type: "TRADITIONAL_NAME" },
    { name: "Youthwort", type: "TRADITIONAL_NAME" },
    { name: "Lustwort", type: "TRADITIONAL_NAME" },
  ],
  constituents: [
    { name: "Naphthoquinones", slug: "naphthoquinones", type: "quinone" },
    { name: "Flavonoids", slug: "flavonoids", type: "flavonoid" },
  ],
  traditions: [
    { slug: "native-american-ethnobotany", notes: "The Kwakiutl used the plant for corns, warts and bunions." },
    { slug: "european-folk-medicine", notes: "A traditional medicinal plant that fell out of use when wild sundew was protected; it can now be grown on rewetted peatland." },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Round-leaved sundew is a small carnivorous plant of bogs across Asia, Europe and North America. Its round leaves, about 3/4 inch across, are covered in sticky red hairs. Charles Darwin studied it.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In North America it grows in swamps and bogs from the lowlands to mid-elevations in the mountains, from Alaska to California and across most of the eastern United States.",
      source: "burke",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Britain it's a native bog plant whose sticky, red-tipped hairs trap small insects. It has many old names, including rosa solis, youthwort, lustwort and eyebright.",
      source: "rhs",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The Kwakiutl of British Columbia used the plant for corns, warts and bunions, and as a love charm.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Sundews are used in traditional medicine systems around the world. Researchers are interested in their compounds as possible leads for tuberculosis treatment.\n\nTechnical detail: the key compounds are 1,4-naphthoquinones and flavonoids.",
      source: "egan",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Sundew is a traditional medicinal plant that dropped out of use because wild plants were protected. It can now be grown sustainably on rewetted peatland. Sundew species differ in their compounds and toxicity, so researchers recommend using only round-leaved sundew for medicines.",
      source: "gerschler",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of natural remedies for cough after a cold listed round-leaved sundew among those with some evidence, alongside honey, thyme and ivy. The authors said more rigorous studies are needed to confirm that these remedies work and are safe.",
      source: "ciprandi",
    },
  ],
  safety: [
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Sundew species differ in toxicity. Researchers recommend that only round-leaved sundew be used for medicines.",
      source: "gerschler",
    },
  ],
  symptoms: [
    { slug: "cough", notes: "Traditional European cough remedy; a review found some evidence, but rigorous studies are lacking." },
  ],
  preparations: [],
});
