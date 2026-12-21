import { run } from "./lib/populate-herb";

// Date palm (Phoenix dactylifera), from a meta-analysis of eating dates around
// childbirth (Salajegheh et al. 2024), a glycemic index study (Alkaabi et al.
// 2011), a review of African palm medicine (Gruca et al. 2015), an allergy
// cross-reactivity study (Kwaasi et al. 2002) and the Royal Horticultural
// Society plant profile.

run({
  name: "Date Palm",
  profile: {
    family: "Arecaceae",
    genus: "Phoenix",
    species: "dactylifera",
    nativeRange: "Probably North Africa and West Asia",
    partsUsed: "The fruit (dates)",
  },
  sources: {
    salajegheh: {
      title: "Is oral consumption of dates (Phoenix dactylifera L. fruit) in the peripartum period effective and safe integrative care to facilitate childbirth and improve perinatal outcomes? A systematic review and meta-analysis",
      author: "Salajegheh Z, Nasiri M, Imanipour M, Zamanifard M, et al.",
      journal: "BMC Pregnancy and Childbirth",
      publicationDate: "2024-01-02",
      doi: "10.1186/s12884-023-06196-y",
      pmid: "38166785",
      url: "https://doi.org/10.1186/s12884-023-06196-y",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    alkaabi: {
      title: "Glycemic indices of five varieties of dates in healthy and diabetic subjects",
      author: "Alkaabi JM, Al-Dabbagh B, Ahmad S, Saadi HF, et al.",
      journal: "Nutrition Journal",
      publicationDate: "2011-05-28",
      doi: "10.1186/1475-2891-10-59",
      pmid: "21619670",
      url: "https://doi.org/10.1186/1475-2891-10-59",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gruca: {
      title: "African palm ethno-medicine",
      author: "Gruca M, Blach-Overgaard A, Balslev H",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2015-05-13",
      doi: "10.1016/j.jep.2015.02.050",
      pmid: "25749399",
      url: "https://doi.org/10.1016/j.jep.2015.02.050",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    kwaasi: {
      title: "Cross-reactivities between date palm (Phoenix dactylifera L.) polypeptides and foods implicated in the oral allergy syndrome",
      author: "Kwaasi AA, Harfi HA, Parhar RS, Saleh S, et al.",
      journal: "Allergy",
      publicationDate: "2002-06-01",
      doi: "10.1034/j.1398-9995.2002.23308.x",
      pmid: "12028116",
      url: "https://doi.org/10.1034/j.1398-9995.2002.23308.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Phoenix dactylifera (date palm)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/12768/phoenix-dactylifera-f/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [{ name: "Dates", type: "COMMON_NAME" }],
  traditions: [
    {
      slug: "african-traditional-medicine",
      notes: "Date palm is one of the most commonly used medicinal palms in Africa.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Women in the Middle East commonly eat dates in the last month of pregnancy. Several traditional medicines recommend dates for women in labor and breastfeeding mothers. Islamic tradition and the Quran also favor eating dates in late pregnancy and labor.",
      source: "salajegheh",
    },
    {
      category: "TRADITIONAL",
      summary:
        "A review of 156 references on medicinal palms in Africa found 782 medicinal uses across 35 countries. Date palm was one of the four most commonly used palm species.",
      source: "gruca",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 48 studies found that eating dates in late pregnancy shortened pregnancy and labor. Fewer women needed labor induced, and more had a vaginal birth on their own. Eating dates after birth increased breast milk and reduced bleeding, and eating them in late pregnancy raised hemoglobin. But most studies were poor quality, and only 4 recorded safety.\n\nTechnical detail: systematic review and meta-analysis of randomized and non-randomized controlled trials; GRADE certainty unacceptable; high risk of bias in most studies.",
      source: "salajegheh",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Five common date varieties had a low glycemic index, meaning they raised blood sugar less than the same amount of carbohydrate from glucose. Results were similar in 13 healthy adults and 10 adults with type 2 diabetes. The authors said dates can be part of a healthy diet for people with diabetes.\n\nTechnical detail: glycemic index 46–55 (Fara'd, Lulu, Bo ma'an, Dabbas, Khalas); 50 g available carbohydrate portions.",
      source: "alkaabi",
    },
  ],
  safety: [
    {
      category: "PREGNANCY",
      description:
        "Studies of eating dates in late pregnancy rarely checked for harms. Only 4 of 48 studies recorded safety, so more research is needed before it can be called safe and effective.",
      source: "salajegheh",
    },
    {
      category: "ALLERGY",
      description:
        "Some people are allergic to dates. Date fruit and date pollen share allergy-triggering proteins with birch and timothy grass pollen and with several fruits and vegetables. People with date allergy may react to these foods too (oral allergy syndrome).",
      source: "kwaasi",
    },
  ],
  symptoms: [
    { slug: "pregnancy-and-childbirth", notes: "Eating dates in late pregnancy shortened labor in many small studies, though study quality was low." },
    { slug: "breast-milk-supply", notes: "Eating dates after birth increased breast milk in a review of studies." },
    { slug: "high-blood-sugar", notes: "Dates have a low glycemic index in people with and without type 2 diabetes." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "The sweet fruits grow after long flower spikes at the top of a palm over 12 m tall.", source: "rhs" },
  ],
});
