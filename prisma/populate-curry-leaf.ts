import { run } from "./lib/populate-herb";

// Curry Leaf (Murraya koenigii), from a 2024 review of its traditional uses
// and effects on diabetes and obesity (Jachak et al.), a 2020 review of its
// medicinal profile and compounds (Balakrishnan et al.) and a 2022 review of
// its neuroprotective potential (Tan et al.). No human trials were found.

run({
  name: "Curry Leaf",
  profile: {
    family: "Rutaceae",
    genus: "Murraya",
    species: "koenigii",
    nativeRange: "India and Southeast Asia",
    partsUsed: "The fresh leaves (also the fruit, bark and roots)",
  },
  sources: {
    jachak2024: {
      title: "Murraya koenigii (L.) Spreng. as a Natural Intervention for Diabesity: A Review",
      author: "Jachak SM, Thakur MS, Ahirrao P, Goyal A",
      journal: "Current Pharmaceutical Design",
      publicationDate: "2024-01-01",
      doi: "10.2174/0113816128304471240801183021",
      pmid: "39253925",
      url: "https://doi.org/10.2174/0113816128304471240801183021",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    balakrishnan2020: {
      title: "Medicinal Profile, Phytochemistry, and Pharmacological Activities of Murraya koenigii and its Primary Bioactive Compounds",
      author: "Balakrishnan R, Vijayraja D, Jo SH, Ganesan P, Su-Kim I, Choi DK",
      journal: "Antioxidants",
      publicationDate: "2020-01-24",
      doi: "10.3390/antiox9020101",
      pmid: "31991665",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7070712/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    tan2022: {
      title: "Multi-Target Approach of Murraya koenigii Leaves in Treating Neurodegenerative Diseases",
      author: "Tan MA, Sharma N, An SSA",
      journal: "Pharmaceuticals",
      publicationDate: "2022-02-02",
      doi: "10.3390/ph15020188",
      pmid: "35215300",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8880493/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Sweet Neem", type: "COMMON_NAME" },
    { name: "Kadi Patta", type: "REGIONAL_NAME", region: "India" },
    { name: "Karuveppilai", type: "REGIONAL_NAME", region: "Tamil Nadu, India" },
  ],
  constituents: [{ name: "Carbazole Alkaloids", slug: "carbazole-alkaloids", type: "alkaloid" }],
  traditions: [
    {
      slug: "ayurveda",
      notes: "Highly valued in Ayurveda: the leaves for piles, inflammation, itching, cuts, dysentery and swelling; the roots for body aches.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Curry leaf, also called sweet neem, is a tropical tree from India and Southeast Asia. It's highly valued in Ayurveda, and almost every part is used. The fresh leaves are traditionally used for:\n- Piles\n- Inflammation and itching\n- Fresh cuts\n- Dysentery\n- Swelling\n\nCurry leaf mixed with buttermilk is used for amoebic dysentery, diabetes and hepatitis. The bark is a traditional snakebite remedy, and the roots are used for body aches.",
      source: "jachak2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The leaves, roots and bark are rich in carbazole alkaloids. In lab and animal studies, these have acted as antioxidants and against diabetes, inflammation and tumors, and have protected nerve cells.",
      source: "balakrishnan2020",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, curry leaf lowered blood sugar and blood fats and reduced weight gain. These effects haven't been confirmed in people.\n\nTechnical detail: anti-diabetic, anti-hyperglycemic, antihyperlipidemic and anti-obesity activity in vitro and in vivo.",
      source: "jachak2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Studies suggest the leaves may protect the liver, regulate the immune system, fight germs and protect nerve cells. Researchers are interested in them for brain diseases such as Alzheimer's, but this work is at an early stage.",
      source: "tan2022",
    },
  ],
  safety: [],
  symptoms: [
    {
      slug: "high-blood-sugar",
      notes: "A traditional diabetes remedy; it lowered blood sugar in lab and animal studies only.",
    },
  ],
});
