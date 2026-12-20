import { run } from "./lib/populate-herb";

// Cassia Cinnamon (Cinnamomum cassia), from the NCCIH cinnamon fact sheet
// (updated November 2024), a 2019 review of its traditional use, chemistry and
// toxicity (Zhang et al.), the German Federal Institute for Risk Assessment's
// coumarin review (Abraham et al. 2010), a meta-analysis of cinnamon for type 2
// diabetes (Allen et al. 2013; species often not stated), and three trials
// that named C. cassia: type 2 diabetes (Delgadillo-Centeno et al. 2023),
// diarrhea (Park et al. 2023) and gastritis (Seo et al. 2023). The well-known
// Khan 2003 trial is left out: its species isn't stated in the abstract, and
// Diabetes Care issued an expression of concern about it in 2025.

run({
  name: "Cassia Cinnamon",
  profile: {
    family: "Lauraceae",
    genus: "Cinnamomum",
    species: "cassia",
    nativeRange: "Southeastern Asia; grown in China, India and Vietnam",
    partsUsed: "The dried bark",
  },
  sources: {
    nccih: {
      title: "Cinnamon",
      organization: "National Center for Complementary and Integrative Health (NCCIH), NIH",
      url: "https://www.nccih.nih.gov/health/cinnamon",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    zhang: {
      title: "Cinnamomum cassia Presl: A Review of Its Traditional Uses, Phytochemistry, Pharmacology and Toxicology",
      author: "Zhang C, Fan L, Fan S, Wang J, Luo T, Tang Y, Chen Z, Yu L",
      journal: "Molecules",
      publicationDate: "2019-09-25",
      doi: "10.3390/molecules24193473",
      pmid: "31557828",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6804248/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    abraham: {
      title: "Toxicology and risk assessment of coumarin: focus on human data",
      author: "Abraham K, Wöhrlin F, Lindtner O, Heinemeyer G, Lampen A (German Federal Institute for Risk Assessment, BfR)",
      journal: "Molecular Nutrition & Food Research",
      publicationDate: "2010-02-01",
      doi: "10.1002/mnfr.200900281",
      pmid: "20024932",
      url: "https://doi.org/10.1002/mnfr.200900281",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    allen: {
      title: "Cinnamon use in type 2 diabetes: an updated systematic review and meta-analysis",
      author: "Allen RW, Schwartzman E, Baker WL, Coleman CI, Phung OJ",
      journal: "Annals of Family Medicine",
      publicationDate: "2013-09-01",
      doi: "10.1370/afm.1517",
      pmid: "24019277",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3767714/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    delgadillo: {
      title:
        "Cinnamomum cassia on Arterial Stiffness and Endothelial Dysfunction in Type 2 Diabetes Mellitus: Outcomes of a Randomized, Double-Blind, Placebo-Controlled Clinical Trial",
      author: "Delgadillo-Centeno JS, Grover-Páez F, Hernández-González SO, et al.",
      journal: "Journal of Medicinal Food",
      publicationDate: "2023-06-01",
      doi: "10.1089/jmf.2022.0089",
      pmid: "37262194",
      url: "https://doi.org/10.1089/jmf.2022.0089",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    park: {
      title: "Cinnamon (Cinnamomum cassia) water extract improves diarrhea symptoms by changing the gut environment: a randomized controlled trial",
      author: "Park SY, Kim YD, Kim MS, Kim KT, Kim JY",
      journal: "Food & Function",
      publicationDate: "2023-02-06",
      doi: "10.1039/d2fo01835g",
      pmid: "36655542",
      url: "https://doi.org/10.1039/d2fo01835g",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    seo: {
      title: "Efficacy and safety of CKD-495 in acute and chronic gastritis: A Phase III superiority clinical trial",
      author: "Seo SY, Lee ST, Kim SK, et al.",
      journal: "Medicine (Baltimore)",
      publicationDate: "2023-12-08",
      doi: "10.1097/MD.0000000000035926",
      pmid: "38065906",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10713194/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Cinnamomum aromaticum", type: "SCIENTIFIC_SYNONYM" },
    { name: "Chinese Cinnamon", type: "COMMON_NAME" },
    { name: "Cassia", type: "COMMON_NAME" },
    { name: "Cinnamomi Cortex", type: "TRADITIONAL_NAME" },
  ],
  constituents: [
    { name: "Coumarin", slug: "coumarin", type: "benzopyrone" },
    { name: "Cinnamaldehyde", slug: "cinnamaldehyde", type: "phenylpropanoid" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Recorded since the Shennong Bencao Jing (25–220 AD) and in more than 500 formulas; used today for period pain, kidney disease and diabetes.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Cassia is one of the oldest Chinese medicines. The earliest Chinese herbal classic, the Shennong Bencao Jing (25–220 AD), used it for arthritis. Later classics used it for pain, bellyaches and period pain.\nToday it's a common Chinese medicine for kidney disease, period pain and irregular periods, and diabetes. It has been in the official Chinese pharmacopoeia since 1963 and is in more than 500 formulas.",
      source: "zhang",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Cinnamon bark, leaves, flowers, fruits and roots have a long history in traditional medicine and cooking in China, India and Persia (Iran). Cinnamon was traditionally thought to help inflammation, nerve pain, heart disease and coughs. Cassia, from southeastern Asia, is the most common kind sold in North America.",
      source: "nccih",
    },
    {
      category: "PRECLINICAL",
      summary:
        "More than 160 natural compounds have been found in cassia. Cinnamaldehyde, which gives cinnamon its flavor, is considered the main one. In lab and animal studies, cassia extracts reduced inflammation and pain, lowered blood sugar, and acted against cancer cells, bacteria and viruses. They also protected the heart, nerves and other cells.\n\nTechnical detail: main constituent groups are terpenoids, phenylpropanoids and glycosides; cinnamaldehyde is the Chinese Pharmacopoeia marker. Reported activities include antitumour, anti-inflammatory and analgesic, anti-diabetic and anti-obesity, antibacterial and antiviral, cardiovascular protective, neuroprotective, immunoregulatory and anti-tyrosinase effects.",
      source: "zhang",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In a 13-week study, rats given a water-based extract of cassia bark in high doses had heavier kidneys and livers and higher cholesterol. The extract didn't damage genes. In another 8-week study, very small silver particles made with cassia damaged rats' kidneys and livers.\n\nTechnical detail: WEBC up to 2000 mg/kg (13 weeks), not mutagenic or clastogenic; CcAgNPs (C. cassia silver nanoparticles) up to 200 mg/kg (8 weeks). The review concludes the extract may have potential kidney and liver toxicity.",
      source: "zhang",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Cinnamon has been studied a lot, especially for diabetes, but the results are hard to interpret. Many studies don't say which kind of cinnamon or which part of the plant they used. Research doesn't clearly support cinnamon for any health condition, and it's unclear whether it helps diabetes or weight loss. It's also unclear whether cassia works as a mosquito repellent.",
      source: "nccih",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review combined 10 trials (543 people with type 2 diabetes) of cinnamon, at 120 mg to 6 g a day for 4 to 18 weeks. Fasting blood sugar, cholesterol and triglycerides (a blood fat) fell, and \"good\" HDL cholesterol rose slightly. But HbA1c, the main measure of long-term blood sugar control, didn't change. The trials varied a lot, so the best dose and length of use are unclear.\n\nTechnical detail: fasting plasma glucose −24.59 mg/dL; total cholesterol −15.60 mg/dL; LDL-C −9.42 mg/dL; triglycerides −29.59 mg/dL; HDL-C +1.66 mg/dL; HbA1c −0.16% (95% CI −0.39 to 0.02, not significant); I² 66.5–94.7%.",
      source: "allen",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small 12-week trial, 18 adults with recently diagnosed type 2 diabetes who were taking metformin added cassia capsules (1,000 mg three times a day) or a placebo. In the cassia group, weight, body mass index (BMI) and HbA1c went down. Fasting blood sugar, blood pressure, cholesterol and the stiffness of the arteries didn't change.\n\nTechnical detail: randomized, double-blind, placebo-controlled; weight 81.4 to 79.9 kg (P = .037); HbA1c 53 to 45 mmol/mol (P = .036); no significant change in pulse wave velocity or flow-mediated dilation.",
      source: "delgadillo",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an 8-week trial, 70 people with diarrhea took a water-based cassia extract (2,400 mg a day) or a placebo. The extract slowed how fast food passed through the bowel, changed the mix of gut bacteria, and improved diarrhea symptoms.\n\nTechnical detail: three 400 mg capsules twice daily; colonic transit time increased (p = 0.019); Bifidobacterium longum ATCC 55813 increased.",
      source: "park",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 2-week trial in Korea, 242 people with gastritis (an inflamed stomach lining with small sores) took either a medicine made from cassia extract or another herbal stomach remedy. More sores healed with the cassia medicine: 56% improved, compared with 39%. No serious side effects occurred.\n\nTechnical detail: CKD-495 75 mg versus Artemisiae argyi folium (AAF) 60 mg, three times a day; erosion improvement rate 55.9% vs 39.4% (P = .0063). CKD-495 is made by Chong Kun Dang Pharmaceutical, which employed one of the authors.",
      source: "seo",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Cassia contains coumarin, a natural compound that can damage the liver. Ceylon cinnamon contains only a trace. Usually there isn't enough coumarin in cassia to cause problems, but some cassia products contain high levels. Long-term use could be a problem for sensitive people, such as those with liver disease.",
      source: "nccih",
    },
    {
      category: "DOSAGE",
      description:
        "European food safety experts set a tolerable daily intake for coumarin of 0.1 mg per kg of body weight. Some people are more sensitive to coumarin's effect on the liver than others, and no one knows why. Cassia is the main source of coumarin in food. People who eat a lot of cassia may reach that limit.\n\nTechnical detail: TDI derived by EFSA in 2004 from animal hepatotoxicity data and confirmed by BfR from human clinical data on coumarin used as a medicine; a carcinogenic genotoxic mechanism was discounted.",
      source: "abraham",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Cinnamon is likely safe in the amounts used in food. In larger amounts or with long-term use, side effects are sometimes reported. The most common are stomach and gut problems and allergic reactions.",
      source: "nccih",
    },
    {
      category: "ALLERGY",
      description:
        "Putting cinnamon oil or powder on the skin may cause irritation or an allergic rash. A man developed swelling and itching of his hands and face after handling steamed cassia bark. A mud bath with cassia essential oil caused a widespread blistering rash.",
      source: "zhang",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "In a 90-day diabetes trial of cassia capsules (500 mg twice a day), one person developed a rash, which went away after stopping.",
      source: "zhang",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Never try the \"cinnamon challenge\", an internet dare to swallow a spoonful of cinnamon powder. It can cause serious harm.",
      source: "nccih",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Products often don't say which kind of cinnamon or which part of the plant they contain. The kinds differ in their chemistry in ways that can affect you, including how much coumarin they contain.",
      source: "nccih",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Some compounds in cinnamon might interact with a cancer medicine or with nicotine, based on how they work. Talk with your health care provider before using cinnamon if you take any medicine.",
      source: "nccih",
    },
    {
      category: "PREGNANCY",
      description: "Some studies suggest cassia is safe during pregnancy in the amounts found in food.",
      source: "nccih",
    },
    {
      category: "BREASTFEEDING",
      description: "Little is known about whether larger amounts of cassia are safe while breastfeeding.",
      source: "nccih",
    },
  ],
  symptoms: [
    {
      slug: "high-blood-sugar",
      notes:
        "A review of cinnamon trials found lower fasting blood sugar but no change in HbA1c; a small cassia trial found lower HbA1c. NCCIH says it's unclear whether it helps.",
    },
    { slug: "high-cholesterol", notes: "A review of cinnamon trials in type 2 diabetes found lower cholesterol and triglycerides." },
    { slug: "diarrhea", notes: "A cassia extract improved diarrhea symptoms in an 8-week trial of 70 people." },
    { slug: "indigestion", notes: "In a 242-person gastritis trial, a medicine made from cassia extract healed more stomach-lining sores and eased stomach symptoms more than another herbal remedy." },
    { slug: "menstrual-discomfort", notes: "Traditionally used in Chinese medicine for period pain and irregular periods." },
    { slug: "joint-discomfort", notes: "Used for arthritis in the earliest Chinese herbal classic." },
    { slug: "liver-safety-warnings", notes: "Contains coumarin, which can damage the liver in large amounts; much more than Ceylon cinnamon." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "The most common cinnamon spice sold in North America.", source: "nccih" },
    { slug: "capsule", notes: "Cassia powder or extract in capsules has been used in trials.", source: "delgadillo" },
  ],
});
