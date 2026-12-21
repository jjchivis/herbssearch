import { run } from "./lib/populate-herb";

// Kiwi (Actinidia deliciosa), from a systematic review of kiwifruit for
// constipation (Eltorki et al. 2022), an international constipation trial
// (Gearry et al. 2023), a US comparison with prunes and psyllium (Chey et al.
// 2021), a blood pressure trial (Monro et al. 2022), a review of kiwi allergy
// in children (Bringheli et al. 2023) and the NC State Extension and RHS
// plant profiles.

run({
  name: "Kiwi",
  profile: {
    family: "Actinidiaceae",
    genus: "Actinidia",
    species: "deliciosa",
    nativeRange: "China",
    partsUsed: "The fruit",
  },
  sources: {
    eltorki: {
      title: "Kiwifruit and Kiwifruit Extracts for Treatment of Constipation: A Systematic Review and Meta-Analysis",
      author: "Eltorki M, Leong R, Ratcliffe EM",
      journal: "Canadian Journal of Gastroenterology and Hepatology",
      publicationDate: "2022-10-06",
      doi: "10.1155/2022/7596920",
      pmid: "36247043",
      url: "https://doi.org/10.1155/2022/7596920",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    gearry: {
      title: "Consumption of 2 Green Kiwifruits Daily Improves Constipation and Abdominal Comfort-Results of an International Multicenter Randomized Controlled Trial",
      author: "Gearry R, Fukudo S, Barbara G, Kuhn-Sherlock B, et al.",
      journal: "The American Journal of Gastroenterology",
      publicationDate: "2023-06-01",
      doi: "10.14309/ajg.0000000000002124",
      pmid: "36537785",
      url: "https://doi.org/10.14309/ajg.0000000000002124",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chey: {
      title: "Exploratory Comparative Effectiveness Trial of Green Kiwifruit, Psyllium, or Prunes in US Patients With Chronic Constipation",
      author: "Chey SW, Chey WD, Jackson K, Eswaran S",
      journal: "The American Journal of Gastroenterology",
      publicationDate: "2021-06-01",
      doi: "10.14309/ajg.0000000000001149",
      pmid: "34074830",
      url: "https://doi.org/10.14309/ajg.0000000000001149",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    monro: {
      title: "Metabolic and Blood Pressure Effects of Consuming Two Kiwifruit Daily for 7 Weeks: A Randomised Controlled Trial",
      author: "Monro J, Lubransky A, Mishra S, Haszard J, et al.",
      journal: "Nutrients",
      publicationDate: "2022-06-28",
      doi: "10.3390/nu14132678",
      pmid: "35807858",
      url: "https://doi.org/10.3390/nu14132678",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    bringheli: {
      title: "Kiwifruit's Allergy in Children: What Do We Know?",
      author: "Bringheli I, Brindisi G, Morelli R, Marchetti L, et al.",
      journal: "Nutrients",
      publicationDate: "2023-07-04",
      doi: "10.3390/nu15133030",
      pmid: "37447357",
      url: "https://doi.org/10.3390/nu15133030",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Actinidia chinensis var. deliciosa (Kiwifruit)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/actinidia-deliciosa/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Kiwifruit", type: "COMMON_NAME" },
    { name: "Green Kiwifruit", type: "COMMON_NAME" },
    { name: "Actinidia chinensis var. deliciosa", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [{ name: "Vitamin C", slug: "vitamin-c", type: "vitamin" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Kiwi is a woody vine from China with separate male and female plants. The sweet-tart fruit is eaten raw or added to salads.",
      source: "ncsu",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 7 trials (399 people) found that kiwifruit or its extracts eased stomach pain in people with constipation, with moderate certainty. Compared with psyllium fiber, kiwifruit may slightly increase the number of bowel movements.",
      source: "eltorki",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial across several countries, people with constipation or constipation-type IBS who ate 2 green kiwifruit a day for 4 weeks had about 1.5 more complete bowel movements a week and less stomach discomfort. No significant side effects were seen. The trial was sponsored by Zespri, a kiwifruit company.\n\nTechnical detail: crossover with psyllium 7.5 g/day; 184 participants including healthy controls.",
      source: "gearry",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 79 US adults with long-term constipation, 2 kiwifruit a day worked about as well as prunes or psyllium. Kiwifruit also eased bloating, had the fewest side effects and left the fewest people dissatisfied.",
      source: "chey",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 42 healthy adults, eating 2 kiwifruit before breakfast for 7 weeks raised vitamin C and E intake without changing fasting blood sugar, insulin or cholesterol. Systolic blood pressure was about 3 points lower than in the control group, a borderline result.",
      source: "monro",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Kiwi allergy is becoming more common in both children and adults, and severe reactions are more frequent in children. People allergic to kiwi may also react to latex, pollen or other fruits. Treatment is to avoid kiwi.",
      source: "bringheli",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "The fine hairs on the fruit's skin may irritate the throat, and its enzyme (actinidin) can also cause irritation.",
      source: "ncsu",
    },
  ],
  symptoms: [
    { slug: "constipation", notes: "Two kiwifruit a day increased bowel movements and eased discomfort in several trials." },
    { slug: "ibs", notes: "Kiwifruit eased constipation-type IBS in a large trial." },
    { slug: "bloating", notes: "Kiwifruit eased bloating in a US constipation trial." },
    { slug: "high-blood-pressure", notes: "Two kiwifruit a day slightly lowered systolic blood pressure in one trial." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Two whole green kiwifruit a day were eaten in the constipation trials.",
      source: "gearry",
    },
  ],
});
