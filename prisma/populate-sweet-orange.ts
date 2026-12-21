import { run } from "./lib/populate-herb";

// Sweet Orange (Citrus sinensis), from a meta-analysis of orange juice and
// cholesterol (Amini et al. 2023), trials of blood orange extract for weight
// (Briskey et al. 2022), orange oil in labor (Nascimento et al. 2025) and
// orange juice in depression (Choi et al. 2022), a review of juice-drug
// interactions (Chen et al. 2018) and a report of orange anaphylaxis
// (Özdemir 2024).

run({
  name: "Sweet Orange",
  profile: {
    family: "Rutaceae",
    genus: "Citrus",
    species: "sinensis",
    partsUsed: "The fruit, juice and peel oil",
  },
  sources: {
    amini: {
      title: "Orange juice intake and lipid profile: a systematic review and meta-analysis of randomised controlled trials",
      author: "Amini MR, Sheikhhossein F, Bazshahi E, Rahimi H, et al.",
      journal: "Journal of Nutritional Science",
      publicationDate: "2023-03-17",
      doi: "10.1017/jns.2023.22",
      pmid: "37008412",
      url: "https://doi.org/10.1017/jns.2023.22",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    briskey: {
      title: "Effectiveness of \"Moro\" Blood Orange Citrus sinensis Osbeck (Rutaceae) Standardized Extract on Weight Loss in Overweight but Otherwise Healthy Men and Women-A Randomized Double-Blind Placebo-Controlled Study",
      author: "Briskey D, Malfa GA, Rao A",
      journal: "Nutrients",
      publicationDate: "2022-01-18",
      doi: "10.3390/nu14030427",
      pmid: "35276783",
      url: "https://doi.org/10.3390/nu14030427",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    nascimento: {
      title: "Effectiveness of aromatherapy with sweet orange oil (Citrus sinensis L.) in relieving pain and anxiety during labor",
      author: "Nascimento JC, Gonçalves VSDS, Souza BRS, Nascimento LC, et al.",
      journal: "Explore (New York)",
      publicationDate: "2025-01-01",
      doi: "10.1016/j.explore.2024.103081",
      pmid: "39577393",
      url: "https://doi.org/10.1016/j.explore.2024.103081",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    choi: {
      title: "Effects of Flavonoid-Rich Orange Juice Intervention on Major Depressive Disorder in Young Adults: A Randomized Controlled Trial",
      author: "Choi J, Kim JH, Park M, Lee HJ",
      journal: "Nutrients",
      publicationDate: "2022-12-28",
      doi: "10.3390/nu15010145",
      pmid: "36615801",
      url: "https://doi.org/10.3390/nu15010145",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chen: {
      title: "Food-drug interactions precipitated by fruit juices other than grapefruit juice: An update review",
      author: "Chen M, Zhou SY, Fabriaga E, Zhang PH, et al.",
      journal: "Journal of Food and Drug Analysis",
      publicationDate: "2018-04-01",
      doi: "10.1016/j.jfda.2018.01.009",
      pmid: "29703387",
      url: "https://doi.org/10.1016/j.jfda.2018.01.009",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    ozdemir: {
      title: "Gibberellin-regulated protein allergy and orange-induced anaphylaxis",
      author: "Özdemir Ö",
      journal: "Allergologia et Immunopathologia",
      publicationDate: "2024-09-01",
      doi: "10.15586/aei.v52i5.1168",
      pmid: "39278860",
      url: "https://doi.org/10.15586/aei.v52i5.1168",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Orange", type: "COMMON_NAME" },
    { name: "Blood Orange", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Hesperidin", slug: "hesperidin", type: "flavanone glycoside" },
    { name: "Limonene", slug: "limonene", type: "volatile oil" },
    { name: "Cyanidin-3-Glucoside", slug: "cyanidin-3-glucoside", type: "anthocyanin" },
  ],
  evidence: [
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 9 trials found that drinking orange juice lowered LDL (\"bad\") cholesterol a little. It didn't change total cholesterol, triglycerides or HDL (\"good\") cholesterol.\n\nTechnical detail: LDL-C WMD −8.35 mg/dL (95% CI −15.43 to −1.26).",
      source: "amini",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 6-month trial, overweight adults took an extract of Moro blood oranges or a placebo every day. The extract group lost more weight (4.2% vs 2.2%) and more from the waist and hips. Liver safety tests stayed normal. The maker of the extract funded the study.\n\nTechnical detail: randomized, double-blind, placebo-controlled; standardized for anthocyanins (cyanidin-3-glucoside); product Morosil, funded by Bionap S.r.l.",
      source: "briskey",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial of 84 women in labor, breathing sweet orange oil reduced pain and anxiety compared with breathing water. It also lowered the mothers' blood pressure and heart rate.\n\nTechnical detail: single-blind, randomized; 42 per group; 250 µL oil inhaled.",
      source: "nascimento",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 8-week trial, 40 young adults with depression drank either flavonoid-rich orange juice or a low-flavonoid orange drink three times a day. Depression symptoms improved in the juice group, along with signs of a healthier gut.",
      source: "choi",
    },
  ],
  safety: [
    {
      category: "DRUG_INTERACTION",
      description:
        "Orange juice can reduce how much of some medicines your body absorbs. These include the blood pressure drugs aliskiren, atenolol and celiprolol, the asthma drug montelukast, quinolone antibiotics and the bone drug alendronate. It also increases how much aluminum you absorb from some antacids.",
      source: "chen",
    },
    {
      category: "ALLERGY",
      description: "Severe allergic reactions (anaphylaxis) to oranges have been reported.",
      source: "ozdemir",
    },
  ],
  symptoms: [
    { slug: "high-cholesterol", notes: "Orange juice lowered LDL cholesterol slightly in a review of 9 trials." },
    { slug: "weight-loss", notes: "A blood orange extract helped overweight adults lose more weight in a company-funded trial." },
    { slug: "pregnancy-and-childbirth", notes: "Inhaled sweet orange oil eased labor pain and anxiety in one trial." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Orange juice was used in trials on cholesterol and depression.", source: "amini" },
    { slug: "extract", notes: "A standardized blood orange extract was taken daily for weight.", source: "briskey" },
    { slug: "essential-oil", notes: "The oil was inhaled during labor.", source: "nascimento" },
  ],
});
