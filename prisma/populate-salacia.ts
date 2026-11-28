import { run } from "./lib/populate-herb";

// Salacia (Salacia reticulata), from four randomized trials: prediabetes
// (Baek et al. 2026; Shivaprasad et al. 2013), body fat (Park et al. 2026) and
// immune function (Oda et al. 2015), plus an open-label weight study noting
// its Ayurvedic use (Ofner et al. 2013).

run({
  name: "Salacia",
  profile: {
    family: "Celastraceae",
    genus: "Salacia",
    species: "reticulata",
    nativeRange: "Sri Lanka and southern India",
    partsUsed: "The root and stem bark, and the leaves",
  },
  sources: {
    ofner2013: {
      title: "Complementary treatment of obesity and overweight with salacia reticulata and vitamin d",
      author: "Ofner M, Tomaschitz A, Wonisch M, Litscher G",
      journal: "International Journal for Vitamin and Nutrition Research",
      publicationDate: "2013-01-01",
      doi: "10.1024/0300-9831/a000162",
      pmid: "25008011",
      url: "https://doi.org/10.1024/0300-9831/a000162",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    baek2026: {
      title:
        "Attenuation of Fasting and Postprandial Glucose Exposure by Standardized Salacia reticulata Extract in Adults with Prediabetes: A Randomized, Double-Blind, Placebo-Controlled Trial",
      author: "Baek HI, Gwon Y, Park SJ",
      journal: "Journal of Medicinal Food",
      publicationDate: "2026-08-28",
      doi: "10.1177/1096620x261479626",
      pmid: "42663504",
      url: "https://doi.org/10.1177/1096620x261479626",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    shivaprasad2013: {
      title:
        "Salacia reticulata improves serum lipid profiles and glycemic control in patients with prediabetes and mild to moderate hyperlipidemia: a double-blind, placebo-controlled, randomized trial",
      author: "Shivaprasad HN, Bhanumathy M, Sushma G, Midhun T, Raveendra KR, Sushma KR, Venkateshwarlu K",
      journal: "Journal of Medicinal Food",
      publicationDate: "2013-06-01",
      doi: "10.1089/jmf.2013.2751",
      pmid: "23767865",
      url: "https://doi.org/10.1089/jmf.2013.2751",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    park2026: {
      title: "A 12-Week Randomized, Double-Blind, Placebo-Controlled Trial of Salacia reticulata Extract for Fat-Mass Reduction in Adults with Overweight/Obesity",
      author: "Park SH, Lee JE, Bae SG, Kim J, Baek KS, Gwon Y, et al.",
      journal: "Journal of Medicinal Food",
      publicationDate: "2026-05-26",
      doi: "10.1177/1096620x261453229",
      pmid: "42187323",
      url: "https://doi.org/10.1177/1096620x261453229",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    oda2015: {
      title:
        "Improvement in Human Immune Function with Changes in Intestinal Microbiota by Salacia reticulata Extract Ingestion: A Randomized Placebo-Controlled Trial",
      author: "Oda Y, Ueda F, Utsuyama M, Kamei A, Kakinuma C, Abe K, Hirokawa K",
      journal: "PLoS One",
      publicationDate: "2015-12-02",
      doi: "10.1371/journal.pone.0142909",
      pmid: "26630568",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4667990/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Kothala Himbutu", type: "REGIONAL_NAME", region: "Sri Lanka" },
  ],
  traditions: [
    {
      slug: "ayurveda",
      notes: "The root is used in Ayurvedic medicine for metabolic disorders such as diabetes.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Salacia is a woody plant whose root is used in Ayurvedic medicine for metabolic disorders. The root is rich in compounds that slow the breakdown of starches and sugars in the gut.\n\nTechnical detail: alpha-glucosidase inhibitors.",
      source: "ofner2013",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Salacia plants are known to block sugar absorption from the gut. In rats, salacia extract changed the gut bacteria and the activity of immune genes in the gut lining.",
      source: "oda2015",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial with 100 adults with prediabetes, a standardized salacia extract (500 mg a day) lowered fasting blood sugar and blood sugar 90 to 120 minutes after a sugary drink, compared with a placebo.\n\nTechnical detail: randomized, double-blind, placebo-controlled; participants had both fasting (100–139 mg/dL) and post-meal (140–199 mg/dL) glucose impairment.",
      source: "baek2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 6-week trial with 29 people with prediabetes and high cholesterol, salacia root bark extract (500 mg a day) lowered LDL cholesterol and fasting blood sugar compared with a placebo. A leaf extract lowered fasting blood sugar only. No side effects occurred.\n\nTechnical detail: randomized, double-blind, placebo-controlled, alongside lifestyle changes; LDL-C and FBS fell significantly at weeks 3 and 6 with root bark extract.",
      source: "shivaprasad2013",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial with 133 adults with overweight or obesity, salacia extract reduced total body fat by about half a kilo more than a placebo. Body fat percentage didn't change significantly. The authors call the results preliminary.\n\nTechnical detail: randomized, double-blind; fat mass difference −482.30 g (95% CI −907.05 to −57.54 g) by DXA; trial registered retrospectively.",
      source: "park2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a placebo-controlled trial in Japan, salacia extract improved some measures of immune function and increased helpful gut bacteria (Bifidobacterium).\n\nTechnical detail: improved T-cell proliferation; Bifidobacterium rose and Clostridium fell; immune-related gene expression in blood cells changed.",
      source: "oda2015",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description: "In a 6-week trial, no side effects occurred and all safety blood tests stayed normal.",
      source: "shivaprasad2013",
    },
  ],
  symptoms: [
    {
      slug: "high-blood-sugar",
      notes: "Trials in prediabetes found salacia extract lowered fasting and after-meal blood sugar.",
    },
    {
      slug: "high-cholesterol",
      notes: "Root bark extract lowered LDL cholesterol in a small 6-week trial.",
    },
  ],
});
