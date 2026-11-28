import { run } from "./lib/populate-herb";

// Bergamot (Citrus bergamia), from a 2015 review of bergamot essential oil
// (Navarra et al.), a 2026 meta-analysis of bergamot supplements and
// cardiovascular risk factors (Chambari et al.) and a 2026 meta-analysis of
// bergamot nutraceuticals and body composition (Pujia et al.).

run({
  name: "Bergamot",
  profile: {
    family: "Rutaceae",
    genus: "Citrus",
    species: "bergamia",
    nativeRange: "Calabria, southern Italy (a hybrid of bitter orange and lemon)",
    partsUsed: "The rind (for essential oil) and the fruit juice and pulp (for polyphenol extracts)",
  },
  sources: {
    navarra2015: {
      title: "Citrus bergamia essential oil: from basic research to clinical application",
      author: "Navarra M, Mannucci C, Delbò M, Calapai G",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2015-03-02",
      doi: "10.3389/fphar.2015.00036",
      pmid: "25784877",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4345801/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chambari2026: {
      title: "Bergamot (Citrus bergamia) Supplementation and Cardiovascular Disease Risk Factors: A Systematic Review and Meta-Analysis",
      author: "Chambari M, Mardani H, Roshandel M, Rafiei H, Linsenmeyer W, Jafari M, et al.",
      journal: "Food Science & Nutrition",
      publicationDate: "2026-09-15",
      doi: "10.1002/fsn3.72357",
      pmid: "42746152",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13575982/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    pujia2026: {
      title:
        "Effect of Citrus bergamia Supplementation on Body Composition in Humans: A Systematic Review and Meta-Analysis of Randomized Controlled Trials",
      author: "Pujia C, Ferro Y, Castagna A, Mazza E, Maurotti S, Noto FR, et al.",
      journal: "Obesity Reviews",
      publicationDate: "2026-01-22",
      doi: "10.1111/obr.70094",
      pmid: "41572527",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13243342/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "Bergamot Orange", type: "COMMON_NAME" },
    { name: "Bergamotto", type: "REGIONAL_NAME", region: "Italy" },
    { name: "Citrus × bergamia", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [
    { name: "Limonene", slug: "limonene", type: "monoterpene" },
    { name: "Linalyl Acetate", slug: "linalyl-acetate", type: "ester" },
    { name: "Naringin", slug: "naringin", type: "flavonoid" },
    { name: "Bergapten", slug: "bergapten", type: "furocoumarin" },
  ],
  traditions: [
    {
      slug: "mediterranean-folk-medicine",
      notes: "In Italian folk medicine, bergamot oil was used mainly for fever and parasites, and for mouth, skin, throat and urinary infections.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Bergamot is a citrus fruit, a hybrid of bitter orange and lemon. More than 90% of the world's bergamot is grown along the southern coast of Calabria, Italy. Its essential oil, pressed from the rind, is widely used in perfumes, cosmetics, food and sweets.\n\nIn Italian folk medicine, it was used mainly for:\n- Fever and parasite infections\n- Mouth, skin, breathing and urinary infections\n- Sore throats and tonsillitis",
      source: "navarra2015",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Studies of the essential oil in people have focused on aromatherapy, by breathing it in or in hand massage. They suggest it may help reduce anxiety and stress, but many of the studies had weak designs. One study in children having stem cell transplants found no benefit for pain or nausea.",
      source: "navarra2015",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review pooled 9 trials with 615 adults with high blood fats or metabolic syndrome. Bergamot supplements were linked to modest drops in LDL (\"bad\") cholesterol, blood sugar, insulin, systolic blood pressure and waist size.\n\nBut most trials were of poor quality, and the certainty of the evidence was low to very low. The authors say this doesn't prove bergamot works.\n\nTechnical detail: random-effects dose-response meta-analysis with GRADE. LDL-C WMD −39.53 mg/dL (95% CI −53.46 to −25.60); glucose −12.12 mg/dL; insulin −2.93 IU/L; systolic BP −2.09 mmHg; waist −0.96 cm. Six trials rated poor, two fair, one good.",
      source: "chambari2026",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 11 trials found that bergamot supplements lowered body weight, body mass index and waist size in adults. Results varied a lot between trials. Effects showed mainly in people with overweight or obesity, over 12 weeks or less, at doses of 600 mg a day or less.\n\nTechnical detail: body weight SMD −0.64 (95% CI −1.15 to −0.13; I² = 90%); BMI −0.85; waist circumference −0.41. No effect on other body composition measures.",
      source: "pujia2026",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "Bergamot essential oil contains bergapten, a compound that makes skin react strongly to sunlight. Oil on the skin can cause burns or rashes when exposed to the sun. For this reason, a version of the oil with these compounds removed has been made for perfumes and cosmetics.\n\nTechnical detail: 5-methoxypsoralen (bergapten, 5-MOP) is in the non-volatile fraction of the oil and causes phototoxicity.",
      source: "navarra2015",
    },
  ],
  symptoms: [
    {
      slug: "high-cholesterol",
      notes: "Pooled trials linked bergamot supplements to lower LDL cholesterol, but the evidence is low to very low certainty.",
    },
    {
      slug: "anxiety",
      notes: "Aromatherapy studies with the essential oil suggest it may reduce anxiety and stress; study quality is often weak.",
    },
    {
      slug: "high-blood-sugar",
      notes: "Pooled trials linked bergamot supplements to modestly lower blood sugar; evidence is very low certainty.",
    },
  ],
});
