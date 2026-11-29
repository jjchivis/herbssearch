import { run } from "./lib/populate-herb";

// Java Tea (Orthosiphon aristatus var. aristatus, syn. O. stamineus), from the
// EMA European Union herbal monograph on Orthosiphon aristatus folium
// (EMA/HMPC/486551/2020, final, revision 1) and a 2024 mouse study of "kidney
// tea" in diabetic kidney disease (Zhou et al.).

run({
  name: "Java Tea",
  profile: {
    family: "Lamiaceae",
    genus: "Orthosiphon",
    species: "aristatus",
    nativeRange: "Southeast Asia and tropical Australia",
    partsUsed: "The dried leaves and stem tips",
  },
  sources: {
    ema: {
      title: "European Union herbal monograph on Orthosiphon aristatus (Blume) Miq. var. aristatus, folium, Revision 1 (EMA/HMPC/486551/2020)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/european-union-herbal-monograph-orthosiphon-aristatus-blume-miq-var-aristatus-folium-revision-1_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    zhou2024: {
      title: "Kidney tea [Orthosiphon aristatus (Blume) Miq.] improves diabetic nephropathy via regulating gut microbiota and ferroptosis",
      author: "Zhou Z, Niu H, Bian M, Zhu C",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2024-06-19",
      doi: "10.3389/fphar.2024.1392123",
      pmid: "38962302",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11220284/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Cat's Whiskers", type: "COMMON_NAME" },
    { name: "Kidney Tea", type: "COMMON_NAME" },
    { name: "Misai Kucing", type: "TRADITIONAL_NAME", region: "Malaysia and Indonesia" },
    { name: "Orthosiphon stamineus", type: "SCIENTIFIC_SYNONYM" },
    { name: "Orthosiphonis Folium", type: "TRADITIONAL_NAME" },
  ],
  constituents: [{ name: "Polyphenols", slug: "polyphenols", type: "polyphenol" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Java tea is a Southeast Asian herb of the mint family, nicknamed \"cat's whiskers\" for the long white stamens that stick out of its flowers. Based on long-standing use, European regulators accept the leaf as a traditional herbal medicine. It increases urine to flush the urinary tract, alongside other care for minor urinary complaints.\n\nThis is based on long use, not on clinical trials.\n\nTechnical detail: traditional-use indication as an adjuvant in minor urinary tract complaints.",
      source: "ema",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The European guidance for adults is 2 to 3 g of cut dried leaf in 150 mL of boiling water as a tea, up to 12 g a day. Drink plenty of fluids while using it. See a doctor if symptoms last more than 2 weeks.\n\nTechnical detail: powdered leaf, liquid extracts and several dry extracts are also covered.",
      source: "ema",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In China, Java tea (\"kidney tea\") is widely used for diabetic kidney disease. In diabetic mice, its extract lowered fasting blood sugar, reduced inflammation and kidney damage, and shifted gut bacteria. This is an animal study only.\n\nTechnical detail: db/db mice; 12 polyphenols identified; inhibited ferroptosis (GPX4 and FTH1 up, ACSL4 and NCOA4 down); SOD increased, MDA and 4-HNE decreased.",
      source: "zhou2024",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Don't use Java tea if you've been told to limit fluids, for example because of severe heart or kidney disease. See a doctor if you get a fever, pain when urinating, spasms or blood in the urine.",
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
        "No side effects or medicine interactions are known. Don't use it if you're allergic to it.",
      source: "ema",
    },
  ],
  symptoms: [
    { slug: "urinary-tract-infections", notes: "Accepted in Europe as a traditional tea to flush the urinary tract in minor urinary complaints." },
    { slug: "high-blood-sugar", notes: "Lowered blood sugar and protected the kidneys in diabetic mice." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "2 to 3 g of dried leaf in 150 mL of boiling water, up to 12 g a day.", source: "ema" },
    { slug: "extract", notes: "Liquid and dry extracts are also used in Europe.", source: "ema" },
  ],
});
