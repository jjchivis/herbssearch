import { run } from "./lib/populate-herb";

// Eucommia (Eucommia ulmoides), from a review of its uses, chemistry and
// pharmacology (Bao et al. 2024), a placebo-controlled trial in mild
// hypertension (Xu et al. 2023), a meta-analysis of rat osteoporosis studies
// (Chen et al. 2025), a mouse study of blood pressure (Yan et al. 2022) and a
// safety study in rats (Luo et al. 2020).

run({
  name: "Eucommia",
  profile: {
    family: "Eucommiaceae",
    genus: "Eucommia",
    species: "ulmoides",
    nativeRange: "China",
    partsUsed: "Mainly the bark; also the leaves, seeds and male flowers",
  },
  sources: {
    bao: {
      title: "A review of \"plant gold\" Eucommia ulmoides Oliv.: A medicinal and food homologous plant with economic value and prospect",
      author: "Bao L, Sun Y, Wang J, Li W, et al.",
      journal: "Heliyon",
      publicationDate: "2024-01-20",
      doi: "10.1016/j.heliyon.2024.e24851",
      pmid: "38312592",
      url: "https://doi.org/10.1016/j.heliyon.2024.e24851",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    xu: {
      title: "Quanduzhong capsules for the treatment of grade 1 hypertension patients with low-to-moderate risk: A multicenter, randomized, double-blind, placebo-controlled clinical trial",
      author: "Xu X, Tian W, Duan W, Pan C, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2023-01-10",
      doi: "10.3389/fphar.2022.1014410",
      pmid: "36703729",
      url: "https://doi.org/10.3389/fphar.2022.1014410",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chen: {
      title: "Therapeutic effects of Eucommia ulmoides extract on osteoporosis rat models: a systematic review and meta-analysis",
      author: "Chen Z, Leng C, Rui T, Feng C, et al.",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2025-09-22",
      doi: "10.3389/fphar.2025.1619687",
      pmid: "41059187",
      url: "https://doi.org/10.3389/fphar.2025.1619687",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    yan: {
      title: "Eucommia ulmoides bark extract reduces blood pressure and inflammation by regulating the gut microbiota and enriching the Parabacteroides strain in high-salt diet and N(omega)-nitro-L-arginine methyl ester induced mice",
      author: "Yan D, Si W, Zhou X, Yang M, et al.",
      journal: "Frontiers in Microbiology",
      publicationDate: "2022-08-18",
      doi: "10.3389/fmicb.2022.967649",
      pmid: "36060766",
      url: "https://doi.org/10.3389/fmicb.2022.967649",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    luo: {
      title: "Safety evaluation of Eucommia ulmoides extract",
      author: "Luo X, Wu J, Li Z, Jin W, et al.",
      journal: "Regulatory Toxicology and Pharmacology",
      publicationDate: "2020-12-01",
      doi: "10.1016/j.yrtph.2020.104811",
      pmid: "33122045",
      url: "https://doi.org/10.1016/j.yrtph.2020.104811",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [{ name: "Du Zhong", type: "TRADITIONAL_NAME", region: "China" }],
  constituents: [{ name: "Chlorogenic Acid", slug: "chlorogenic-acid", type: "phenolic acid" }],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes:
        "Used as medicine in China for more than 2,000 years. Called Du Zhong, it is considered a tonic to strengthen muscles and bones, nourish the kidneys and liver, and prevent miscarriage.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Eucommia, called Du Zhong, has been used in Chinese medicine for more than 2,000 years. It is considered a nourishing tonic to strengthen muscles and bones, nourish the kidneys and liver, and prevent miscarriage.",
      source: "xu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The bark, leaves, seeds and male flowers are all used in medicine. A Song Dynasty text records that the tender young leaves are edible, and in 2017 China listed the leaves as both a food and a medicine. Because it is so useful, it is sometimes called \"plant gold.\" The bark is often used in combination medicines in Chinese medicine.",
      source: "bao",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Scientists have isolated 246 compounds from eucommia. Lab and animal studies have looked at its effects on bone loss (osteoporosis), high blood pressure, liver protection, inflammation, the immune system and nerve protection. The leaves contain 1–5.5% chlorogenic acid.",
      source: "bao",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A review of 18 controlled studies in rats with bone loss found that eucommia extract improved bone density and bone structure. These results haven't been confirmed in people.\n\nTechnical detail: bone mineral density SMD 2.44 (95% CI 1.83 to 3.05); serum estradiol increased; TRAP and osteocalcin decreased.",
      source: "chen",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In mice with high blood pressure from a high-salt diet and a blood-vessel-tightening drug, 6 weeks of eucommia bark extract lowered blood pressure and eased kidney damage. It changed the mix of gut bacteria, and one bacterium it boosted lowered blood pressure on its own.\n\nTechnical detail: high-salt diet plus L-NAME; reduced IL-6 and IL-17A; Parabacteroides strain XGB65.",
      source: "yan",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 4-week trial, 58 adults with mild high blood pressure took eucommia capsules or a placebo. Blood pressure measured at the clinic fell by about 8/5 mmHg with eucommia. Average 24-hour blood pressure didn't differ between the groups. Side effects were mild. Four of the authors work for a drug company.\n\nTechnical detail: multicenter, randomized, double-blind; Quanduzhong capsules; grade 1 hypertension; office SBP −7.62 ± 9.32 mmHg and DBP −4.66 ± 6.03 mmHg (p < .05); diastolic BP variability also improved; authors employed by Jiangxi Puzheng Pharmaceutical.",
      source: "xu",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "In rats, eucommia extract didn't damage genes and caused no harm in the short term, even at very high doses. But high doses given for 13 weeks damaged the kidneys. The damage partly healed 5 weeks after stopping the lower dose, but not the higher dose.\n\nTechnical detail: maximum tolerated dose at least 168 g/kg raw-plant equivalent (1,260 times the usual adult dose); kidney changes at 11.2 and 56 g/kg.",
      source: "luo",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In a 4-week trial, side effects were mild, and no serious liver or kidney problems were seen.",
      source: "xu",
    },
  ],
  symptoms: [
    { slug: "high-blood-pressure", notes: "Eucommia capsules lowered clinic blood pressure in a small 4-week trial; 24-hour readings didn't change." },
  ],
  preparations: [
    { slug: "capsule", notes: "Capsules of eucommia bark extract were used in a blood pressure trial.", source: "xu" },
    { slug: "culinary-preparation", notes: "Tender young leaves are edible, and China lists the leaves as a food.", source: "bao" },
  ],
});
