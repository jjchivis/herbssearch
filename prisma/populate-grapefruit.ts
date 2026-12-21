import { run } from "./lib/populate-herb";

// Grapefruit (Citrus paradisi), from the US FDA consumer update on grapefruit
// juice and medicines (2021), a review of grapefruit juice–drug interactions
// (Bailey et al. 1998), trials of grapefruit for weight (Fujioka et al. 2006;
// Dow et al. 2012) and a meta-analysis of grapefruit trials (Onakpoya et al.
// 2017).

run({
  name: "Grapefruit",
  profile: {
    family: "Rutaceae",
    genus: "Citrus",
    species: "paradisi",
    partsUsed: "The fruit and its juice",
  },
  sources: {
    fda: {
      title: "Grapefruit Juice and Some Drugs Don't Mix",
      organization: "US Food and Drug Administration, Consumer Updates",
      publicationDate: "2021-07-01",
      url: "https://www.fda.gov/consumers/consumer-updates/grapefruit-juice-and-some-drugs-dont-mix",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    bailey: {
      title: "Grapefruit juice-drug interactions",
      author: "Bailey DG, Malcolm J, Arnold O, Spence JD",
      journal: "British Journal of Clinical Pharmacology",
      publicationDate: "1998-08-01",
      doi: "10.1046/j.1365-2125.1998.00764.x",
      pmid: "9723817",
      url: "https://doi.org/10.1046/j.1365-2125.1998.00764.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    fujioka: {
      title: "The effects of grapefruit on weight and insulin resistance: relationship to the metabolic syndrome",
      author: "Fujioka K, Greenway F, Sheard J, Ying Y",
      journal: "Journal of Medicinal Food",
      publicationDate: "2006-04-01",
      doi: "10.1089/jmf.2006.9.49",
      pmid: "16579728",
      url: "https://doi.org/10.1089/jmf.2006.9.49",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    dow: {
      title: "The effects of daily consumption of grapefruit on body weight, lipids, and blood pressure in healthy, overweight adults",
      author: "Dow CA, Going SB, Chow HH, Patil BS, et al.",
      journal: "Metabolism",
      publicationDate: "2012-07-01",
      doi: "10.1016/j.metabol.2011.12.004",
      pmid: "22304836",
      url: "https://doi.org/10.1016/j.metabol.2011.12.004",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    onakpoya: {
      title: "The effect of grapefruits (Citrus paradisi) on body weight and cardiovascular risk factors: A systematic review and meta-analysis of randomized clinical trials",
      author: "Onakpoya I, O'Sullivan J, Heneghan C, Thompson M",
      journal: "Critical Reviews in Food Science and Nutrition",
      publicationDate: "2017-02-11",
      doi: "10.1080/10408398.2014.901292",
      pmid: "25880021",
      url: "https://doi.org/10.1080/10408398.2014.901292",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  constituents: [
    { name: "Naringin", slug: "naringin", type: "flavonoid" },
    { name: "6′,7′-Dihydroxybergamottin", slug: "6-7-dihydroxybergamottin", type: "furanocoumarin" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Folklore says that eating grapefruit helps with weight control.",
      source: "dow",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial, 91 adults with obesity had half a fresh grapefruit, grapefruit juice, grapefruit capsules or a placebo before each meal. The fresh grapefruit group lost 1.6 kg, compared with 0.3 kg on placebo. The juice and capsule groups lost 1.5 kg and 1.1 kg. Fresh grapefruit also improved insulin levels after a sugar drink.\n\nTechnical detail: randomized; 3 times a day before meals; fresh grapefruit vs placebo p < .05; in people with metabolic syndrome, all grapefruit groups lost more weight than placebo (p < .02).",
      source: "fujioka",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 6-week trial, 74 overweight adults ate half a fresh grapefruit with each meal or followed a control diet. Weight, blood pressure and cholesterol didn't differ between the groups. In the grapefruit group, waist size, blood pressure and LDL (\"bad\") cholesterol fell compared with their starting levels.\n\nTechnical detail: randomized controlled trial; Rio Red grapefruit; within-group waist −2.45 cm, systolic BP −3.21 mmHg, total cholesterol −11.7 mg/dL, LDL −18.7 mg/dL.",
      source: "dow",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 3 trials with 250 overweight or obese adults found that grapefruit didn't significantly reduce weight. It slightly lowered the top (systolic) blood pressure number. The reviewers said the trials were few and short.\n\nTechnical detail: weight MD −0.45 kg (95% CI −1.06 to 0.16); systolic BP MD −2.43 mmHg (95% CI −4.77 to −0.09).",
      source: "onakpoya",
    },
  ],
  safety: [
    {
      category: "DRUG_INTERACTION",
      description:
        "Grapefruit and its juice can let too much of some medicines into the blood, which can cause more side effects. The FDA requires warnings on some of these drugs. Examples include:\n- some statins for cholesterol, such as simvastatin (Zocor) and atorvastatin (Lipitor)\n- some blood pressure drugs, such as nifedipine (Procardia, Adalat CC)\n- the transplant drug cyclosporine (Neoral, Sandimmune)\n- the anxiety drug buspirone (BuSpar)\n- the steroid budesonide (Entocort EC, Uceris)\n- the heart rhythm drug amiodarone (Pacerone, Cordarone)\nNot every drug in these groups is affected.",
      source: "fda",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "With some statins, drinking a lot of grapefruit juice can leave too much drug in the body. This raises the risk of liver and muscle damage, which can lead to kidney failure.",
      source: "fda",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Grapefruit juice can also have the opposite effect. It can let less of the allergy medicine fexofenadine (Allegra) into the blood, so it may not work as well. Its label says not to take it with fruit juices.",
      source: "fda",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Seville oranges (often used in marmalade), pomelos and tangelos may affect medicines the same way. If your medicine interacts with grapefruit, avoid these too, and check fruit drink labels for grapefruit juice. Ask your doctor or pharmacist whether your medicine is affected and how much grapefruit, if any, is safe.",
      source: "fda",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Grapefruit juice blocks an enzyme in the gut wall (CYP3A4) that normally breaks down many medicines before they reach the blood. The effect can last 24 hours, so repeated glasses can build up the effect. How strong it is varies a lot from person to person.\n\nTechnical detail: clinically relevant interactions likely with most dihydropyridine calcium channel blockers (such as felodipine), terfenadine, saquinavir, cyclosporine, midazolam, triazolam and verapamil, and possibly lovastatin, cisapride and astemizole.",
      source: "bailey",
    },
  ],
  symptoms: [
    { slug: "weight-loss", notes: "Results are mixed: one trial found modest weight loss, but a review of 3 trials found no significant effect." },
    { slug: "high-blood-pressure", notes: "A review of 3 trials found grapefruit slightly lowered the top blood pressure number. It interacts with some blood pressure drugs." },
    { slug: "high-cholesterol", notes: "Interacts with some statins, raising the risk of side effects; ask a pharmacist before eating grapefruit." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Eaten fresh or as juice; half a fresh grapefruit before meals was used in weight trials.", source: "fujioka" },
    { slug: "capsule", notes: "Grapefruit capsules were tested in a weight trial.", source: "fujioka" },
  ],
});
