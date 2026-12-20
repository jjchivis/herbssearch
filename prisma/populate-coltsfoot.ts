import { run } from "./lib/populate-herb";

// Coltsfoot (Tussilago farfara), from a review of its ethnobotany,
// phytochemistry, pharmacology and toxicity (Chen et al. 2021), a review of its
// flower buds in traditional Chinese medicine (Liu et al. 2020), a mouse study
// of cough and mucus (Yang et al. 2020), an infant liver case caused by a
// coltsfoot look-alike (Sperl et al. 1995) and a systematic review of
// pyrrolizidine alkaloid case reports (Avila et al. 2020).

run({
  name: "Coltsfoot",
  profile: {
    family: "Asteraceae",
    genus: "Tussilago",
    species: "farfara",
    partsUsed: "The leaves and flower buds, and sometimes the root",
  },
  sources: {
    chen: {
      title: "A review of the ethnobotanical value, phytochemistry, pharmacology, toxicity and quality control of Tussilago farfara L. (coltsfoot)",
      author: "Chen S, Dong L, Quan H, Zhou X, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2021-03-01",
      doi: "10.1016/j.jep.2020.113478",
      pmid: "33069788",
      url: "https://doi.org/10.1016/j.jep.2020.113478",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    liu: {
      title: "Farfarae Flos: A review of botany, traditional uses, phytochemistry, pharmacology, and toxicology",
      author: "Liu C, Wu H, Wang L, Luo H, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2020-10-05",
      doi: "10.1016/j.jep.2020.113038",
      pmid: "32526340",
      url: "https://doi.org/10.1016/j.jep.2020.113038",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    yang: {
      title: "Discovering the Major Antitussive, Expectorant, and Anti-Inflammatory Bioactive Constituents in Tussilago Farfara L. Based on the Spectrum-Effect Relationship Combined with Chemometrics",
      author: "Yang L, Jiang H, Wang S, Hou A, et al.",
      journal: "Molecules",
      publicationDate: "2020-01-31",
      doi: "10.3390/molecules25030620",
      pmid: "32023945",
      url: "https://doi.org/10.3390/molecules25030620",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    sperl: {
      title: "Reversible hepatic veno-occlusive disease in an infant after consumption of pyrrolizidine-containing herbal tea",
      author: "Sperl W, Stuppner H, Gassner I, Judmaier W, et al.",
      journal: "European Journal of Pediatrics",
      publicationDate: "1995-02-01",
      doi: "10.1007/BF01991912",
      pmid: "7720737",
      url: "https://doi.org/10.1007/BF01991912",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    avila: {
      title: "A systematic review and quality assessment of case reports of adverse events for borage (Borago officinalis), coltsfoot (Tussilago farfara) and comfrey (Symphytum officinale)",
      author: "Avila C, Breakspear I, Hawrelak J, Salmond S, et al.",
      journal: "Fitoterapia",
      publicationDate: "2020-04-01",
      doi: "10.1016/j.fitote.2020.104519",
      pmid: "32105669",
      url: "https://doi.org/10.1016/j.fitote.2020.104519",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [{ name: "Kuan Dong Hua", type: "TRADITIONAL_NAME", region: "China" }],
  constituents: [
    { name: "Tussilagone", slug: "tussilagone", type: "sesquiterpene" },
    { name: "Senkirkine", slug: "senkirkine", type: "pyrrolizidine alkaloid" },
    { name: "Senecionine", slug: "senecionine", type: "pyrrolizidine alkaloid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes:
        "The dried flower buds, called Kuan Dong Hua, are a widely used Chinese medicine for cough, asthma and bronchitis. They are often fried with honey.",
    },
    {
      slug: "european-folk-medicine",
      notes:
        "In Europe the leaves are used for chest infections. In Norway, dried leaves are sold for tea to relieve coughs and chest complaints.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Coltsfoot has long been used for coughs and other breathing problems, and it is eaten as a vegetable in some places. Uses include:\n- leaves for chest infections (Europe)\n- dried leaves in tea for coughs and chest complaints (Norway)\n- flower buds, often fried with honey (China)\n- the root for stubborn coughs, whooping cough and asthma (United States)",
      source: "chen",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The dried flower buds, called Kuan Dong Hua, are a widely used traditional Chinese medicine. They have long been used for cough, asthma and short- and long-term bronchitis.",
      source: "liu",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In mice, extracts of coltsfoot flower buds reduced coughing, helped clear mucus from the airways and reduced inflammation. The researchers linked these effects to a few specific compounds in the buds.\n\nTechnical detail: ammonia-induced cough model and phenol red test for expectoration; 18 batches of raw and processed buds; spectrum–effect relationship analysis.",
      source: "yang",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Lab and animal studies support some traditional uses of coltsfoot. Extracts reduced inflammation, protected nerve cells, acted as antioxidants and had effects on diabetes. Scientists have found more than 150 compounds in the leaves and flower buds. The reviewers say better studies are needed to confirm its safety before medical use.",
      source: "chen",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Coltsfoot contains pyrrolizidine alkaloids (PAs), natural compounds that can be highly toxic, especially to the liver. Ten have been found in coltsfoot, mainly senkirkine and senecionine. The amount varies widely from plant to plant. A PA-free variety is being developed in Austria.",
      source: "chen",
    },
    {
      category: "TOXICITY",
      description:
        "Reviewers consider coltsfoot flower buds safe within the usual traditional doses. They add that the risk from its liver-damaging PAs needs more attention.",
      source: "liu",
    },
    {
      category: "CONTAMINATION",
      description:
        "Wild coltsfoot is easily confused with a toxic plant, especially after flowering. An 18-month-old boy developed a serious blockage of the small veins in his liver after drinking a home-made herbal tea daily for 15 months. His parents had picked a toxic plant called Alpendost (Adenostyles alliariae) by mistake, thinking it was coltsfoot. He recovered fully within 2 months.\n\nTechnical detail: hepatic veno-occlusive disease with portal hypertension and ascites; at least 60 µg/kg/day of PAs, mainly seneciphylline; the tea also contained peppermint.",
      source: "sperl",
    },
    {
      category: "TOXICITY",
      description:
        "A systematic review of 11 case reports of PA-related harm found that the plant actually eaten was often uncertain. Some cases involved the wrong plant, or plants that were never properly identified. The reviewers concluded these cases are unreliable for judging how safe coltsfoot is by mouth. The review was funded by a UK medical herbalists' organization.",
      source: "avila",
    },
  ],
  symptoms: [
    { slug: "cough", notes: "A traditional cough remedy in Europe and China; reduced coughing in mice. Not tested in people." },
    { slug: "asthma-and-wheezing", notes: "Traditionally used for asthma and bronchitis in Chinese medicine. Not tested in people." },
    { slug: "chest-congestion", notes: "Leaf tea is a Norwegian folk remedy for chest complaints; helped clear mucus in mice." },
    { slug: "liver-safety-warnings", notes: "Contains liver-damaging pyrrolizidine alkaloids; wild plants are easily confused with a toxic look-alike." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "Dried leaves are sold for tea to relieve coughs in Norway.", source: "chen" },
    { slug: "culinary-preparation", notes: "Eaten as a vegetable in many parts of the world.", source: "chen" },
  ],
});
