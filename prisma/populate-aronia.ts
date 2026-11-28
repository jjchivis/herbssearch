import { run } from "./lib/populate-herb";

// Aronia, or black chokeberry (Aronia melanocarpa), from a 2026 review of its
// compounds and uses (Chen et al.), two 2025–2026 meta-analyses of randomized
// trials (Frumuzachi et al., cardiometabolic outcomes; Lohrasbi et al., body
// weight and blood sugar) and a 2025 review of its antibacterial effects
// (Ghanbari et al.). The Native American Ethnobotany Database was unreachable
// when this page was written (DNS failure, 2026-11-28); add it when it's back.

run({
  name: "Aronia",
  profile: {
    family: "Rosaceae",
    genus: "Aronia",
    species: "melanocarpa",
    nativeRange: "Eastern North America",
    partsUsed: "The berries (as juice, powder or extract)",
  },
  sources: {
    chen2026: {
      title: "A Review of Aronia melanocarpa's Phytochemical Profile, Health Benefits, and Applications in Agri-Food Systems",
      author: "Chen J, Hu Z, Chen S, Yao Y, Wang X, Zou W, Shao X",
      journal: "Foods",
      publicationDate: "2026-05-07",
      doi: "10.3390/foods15101627",
      pmid: "42195831",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13206611/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    frumuzachi2025: {
      title:
        "Impact of a Chokeberry (Aronia melanocarpa (Michx.) Elliott) Supplementation on Cardiometabolic Outcomes: A Critical Systematic Review and Meta-Analysis of Randomized Controlled Trials",
      author: "Frumuzachi O, Mocan A, Rohn S, Gavrilaș L",
      journal: "Nutrients",
      publicationDate: "2025-04-28",
      doi: "10.3390/nu17091488",
      pmid: "40362797",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12073822/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    lohrasbi2026: {
      title:
        "The Effect of Aronia melanocarpa (Chokeberry) on Body Weight and Fasting Blood Sugar: A Systematic Review and Meta-Analysis of Randomised Controlled Trials",
      author: "Lohrasbi N, Elahikhah M, Gholizadeh M, Djafari F, Bahreini N, Sheikhhossein F, et al.",
      journal: "Endocrinology, Diabetes & Metabolism",
      publicationDate: "2026-01-01",
      doi: "10.1002/edm2.70139",
      pmid: "41317342",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12664649/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    ghanbari2025: {
      title: "A review of the anti-bacterial effects exerted by Aronia melanocarpa",
      author: "Ghanbari SA, Mousavi S, Bereswill S, Heimesaat MM",
      journal: "European Journal of Microbiology & Immunology",
      publicationDate: "2025-02-12",
      doi: "10.1556/1886.2024.00139",
      pmid: "39937206",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11925190/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Black Chokeberry", type: "COMMON_NAME" },
    { name: "Chokeberry", type: "COMMON_NAME" },
    { name: "Aronia Berry", type: "COMMON_NAME" },
    { name: "Photinia melanocarpa", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [
    { name: "Anthocyanins", slug: "anthocyanins", type: "flavonoid" },
    { name: "Proanthocyanidins", slug: "proanthocyanidins", type: "flavonoid" },
    { name: "Chlorogenic Acid", slug: "chlorogenic-acid", type: "phenolic acid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Black chokeberry is a shrub from eastern North America. It has long been valued as both a food and a medicinal plant.\n\nToday the berries are used in juices, sports drinks, natural food colorings and preservatives.\n\nTechnical detail: applications include sports nutrition products, natural antioxidant additives, natural pigments and food preservation.",
      source: "chen2026",
    },
    {
      category: "TRADITIONAL",
      summary:
        "The fresh berries taste very sour and drying in the mouth, which is likely why trials have used juice, powder or capsules instead.\n\nTechnical detail: none of the included trials used fresh chokeberry, likely because of its astringent, tart taste.",
      source: "frumuzachi2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "The berries are rich in polyphenols (antioxidant plant compounds), especially the dark pigments called anthocyanins. In lab and animal studies they've been tested for protecting the liver, nerves and blood vessels, reducing inflammation, and acting against tumors.\n\nThe review notes that studies in people are still limited.\n\nTechnical detail: main anthocyanin cyanidin-3-O-galactoside (19–1282 mg/100 g). Reported activities: antioxidant, anti-inflammatory, hepatoprotective, neuroprotective, cardiometabolic-regulating and antitumor, via Nrf2/KEAP1, NF-κB/MAPK and PI3K/Akt signaling and inhibition of ferroptosis.",
      source: "chen2026",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, compounds from aronia slowed the growth of several kinds of bacteria and stopped them forming sticky films (biofilms). In mice, aronia juice eased a gut infection.\n\nOne study in nursing home residents found fewer urinary tract infections among those given aronia juice. The authors say clinical trials are needed.\n\nTechnical detail: stronger against Gram-positive than Gram-negative bacteria; prophylactic juice alleviated Listeria monocytogenes enteritis in mice and reduced growth of caries-causing streptococci.",
      source: "ghanbari2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2025 review pooled 10 trials with 666 adults who took aronia juice, powder or extract for at least 2 weeks. Overall, it didn't improve weight, blood sugar, cholesterol or blood pressure.\n\nIn smaller subgroups, cholesterol fell in people whose cholesterol was already normal, and blood pressure fell with higher-anthocyanin products. In people aged 50 or under, fasting blood sugar rose slightly. The certainty of all these results was rated very low.\n\nTechnical detail: random-effects meta-analysis with trial sequential analysis and GRADE. Subgroups: total cholesterol and LDL-C fell when baseline total cholesterol was under 200 mg/dL; systolic BP fell with more than 50 mg/day anthocyanins. Doses ranged from 90 mg/day (capsules) to 300 mL/day (juice).",
      source: "frumuzachi2025",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2026 review of 7 trials found that aronia didn't lower fasting blood sugar, body weight, body mass index or waist size.\n\nTechnical detail: FBS WMD 0.05 mmol/L (95% CI −0.05 to 0.16); body weight WMD −0.66 kg (95% CI −2.54 to 1.22); no subgroup effects on weight or BMI. Most trials used 300 mL/day of chokeberry juice.",
      source: "lohrasbi2026",
    },
  ],
  safety: [
    {
      category: "DOSAGE",
      description:
        "Trials have used between 90 mg a day of extract in capsules and 300 mL (about 10 fl oz) a day of juice. There's no established dose.\n\nTechnical detail: supplementation lasted at least 2 weeks; forms were extracts, powders and juices with widely varying anthocyanin content.",
      source: "frumuzachi2025",
    },
  ],
  symptoms: [
    {
      slug: "high-cholesterol",
      notes: "Pooled trials found no overall effect on cholesterol; small subgroups suggested a possible drop. Evidence is very low certainty.",
    },
    {
      slug: "high-blood-pressure",
      notes: "No overall effect in pooled trials; blood pressure fell only with higher-anthocyanin products, in a subgroup analysis.",
    },
    {
      slug: "high-blood-sugar",
      notes: "Two reviews of trials found aronia didn't lower fasting blood sugar.",
    },
    {
      slug: "urinary-tract-infections",
      notes: "One study in nursing home residents found fewer infections with aronia juice; lab studies show antibacterial effects.",
    },
  ],
});
