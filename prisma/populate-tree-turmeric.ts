import { run } from "./lib/populate-herb";

// Tree Turmeric, or Indian barberry (Berberis aristata; daruharidra in
// Ayurveda), from a 2025 review of its botany, chemistry, pharmacology and
// safety (Marchelak et al.), a 2020 meta-analysis of the fixed Berberis
// aristata + Silybum marianum combination for high cholesterol (Tóth et al.),
// a 2023 meta-analysis of Berberis species in metabolic syndrome (Roshanravan
// et al.), a 6-month randomized trial in statin-intolerant patients (Derosa et
// al. 2015) and the NCCIH goldenseal fact sheet for the berberine warning.
// Not a turmeric (Curcuma): it's a spiny barberry with yellow wood.

run({
  name: "Tree Turmeric",
  profile: {
    family: "Berberidaceae",
    genus: "Berberis",
    species: "aristata",
    nativeRange: "The Indian subcontinent, including the Himalayas",
    partsUsed: "The root and stem (bark and yellow wood)",
  },
  sources: {
    marchelak2025: {
      title:
        "Berberis aristata DC. (Indian barberry): Current insight into botanical, phytochemical, and pharmacological aspects, pharmacokinetics, safety of use and modern therapeutic applications",
      author: "Marchelak A, Gieleta M, Krasocka W, Magiera A",
      journal: "Fitoterapia",
      publicationDate: "2025-06-01",
      doi: "10.1016/j.fitote.2025.106539",
      pmid: "40239774",
      url: "https://doi.org/10.1016/j.fitote.2025.106539",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    toth2020: {
      title: "The Effects of a Fixed Combination of Berberis aristata and Silybum marianum on Dyslipidaemia - A Meta-analysis and Systematic Review",
      author: "Tóth B, Németh D, Soós A, Hegyi P, Pham-Dobor G, Varga O, et al.",
      journal: "Planta Medica",
      publicationDate: "2020-01-01",
      doi: "10.1055/a-1063-1649",
      pmid: "31784970",
      url: "https://doi.org/10.1055/a-1063-1649",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    roshanravan2023: {
      title: "The effects of Berberis vulgaris L. and Berberis aristata L. in metabolic syndrome patients: a systematic and meta-analysis study",
      author: "Roshanravan B, Yousefizadeh S, Apaydin Yildirim B, Farkhondeh T, Amirabadizadeh A, Ashrafizadeh M, et al.",
      journal: "Archives of Physiology and Biochemistry",
      publicationDate: "2023-04-01",
      doi: "10.1080/13813455.2020.1828482",
      pmid: "33040642",
      url: "https://doi.org/10.1080/13813455.2020.1828482",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    derosa2015: {
      title:
        "Berberis aristata/Silybum marianum fixed combination (Berberol®) effects on lipid profile in dyslipidemic patients intolerant to statins at high dosages: a randomized, placebo-controlled, clinical trial",
      author: "Derosa G, Romano D, D'Angelo A, Maffioli P",
      journal: "Phytomedicine",
      publicationDate: "2015-02-15",
      doi: "10.1016/j.phymed.2014.11.018",
      pmid: "25765827",
      url: "https://doi.org/10.1016/j.phymed.2014.11.018",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    nccih: {
      title: "Goldenseal: Usefulness and Safety",
      organization: "National Center for Complementary and Integrative Health (NIH)",
      publicationDate: "2025-02-01",
      url: "https://www.nccih.nih.gov/health/goldenseal",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
  },
  synonyms: [
    { name: "Indian Barberry", type: "COMMON_NAME" },
    { name: "Daruharidra", type: "TRADITIONAL_NAME", region: "India (Ayurveda)" },
  ],
  constituents: [{ name: "Berberine", slug: "berberine", type: "alkaloid" }],
  traditions: [
    {
      slug: "ayurveda",
      notes: "Known as daruharidra. Used in Ayurveda for liver and pancreas problems, skin infections, diabetes and eye inflammation.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Tree turmeric, or Indian barberry, is a spiny shrub from the Indian subcontinent with yellow flowers and red to purple berries. Despite its name, it isn't related to turmeric; it belongs to the barberry family.\n\nIn Ayurveda and other traditional medicine systems, including in the Middle East, it's used for:\n- Liver and pancreas problems\n- Skin infections\n- Diabetes\n- Eye inflammation (conjunctivitis)",
      source: "marchelak2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Its main active compounds are alkaloids, especially berberine, the same yellow compound found in barberry and goldenseal. In lab and animal studies, tree turmeric substances have shown effects on blood sugar, blood fats, germs, inflammation and cancer cells.\n\nTechnical detail: isoquinoline alkaloids, particularly berberine, are the primary phytochemicals; reported activities include antidiabetic, lipid-lowering, antimicrobial, anti-inflammatory and anticancer effects.",
      source: "marchelak2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Most human studies used tree turmeric root extract combined with other ingredients, usually milk thistle. A 2020 review pooled 4 trials with 491 adults with high cholesterol who took this combination (sold as Berberol) for 3 months. Compared with a placebo, it lowered LDL (\"bad\") cholesterol, total cholesterol and fasting blood sugar, and improved insulin sensitivity. It didn't change HDL cholesterol, triglycerides or body mass index.\n\nIt appeared safe, with no rise in liver or muscle enzymes. But the evidence is very limited, and the best dose and length of treatment aren't known.\n\nTechnical detail: fixed combination of Berberis aristata and Silybum marianum; HOMA index improved; ALT, AST and creatine kinase did not rise.",
      source: "toth2020",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 6-month trial, 175 people with high cholesterol who couldn't tolerate high-dose statins halved their statin dose. Those who also took the tree turmeric and milk thistle combination kept their cholesterol steady, while it rose in the placebo group. Blood sugar and insulin also fell with the combination. No one had serious side effects.\n\nTechnical detail: randomized, double-blind, placebo-controlled; one tablet at lunch and one at dinner. Total cholesterol, LDL-C, triglycerides and myeloperoxidase were unchanged with Berberol but rose with placebo; fasting glucose, insulin and HOMA index fell.",
      source: "derosa2015",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2023 review of trials in people with metabolic syndrome found that tree turmeric and common barberry both lowered LDL cholesterol, total cholesterol, triglycerides and blood sugar. Tree turmeric also raised HDL (\"good\") cholesterol.\n\nTechnical detail: random-effects meta-regression comparing Berberis vulgaris and Berberis aristata with controls.",
      source: "roshanravan2023",
    },
  ],
  safety: [
    {
      category: "PREGNANCY",
      description:
        "Tree turmeric's main compound, berberine, can harm newborns. The US National Institutes of Health advises that women who are pregnant or breastfeeding shouldn't use goldenseal, another berberine-rich plant, and that it shouldn't be given to infants, for this reason.",
      source: "nccih",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Berberine-containing herbs may change how the body processes many medicines. In one study, goldenseal extract lowered levels of the diabetes drug metformin by about 25%, enough to affect blood sugar control. If you take any medicine, talk with your health care provider before using tree turmeric.",
      source: "nccih",
    },
  ],
  symptoms: [
    {
      slug: "high-cholesterol",
      notes: "Trials of a tree turmeric and milk thistle combination lowered LDL and total cholesterol; evidence is limited.",
    },
    {
      slug: "high-blood-sugar",
      notes: "In trials, combinations containing tree turmeric lowered fasting blood sugar and improved insulin sensitivity.",
    },
  ],
});
