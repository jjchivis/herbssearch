import { run } from "./lib/populate-herb";

// Kelp (Saccharina japonica, formerly Laminaria japonica), from a review of
// the seaweed (Zhao et al. 2026), a body-fat trial (Aoe et al. 2021), a
// thyroid study of seaweed capsules (Teas et al. 2007), a survey of iodine in
// seaweed products (Aakre et al. 2021) and case reports of arsenic poisoning
// (Amster et al. 2007) and overactive thyroid (Müssig et al. 2006; Gherbon et
// al. 2019).

run({
  name: "Kelp",
  profile: {
    family: "Laminariaceae",
    genus: "Saccharina",
    species: "japonica",
    partsUsed: "The dried fronds (blades)",
  },
  sources: {
    zhao: {
      title: "Extraction, purification, structure characteristics and biological activities of polysaccharides from Saccharina japonica (Laminaria japonica): A review",
      author: "Zhao F, Cao M, Wang B, Jiang S, et al.",
      journal: "Carbohydrate Research",
      publicationDate: "2026-04-01",
      doi: "10.1016/j.carres.2026.109826",
      pmid: "41558427",
      url: "https://doi.org/10.1016/j.carres.2026.109826",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    aoe: {
      title: "Effects of Daily Kelp (Laminaria japonica) Intake on Body Composition, Serum Lipid Levels, and Thyroid Hormone Levels in Healthy Japanese Adults: A Randomized, Double-Blind Study",
      author: "Aoe S, Yamanaka C, Ohtoshi H, Nakamura F, et al.",
      journal: "Marine Drugs",
      publicationDate: "2021-06-22",
      doi: "10.3390/md19070352",
      pmid: "34206160",
      url: "https://doi.org/10.3390/md19070352",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    teas: {
      title: "Seaweed and soy: companion foods in Asian cuisine and their effects on thyroid function in American women",
      author: "Teas J, Braverman LE, Kurzer MS, Pino S, et al.",
      journal: "Journal of Medicinal Food",
      publicationDate: "2007-03-01",
      doi: "10.1089/jmf.2005.056",
      pmid: "17472472",
      url: "https://doi.org/10.1089/jmf.2005.056",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    aakre: {
      title: "Commercially available kelp and seaweed products - valuable iodine source or risk of excess intake?",
      author: "Aakre I, Solli DD, Markhus MW, Mæhre HK, et al.",
      journal: "Food & Nutrition Research",
      publicationDate: "2021-03-30",
      doi: "10.29219/fnr.v65.7584",
      pmid: "33889064",
      url: "https://doi.org/10.29219/fnr.v65.7584",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    amster: {
      title: "Case report: potential arsenic toxicosis secondary to herbal kelp supplement",
      author: "Amster E, Tiwary A, Schenker MB",
      journal: "Environmental Health Perspectives",
      publicationDate: "2007-04-01",
      doi: "10.1289/ehp.9495",
      pmid: "17450231",
      url: "https://doi.org/10.1289/ehp.9495",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mussig: {
      title: "Iodine-induced thyrotoxicosis after ingestion of kelp-containing tea",
      author: "Müssig K, Thamer C, Bares R, Lipp HP, et al.",
      journal: "Journal of General Internal Medicine",
      publicationDate: "2006-06-01",
      doi: "10.1111/j.1525-1497.2006.00416.x",
      pmid: "16808731",
      url: "https://doi.org/10.1111/j.1525-1497.2006.00416.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gherbon: {
      title: "Transient Hyperthyroidism following the ingestion of complementary medications containing kelp seaweed: A case-report",
      author: "Gherbon A, Frandes M, Lungeanu D, Nicula M, et al.",
      journal: "Medicine",
      publicationDate: "2019-09-01",
      doi: "10.1097/MD.0000000000017058",
      pmid: "31517826",
      url: "https://doi.org/10.1097/MD.0000000000017058",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Kombu", type: "COMMON_NAME" },
    { name: "Laminaria japonica", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Iodine", slug: "iodine", type: "mineral" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Kelp (Saccharina japonica, formerly Laminaria japonica) is a large brown seaweed. It is eaten as food and used in traditional medicine.",
      source: "zhao",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Lab studies suggest that sugars from kelp (polysaccharides) may affect the immune system, act as antioxidants, slow tumor growth and change gut bacteria. These effects haven't been confirmed in people.",
      source: "zhao",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 8-week trial, 50 overweight Japanese adults took tablets of kelp powder with most of the iodine removed, or a placebo. Body fat percentage fell in men but not in women, and thyroid hormones didn't rise. One author worked for a kelp processing company.\n\nTechnical detail: randomized, double-blind, placebo-controlled; 6 g kelp powder (3 g alginate) a day; about 1.03 mg iodine a day.",
      source: "aoe",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 7-week study, 25 healthy postmenopausal women took 5 g a day of seaweed capsules or a placebo. The seaweed, a kelp called Alaria, raised iodine levels and slightly raised TSH, a hormone that signals the thyroid.\n\nTechnical detail: double-blind, randomized crossover; 475 µg iodine a day; TSH 1.69 to 2.19 µIU/mL.",
      source: "teas",
    },
  ],
  safety: [
    {
      category: "DOSAGE",
      description:
        "Kelp can contain very large amounts of iodine, and the amount varies widely between products. Of 96 seaweed products tested, 54 would go over the safe daily upper limit for iodine in a single portion or dose. Labels were often missing or wrong.\n\nTechnical detail: kombu averaged 2,276 µg iodine per gram.",
      source: "aakre",
    },
    {
      category: "CONTAMINATION",
      description:
        "A 54-year-old woman taking daily kelp supplements had hair loss, memory loss, rash, tiredness, nausea and vomiting from arsenic. Her symptoms went away after she stopped. Eight of 9 kelp supplements bought in health food stores had more arsenic than food limits allow.",
      source: "amster",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "A 70-year-old woman with no thyroid disease developed an overactive thyroid after taking kelp tablets for 3 months. It went away after she stopped them and was treated.",
      source: "gherbon",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "A woman with an enlarged thyroid (goiter) developed an overactive thyroid after 4 weeks of a kelp-containing herbal tea. People with thyroid disease should avoid supplements and remedies that contain iodine.",
      source: "mussig",
    },
  ],
  symptoms: [
    { slug: "weight-loss", notes: "Low-iodine kelp powder reduced body fat in men, not women, in one trial." },
  ],
  preparations: [
    { slug: "powder", notes: "Kelp powder tablets, 6 g a day, were used in a body-fat trial.", source: "aoe" },
    { slug: "capsule", notes: "Seaweed capsules, 5 g a day, were tested for thyroid effects.", source: "teas" },
    { slug: "culinary-preparation", notes: "Kelp is widely eaten as food.", source: "zhao" },
  ],
});
