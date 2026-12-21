import { run } from "./lib/populate-herb";

// Watercress (Nasturtium officinale), from the Native American Ethnobotany
// Database, a narrative review (Panahi Kokhdan et al. 2021), human feeding and
// supplement trials (Hecht et al. 1995; Gill et al. 2007; Fogarty et al. 2013),
// drug metabolism studies (Chen et al. 1996; Leclercq et al. 1998) and
// liver fluke reports (Croese et al. 1982; Mailles et al. 2006).

run({
  name: "Watercress",
  profile: {
    family: "Brassicaceae",
    genus: "Nasturtium",
    species: "officinale",
    partsUsed: "The leaves and stems",
  },
  sources: {
    naeb: {
      title: "Native American Ethnobotany Database: Rorippa nasturtium-aquaticum",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Rorippa+nasturtium-aquaticum",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
    panahi: {
      title: "A Narrative Review on Therapeutic Potentials of Watercress in Human Disorders",
      author: "Panahi Kokhdan E, Khodabandehloo H, Ghahremani H, Doustimotlagh AH",
      journal: "Evidence-Based Complementary and Alternative Medicine",
      publicationDate: "2021-05-07",
      doi: "10.1155/2021/5516450",
      pmid: "34055006",
      url: "https://doi.org/10.1155/2021/5516450",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hecht: {
      title: "Effects of watercress consumption on metabolism of a tobacco-specific lung carcinogen in smokers",
      author: "Hecht SS, Chung FL, Richie JP Jr, Akerkar SA, et al.",
      journal: "Cancer Epidemiology, Biomarkers & Prevention",
      publicationDate: "1995-12-01",
      pmid: "8634661",
      url: "https://pubmed.ncbi.nlm.nih.gov/8634661/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gill: {
      title: "Watercress supplementation in diet reduces lymphocyte DNA damage and alters blood antioxidant status in healthy adults",
      author: "Gill CI, Haldar S, Boyd LA, Bennett R, et al.",
      journal: "The American Journal of Clinical Nutrition",
      publicationDate: "2007-02-01",
      doi: "10.1093/ajcn/85.2.504",
      pmid: "17284750",
      url: "https://doi.org/10.1093/ajcn/85.2.504",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    fogarty: {
      title: "Acute and chronic watercress supplementation attenuates exercise-induced peripheral mononuclear cell DNA damage and lipid peroxidation",
      author: "Fogarty MC, Hughes CM, Burke G, Brown JC, et al.",
      journal: "British Journal of Nutrition",
      publicationDate: "2013-01-28",
      doi: "10.1017/S0007114512000992",
      pmid: "22475430",
      url: "https://doi.org/10.1017/S0007114512000992",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    chen: {
      title: "Decrease of plasma and urinary oxidative metabolites of acetaminophen after consumption of watercress by human volunteers",
      author: "Chen L, Mohr SN, Yang CS",
      journal: "Clinical Pharmacology & Therapeutics",
      publicationDate: "1996-12-01",
      doi: "10.1016/S0009-9236(96)90213-1",
      pmid: "8988067",
      url: "https://doi.org/10.1016/S0009-9236(96)90213-1",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    leclercq: {
      title: "Inhibition of chlorzoxazone metabolism, a clinical probe for CYP2E1, by a single ingestion of watercress",
      author: "Leclercq I, Desager JP, Horsmans Y",
      journal: "Clinical Pharmacology & Therapeutics",
      publicationDate: "1998-08-01",
      doi: "10.1016/S0009-9236(98)90147-3",
      pmid: "9728894",
      url: "https://doi.org/10.1016/S0009-9236(98)90147-3",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    croese: {
      title: "Evolution of fascioliasis after eating wild watercress",
      author: "Croese J, Chapman G, Gallagher ND",
      journal: "Australian and New Zealand Journal of Medicine",
      publicationDate: "1982-10-01",
      doi: "10.1111/j.1445-5994.1982.tb03837.x",
      pmid: "6960875",
      url: "https://doi.org/10.1111/j.1445-5994.1982.tb03837.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mailles: {
      title: "Commercial watercress as an emerging source of fascioliasis in Northern France in 2002: results from an outbreak investigation",
      author: "Mailles A, Capek I, Ajana F, Schepens C, et al.",
      journal: "Epidemiology and Infection",
      publicationDate: "2006-10-01",
      doi: "10.1017/S095026880600611X",
      pmid: "16569267",
      url: "https://doi.org/10.1017/S095026880600611X",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  constituents: [
    { name: "Phenethyl Isothiocyanate (PEITC)", slug: "phenethyl-isothiocyanate", type: "isothiocyanate" },
  ],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "Many peoples, including the Cherokee, Iroquois and Cahuilla, ate the leaves raw or cooked as greens. The Costanoan drank it for fever and as a kidney and liver remedy.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Native American uses include:\n- leaves eaten raw, in salads or cooked as greens (Cherokee, Iroquois, Cahuilla, Diegueño, Kawaiisu and others)\n- a cold infusion for fevers (Costanoan)\n- a decoction as a kidney and liver remedy (Costanoan)\n- for a sluggish liver, cirrhosis and gallstones (Mahuna)",
      source: "naeb",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In traditional medicine, watercress has been used for high cholesterol, high blood sugar, high blood pressure, arthritis, bronchitis, toothache and scurvy, and to increase urine.",
      source: "panahi",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Watercress contains glucosinolates and isothiocyanates (the compounds behind its peppery taste), polyphenols, carotenoids and several vitamins. In lab and animal studies, its extracts acted as antioxidants, fought bacteria and cancer cells, and protected the liver and kidneys from several kinds of injury.",
      source: "panahi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 8-week trial, 60 healthy adults (half of them smokers) ate 85 g of raw watercress a day, about a large bowlful, on top of their usual diet. DNA damage in their white blood cells fell, and blood levels of lutein and beta-carotene rose. The benefits were larger in smokers.\n\nTechnical detail: single-blind, randomized crossover; basal DNA damage −17% (p = 0.03); basal plus oxidative purine damage −23.9% (p = 0.002); comet assay.",
      source: "gill",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "When 11 smokers ate watercress at each meal for 3 days, they passed more of a tobacco carcinogen (NNK) in their urine in a form the body had made less harmful. This suggests that PEITC, a compound released when watercress is chewed, blocks the activation of this carcinogen in people.\n\nTechnical detail: 2 ounces (56.8 g) watercress per meal; urinary NNAL plus NNAL-Gluc rose 33.5% (p < 0.01).",
      source: "hecht",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 10 healthy young men, eating watercress daily for 8 weeks, or once 2 hours before exercise, reduced DNA damage and fat oxidation caused by exhausting exercise.\n\nTechnical detail: randomized crossover; 85 g/day; lipid peroxidation and H2O2 accumulation lower after exercise (p < 0.05 vs control).",
      source: "fogarty",
    },
  ],
  safety: [
    {
      category: "CONTAMINATION",
      description:
        "Raw watercress can carry the liver fluke Fasciola hepatica, a parasite. In a 2002 outbreak in northern France, 18 people were infected. Of the 14 interviewed, 13 had eaten raw watercress, all traced to a single commercial grower whose beds weren't protected from the snails that spread the parasite.",
      source: "mailles",
    },
    {
      category: "CONTAMINATION",
      description:
        "A 60-year-old woman in Australia got liver flukes after eating wild watercress, the usual source of infection. Surgery for suspected liver abscesses found damage from many flukes on her liver. Her symptoms went away 12 weeks after she first saw doctors.",
      source: "croese",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "A single 50 g serving of watercress slowed how fast the body cleared the muscle relaxant chlorzoxazone, raising its blood levels by 56%. Watercress blocks CYP2E1, a liver enzyme that breaks down some medicines.",
      source: "leclercq",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Eating 50 g of watercress before a dose of acetaminophen (Tylenol) reduced the amount of acetaminophen broken down by the oxidizing pathway. Blood levels of acetaminophen itself didn't change.",
      source: "chen",
    },
  ],
  symptoms: [
    { slug: "cancer-research", notes: "Daily watercress reduced DNA damage in blood cells and helped smokers clear a tobacco carcinogen; cancer itself wasn't studied." },
    { slug: "fever", notes: "A Costanoan fever remedy; not tested in people." },
    { slug: "liver-disease", notes: "A Native American liver remedy; not tested in people. Raw watercress can carry liver flukes." },
    { slug: "liver-safety-warnings", notes: "Raw watercress, wild or farmed, has caused outbreaks of liver fluke infection." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "Eaten raw in salads or cooked as greens; 85 g a day was used in trials.", source: "gill" },
    { slug: "tea-infusion", notes: "A cold infusion was taken for fevers (Costanoan).", source: "naeb" },
  ],
});
