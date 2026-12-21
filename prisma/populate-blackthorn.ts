import { run } from "./lib/populate-herb";

// Blackthorn or sloe (Prunus spinosa), from reviews of its fruit compounds
// (Negrean et al. 2023; Tamayo-Vives et al. 2025), a study of fruit extracts
// in human immune cells (Magiera et al. 2022), a pharmacy study of the flowers
// (Marchelak et al. 2020) and the RHS plant profile.

run({
  name: "Blackthorn",
  profile: {
    family: "Rosaceae",
    genus: "Prunus",
    species: "spinosa",
    nativeRange: "Europe to Russia and the Mediterranean",
    partsUsed: "The fruit (sloes) and flowers",
  },
  sources: {
    negrean: {
      title: "Blackthorn-A Valuable Source of Phenolic Antioxidants with Potential Health Benefits",
      author: "Negrean OR, Farcas AC, Pop OL, Socaci SA",
      journal: "Molecules",
      publicationDate: "2023-04-14",
      doi: "10.3390/molecules28083456",
      pmid: "37110690",
      url: "https://doi.org/10.3390/molecules28083456",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    tamayo: {
      title: "Crataegus monogyna Jacq., Sorbus aria (L.) Crantz and Prunus spinosa L.: From Edible Fruits to Functional Ingredients: A Review",
      author: "Tamayo-Vives C, Úbeda M, Morales P, García-Herrera P, et al.",
      journal: "Foods",
      publicationDate: "2025-06-28",
      doi: "10.3390/foods14132299",
      pmid: "40647052",
      url: "https://doi.org/10.3390/foods14132299",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    magiera: {
      title: "Polyphenol-Enriched Extracts of Prunus spinosa Fruits: Anti-Inflammatory and Antioxidant Effects in Human Immune Cells Ex Vivo in Relation to Phytochemical Profile",
      author: "Magiera A, Czerwińska ME, Owczarek A, Marchelak A, et al.",
      journal: "Molecules",
      publicationDate: "2022-03-04",
      doi: "10.3390/molecules27051691",
      pmid: "35268792",
      url: "https://doi.org/10.3390/molecules27051691",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    marchelak: {
      title: "Simultaneous quantification of thirty polyphenols in blackthorn flowers and dry extracts prepared thereof: HPLC-PDA method development and validation for quality control",
      author: "Marchelak A, Olszewska MA, Owczarek A",
      journal: "Journal of Pharmaceutical and Biomedical Analysis",
      publicationDate: "2020-05-30",
      doi: "10.1016/j.jpba.2020.113121",
      pmid: "32113115",
      url: "https://doi.org/10.1016/j.jpba.2020.113121",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Prunus spinosa (blackthorn)",
      organization: "Royal Horticultural Society",
      url: "https://www.rhs.org.uk/plants/14041/prunus-spinosa/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Sloe", type: "COMMON_NAME" },
    { name: "Sloe Plum", type: "COMMON_NAME" },
    { name: "Draenen Ddu", type: "REGIONAL_NAME", region: "Wales" },
  ],
  constituents: [
    { name: "Anthocyanins", slug: "anthocyanins", type: "flavonoid" },
    { name: "Quercetin", slug: "quercetin", type: "flavonoid" },
    { name: "Proanthocyanidins", slug: "proanthocyanidins", type: "polyphenol" },
  ],
  traditions: [
    { slug: "european-folk-medicine", notes: "The flowers are a traditional European herbal medicine; the fruit is used in food and for inflammation-related complaints." },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Blackthorn is a thorny shrub or small tree, native to Britain and Ireland and ranging from Europe to Russia and the Mediterranean. Small white flowers appear in early spring, followed by blue-black, bloom-covered fruits (sloes) about 1.5 cm across. It's used for hedging and is good for pollinators.",
      source: "rhs",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Fresh sloes are traditionally eaten and used as medicine for problems linked to inflammation.",
      source: "magiera",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Blackthorn flower is a traditional European herbal medicine with a complex mix of more than 50 active compounds.",
      source: "marchelak",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Sloes are rich in flavonoids, anthocyanins, phenolic acids, vitamins and minerals, with antioxidant and antibacterial effects in lab studies.",
      source: "negrean",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In human immune cells in the lab, sloe extracts reduced several inflammation signals and raised one that calms inflammation. The extracts didn't harm the cells.",
      source: "magiera",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A review of blackthorn, hawthorn and whitebeam fruits found promising lab results but few animal or human studies. Their effectiveness and safety in people still need testing.",
      source: "tamayo",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "The seed kernels are harmful if eaten. The plant is also harmful to dogs, rabbits and rodents if eaten. The RHS advises wearing gloves and other protective equipment when handling it.",
      source: "rhs",
    },
  ],
  symptoms: [],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Fresh sloes are traditionally eaten.",
      source: "magiera",
    },
  ],
});
