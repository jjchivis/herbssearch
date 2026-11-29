import { run } from "./lib/populate-herb";

// Rye Pollen (Secale cereale pollen extract, Cernilton/Cernitin), from a 2000
// systematic review in benign prostatic hyperplasia (MacDonald et al.), a 2020
// randomized trial against tadalafil in chronic prostatitis/chronic pelvic pain
// syndrome (Matsukawa et al.) and a 2025 multicentre study in CP/CPPS (Ivănuță
// et al.).

run({
  name: "Rye Pollen",
  profile: {
    family: "Poaceae",
    genus: "Secale",
    species: "cereale",
    nativeRange: "Grown as a grain crop worldwide; probably first domesticated in southwest Asia",
    partsUsed: "The pollen, as a standardized extract",
  },
  sources: {
    macdonald2000: {
      title: "A systematic review of Cernilton for the treatment of benign prostatic hyperplasia",
      author: "MacDonald R, Ishani A, Rutks I, Wilt TJ",
      journal: "BJU International",
      publicationDate: "2000-05-01",
      doi: "10.1046/j.1464-410x.2000.00365.x",
      pmid: "10792162",
      url: "https://doi.org/10.1046/j.1464-410x.2000.00365.x",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    matsukawa2020: {
      title: "Comparison of cernitin pollen extract vs tadalafil therapy for refractory chronic prostatitis/chronic pelvic pain syndrome: A randomized, prospective study",
      author: "Matsukawa Y, Naito Y, Funahashi Y, Ishida S, Fujita T, Tochigi K, et al.",
      journal: "Neurourology and Urodynamics",
      publicationDate: "2020-07-10",
      doi: "10.1002/nau.24454",
      pmid: "32648985",
      url: "https://doi.org/10.1002/nau.24454",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ivanuta2025: {
      title: "Clinical Evaluation of a Pollen-Extract-Based Phytotherapy Compared to Conventional Therapies in Chronic Prostatitis and Chronic Pelvic Pain Syndrome",
      author: "Ivănuță M, Puia D, Cumpănaș AA, Ivănuță AM, Groza V, Pricop C",
      journal: "Medical Sciences",
      publicationDate: "2025-09-11",
      doi: "10.3390/medsci13030186",
      pmid: "40981184",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12452326/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Rye Grass Pollen", type: "COMMON_NAME" },
    { name: "Flower Pollen Extract", type: "COMMON_NAME" },
    { name: "Cernilton", type: "COMMON_NAME" },
    { name: "Cernitin", type: "COMMON_NAME" },
  ],
  evidence: [
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 4 trials with 444 men with an enlarged prostate found that rye pollen extract (Cernilton), taken for 12 to 24 weeks, modestly improved urinary symptoms. Men were more than twice as likely to report improvement as with a placebo, and needed to get up at night to urinate less often. It didn't improve urine flow, leftover urine or prostate size.\n\nTechnical detail: self-rated improvement vs placebo RR 2.40 (95% CI 1.21–4.75); nocturia vs placebo RR 2.05 (1.41–3.00); comparators Tadenan and Paraprost.",
      source: "macdonald2000",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "The reviewers noted that the trials were short and small, some results weren't reported, and the quality of the products used was unknown. Longer trials are needed to confirm its benefits and safety.",
      source: "macdonald2000",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial, 100 men with ongoing chronic prostatitis or pelvic pain despite an alpha-blocker added either rye pollen extract (4 capsules a day) or tadalafil. Both improved symptoms, but the pollen extract reduced pain and overall symptom scores more.\n\nTechnical detail: randomized, prospective; 42 cernitin vs 45 tadalafil analysed; NIH-CPSI total −6.8 vs −4.6 (P = .02); pain sub-score −4.1 vs −1.5.",
      source: "matsukawa2020",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a study of 207 men with chronic prostatitis or pelvic pain at 2 centers in Romania, a pollen extract, alone or with an alpha-blocker, reduced pelvic pain and urinary symptoms more than an alpha-blocker alone. Fewer men needed painkillers. This study wasn't randomized.\n\nTechnical detail: prospective, multicentre; standardized pollen extract Deprox 500; NIH-CPSI, IPSS and IIEF-5 (p = 0.01); reduced need for NSAID rescue medication.",
      source: "ivanuta2025",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In the prostate trials, side effects were rare and mild. About 5 in 100 men stopped taking it, compared with about 3 in 100 on a placebo.\n\nTechnical detail: withdrawal rate 4.8% Cernilton vs 2.7% placebo and 5.2% Paraprost.",
      source: "macdonald2000",
    },
  ],
  symptoms: [
    { slug: "enlarged-prostate", notes: "A review of 4 trials found modest improvements in urinary symptoms and night-time urination." },
  ],
  preparations: [
    { slug: "capsule", notes: "Sold as standardized pollen extract tablets or capsules (Cernilton, Cernitin).", source: "matsukawa2020" },
  ],
});
