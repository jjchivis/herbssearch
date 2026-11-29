import { run } from "./lib/populate-herb";

// Labrador Tea (Rhododendron groenlandicum, formerly Ledum groenlandicum), from
// a 2024 review of the Labrador tea species (Vengrytė & Raudonė), a 2015 mouse
// study of insulin resistance (Ouchfoun et al.), a 2016 mouse kidney study (Li
// et al.) and a 2016 study identifying its active compounds (Eid et al.), all
// arising from research with the Eastern James Bay Cree. The Native American
// Ethnobotany Database (naeb.brit.org) could not be reached.

run({
  name: "Labrador Tea",
  profile: {
    family: "Ericaceae",
    genus: "Rhododendron",
    species: "groenlandicum",
    nativeRange: "Bogs and boreal forests of northern North America and Greenland",
    partsUsed: "The leaves",
  },
  sources: {
    vengryte2024: {
      title: "Phytochemical Profiling and Biological Activities of Rhododendron Subsect. Ledum: Discovering the Medicinal Potential of Labrador Tea Species in the Northern Hemisphere",
      author: "Vengrytė M, Raudonė L",
      journal: "Plants",
      publicationDate: "2024-03-21",
      doi: "10.3390/plants13060901",
      pmid: "38592945",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10975282/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ouchfoun2015: {
      title: "Labrador tea (Rhododendron groenlandicum) attenuates insulin resistance in a diet-induced obesity mouse model",
      author: "Ouchfoun M, Eid HM, Musallam L, Brault A, Li S, Vallerand D, et al.",
      journal: "European Journal of Nutrition",
      publicationDate: "2015-04-28",
      doi: "10.1007/s00394-015-0908-z",
      pmid: "25916863",
      url: "https://doi.org/10.1007/s00394-015-0908-z",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    li2016: {
      title: "Rhododendron groenlandicum (Labrador tea), an antidiabetic plant from the traditional pharmacopoeia of the Canadian Eastern James Bay Cree, improves renal integrity in the diet-induced obese mouse model",
      author: "Li S, Brault A, Sanchez Villavicencio M, Haddad PS",
      journal: "Pharmaceutical Biology",
      publicationDate: "2016-02-26",
      doi: "10.3109/13880209.2015.1137953",
      pmid: "26916332",
      url: "https://doi.org/10.3109/13880209.2015.1137953",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    eid2015: {
      title: "A combination of (+)-catechin and (-)-epicatechin underlies the in vitro adipogenic action of Labrador tea (Rhododendron groenlandicum), an antidiabetic medicinal plant of the Eastern James Bay Cree pharmacopeia",
      author: "Eid HM, Ouchfoun M, Saleem A, Guerrero-Analco JA, Walshe-Roussel B, Musallam L, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2015-12-18",
      doi: "10.1016/j.jep.2015.12.021",
      pmid: "26707751",
      url: "https://doi.org/10.1016/j.jep.2015.12.021",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Bog Labrador Tea", type: "COMMON_NAME" },
    { name: "Ledum groenlandicum", type: "SCIENTIFIC_SYNONYM" },
    { name: "Hudson's Bay Tea", type: "COMMON_NAME" },
    { name: "Muskeg Tea", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Catechin", slug: "catechin", type: "flavonoid" },
    { name: "Epicatechin", slug: "epicatechin", type: "flavonoid" },
    { name: "Quercetin", slug: "quercetin", type: "flavonoid" },
  ],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes: "A beverage and medicinal tea of the Cree Nations of northern Quebec, used for diabetes symptoms and for inflammation of the liver, kidneys, lungs and digestive system.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Labrador tea is a small evergreen shrub of northern bogs and forests, in the heather family, with clusters of white flowers. The Cree Nations of northern Quebec drink it as an everyday beverage and as a medicinal tea. Working with Cree communities, researchers identified it as a traditional remedy for diabetes symptoms.",
      source: "ouchfoun2015",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Canada, the Cree have long used Labrador tea for inflammation affecting the liver, kidneys, lungs and digestive system. \"Labrador tea\" covers 8 related shrubs across the cooler parts of the Northern Hemisphere. Their leaves are rich in flavonoids, phenolic acids and an aromatic essential oil. Lab studies report antioxidant, antimicrobial, blood-sugar-lowering and liver-protecting effects, which line up with traditional uses. More research is needed to confirm them.",
      source: "vengryte2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In obese, insulin-resistant mice on a high-fat diet, Labrador tea extract for 8 weeks lowered blood sugar by 13%, blood insulin by 65% and liver fat by 42%. It helped muscle and liver respond better to insulin. This is an animal study only.\n\nTechnical detail: 125, 250 and 500 mg/kg in diet-induced obese C57BL/6 mice; oral glucose tolerance response −18.2%; Akt and AMPK activation; GLUT4 +53% in muscle.",
      source: "ouchfoun2015",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In the same kind of obese mice, Labrador tea reduced kidney scarring and halved fat build-up in the kidneys. It also tended to reduce protein leaking into the urine, an early sign of kidney damage.\n\nTechnical detail: 250 mg/kg/day for 8 weeks; renal fibrosis 4.85 → 3.27 AU; albumin-creatinine ratio 0.69 → 0.53 (trend).",
      source: "li2016",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Scientists traced part of Labrador tea's effect in fat cells to two related compounds working together: catechin and epicatechin, the same type of flavonoids found in green tea.\n\nTechnical detail: bioassay-guided fractionation of an 80% ethanol extract; glitazone-like adipogenic activity in 3T3-L1 cells.",
      source: "eid2015",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Some Labrador tea species contain ledol, a toxic compound in the leaf oil. This species (Rhododendron groenlandicum) contains much less ledol than its relative, marsh Labrador tea (R. tomentosum), so it's considered less toxic.",
      source: "vengryte2024",
    },
    {
      category: "TOXICITY",
      description:
        "Rhododendron leaves can contain grayanotoxins. Poisoning causes dizziness, low blood pressure, vomiting, loss of coordination and, in severe cases, paralysis. Most grayanotoxin poisoning comes from \"mad honey\" made from rhododendron nectar. Whether Labrador tea itself contains grayanotoxins isn't well studied.",
      source: "vengryte2024",
    },
    {
      category: "PREGNANCY",
      description:
        "In Russian folk medicine, the related marsh Labrador tea has been used to cause abortion. The safety of Labrador tea in pregnancy hasn't been studied.",
      source: "vengryte2024",
    },
    {
      category: "CONTAMINATION",
      description:
        "Labrador tea species share common names and can be mistaken for one another, so make sure you have the right plant.",
      source: "vengryte2024",
    },
  ],
  symptoms: [
    { slug: "high-blood-sugar", notes: "A Cree remedy for diabetes symptoms; lowered blood sugar and insulin in obese mice." },
    { slug: "fatty-liver", notes: "Reduced liver fat by 42% in mice on a high-fat diet." },
    { slug: "poisonous-plants", notes: "Related species contain toxic ledol, and rhododendrons can contain grayanotoxins." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "The leaves are steeped as a beverage and medicinal tea.", source: "ouchfoun2015" },
  ],
});
