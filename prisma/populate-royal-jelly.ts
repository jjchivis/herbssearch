import { run } from "./lib/populate-herb";

// Royal Jelly, a secretion of honeybees (Apis mellifera), from a 2026
// meta-analysis of royal jelly for postmenopausal symptoms (Ferraz et al.) and
// a 2025 review of allergic risks from bee products (Matuszewska-Mach et al.).
// Not a plant: listed as an animal-derived remedy.

run({
  name: "Royal Jelly",
  profile: {
    family: "Apidae",
    genus: "Apis",
    species: "mellifera",
    nativeRange: "Produced by honeybees worldwide",
    partsUsed: "The jelly secreted by worker bees (fresh, freeze-dried or in capsules)",
  },
  sources: {
    ferraz2026: {
      title: "Royal jelly for management of postmenopausal symptoms: a systematic review and meta-analysis",
      author: "Ferraz SD, Stangherlin L, Colonetti T, Rodrigues Uggioni ML, Specht Taschetto I, Ceretta L, et al.",
      journal: "Menopause",
      publicationDate: "2026-04-01",
      doi: "10.1097/GME.0000000000002688",
      pmid: "41401249",
      url: "https://doi.org/10.1097/GME.0000000000002688",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    matuszewska2025: {
      title: "Ensuring the Safe Use of Bee Products: A Review of Allergic Risks and Management",
      author: "Matuszewska-Mach E, Borysewicz P, Królak J, Juzwa-Sobieraj M, Matysiak J",
      journal: "International Journal of Molecular Sciences",
      publicationDate: "2025-12-15",
      doi: "10.3390/ijms262412074",
      pmid: "41465502",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12732908/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [{ name: "Bee Milk", type: "COMMON_NAME" }],
  evidence: [
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 6 trials with 471 women after menopause found that royal jelly supplements eased menopause symptoms more than a placebo. The authors suggest it may be a non-hormonal option, especially for women who can't or prefer not to use hormone therapy.\n\nTechnical detail: SMD 0.73 (95% CI 0.50 to 0.96); studies published 2011–2021; outcomes included genitourinary symptoms and quality of life.",
      source: "ferraz2026",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Bee products, including royal jelly, can occasionally cause allergic reactions, including life-threatening anaphylaxis. People with atopy (a tendency to allergies such as hay fever, eczema or asthma) and beekeepers are at higher risk and should be especially careful. If you're allergic, avoid bee products.\n\nTechnical detail: both IgE-mediated (type I) and T-cell-mediated (type IV) reactions; may involve primary sensitisation or cross-reactivity.",
      source: "matuszewska2025",
    },
  ],
  symptoms: [
    {
      slug: "menopause-symptoms",
      notes: "A review of 6 trials found royal jelly eased menopause symptoms more than placebo.",
    },
    {
      slug: "animal-derived-remedies",
      notes: "A secretion made by honeybees, not a plant.",
    },
  ],
});
