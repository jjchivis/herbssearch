import { run } from "./lib/populate-herb";

// Corydalis (Corydalis yanhusuo, yan hu suo), from a review of its traditional
// use and research (Yu et al. 2027), a review of its processing, pharmacology and
// safety (Wu et al. 2021), a controlled pain trial in people (Yuan et al. 2004),
// a rat study of period pain (Zhang et al. 2025), and reports of poisoning and
// hepatitis from Jin Bu Huan, a Chinese product containing tetrahydropalmatine
// (Horowitz et al. 1996; Picciotto et al. 1998). The Jin Bu Huan reports don't
// name corydalis; they are linked only through tetrahydropalmatine, which Yu
// and Wu identify as a main corydalis alkaloid.

run({
  name: "Corydalis",
  profile: {
    family: "Papaveraceae",
    genus: "Corydalis",
    species: "yanhusuo",
    partsUsed: "The underground stem (rhizome), often processed with vinegar",
  },
  sources: {
    yu: {
      title: "Traditional application, Chemical composition, Pharmacological effects, Quality control and Clinical application of Corydalis yanhusuo W. T. Wang dried Rhizome",
      author: "Yu Z, Wu J, Yang X, Cheng N, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2027-01-10",
      doi: "10.1016/j.jep.2026.122156",
      pmid: "42409344",
      url: "https://doi.org/10.1016/j.jep.2026.122156",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    wu: {
      title: "Processing and Compatibility of Corydalis yanhusuo: Phytochemistry, Pharmacology, Pharmacokinetics, and Safety",
      author: "Wu L, Yang Y, Mao Z, Wu J, et al.",
      journal: "Evidence-Based Complementary and Alternative Medicine",
      publicationDate: "2021-12-30",
      doi: "10.1155/2021/1271953",
      pmid: "35003289",
      url: "https://doi.org/10.1155/2021/1271953",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    yuan: {
      title: "Effects of Corydalis yanhusuo and Angelicae dahuricae on cold pressor-induced pain in humans: a controlled trial",
      author: "Yuan CS, Mehendale SR, Wang CZ, Aung HH, et al.",
      journal: "Journal of Clinical Pharmacology",
      publicationDate: "2004-11-01",
      doi: "10.1177/0091270004267809",
      pmid: "15496650",
      url: "https://doi.org/10.1177/0091270004267809",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    zhang: {
      title: "Corydalis rhizoma attenuates primary dysmenorrhea in rats by inhibiting the FAK/PI3K-AKT/NF-κB signaling pathway",
      author: "Zhang J, Dang M, Wu Y, Dong A, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2025-09-25",
      doi: "10.1016/j.jep.2025.120420",
      pmid: "40825384",
      url: "https://doi.org/10.1016/j.jep.2025.120420",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    horowitz: {
      title: "The clinical spectrum of Jin Bu Huan toxicity",
      author: "Horowitz RS, Feldhaus K, Dart RC, Stermitz FR, et al.",
      journal: "Archives of Internal Medicine",
      publicationDate: "1996-04-22",
      pmid: "8774209",
      url: "https://pubmed.ncbi.nlm.nih.gov/8774209/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    picciotto: {
      title: "Chronic hepatitis induced by Jin Bu Huan",
      author: "Picciotto A, Campo N, Brizzolara R, Giusto R, et al.",
      journal: "Journal of Hepatology",
      publicationDate: "1998-01-01",
      doi: "10.1016/s0168-8278(98)80217-1",
      pmid: "9537855",
      url: "https://doi.org/10.1016/s0168-8278(98)80217-1",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Yan Hu Suo", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Yanhusuo", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Yuanhu", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Corydalis Rhizome", type: "COMMON_NAME" },
    { name: "Corydalis turtschaninovii f. yanhusuo", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [
    { name: "Tetrahydropalmatine", slug: "tetrahydropalmatine", type: "isoquinoline alkaloid" },
    { name: "Dehydrocorydaline", slug: "dehydrocorydaline", type: "isoquinoline alkaloid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes:
        "Used to \"promote blood circulation and relieve pain\", especially pain blamed on stuck qi and blood. Often processed with vinegar and combined with other herbs.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "In China, corydalis is an important traditional medicine to \"promote blood circulation and relieve pain\". It is traditionally used for pain blamed on stuck qi and blood (\"qi stagnation and blood stasis\"). It is widely used for pain in Chinese herbal formulas.",
      source: "yu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The rhizome, known as Yuanhu, has been grown for about 300 years. It is used for many problems, including:\n- pain\n- trouble sleeping\n- heart and blood vessel disease and high blood pressure\n- stomach ulcers\n- inflammation\nIt is often processed with vinegar, and often combined with other herbs such as Angelica dahurica to strengthen its pain-relieving effect.",
      source: "wu",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The main active compounds are alkaloids, especially tetrahydropalmatine (THP) and dehydrocorydaline. In research, they relieve pain, calm inflammation and can make you feel sleepy or relaxed. Processing with vinegar strengthened the pain-relieving effect. The authors say future research should focus on period pain and angina (chest pain from heart disease).",
      source: "yu",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats with period pain, both raw and vinegar-processed corydalis eased pain behavior and reduced inflammation and damage in the womb. The vinegar-processed form worked better. This doesn't show it works for period pain in people.\n\nTechnical detail: estradiol benzoate and oxytocin model of primary dysmenorrhea; reduced writhing, PGF2α/PGE2 ratio and inflammatory factors; suppressed FAK/PI3K-AKT/NF-κB signaling.",
      source: "zhang",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In mice, high doses of raw corydalis extract or its total alkaloids caused liver damage, muscle tremors and bleeding in the kidneys. Processing with vinegar, or combining it with dong quai (Angelica sinensis) and turmeric, reduced the liver damage and tremors. The specific toxic compounds aren't known.\n\nTechnical detail: raw extracts above 1–3 g/day, or total alkaloids at 473.36 mg/kg.",
      source: "wu",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a controlled trial using the cold-water pain test, a single dose of corydalis extract reduced how strong and how bothersome the pain felt. Larger doses had a larger effect. The authors suggest it may have value for mild to moderate pain, but this was a short lab test, not a study of people with ongoing pain.\n\nTechnical detail: cold pressor test; pain intensity and bothersomeness scores both decreased (P < .01); dose-related effect. Angelica dahurica was tested separately in the same trial.",
      source: "yuan",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "In mice, large doses of raw corydalis or its alkaloids caused liver damage, muscle tremors and kidney bleeding. A review advises that raw corydalis extract should not exceed 3 g a day.",
      source: "wu",
    },
    {
      category: "TOXICITY",
      description:
        "Jin Bu Huan, a Chinese product containing tetrahydropalmatine (THP), a main alkaloid in corydalis, caused serious poisoning. In three children, a single dose quickly caused life-threatening effects on the brain, heart and blood vessels. Three adults who took it long-term developed hepatitis (liver inflammation). The package listed the wrong ingredients.",
      source: "horowitz",
    },
    {
      category: "TOXICITY",
      description:
        "A 49-year-old man developed long-term hepatitis with moderate liver scarring 2 months after starting Jin Bu Huan tablets, 3 a day. His liver recovered after he stopped. Jin Bu Huan contains THP, a main corydalis alkaloid.",
      source: "picciotto",
    },
    {
      category: "DOSAGE",
      description:
        "A review describes 1–3 g a day of corydalis extract for 1–3 weeks as the best dose for sudden (acute) pain, and says raw extract should not exceed 3 g a day.",
      source: "wu",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "In traditional Chinese medicine, it isn't recommended for people with heavy periods, sudden belly pain or low body fluids. It also isn't recommended for the patterns called qi weakness with high body temperature, and blood deficiency.",
      source: "wu",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Don't take it with nux vomica (Strychnos nux-vomica). Clinical reports found that corydalis increased nux vomica's toxicity.",
      source: "wu",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "In mice, raw corydalis was more toxic than the traditional vinegar-processed form, and combining it with other herbs also reduced its liver toxicity. Single-compound THP products have caused poisoning.",
      source: "wu",
    },
  ],
  symptoms: [
    {
      slug: "menstrual-discomfort",
      notes:
        "Commonly used in China for period pain. It eased period pain in rats; it hasn't been tested for period pain in people.",
    },
    { slug: "occasional-sleeplessness", notes: "Traditionally used for trouble sleeping. Its alkaloids may make you feel sleepy or relaxed." },
    { slug: "stomach-ulcers", notes: "Traditionally used for stomach ulcers." },
    {
      slug: "liver-safety-warnings",
      notes:
        "High doses caused liver damage in mice, and a product containing its main alkaloid, THP, has caused hepatitis in people.",
    },
  ],
  preparations: [
    {
      slug: "decoction",
      notes: "Traditionally boiled as part of Chinese herbal formulas, often after processing with vinegar.",
      source: "wu",
    },
    { slug: "extract", notes: "A single dose of extract was used in a pain trial.", source: "yuan" },
  ],
});
