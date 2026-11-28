import { run } from "./lib/populate-herb";

// Blackcurrant (Ribes nigrum), from the European Medicines Agency summary on
// blackcurrant leaf (HMPC, traditional use), a 2026 systematic review of New
// Zealand blackcurrant and sports performance (Gholamian et al.), a 2026
// meta-analysis of blackcurrant and fat burning during exercise (Cook et al.),
// a 2023 meta-analysis of blackcurrant and raspberry on blood pressure
// (Nikparast et al.) and a 2025 systematic review of berries and bone health
// (Perna et al.).

run({
  name: "Blackcurrant",
  profile: {
    family: "Grossulariaceae",
    genus: "Ribes",
    species: "nigrum",
    nativeRange: "Northern Europe and northern Asia",
    partsUsed: "The berries (as juice, powder or extract) and the leaves (as tea)",
  },
  sources: {
    ema: {
      title: "Blackcurrant leaf (Ribis nigri folium): summary for the public",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      publicationDate: "2018-03-13",
      url: "https://www.ema.europa.eu/en/medicines/herbal/ribis-nigri-folium",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    gholamian2026: {
      title: "Effect of New Zealand Blackcurrant Supplementation on Sports Performance: A Systematic Review",
      author: "Gholamian S, Ebrahimi S, Razmdideh A, Shariatzadeh M, Moeini ER",
      journal: "Current Developments in Nutrition",
      publicationDate: "2026-06-02",
      doi: "10.1016/j.cdnut.2026.109388",
      pmid: "42371496",
      url: "https://doi.org/10.1016/j.cdnut.2026.109388",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    cook2026: {
      title: "Blackcurrant Anthocyanin Supplementation Alters Exercise-Induced Substrate Utilization - A Systematic Review and Meta-Analysis",
      author: "Cook MD, Bateman JJ, Willems MET",
      journal: "Journal of Dietary Supplements",
      publicationDate: "2026-02-03",
      doi: "10.1080/19390211.2026.2624114",
      pmid: "41631820",
      url: "https://doi.org/10.1080/19390211.2026.2624114",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    nikparast2023: {
      title: "The Effects of Blackcurrant and Raspberry Consumption on Blood Pressure: A Systematic Review and Meta-Analysis of Randomized Controlled Trials",
      author: "Nikparast A, Sheikhhossein F, Amini MR, Tavakoli S, Hekmatdoost A",
      journal: "Clinical Nutrition Research",
      publicationDate: "2023-01-17",
      doi: "10.7762/cnr.2023.12.1.54",
      pmid: "36793778",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9900079/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    perna2025: {
      title: "Berries derived Polyphenols and Bone Health: A Systematic Review",
      author: "Perna S, Ruina GF, Acharya A, Mazzola G, Rondanelli M, Riso P",
      journal: "Nutrients",
      publicationDate: "2025-10-31",
      doi: "10.3390/nu17213440",
      pmid: "41228518",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12610276/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Black Currant", type: "COMMON_NAME" },
    { name: "Cassis", type: "REGIONAL_NAME", region: "France" },
    { name: "Ribis Nigri Folium", type: "TRADITIONAL_NAME" },
  ],
  constituents: [{ name: "Anthocyanins", slug: "anthocyanins", type: "flavonoid" }],
  traditions: [
    {
      slug: "european-folk-medicine",
      notes: "Blackcurrant leaf tea is a traditional European remedy for minor joint pain and minor urinary complaints.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Based on long-standing use, European regulators accept blackcurrant leaf tea and preparations as a traditional remedy for:\n- Minor joint pain\n- Minor urinary complaints, by increasing urine to flush the urinary tract\n\nThis is based on at least 30 years of safe use, not on clinical trials. Lab studies in rats and mice found the leaf reduced pain and inflammation and increased urine. No studies in patients have been done.",
      source: "ema",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 21 small trials found that New Zealand blackcurrant extract gave a small-to-moderate boost to sports performance. The biggest effect was in team sports with repeated sprints. Benefits in endurance cycling and running were smaller or inconsistent.\n\nThe certainty of the evidence was low for performance and moderate for effects on fat burning.\n\nTechnical detail: randomized crossover trials; mean Cohen's d = 0.44 overall and 0.6 for intermittent, team-based activities; no effect under hypoxic conditions.",
      source: "gholamian2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 15 studies with 226 active adults found that blackcurrant extract made the body burn more fat and less carbohydrate during exercise. Responses varied a lot from person to person.\n\nTechnical detail: fat oxidation increased by 0.042 g/min; training status, sex, dose and duration may affect response.",
      source: "cook2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2023 review of 4 trials found that blackcurrant didn't lower blood pressure.\n\nTechnical detail: systolic WMD −1.46 mmHg (95% CI −6.62 to 3.7; p = 0.579); diastolic −2.09 mmHg (95% CI −4.38 to 0.20; p = 0.07).",
      source: "nikparast2023",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review of berries and bone health found that small trials suggested modest benefits of blackcurrant and blueberry on bone density and markers of bone turnover. The certainty of the evidence was low to moderate.",
      source: "perna2025",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Don't use blackcurrant leaf medicines for urinary complaints if you've been told to limit how much you drink, for example because of severe heart or kidney disease.",
      source: "ema",
    },
    {
      category: "DOSAGE",
      description:
        "Blackcurrant leaf medicines should only be used by adults. See a doctor if symptoms get worse or last more than 4 weeks for joint pain, or more than 2 weeks for urinary complaints.",
      source: "ema",
    },
  ],
  symptoms: [
    {
      slug: "joint-discomfort",
      notes: "Blackcurrant leaf is a European traditional remedy for minor joint pain, accepted on the basis of long use.",
    },
    {
      slug: "high-blood-pressure",
      notes: "A review of 4 trials found blackcurrant didn't lower blood pressure.",
    },
  ],
});
