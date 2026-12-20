import { run } from "./lib/populate-herb";

// California Poppy (Eschscholzia californica), from the European Medicines
// Agency's herbal monograph (2015), a mouse study of sedative and calming
// effects (Rolland et al. 1991), a 3-month anxiety trial of a combination
// product (Hanus et al. 2004), a review of preclinical anxiety research
// (Sarris et al. 2013), a lab study of alkaloids in commercial products
// (Chauveau et al. 2023) and the Native American Ethnobotany Database.

run({
  name: "California Poppy",
  profile: {
    family: "Papaveraceae",
    genus: "Eschscholzia",
    species: "californica",
    partsUsed: "The parts that grow above ground, and traditionally the root, flowers and leaves",
  },
  sources: {
    ema: {
      title: "European Union herbal monograph on Eschscholzia californica Cham., herba (EMA/HMPC/680372/2013)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      publicationDate: "2015-01-28",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-european-union-herbal-monograph-eschscholzia-californica-cham-herba_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    rolland: {
      title: "Behavioural effects of the American traditional plant Eschscholzia californica: sedative and anxiolytic properties",
      author: "Rolland A, Fleurentin J, Lanhers MC, Younos C, et al.",
      journal: "Planta Medica",
      publicationDate: "1991-06-01",
      doi: "10.1055/s-2006-960076",
      pmid: "1680240",
      url: "https://pubmed.ncbi.nlm.nih.gov/1680240/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hanus: {
      title: "Double-blind, randomised, placebo-controlled study to evaluate the efficacy and safety of a fixed combination containing two plant extracts (Crataegus oxyacantha and Eschscholtzia californica) and magnesium in mild-to-moderate anxiety disorders",
      author: "Hanus M, Lafon J, Mathieu M",
      journal: "Current Medical Research and Opinion",
      publicationDate: "2004-01-01",
      doi: "10.1185/030079903125002603",
      pmid: "14741074",
      url: "https://doi.org/10.1185/030079903125002603",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    sarris: {
      title: "Plant-based medicines for anxiety disorders, Part 1: a review of preclinical studies",
      author: "Sarris J, McIntyre E, Camfield DA",
      journal: "CNS Drugs",
      publicationDate: "2013-03-01",
      doi: "10.1007/s40263-013-0044-3",
      pmid: "23436255",
      url: "https://doi.org/10.1007/s40263-013-0044-3",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chauveau: {
      title: "Alkaloids in commercial preparations of California poppy - Quantification, intestinal permeability and microbiota interactions",
      author: "Chauveau A, Geirnaert A, Babst A, Treyer A, et al.",
      journal: "Biomedicine & Pharmacotherapy",
      publicationDate: "2023-10-01",
      doi: "10.1016/j.biopha.2023.115420",
      pmid: "37673017",
      url: "https://doi.org/10.1016/j.biopha.2023.115420",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Native American Ethnobotany Database: Eschscholzia californica",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Eschscholzia+californica",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
  },
  synonyms: [
    { name: "Eschscholtzia californica", type: "SCIENTIFIC_SYNONYM" },
    { name: "Eschscholziae herba", type: "TRADITIONAL_NAME" },
  ],
  constituents: [
    { name: "Californidine", slug: "californidine", type: "isoquinoline alkaloid" },
    { name: "Escholtzine", slug: "escholtzine", type: "isoquinoline alkaloid" },
    { name: "Protopine", slug: "protopine", type: "isoquinoline alkaloid" },
  ],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "California peoples used the root for toothache, headaches, sores and stomachaches, and laid the flowers under a bed to help a child sleep.",
    },
    {
      slug: "european-folk-medicine",
      notes: "Long used in Europe for mild stress and to help with sleep.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "California peoples used the plant in many ways. Uses include:\n- root juice as a wash for headaches and runny sores, and for stomachaches (Mendocino)\n- root placed in a tooth cavity, or leaves, for toothache\n- root juice for tuberculosis, and as a remedy to cause vomiting\n- flowers laid under the bed to put a child to sleep (Costanoan)\n- a flower decoction rubbed into the hair to kill lice (Costanoan)\n- the seed pod, or root juice, rubbed on the breasts to dry up a nursing mother's milk (Kashaya Pomo, Mendocino)\n- leaves eaten as greens\nThe Mahuna considered the plant poisonous. Costanoan women who were pregnant or breastfeeding avoided it because they thought the smell may be poisonous.",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "European regulators recognize California poppy as a traditional herbal medicine for mild symptoms of mental stress and to help with sleep. This is based only on long-standing use, not on clinical trials.",
      source: "ema",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In mice, a water extract of California poppy had a calming effect at lower doses and helped the mice fall asleep at higher doses. It showed no toxic effects in these tests.\n\nTechnical detail: anxiolytic at 25 mg/kg; sedative above 100 mg/kg (induced sleep).",
      source: "rolland",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A review of plant medicines for anxiety listed California poppy among the plants with calming effects in animal studies but no human trials of the plant on its own. Many plants in the review seemed to work through GABA, a brain chemical that calms nerve activity.",
      source: "sarris",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A lab study measured the main alkaloids in 8 commercial California poppy products. The amounts varied widely from product to product. In a model of the gut lining, two of the alkaloids passed through easily, and gut bacteria didn't break them down.\n\nTechnical detail: californidine 0.13–2.55 mg/g, escholtzine 0.05–0.63 mg/g, protopine 0.008–0.200 mg/g; escholtzine and protopine highly permeable in Caco-2 cells.",
      source: "chauveau",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 3-month trial, 264 adults with mild to moderate anxiety took tablets combining California poppy, hawthorn and magnesium, or a placebo. Anxiety scores fell in both groups but dropped more with the combination. Side effects were similar in both groups, mostly mild stomach or mood complaints. Because the tablets held three ingredients, the trial can't show what California poppy does alone.\n\nTechnical detail: double-blind, randomized; 2 tablets twice daily; HAM-A −10.6 vs −8.9 (p = 0.005); self-rated anxiety −38.5 vs −29.2 (p = 0.005); adverse events 11.5% vs 9.7%. Product marketed by the sponsor (Laboratoire Innotech).",
      source: "hanus",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Don't use it if you're allergic to California poppy. European regulators don't recommend it for anyone under 18, because there isn't enough safety data.",
      source: "ema",
    },
    {
      category: "PREGNANCY",
      description:
        "Not recommended in pregnancy, because its safety hasn't been established. Costanoan women also traditionally avoided the plant during pregnancy.",
      source: "ema",
    },
    {
      category: "BREASTFEEDING",
      description:
        "Not recommended while breastfeeding, because its safety hasn't been established. Some California peoples traditionally used it to dry up a nursing mother's milk.",
      source: "ema",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "It may make you drowsy. Don't drive or use machinery if you feel affected.",
      source: "ema",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "European regulators list no known side effects or drug interactions. Tests for effects on fertility, unborn babies, genes and cancer haven't been done.",
      source: "ema",
    },
    {
      category: "DOSAGE",
      description:
        "For adults, European regulators describe 480–600 mg of the powdered herb per dose, up to 960–1500 mg a day. For sleep, take one dose with dinner and another 30–60 minutes before bed. See a doctor if symptoms last more than 2 weeks.",
      source: "ema",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "The amount of each main alkaloid varied about 12- to 25-fold between commercial California poppy products, so one product may be much stronger than another.",
      source: "chauveau",
    },
  ],
  symptoms: [
    {
      slug: "occasional-sleeplessness",
      notes:
        "European regulators recognize it as a traditional remedy to help with sleep. It helped mice fall asleep; it hasn't been tested on its own in people.",
    },
    {
      slug: "stress",
      notes: "European regulators recognize it as a traditional remedy for mild symptoms of mental stress.",
    },
    {
      slug: "anxiety",
      notes:
        "Calmed mice in lab studies. A combination with hawthorn and magnesium eased mild to moderate anxiety somewhat more than placebo in a 3-month trial.",
    },
    { slug: "headache", notes: "The Mendocino traditionally used root juice as a wash for headaches." },
    { slug: "lice-and-scabies", notes: "The Costanoan traditionally rubbed a flower decoction into the hair to kill lice." },
    {
      slug: "breast-milk-supply",
      notes: "Traditionally used to dry up a nursing mother's milk, not to increase it.",
    },
  ],
  preparations: [
    {
      slug: "powder",
      notes: "The powdered herb in tablets or capsules is the form European regulators describe.",
      source: "ema",
    },
    { slug: "capsule", notes: "Sold in tablets. One trial used a tablet combining it with hawthorn and magnesium.", source: "hanus" },
    { slug: "decoction", notes: "The Costanoan made a flower decoction to rub into the hair.", source: "naeb" },
  ],
});
