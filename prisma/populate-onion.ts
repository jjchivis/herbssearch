import { run } from "./lib/populate-herb";

// Onion (Allium cepa), from a review of its traditional uses and
// pharmacology (Chakraborty et al. 2022), a systematic review of its sulfur
// compounds and gut health (Guillamón et al. 2021), a trial of onion juice for
// patchy hair loss (Sharquie & Al-Obaidi 2002), a meta-analysis of onion
// extract scar gel (Yuan et al. 2021), a blood pressure trial of onion skin
// extract (Brüll et al. 2015), an onion allergy case report (Albanesi et al.
// 2019) and the Native American Ethnobotany Database.

run({
  name: "Onion",
  profile: {
    family: "Amaryllidaceae",
    genus: "Allium",
    species: "cepa",
    partsUsed: "The bulb, its juice and its dry outer skin",
  },
  sources: {
    chakraborty: {
      title: "Allium cepa: A Treasure of Bioactive Phytochemicals with Prospective Health Benefits",
      author: "Chakraborty AJ, Uddin TM, Matin Zidan BMR, Mitra S, et al.",
      journal: "Evidence-Based Complementary and Alternative Medicine",
      publicationDate: "2022-01-18",
      doi: "10.1155/2022/4586318",
      pmid: "35087593",
      url: "https://doi.org/10.1155/2022/4586318",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    guillamon: {
      title: "Beneficial Effects of Organosulfur Compounds from Allium cepa on Gut Health: A Systematic Review",
      author: "Guillamón E, Andreo-Martínez P, Mut-Salud N, Fonollá J, et al.",
      journal: "Foods",
      publicationDate: "2021-07-21",
      doi: "10.3390/foods10081680",
      pmid: "34441457",
      url: "https://doi.org/10.3390/foods10081680",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    sharquie: {
      title: "Onion juice (Allium cepa L.), a new topical treatment for alopecia areata",
      author: "Sharquie KE, Al-Obaidi HK",
      journal: "The Journal of Dermatology",
      publicationDate: "2002-06-01",
      doi: "10.1111/j.1346-8138.2002.tb00277.x",
      pmid: "12126069",
      url: "https://doi.org/10.1111/j.1346-8138.2002.tb00277.x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    yuan: {
      title: "Onion extract gel is not better than other topical treatments in scar management: A meta-analysis from randomised controlled trails",
      author: "Yuan X, Shen J, Chen L, Wang L, et al.",
      journal: "International Wound Journal",
      publicationDate: "2021-06-01",
      doi: "10.1111/iwj.13542",
      pmid: "33372412",
      url: "https://doi.org/10.1111/iwj.13542",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    brull: {
      title: "Effects of a quercetin-rich onion skin extract on 24 h ambulatory blood pressure and endothelial function in overweight-to-obese patients with (pre-)hypertension: a randomised double-blinded placebo-controlled cross-over trial",
      author: "Brüll V, Burak C, Stoffel-Wagner B, Wolffram S, et al.",
      journal: "British Journal of Nutrition",
      publicationDate: "2015-10-28",
      doi: "10.1017/S0007114515002950",
      pmid: "26328470",
      url: "https://doi.org/10.1017/S0007114515002950",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    albanesi: {
      title: "Immunological characterization of onion (Allium cepa) allergy",
      author: "Albanesi M, Pasculli C, Giliberti L, Rossi MP, et al.",
      journal: "Postępy Dermatologii i Alergologii",
      publicationDate: "2019-02-01",
      doi: "10.5114/ada.2019.82829",
      pmid: "30858787",
      url: "https://doi.org/10.5114/ada.2019.82829",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeb: {
      title: "Native American Ethnobotany Database: Allium cepa",
      organization: "Botanical Research Institute of Texas (BRIT); compiled by Daniel E. Moerman",
      url: "http://naeb.brit.org/uses/search/?string=Allium+cepa",
      sourceType: "historical_text",
      tier: "TIER_4_TRADITIONAL_TEXT",
    },
  },
  synonyms: [
    { name: "Garden Onion", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Quercetin", slug: "quercetin", type: "flavonoid" }],
  traditions: [
    {
      slug: "native-american-ethnobotany",
      notes:
        "The Mohegan and Shinnecock took a syrup of chopped onions for colds. The Shinnecock put the heart of an onion in the ear for earache.",
    },
    {
      slug: "mediterranean-folk-medicine",
      notes: "The ancient Greek physician Hippocrates prescribed onion for wounds, to pass more urine, and for pneumonia.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Onion has long been used as medicine. Uses include:\n- wounds, to pass more urine, and pneumonia (prescribed by the Greek physician Hippocrates)\n- infections, eaten raw or as a decoction\n- skin conditions, stomach problems and insect bites\n- insect stings and warts, using fresh onion or extracts\n- gut problems, asthma and bronchitis, in modern herbal practice\nIt is most widely used as medicine today in countries such as India and Pakistan.",
      source: "chakraborty",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Native American uses include:\n- a syrup of chopped onions for colds (Mohegan, Shinnecock)\n- the heart of an onion placed in the ear for earache (Shinnecock)\n- an onion placed in a sick room to \"draw out\" fever or flu (Shinnecock)\nMany peoples also ate onions as food, and the Iroquois used the skins as a dye.",
      source: "naeb",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Onion contains quercetin and many sulfur compounds. In lab and animal studies, onion and its compounds fought microbes and acted as antioxidants. They also showed effects against cancer, diabetes, high blood pressure, blood clotting and inflammation. In rats, a water extract of onion protected the liver from alcohol damage. These results haven't been confirmed in people.",
      source: "chakraborty",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A systematic review found that onion's sulfur compounds killed many antibiotic-resistant bacteria in the lab. In animals, they increased helpful gut bacteria and eased gut inflammation (colitis). The reviewers found no human studies of these compounds other than allicin.",
      source: "guillamon",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small trial, 23 people with patchy hair loss (alopecia areata) put crude onion juice on the bald patches twice a day for 2 months, and 15 others used tap water. Hair began regrowing after 2 weeks with onion juice. By 6 weeks, 87% of the onion group had regrowth, compared with 13% of the tap water group by 8 weeks.\n\nTechnical detail: ages 3–42; regrowth 73.9% at 4 weeks and 86.9% at 6 weeks with onion juice (93.7% of males vs 71.4% of females); P < 0.0001 vs tap water.",
      source: "sharquie",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 13 trials found that onion extract scar gel improved scars more than no treatment. It worked no better than other common scar treatments, and it caused more side effects. Onion extract combined with silicone gel worked better than other treatments.\n\nTechnical detail: meta-analysis of randomized controlled trials; OE gel vs other topical treatments, investigator-assessed P = .56; adverse effects higher vs no treatment (P < .0001) and vs other treatments (P = .008).",
      source: "yuan",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial, 70 overweight adults with high or borderline-high blood pressure took quercetin from onion skin extract or a placebo for 6 weeks each. Overall, blood pressure didn't change. In the people with high blood pressure, the top (systolic) number over 24 hours fell slightly. Cholesterol and blood sugar didn't change.\n\nTechnical detail: double-blind, placebo-controlled crossover; 162 mg/day quercetin; 24-hour systolic BP −3.6 mmHg (P = 0.022) in the hypertensive subgroup.",
      source: "brull",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Allergic reactions from eating onion are rarely reported, but they can be serious. Handling onions can cause skin rashes, a runny nose and itchy eyes, and asthma. A man had a severe allergic reaction (anaphylaxis) after eating cooked onion, so cooking may not remove the allergen.",
      source: "albanesi",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Onion extract scar gel caused more side effects than no treatment or other scar treatments, and more people stopped using it because they couldn't tolerate it.",
      source: "yuan",
    },
  ],
  symptoms: [
    {
      slug: "hair-loss",
      notes: "Onion juice on bald patches regrew hair in most people with patchy hair loss in a small 2-month trial.",
    },
    {
      slug: "scars-and-skin-aging",
      notes: "Onion extract scar gel beat no treatment but not other scar treatments, and caused more side effects.",
    },
    {
      slug: "high-blood-pressure",
      notes: "Quercetin from onion skin extract slightly lowered 24-hour blood pressure in people with high blood pressure in a 6-week trial.",
    },
    { slug: "colds-and-congestion", notes: "The Mohegan and Shinnecock traditionally took onion syrup for colds." },
    {
      slug: "asthma-and-wheezing",
      notes: "Used in modern herbal practice for asthma and bronchitis; red onion extract reduced airway inflammation in rats.",
    },
    { slug: "wounds-and-burns", notes: "Hippocrates prescribed onion for wounds." },
  ],
  preparations: [
    { slug: "syrup", notes: "A syrup of chopped onions was a traditional cold remedy.", source: "naeb" },
    { slug: "salve", notes: "Onion extract is sold in scar gels, sometimes combined with silicone.", source: "yuan" },
    { slug: "capsule", notes: "Onion skin extract powder rich in quercetin was used in a blood pressure trial.", source: "brull" },
    { slug: "decoction", notes: "Taken raw or as a decoction for infections in traditional use.", source: "chakraborty" },
    { slug: "culinary-preparation", notes: "Eaten worldwide as a vegetable and seasoning.", source: "chakraborty" },
  ],
});
