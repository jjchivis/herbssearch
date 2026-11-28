import { run } from "./lib/populate-herb";

// Notoginseng (Panax notoginseng), the Chinese medicine san qi, from a 2016
// review of its traditional uses, chemistry and pharmacology (Wang et al.), a
// 2024 review of its pharmacology and toxicology (Mancuso), the 2008 Cochrane
// review of sanchi for acute ischaemic stroke (Chen et al.) and a 2024
// meta-analysis of notoginseng saponin preparations in COPD (Zhou et al.).

run({
  name: "Notoginseng",
  profile: {
    family: "Araliaceae",
    genus: "Panax",
    species: "notoginseng",
    nativeRange: "Southwest China",
    partsUsed: "The root",
  },
  sources: {
    wang2016: {
      title:
        "Traditional uses, botany, phytochemistry, pharmacology and toxicology of Panax notoginseng (Burk.) F.H. Chen: A review",
      author: "Wang T, Guo R, Zhou G, Zhou X, Kou Z, Sui F, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2016-07-21",
      doi: "10.1016/j.jep.2016.05.005",
      pmid: "27154405",
      url: "https://doi.org/10.1016/j.jep.2016.05.005",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mancuso2024: {
      title: "Panax notoginseng: Pharmacological Aspects and Toxicological Issues",
      author: "Mancuso C",
      journal: "Nutrients",
      publicationDate: "2024-07-02",
      doi: "10.3390/nu16132120",
      pmid: "38999868",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11242943/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    cochrane2008: {
      title: "Sanchi for acute ischaemic stroke",
      author: "Chen X, Zhou M, Li Q, Yang J, Zhang Y, Zhang D, et al.",
      journal: "Cochrane Database of Systematic Reviews",
      publicationDate: "2008-10-08",
      doi: "10.1002/14651858.CD006305.pub2",
      pmid: "18843711",
      url: "https://doi.org/10.1002/14651858.CD006305.pub2",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    zhou2024: {
      title:
        "Clinical efficacy and safety of Panax notoginseng saponins in treating chronic obstructive pulmonary disease with blood hypercoagulability: A meta-analysis of randomized controlled trials",
      author: "Zhou R, Zhang J, Zhang W, Zhang X, Zhang H, Shi X, et al.",
      journal: "Phytomedicine",
      publicationDate: "2024-03-01",
      doi: "10.1016/j.phymed.2023.155244",
      pmid: "38216446",
      url: "https://doi.org/10.1016/j.phymed.2023.155244",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
  },
  synonyms: [
    { name: "San Qi", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Tian Qi", type: "TRADITIONAL_NAME", region: "China" },
    { name: "Sanchi", type: "COMMON_NAME" },
    { name: "Tienchi Ginseng", type: "COMMON_NAME" },
  ],
  traditions: [
    {
      slug: "traditional-chinese-medicine",
      notes: "A leading Chinese herb (san qi) for bleeding from injuries, bruising, pain and swelling, and for heart and circulation problems.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Notoginseng, known in China as san qi or tian qi, grows mainly in the southwest of the country. In traditional Chinese medicine the root is used for:\n- Bleeding inside or outside the body after an injury\n- Injuries and bruising\n- Pain and swelling\n- Heart and circulation problems\n\nTechnical detail: traditionally used for cardiovascular diseases, pain, inflammation, trauma, and internal and external bleeding due to injury.",
      source: "wang2016",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Notoginseng has long held a leading place in Chinese medicine. It's valued for boosting energy and stamina, sharpening the mind and helping the body cope with stress.\n\nTechnical detail: described as ergogenic, nootropic and antistress.",
      source: "mancuso2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "More than 200 natural compounds have been found in the plant, mainly saponins (the same family as ginseng's ginsenosides). In lab and animal studies, it has shown effects on the heart and blood vessels and the immune system. It has also been studied for reducing inflammation, slowing artery hardening, stopping bleeding, and acting against tumors.\n\nTechnical detail: constituents include saponins, flavonoids and cyclopeptides; reported activities include anti-inflammatory, anti-atherosclerotic, haemostatic and antitumour effects.",
      source: "wang2016",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Steaming the root changes its chemistry. In rats, a steamed extract slowed blood clotting and made bleeding last longer than the raw extract did. Its effect on clotting cells was similar to a dose of aspirin.\n\nTechnical detail: steamed extract 500 mg/kg orally inhibited platelet aggregation and prolonged bleeding time more than raw extract; platelet inhibition was not significantly different from 25 mg/kg acetylsalicylic acid.",
      source: "mancuso2024",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A Cochrane review found 8 trials with 660 people given sanchi soon after a stroke caused by a blood clot. Sanchi seemed to improve nerve and movement problems. In 2 trials, fewer people died or needed daily help after 28 days.\n\nBut 7 of the 8 trials were of poor quality, and most strokes were mild. So no firm conclusion could be drawn. Few side effects were reported.\n\nTechnical detail: randomized trials of sanchi vs placebo or no treatment within 30 days of acute ischaemic stroke. Death or dependency RR 0.63 (95% CI 0.45 to 0.88; 2 trials); neurological deficit improvement RR 0.29 (95% CI 0.18 to 0.47; 7 trials). Case fatality under 1%.",
      source: "cochrane2008",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2024 review pooled 20 trials with 1,831 people with COPD (a long-term lung disease) and thickened blood. Notoginseng saponin products, given alongside usual care, improved breathing tests, blood oxygen and signs of blood thickness.\n\nTechnical detail: improvements in FEV1% predicted, FEV1/FVC, fibrinogen, D-dimer, whole blood and plasma viscosity, PaO2 and PaCO2. Activated partial thromboplastin time and prothrombin time did not change significantly. Trials used Panax notoginseng saponin (PNS) preparations.",
      source: "zhou2024",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2024 review found that few studies in people have confirmed notoginseng's benefits. Most used it alongside standard treatment for heart and blood vessel disease.",
      source: "mancuso2024",
    },
  ],
  safety: [
    {
      category: "DRUG_INTERACTION",
      description:
        "Notoginseng can slow blood clotting. Some studies report important interactions with blood thinners, including:\n- Anticoagulants (such as warfarin)\n- Antiplatelet medicines (such as aspirin or clopidogrel)\n\nIn rats it raised the amount of aspirin in the blood. This hasn't been proven in people, but it may raise the risk of bleeding in people taking low-dose aspirin.\n\nTechnical detail: saponins increased the systemic bioavailability of acetylsalicylic acid in Sprague-Dawley rats by increasing its transport across cell membranes. Saponins are metabolized mainly by CYP3A4; reported effects on CYP2C9, CYP2C19, CYP2B6 and CYP2E1 were negligible.",
      source: "mancuso2024",
    },
    {
      category: "TOXICITY",
      description:
        "Its toxicity hasn't been well studied. In zebrafish larvae, extracts were toxic at higher doses, and a boiled extract caused growth problems. A 90-day rat study and other reports found almost no toxic effects. The review says more safety studies are needed before it can be properly tested in people.\n\nTechnical detail: LD50 in zebrafish larvae 73.8 µg/mL (raw) and 151 µg/mL (decocted); developmental abnormalities after 21 days with the decocted extract. Rat sub-chronic study: 0.75–7.5 g/kg/day powder for 90 days.",
      source: "mancuso2024",
    },
    {
      category: "PREGNANCY",
      description:
        "Its safety in pregnancy hasn't been established. Europe's food safety agency judged a mixed extract of notoginseng and astragalus safe at a low daily amount for adults, but excluded pregnant women.\n\nTechnical detail: EFSA (2020) considered the combined Panax notoginseng and Astragalus membranaceus extract safe at 0.5 mg/kg/day in adults, excluding pregnant women.",
      source: "mancuso2024",
    },
  ],
  symptoms: [
    {
      slug: "wounds-and-burns",
      notes: "Traditionally used in Chinese medicine to stop bleeding from injuries. Note that a steamed extract slowed clotting in rats.",
    },
    {
      slug: "sprains-and-bruises",
      notes: "A traditional Chinese remedy for injuries, bruising, pain and swelling.",
    },
    {
      slug: "poor-circulation",
      notes: "Used in China for heart and circulation problems; a Cochrane review of stroke trials found possible benefit but poor-quality evidence.",
    },
  ],
});
