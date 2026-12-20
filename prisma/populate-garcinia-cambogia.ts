import { run } from "./lib/populate-herb";

// Garcinia Cambogia (Garcinia gummi-gutta), from the NCCIH fact sheet (updated
// February 2025), a 12-week trial in JAMA (Heymsfield et al. 1998), two
// meta-analyses (Onakpoya et al. 2011; Golzarand et al. 2020), the US
// Drug-Induced Liver Injury Network's case study (Vuppalanchi et al. 2022), an
// Italian case series (Crescioli et al. 2018), a US case report (Yousaf et al.
// 2019), a review of its risks (Andueza et al. 2021) and two reviews of its
// traditional use and lab research (Semwal et al. 2015; Anilkumar et al. 2023).
// LiverTox couldn't be read (bot check), so it isn't cited.

run({
  name: "Garcinia Cambogia",
  profile: {
    family: "Clusiaceae",
    genus: "Garcinia",
    species: "gummi-gutta",
    nativeRange: "India and Southeast Asia, in evergreen forests",
    partsUsed: "The dried rind of the fruit",
  },
  sources: {
    nccih: {
      title: "Garcinia Cambogia",
      organization: "National Center for Complementary and Integrative Health (NCCIH), NIH",
      url: "https://www.nccih.nih.gov/health/garcinia-cambogia",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    heymsfield: {
      title: "Garcinia cambogia (hydroxycitric acid) as a potential antiobesity agent: a randomized controlled trial",
      author: "Heymsfield SB, Allison DB, Vasselli JR, Pietrobelli A, Greenfield D, Nunez C",
      journal: "JAMA",
      publicationDate: "1998-11-11",
      doi: "10.1001/jama.280.18.1596",
      pmid: "9820262",
      url: "https://doi.org/10.1001/jama.280.18.1596",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    onakpoya: {
      title:
        "The Use of Garcinia Extract (Hydroxycitric Acid) as a Weight loss Supplement: A Systematic Review and Meta-Analysis of Randomised Clinical Trials",
      author: "Onakpoya I, Hung SK, Perry R, Wider B, Ernst E",
      journal: "Journal of Obesity",
      publicationDate: "2011-01-01",
      doi: "10.1155/2011/509038",
      pmid: "21197150",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3010674/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    golzarand: {
      title: "Effect of Garcinia cambogia supplement on obesity indices: A systematic review and dose-response meta-analysis",
      author: "Golzarand M, Omidian M, Toolabi K",
      journal: "Complementary Therapies in Medicine",
      publicationDate: "2020-08-01",
      doi: "10.1016/j.ctim.2020.102451",
      pmid: "32951714",
      url: "https://doi.org/10.1016/j.ctim.2020.102451",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    dilin: {
      title: "Garcinia cambogia, Either Alone or in Combination With Green Tea, Causes Moderate to Severe Liver Injury",
      author: "Vuppalanchi R, Bonkovsky HL, Ahmad J, et al.; Drug-Induced Liver Injury Network",
      journal: "Clinical Gastroenterology and Hepatology",
      publicationDate: "2022-06-01",
      doi: "10.1016/j.cgh.2021.08.015",
      pmid: "34400337",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9004424/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    crescioli: {
      title: "Acute liver injury following Garcinia cambogia weight-loss supplementation: case series and literature review",
      author: "Crescioli G, Lombardi N, Bettiol A, et al.",
      journal: "Internal and Emergency Medicine",
      publicationDate: "2018-09-01",
      doi: "10.1007/s11739-018-1880-4",
      pmid: "29802521",
      url: "https://doi.org/10.1007/s11739-018-1880-4",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    yousaf: {
      title: "Hepatotoxicity associated with Garcinia cambogia: A case report",
      author: "Yousaf MN, Chaudhary FS, Hodanazari SM, Sittambalam CD",
      journal: "World Journal of Hepatology",
      publicationDate: "2019-11-27",
      doi: "10.4254/wjh.v11.i11.735",
      pmid: "31772720",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6856022/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    andueza: {
      title: "Risks Associated with the Use of Garcinia as a Nutritional Complement to Lose Weight",
      author: "Andueza N, Giner RM, Portillo MP",
      journal: "Nutrients",
      publicationDate: "2021-01-29",
      doi: "10.3390/nu13020450",
      pmid: "33572973",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7911601/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    semwal: {
      title: "A comprehensive scientific overview of Garcinia cambogia",
      author: "Semwal RB, Semwal DK, Vermaak I, Viljoen A",
      journal: "Fitoterapia",
      publicationDate: "2015-04-01",
      doi: "10.1016/j.fitote.2015.02.012",
      pmid: "25732350",
      url: "https://doi.org/10.1016/j.fitote.2015.02.012",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    anilkumar: {
      title: "Garcinia gummi-gutta: Phytochemicals and pharmacological applications",
      author: "Anilkumar AT, Manoharan S, Balasubramanian S, Perumal E",
      journal: "BioFactors",
      publicationDate: "2023-05-01",
      doi: "10.1002/biof.1943",
      pmid: "36785888",
      url: "https://doi.org/10.1002/biof.1943",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Garcinia cambogia", type: "SCIENTIFIC_SYNONYM" },
    { name: "Garcinia", type: "COMMON_NAME" },
    { name: "Malabar Tamarind", type: "COMMON_NAME" },
    { name: "Brindle Berry", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Hydroxycitric acid (HCA)", slug: "hydroxycitric-acid", type: "organic acid" }],
  traditions: [
    {
      slug: "ayurveda",
      notes: "The fruit rind is used in Ayurvedic and traditional medicine in India, especially for stomach and bowel complaints.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "In folk medicine, the fruit has been made into a tea for inflammation and stomach complaints. The sour fruit rind has also been used to keep food from spoiling, and it's widely used in cooking.",
      source: "nccih",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In southern India, especially Kerala and Karnataka, the rind is used to flavor fish curry. It has traditionally been used for:\n- stomach and gut problems\n- diarrhea\n- ulcers",
      source: "anilkumar",
    },
    {
      category: "TRADITIONAL",
      summary: "Other traditional uses include helping digestion and treating bowel complaints, intestinal worms and rheumatism.",
      source: "semwal",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The fruit rind contains hydroxycitric acid (HCA). In lab and animal studies, HCA and garcinia extracts reduced how much animals ate and how much body fat they gained. HCA blocks an enzyme the body uses to make fat and cholesterol, and it may affect serotonin, a brain chemical linked to feeling full.\n\nTechnical detail: HCA is a potent inhibitor of ATP-citrate lyase, which converts citrate to acetyl-CoA for fatty acid, cholesterol and triglyceride synthesis; reported effects include increased fat oxidation and decreased de novo lipogenesis.",
      source: "semwal",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, extracts or compounds from the plant lowered blood fats and blood sugar, reduced inflammation, protected the liver, and acted against cancer cells and intestinal worms.\n\nTechnical detail: hypolipidaemic, antidiabetic, anti-inflammatory, anticancer, anthelmintic, anticholinesterase and hepatoprotective activities; main constituent groups are xanthones (e.g. carbogiol), benzophenones (e.g. garcinol), organic acids (HCA) and amino acids (GABA).",
      source: "semwal",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 12-week trial, 135 overweight adults took either garcinia (1,500 mg of HCA a day) or a placebo, and both groups followed a high-fiber, low-calorie diet. Both groups lost weight: 3.2 kg (7 pounds) with garcinia and 4.1 kg (9 pounds) with the placebo. Garcinia didn't lead to more weight or fat loss than the placebo.\n\nTechnical detail: randomized, double-blind, placebo-controlled; 42 of 66 (garcinia) and 42 of 69 (placebo) completed; between-group difference P = .14.",
      source: "heymsfield",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review combined 9 trials and found people taking garcinia or HCA lost slightly more weight than those taking a placebo: about 0.9 kg (2 pounds) more. The effect was small, and the authors weren't sure it mattered in practice. They called for better trials.\n\nTechnical detail: mean difference −0.88 kg (95% CI −1.75 to −0.00); 12 of 23 eligible trials included.",
      source: "onakpoya",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2020 review of 8 trials (530 people) found garcinia lowered weight by about 1.3 kg (3 pounds) more than a placebo. Waist size, body mass index (BMI) and body fat percentage also fell slightly more.\n\nTechnical detail: weight −1.34 kg (95% CI −2.62 to −0.07); BMI −0.99 kg/m²; percentage fat mass −0.42%; waist circumference −4.16 cm; nonlinear dose-response for weight and BMI.",
      source: "golzarand",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Overall, it isn't clear whether garcinia products help with weight loss. Some studies show a modest effect and others show none, so more research is needed. There's less research on its other uses.",
      source: "nccih",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Garcinia products may be unsafe, including products that combine it with other ingredients. Several cases of liver damage have been reported. Some were severe, though this appears to be uncommon.",
      source: "nccih",
    },
    {
      category: "TOXICITY",
      description:
        "A US network that studies liver injury from medicines found 22 cases caused by garcinia, alone or mixed with green tea or ashwagandha. The people were aged 17 to 54. Liver damage began 2 weeks to 7 months after starting it; in half of them, within about 7 weeks. Nearly all were hospitalized with jaundice (yellowing of the skin and eyes); one person died and one needed a liver transplant.\n\nTechnical detail: Drug-Induced Liver Injury Network, 2004–2018; 5 garcinia alone, 16 with green tea, 1 with ashwagandha; onset 13–223 days (median 51); 91% hospitalized; hepatocellular injury; HLA-B*35:01 more common (55%), suggesting an immune-mediated mechanism.",
      source: "dilin",
    },
    {
      category: "TOXICITY",
      description: "Doctors in Italy described four women who developed sudden, severe liver failure while taking garcinia extract for weight loss.",
      source: "crescioli",
    },
    {
      category: "TOXICITY",
      description:
        "A 21-year-old woman developed sudden liver failure after taking a garcinia weight-loss supplement for 4 weeks. She had belly pain, nausea, vomiting and loss of appetite. The doctors say stopping the supplement early can stop liver damage from getting worse. Tell your doctor about any supplements you take.",
      source: "yousaf",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "Other side effects include headache, nausea, diarrhea and other stomach and gut problems.",
      source: "nccih",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "In one trial, stomach and gut side effects were twice as common with HCA as with a placebo.",
      source: "onakpoya",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Most animal and human studies found garcinia supplements safe, but some people have had liver damage, serotonin toxicity (a dangerous buildup of serotonin) or mania.",
      source: "andueza",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Garcinia has been reported to interact with some medicines that affect the liver and some that affect serotonin, a brain chemical. It may affect other medicines too. Talk with your health care provider before using it if you take any medicine.",
      source: "nccih",
    },
    {
      category: "PREGNANCY",
      description: "Little is known about whether garcinia is safe during pregnancy.",
      source: "nccih",
    },
    {
      category: "BREASTFEEDING",
      description: "Little is known about whether garcinia is safe while breastfeeding.",
      source: "nccih",
    },
  ],
  symptoms: [
    {
      slug: "weight-loss",
      notes: "Trials are mixed: reviews found about 1 kg more weight loss than a placebo, but a 135-person trial found none. Cases of liver damage have been reported.",
    },
    {
      slug: "liver-safety-warnings",
      notes: "Linked to cases of serious liver damage, including one death and one liver transplant in a US study of 22 cases.",
    },
    { slug: "indigestion", notes: "Traditionally used for stomach complaints and to help digestion." },
    { slug: "diarrhea", notes: "Traditionally used for diarrhea." },
    { slug: "sibo-and-parasites", notes: "Traditionally used for intestinal worms; worked against worms in lab and animal studies." },
  ],
  preparations: [
    { slug: "culinary-preparation", notes: "The sour rind is used to flavor fish curry in southern India.", source: "anilkumar" },
    { slug: "tea-infusion", notes: "In folk medicine, the fruit has been made into a tea.", source: "nccih" },
  ],
});
