import { run } from "./lib/populate-herb";

// Yacon (Smallanthus sonchifolius), from a 2025 systematic review of yacon
// syrup trials (Pereira et al.), a 2025 meta-analysis of clinical trials of the
// root (Pan et al.) and a 2025 meta-analysis of its effects on blood sugar and
// blood fats (Nilghaz et al.).

run({
  name: "Yacon",
  profile: {
    family: "Asteraceae",
    genus: "Smallanthus",
    species: "sonchifolius",
    nativeRange: "The Andes of South America",
    partsUsed: "The tuberous roots (eaten raw, or as syrup or flour); sometimes the leaves",
  },
  sources: {
    pereira2025: {
      title: "Impacts of Yacon Syrup (Smallanthus sonchifolius) on Human Health: A Systematic Review of Scientific Evidence from the Last Decade",
      author: "Pereira MF, Soares IC, Cabral MM, de Freitas PA, Sousa GMA, Magalhães SC, et al.",
      journal: "Nutrients",
      publicationDate: "2025-03-01",
      doi: "10.3390/nu17050888",
      pmid: "40077758",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11902191/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    pan2025: {
      title: "Yacon root is a functional food beneficial for human health: a meta-analysis of clinical trials",
      author: "Pan LH, Yao ZW, Hu WF, Jia HT, Ren WL, Wang PP, et al.",
      journal: "Frontiers in Nutrition",
      publicationDate: "2025-12-11",
      doi: "10.3389/fnut.2025.1739768",
      pmid: "41459090",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12738341/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    nilghaz2025: {
      title: "The Effect of Yacon Consumption on Glycemic Control and Lipid Profiles: A Systematic Review and Meta-Analysis of Randomised Controlled Trials",
      author: "Nilghaz M, Sheikhhossein F, Samarin MM, Amini MR, Elahikhah M, Jalalzadeh M, et al.",
      journal: "Endocrinology, Diabetes & Metabolism",
      publicationDate: "2025-11-01",
      doi: "10.1002/edm2.70121",
      pmid: "41152200",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12568385/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Peruvian Ground Apple", type: "COMMON_NAME" },
    { name: "Llacón", type: "REGIONAL_NAME", region: "Andes" },
    { name: "Polymnia sonchifolia", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [
    { name: "Fructooligosaccharides", slug: "fructooligosaccharides", type: "prebiotic fiber" },
    { name: "Inulin", slug: "inulin", type: "prebiotic fiber" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Yacon is a relative of the sunflower from the Andes of South America. People there have used its sweet, crunchy roots as food and medicine for many centuries. Its use later spread to other continents.\n\nThe roots are rich in fructooligosaccharides (FOS), a sweet-tasting fiber that the body doesn't digest but gut bacteria feed on.",
      source: "pereira2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review pooled 12 clinical trials of yacon root. It lowered body mass index, made stools softer and easier to pass, and lowered stool acidity (a sign of healthy gut fermentation). It also tended to reduce weight, waist size and blood sugar after meals.\n\nThe included studies were of limited quality, so better trials are needed.\n\nTechnical detail: BMI SMD −0.81 (95% CI −1.54 to −0.08); stool pH −1.12; stool softness 0.94; ease of defecation 4.03. Effects attributed to inulin-type fructans and phenolic compounds.",
      source: "pan2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review pooled 7 trials with 239 adults. Overall, yacon didn't improve fasting blood sugar, insulin or blood fats. In subgroups, fasting blood sugar and LDL cholesterol fell when people took it for more than 8 weeks, especially those over 40.\n\nTechnical detail: no significant effects on FBS (p = 0.33), insulin (p = 0.76), HOMA-IR (p = 0.42), total cholesterol, LDL, HDL or triglycerides overall.",
      source: "nilghaz2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review of 7 trials of yacon syrup, with 161 people, found lower fasting insulin, better insulin sensitivity and lower LDL cholesterol. People also felt fuller and their gut moved food along faster. Results on blood sugar after a single dose were mixed.\n\nTechnical detail: reductions in fasting insulin, HOMA-IR and LDL-C; longer use was linked to changes in gut bacteria and appetite, particularly in women.",
      source: "pereira2025",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Yacon syrup can cause mild stomach and gut discomfort, which tended to ease with continued use. Its best dose and long-term safety haven't been established.",
      source: "pereira2025",
    },
  ],
  symptoms: [
    {
      slug: "constipation",
      notes: "Pooled trials found yacon root softened stools and made them easier to pass.",
    },
    {
      slug: "high-blood-sugar",
      notes: "Overall, trials found no clear effect on fasting blood sugar; it fell in some subgroups after more than 8 weeks.",
    },
    {
      slug: "high-cholesterol",
      notes: "Yacon syrup trials found lower LDL cholesterol, but a broader review found no overall effect on blood fats.",
    },
  ],
});
