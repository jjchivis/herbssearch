import { run } from "./lib/populate-herb";

// Caralluma (Caralluma fimbriata), from a 2021 systematic review and
// meta-analysis of weight trials (Jayawardena et al.), a 2021 16-week appetite
// trial (Rao et al.) and a 2019 8-week anxiety and stress trial (Kell et al.).

run({
  name: "Caralluma",
  profile: {
    family: "Apocynaceae",
    genus: "Caralluma",
    species: "fimbriata",
    nativeRange: "India",
    partsUsed: "The fleshy stems (eaten, or as extract)",
  },
  sources: {
    jayawardena2021: {
      title: "The use of Caralluma fimbriata as an appetite suppressant and weight loss supplement: a systematic review and meta-analysis of clinical trials",
      author: "Jayawardena R, Francis TV, Abhayaratna S, Ranasinghe P",
      journal: "BMC Complementary Medicine and Therapies",
      publicationDate: "2021-11-10",
      doi: "10.1186/s12906-021-03450-8",
      pmid: "34758791",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8579607/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    rao2021: {
      title: "The effect of an orally-dosed Caralluma Fimbriata extract on appetite control and body composition in overweight adults",
      author: "Rao A, Briskey D, Dos Reis C, Mallard AR",
      journal: "Scientific Reports",
      publicationDate: "2021-03-24",
      doi: "10.1038/s41598-021-86108-2",
      pmid: "33762661",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7991653/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kell2019: {
      title: "A randomised placebo controlled clinical trial on the efficacy of Caralluma fimbriata supplement for reducing anxiety and stress in healthy adults over eight weeks",
      author: "Kell G, Rao A, Katsikitis M",
      journal: "Journal of Affective Disorders",
      publicationDate: "2019-03-01",
      doi: "10.1016/j.jad.2018.12.062",
      pmid: "30609411",
      url: "https://doi.org/10.1016/j.jad.2018.12.062",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [{ name: "Caralluma adscendens var. fimbriata", type: "SCIENTIFIC_SYNONYM" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Caralluma is an edible succulent that grows wild across India. It's known as a famine food, an appetite suppressant and a thirst quencher. North Indian folklore says it reduces appetite.",
      source: "jayawardena2021",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2021 review of 7 trials found that caralluma extract slightly reduced waist size (by about 1.6 cm) compared with a placebo. It didn't reduce body weight, body mass index, appetite or blood test measures. The authors conclude it's unlikely to be worth recommending for weight loss.\n\nTechnical detail: waist circumference −1.59 cm (95% CI −3.07 to −0.10); waist-to-hip ratio −0.06. Trials were from Australia, Cuba, India and Spain, including one in children with Prader-Willi syndrome.",
      source: "jayawardena2021",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 16-week trial with 83 overweight adults (mostly women), people taking caralluma extract ate about 245 fewer calories a day than at the start, kept their weight steady and lost 2.7 cm from their waist. The placebo group gained weight and fat.\n\nTechnical detail: double-blind, randomized, placebo-controlled; weight change −0.37 kg vs +1.33 kg (p = 0.03); leptin unchanged with CFE but rose with placebo.",
      source: "rao2021",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 8-week trial with 97 adults with mild to moderate anxiety, caralluma extract (500 mg twice a day) reduced anxiety and stress more than a placebo. Both groups improved, which shows how strong the placebo effect was.\n\nTechnical detail: double-blind, randomized, placebo-controlled; outcomes GAD-7, Perceived Stress Scale, PANAS and salivary cortisol.",
      source: "kell2019",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description: "Side effects reported in trials include:\n- Constipation\n- Diarrhea\n- Nausea\n- Rashes",
      source: "jayawardena2021",
    },
  ],
  symptoms: [
    {
      slug: "anxiety",
      notes: "Reduced anxiety more than placebo in an 8-week trial of adults with mild to moderate anxiety.",
    },
    {
      slug: "stress",
      notes: "Reduced perceived stress more than placebo in an 8-week trial.",
    },
  ],
});
