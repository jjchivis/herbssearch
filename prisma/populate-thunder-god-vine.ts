import { run } from "./lib/populate-herb";

// Thunder God Vine (Tripterygium wilfordii), from the NCCIH fact sheet, two
// randomized trials in rheumatoid arthritis (Goldbach-Mansky et al. 2009 vs
// sulfasalazine; Lv et al. 2015 vs methotrexate), a 2021 meta-analysis of 40
// trials of its glycosides with standard arthritis drugs (Zheng et al.), a
// 2025 meta-analysis in membranous nephropathy (Liu & Lu) and a 2025 review of
// its reproductive toxicity (Niu et al.). This herb is seriously toxic: keep
// the safety section prominent.

run({
  name: "Thunder God Vine",
  profile: {
    family: "Celastraceae",
    genus: "Tripterygium",
    species: "wilfordii",
    nativeRange: "Southeast China",
    partsUsed: "The root (as prepared extracts)",
  },
  sources: {
    nccih: {
      title: "Thunder God Vine: Usefulness and Safety",
      organization: "National Center for Complementary and Integrative Health (NCCIH), National Institutes of Health",
      url: "https://www.nccih.nih.gov/health/thunder-god-vine",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    goldbach2009: {
      title: "Comparison of Tripterygium wilfordii Hook F versus sulfasalazine in the treatment of rheumatoid arthritis: a randomized trial",
      author: "Goldbach-Mansky R, Wilson M, Fleischmann R, Olsen N, Silverfield J, Kempf P, et al.",
      journal: "Annals of Internal Medicine",
      publicationDate: "2009-08-18",
      doi: "10.7326/0003-4819-151-4-200908180-00005",
      pmid: "19687490",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2938780/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    lv2015: {
      title:
        "Comparison of Tripterygium wilfordii Hook F with methotrexate in the treatment of active rheumatoid arthritis (TRIFRA): a randomised, controlled clinical trial",
      author: "Lv QW, Zhang W, Shi Q, Zheng WJ, Li X, Chen H, et al.",
      journal: "Annals of the Rheumatic Diseases",
      publicationDate: "2015-06-01",
      doi: "10.1136/annrheumdis-2013-204807",
      pmid: "24733191",
      url: "https://doi.org/10.1136/annrheumdis-2013-204807",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    zheng2021: {
      title:
        "The effectiveness and safety of Tripterygium wilfordii glycosides combined with disease-modifying anti-rheumatic drugs in the treatment of rheumatoid arthritis: A systematic review and meta-analysis of 40 randomized controlled trials",
      author: "Zheng W, Mei Y, Chen C, Cai L, Chen H",
      journal: "Phytotherapy Research",
      publicationDate: "2021-06-01",
      doi: "10.1002/ptr.6996",
      pmid: "33368709",
      url: "https://doi.org/10.1002/ptr.6996",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    liu2025: {
      title:
        "Clinical efficacy and safety of tripterygium wilfordii glycosides in the treatment of idiopathic membranous nephropathy: a systematic review and meta-analysis",
      author: "Liu Y, Lu K",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2025-10-31",
      doi: "10.3389/fphar.2025.1652789",
      pmid: "41244822",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12615218/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    niu2025: {
      title: "The mechanisms of tripterygium glycosides-induced reproductive toxicity and detoxification strategies",
      author: "Niu Z, Zhang H, Cai C, Yang T, Ma T, Xu D, et al.",
      journal: "Reproductive Toxicology",
      publicationDate: "2025-03-01",
      doi: "10.1016/j.reprotox.2025.108830",
      pmid: "39778665",
      url: "https://doi.org/10.1016/j.reprotox.2025.108830",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Lei Gong Teng", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Tripterygium", type: "COMMON_NAME" },
    { name: "TwHF", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Triptolide", slug: "triptolide", type: "diterpenoid" },
    { name: "Celastrol", slug: "celastrol", type: "triterpenoid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Extracts (lei gong teng) have been used for inflammation, fever, and inflammatory and autoimmune diseases.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Thunder god vine is a climbing plant grown in southeast China. In traditional Chinese medicine, its extracts have been used for inflammation and fever, and for many diseases where the immune system attacks the body.\n\nToday it's promoted for rheumatoid arthritis, kidney problems, Crohn's disease and eczema, taken by mouth or applied to the skin.",
      source: "nccih",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "The US National Institutes of Health says many low- to moderate-quality studies suggest thunder god vine might help some symptoms of rheumatoid arthritis.\n\nAdded to standard treatment, it might reduce joint swelling and tenderness more than standard treatment alone. But combining two standard medicines might work better still. It's unclear whether skin preparations do anything. Early reports suggest it might help some kidney disorders.",
      source: "nccih",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a US trial with 121 people with active rheumatoid arthritis, an extract (60 mg three times a day) was compared with the standard drug sulfasalazine for 24 weeks. About 65% on the extract improved by at least 20%, compared with 33% on sulfasalazine. Side effects were about as common in both groups.\n\nMany people stopped early: only 62% kept taking the extract and 41% kept taking sulfasalazine.\n\nTechnical detail: ACR 20 at 24 weeks 65.0% (95% CI 51.6–76.9%) vs 32.8% (95% CI 21.3–46.0%), P = 0.001, by mixed-model analysis imputing dropouts; outcome data for only 62 patients at 24 weeks. ACR 50 and ACR 70 also favoured TwHF; interleukin-6 fell.",
      source: "goldbach2009",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a Chinese trial with 207 people with active rheumatoid arthritis, people took an extract (20 mg three times a day), the standard drug methotrexate, or both, for 24 weeks. The share who improved by at least 50% was:\n- 46% on methotrexate\n- 55% on the extract\n- 77% on both together\n\nIrregular periods occurred in 7 women on the extract, 3 on methotrexate and 5 on both.\n\nTechnical detail: open-label with blinded assessors (TRIFRA, NCT01613079). ACR50 46.4% (MTX) vs 55.1% (TwHF; p = 0.014) vs 76.8% (MTX+TwHF; p < 0.001 vs MTX). Methotrexate dose 12.5 mg weekly.",
      source: "lv2015",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2021 review pooled 40 trials with 3,092 people with rheumatoid arthritis. Adding thunder god vine glycosides (an extract) to standard arthritis drugs reduced morning stiffness, tender and swollen joints, pain, and blood markers of inflammation. The authors call for larger, higher-quality trials.\n\nTechnical detail: outcomes included duration of morning stiffness, tender and swollen joint counts, VAS pain, CRP, ESR and rheumatoid factor (all p < .001). Only trials with a Cochrane risk-of-bias score of 4 or more were included.",
      source: "zheng2021",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review pooled 20 trials with 1,789 people with membranous nephropathy, a kidney disease that leaks protein into the urine. The extract improved remission rates, lowered protein in the urine and reduced relapses.\n\nBut 17 of the 20 trials had a high risk of bias, and side effects were poorly reported.\n\nTechnical detail: total response RR 1.27 (95% CI 1.12–1.44); complete remission RR 1.81 (1.13–2.90); 24-h urinary protein SMD −2.09; recurrence RR 0.56 (0.37–0.86). Serum albumin and reported adverse events did not differ significantly.",
      source: "liu2025",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Thunder god vine can have serious side effects, including kidney damage and liver problems. Rare deaths have been reported. These may be linked to certain preparations or high doses. Triptolide, one of its compounds, may be toxic in people.",
      source: "nccih",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Other side effects include:\n- Stomach and digestive problems, including diarrhea\n- Headache and dizziness\n- A lower white blood cell count\n- Changes to the menstrual cycle\n- Skin redness\n\nAdding it to standard treatment might raise the risk of side effects, though some research disagrees.",
      source: "nccih",
    },
    {
      category: "TOXICITY",
      description:
        "Its effects on the reproductive system limit its use. It can harm both male and female reproductive organs.\n\nTechnical detail: mechanisms of tripterygium glycoside reproductive toxicity include oxidative stress, inflammation, apoptosis and metabolic imbalance.",
      source: "niu2025",
    },
    {
      category: "PREGNANCY",
      description:
        "Using thunder god vine during pregnancy is considered unsafe, because it may increase the risk of birth defects.",
      source: "nccih",
    },
    {
      category: "BREASTFEEDING",
      description: "Little is known about whether it's safe to use while breastfeeding.",
      source: "nccih",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "Don't use thunder god vine in place of standard medical care for rheumatoid arthritis. Standard treatment can delay or prevent joint damage, not just ease symptoms.\n\nIf you take any medicine, talk with your health care provider before using it.",
      source: "nccih",
    },
  ],
  symptoms: [
    {
      slug: "joint-discomfort",
      notes: "Trials in rheumatoid arthritis found benefit, but the herb can have serious side effects, including kidney and liver damage.",
    },
    {
      slug: "liver-safety-warnings",
      notes: "Can cause liver and kidney problems; rare deaths have been reported.",
    },
  ],
});
