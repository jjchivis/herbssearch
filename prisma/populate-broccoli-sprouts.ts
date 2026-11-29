import { run } from "./lib/populate-herb";

// Broccoli Sprouts (Brassica oleracea var. italica), studied for their
// compound sulforaphane. From a 2021 randomized trial in children with autism
// (Zimmerman et al.) and a 2025 meta-analysis of sulforaphane in schizophrenia
// (Kassar et al.).

run({
  name: "Broccoli Sprouts",
  profile: {
    family: "Brassicaceae",
    genus: "Brassica",
    species: "oleracea var. italica",
    nativeRange: "Cultivated worldwide",
    partsUsed: "The young sprouts, a few days old (eaten raw, or as extracts)",
  },
  sources: {
    zimmerman2021: {
      title: "Randomized controlled trial of sulforaphane and metabolite discovery in children with Autism Spectrum Disorder",
      author: "Zimmerman AW, Singh K, Connors SL, Liu H, Panjwani AA, Lee LC, et al.",
      journal: "Molecular Autism",
      publicationDate: "2021-05-25",
      doi: "10.1186/s13229-021-00447-5",
      pmid: "34034808",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8146218/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kassar2025: {
      title: "Efficacy and safety of sulforaphane in schizophrenia: a systematic review and meta-analysis of randomized controlled trials",
      author: "Kassar O, Mansour MEM, Farag N, Selim A, Kewiaa Y, Yousef O, Hassan O",
      journal: "BMC Psychiatry",
      publicationDate: "2025-11-03",
      doi: "10.1186/s12888-025-07515-7",
      pmid: "41184790",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12581406/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Broccoli Microgreens", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Sulforaphane", slug: "sulforaphane", type: "isothiocyanate" }],
  evidence: [
    {
      category: "PRECLINICAL",
      summary:
        "Broccoli sprouts are a source of sulforaphane, a compound studied for whether it protects cells from damage and reduces inflammation. It may work through several metabolic and immune pathways in the body.",
      source: "kassar2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 15-week trial with 57 children aged 3 to 12 with autism, sulforaphane didn't significantly improve the main measure of autism symptoms compared with a placebo. Parents' ratings of behavior did improve more in the sulforaphane group. Placebo effects made the results hard to interpret.\n\nTechnical detail: randomized, double-blind, placebo-controlled, then open-label; primary outcome OACIS non-significant (Cohen's d 0.21 at 7 weeks); Aberrant Behavior Checklist improved significantly at 15 weeks but Social Responsiveness Scale-2 did not; 45 children analyzed.",
      source: "zimmerman2021",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review pooled 4 trials with 369 people with schizophrenia who took sulforaphane alongside their usual medicine. Overall symptoms didn't improve. Negative symptoms (such as lack of motivation) improved slightly at 12 weeks, but not by the end. Cholesterol and triglycerides fell. Fewer people dropped out in the sulforaphane groups.\n\nTechnical detail: PANSS total and positive scores unchanged; negative MD −1.06 at 12 weeks; general psychopathology MD −1.5; LDL, triglycerides and total cholesterol fell; discontinuation RR 0.68.",
      source: "kassar2025",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description: "In schizophrenia trials, fewer people stopped taking sulforaphane than stopped taking the placebo, suggesting it was well tolerated.",
      source: "kassar2025",
    },
  ],
  symptoms: [
    {
      slug: "high-cholesterol",
      notes: "Cholesterol and triglycerides fell with sulforaphane in pooled schizophrenia trials.",
    },
  ],
});
