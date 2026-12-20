import { run } from "./lib/populate-herb";

// Ephedra / Ma Huang (Ephedra sinica), from the NCCIH fact sheet (updated
// November 2024), the FDA's 2004 final rule banning ephedrine-alkaloid
// supplements, a RAND meta-analysis for the US government (Shekelle et al.
// 2003), a review of FDA adverse-event reports (Haller & Benowitz 2000), a
// small study of ma huang capsules (White et al. 1997), a 2024 meta-analysis of
// ephedra medicines for weight loss (Cho et al.) and a 2023 review of Ephedrae
// herba (Zheng et al.). LiverTox couldn't be read (bot check), so it isn't cited.

run({
  name: "Ephedra",
  profile: {
    family: "Ephedraceae",
    genus: "Ephedra",
    species: "sinica",
    partsUsed: "The dried stems and branches",
  },
  sources: {
    nccih: {
      title: "Ephedra",
      organization: "National Center for Complementary and Integrative Health (NCCIH), NIH",
      url: "https://www.nccih.nih.gov/health/ephedra",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    fda2004: {
      title:
        "Final Rule Declaring Dietary Supplements Containing Ephedrine Alkaloids Adulterated Because They Present an Unreasonable Risk",
      organization: "US Food and Drug Administration, Federal Register 69(28):6788–6854",
      publicationDate: "2004-02-11",
      url: "https://www.federalregister.gov/documents/2004/02/11/04-2912/final-rule-declaring-dietary-supplements-containing-ephedrine-alkaloids-adulterated-because-they",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    shekelle: {
      title: "Efficacy and safety of ephedra and ephedrine for weight loss and athletic performance: a meta-analysis",
      author: "Shekelle PG, Hardy ML, Morton SC, Maglione M, Mojica WA, Suttorp MJ, Rhodes SL, Jungvig L, Gagné J",
      journal: "JAMA",
      publicationDate: "2003-03-26",
      doi: "10.1001/jama.289.12.1537",
      pmid: "12672771",
      url: "https://doi.org/10.1001/jama.289.12.1537",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    haller: {
      title: "Adverse cardiovascular and central nervous system events associated with dietary supplements containing ephedra alkaloids",
      author: "Haller CA, Benowitz NL",
      journal: "New England Journal of Medicine",
      publicationDate: "2000-12-21",
      doi: "10.1056/NEJM200012213432502",
      pmid: "11117974",
      url: "https://doi.org/10.1056/NEJM200012213432502",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    white: {
      title: "Pharmacokinetics and cardiovascular effects of ma-huang (Ephedra sinica) in normotensive adults",
      author: "White LM, Gardner SF, Gurley BJ, Marx MA, Wang PL, Estes M",
      journal: "Journal of Clinical Pharmacology",
      publicationDate: "1997-02-01",
      doi: "10.1002/j.1552-4604.1997.tb04769.x",
      pmid: "9055137",
      url: "https://pubmed.ncbi.nlm.nih.gov/9055137/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    cho: {
      title:
        "Efficacy and safety of ephedra-containing oral medications: a systematic review, meta-analysis, and exploratory dose-response analysis for weight reduction",
      author: "Cho H, Oh J, Chu H, Jin H, Leem J",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2024-10-30",
      doi: "10.3389/fphar.2024.1397247",
      pmid: "39539620",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11557485/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    zheng: {
      title: "Ephedrae herba: A comprehensive review of its traditional uses, phytochemistry, pharmacology, and toxicology",
      author: "Zheng Q, Mu X, Pan S, Luan R, Zhao P",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2023-05-10",
      doi: "10.1016/j.jep.2023.116153",
      pmid: "36641108",
      url: "https://doi.org/10.1016/j.jep.2023.116153",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Ma Huang", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Chinese Ephedra", type: "COMMON_NAME" },
    { name: "Ephedrae Herba", type: "TRADITIONAL_NAME" },
  ],
  constituents: [{ name: "Ephedrine alkaloids", slug: "ephedrine-alkaloids", type: "alkaloid" }],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "Known as ma huang. Used for colds, asthma and a blocked nose, often in formulas with other herbs.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Ephedra has a long history of medicinal use in China and India. It has been used for:\n- colds and fever\n- headaches\n- a blocked nose and coughing\n- wheezing",
      source: "nccih",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In China it's called ma huang, and it was first recorded in an ancient herbal classic, the Shennong Bencao Jing. It's one of the most common ingredients in traditional Chinese formulas. Today it's still used in China for colds, asthma and a blocked nose. The review says the daily amount shouldn't go above 10 grams of the dried herb.\n\nTechnical detail: Ephedrae herba is the dried stem of Ephedra sinica Stapf, E. intermedia and E. equisetina.",
      source: "zheng",
    },
    {
      category: "PRECLINICAL",
      summary:
        "About 281 natural compounds have been found in ephedra. The main active ones are alkaloids, mainly ephedrine and pseudoephedrine, which are stimulants. In lab and animal studies, ephedra and its compounds may increase urination, calm allergic reactions, reduce inflammation, affect blood pressure and act against viruses.\n\nTechnical detail: constituents include alkaloids, flavonoids, tannins, polysaccharides, volatile oils and organic acids; ephedrine hydrochloride and pseudoephedrine hydrochloride are the quality-control markers.",
      source: "zheng",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A large review for the US government looked at controlled trials of ephedra or its main compound, ephedrine, for weight loss. People lost about 0.9 kg (2 pounds) a month more than with a placebo. No trial lasted longer than 6 months, so there's no information on long-term weight loss.\nNo trials of ephedra for sports performance were found. Trials of ephedrine alone were too different from each other to combine.\n\nTechnical detail: pooled weight loss versus placebo per month: ephedrine 0.6 kg (5 trials), ephedrine plus caffeine 1.0 kg (12), ephedra 0.8 kg (1), ephedra plus caffeine-containing herbs 1.0 kg (4). 52 controlled trials and 65 case reports were included in the adverse-events analysis.",
      source: "shekelle",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Before the 2004 ban, research showed that supplements with ephedrine alkaloids (usually combined with caffeine) led to modest weight loss in the short term. The benefit was judged too small to outweigh the serious risks. Almost no new research in people has been done since the ban.",
      source: "nccih",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2024 review combined 16 trials of ephedra-containing medicines, mostly traditional formulas, for weight loss. Body mass index (BMI) fell by about 1.5 more than in the comparison groups, and higher doses were linked to more weight loss. Side effects were no more common than in the comparison groups. The authors said more research is needed because there were few studies and their results didn't always agree.\n\nTechnical detail: mean difference in BMI −1.5 kg/m² (95% CI −2.46 to −0.54); adverse effects RR 0.99 (0.80–1.21). The authors suggested risk is likely low if prescribed by traditional medicine physicians within an ephedrine limit of 150 mg a day and monitored.",
      source: "cho",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a small study, 12 healthy adults took 4 capsules of powdered ma huang twice in one day. Heart rate went up in 6 of them, while the effect on blood pressure varied. Four capsules held about 19 mg of ephedrine, close to a standard 20 mg ephedrine tablet, but the body absorbed it more slowly.\n\nTechnical detail: four capsules gave a mean of 19.4 mg ephedrine, 4.9 mg pseudoephedrine and 1.2 mg methylephedrine; half-life, volume of distribution and clearance were similar to an immediate-release ephedrine tablet.",
      source: "white",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Since 2004, dietary supplements that contain ephedrine alkaloids have been banned in the US. The FDA found they present an unreasonable risk of illness or injury.",
      source: "fda2004",
    },
    {
      category: "TOXICITY",
      description:
        "Even at fairly low doses and with short-term use, ephedra has been linked to serious problems that can be life-threatening or disabling:\n- high blood pressure\n- heart attack\n- stroke\n- seizures\n- psychosis (losing touch with reality)",
      source: "nccih",
    },
    {
      category: "TOXICITY",
      description:
        "Experts reviewed 140 reports of problems sent to the FDA about ephedra supplements. Nearly two-thirds were judged definitely, probably or possibly caused by the supplement. Of those, almost half involved the heart and blood vessels. High blood pressure was most common, followed by a racing or pounding heart, stroke and seizures. Ten people died and 13 were left permanently disabled.\n\nTechnical detail: reports submitted June 1997 to March 1999; 31% definitely or probably related, 31% possibly related; 47% cardiovascular, 18% central nervous system.",
      source: "haller",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Other reported side effects include anxiety, dizziness, dry mouth, headache, heartburn, trouble sleeping, irritability, nausea and personality changes.",
      source: "nccih",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In weight-loss trials, people taking ephedra or ephedrine with caffeine were 2 to 3.6 times as likely to have mental or mood symptoms, stomach and gut problems, or a pounding heart (palpitations). The trials couldn't show whether rarer, serious problems were caused by it.\n\nTechnical detail: odds ratios 2.2–3.6 for psychiatric, autonomic and gastrointestinal symptoms and heart palpitations, from 50 trials; data insufficient for events rarer than 1 in 1,000.",
      source: "shekelle",
    },
    {
      category: "ADVERSE_EFFECT",
      description: "Taking too much can cause a pounding heart, sweating, irritability and trouble sleeping.",
      source: "zheng",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "People with heart or blood vessel disease are thought to be at higher risk of serious harm. It isn't possible to tell who else is most at risk.",
      source: "nccih",
    },
    {
      category: "DRUG_INTERACTION",
      description: "Ephedra may add to the effects of other stimulants, such as caffeine. This is based on how it works rather than on studies.",
      source: "nccih",
    },
    {
      category: "PREGNANCY",
      description: "Ephedra is considered unsafe during pregnancy.",
      source: "nccih",
    },
    {
      category: "BREASTFEEDING",
      description: "Ephedra is considered unsafe while breastfeeding.",
      source: "nccih",
    },
    {
      category: "CONTRAINDICATION",
      description: "Ephedra is considered unsafe for children.",
      source: "nccih",
    },
  ],
  symptoms: [
    {
      slug: "weight-loss",
      notes:
        "Led to modest short-term weight loss in trials (about 0.9 kg a month more than a placebo), but the risks were judged to outweigh it. Supplements with it are banned in the US.",
    },
    { slug: "colds-and-congestion", notes: "Traditionally used in China and India for colds, fever and a blocked nose." },
    { slug: "asthma-and-wheezing", notes: "Traditionally used for wheezing and asthma." },
    { slug: "cough", notes: "Traditionally used for coughing." },
    { slug: "headache", notes: "Traditionally used for headaches." },
    { slug: "fever", notes: "Traditionally used for fever." },
  ],
});
