import { run } from "./lib/populate-herb";

// Eriosema (Eriosema kraussianum), Zulu "uBangalala", from a 2007 commentary on
// African traditional medicines for erectile dysfunction (Ojewole; supplied by
// the user), a 2002 study isolating its pyrano-isoflavones and testing them on
// rabbit penile tissue (Drewes et al.), a 2006 rat study (Ojewole et al.), a
// 2012 rat pre-eclampsia model (Ramesar et al.) and a 2021 review of the genus
// (Ateba et al.). No human trials exist. No illustration yet.

run({
  name: "Eriosema",
  profile: {
    family: "Fabaceae",
    genus: "Eriosema",
    species: "kraussianum",
    nativeRange: "South Africa",
    partsUsed: "The root (rootstock)",
  },
  sources: {
    ojewole2007: {
      title: "African traditional medicines for erectile dysfunction: elusive dream or imminent reality?",
      author: "Ojewole JA",
      journal: "Cardiovascular Journal of Africa",
      publicationDate: "2007-07-01",
      pmid: "17940663",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4170225/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    drewes2002: {
      title: "Pyrano-isoflavones with erectile-dysfunction activity from Eriosema kraussianum",
      author: "Drewes SE, Horn MM, Munro OQ, Dhlamini JT, Meyer JJ, Rakuambo NC",
      journal: "Phytochemistry",
      publicationDate: "2002-04-01",
      doi: "10.1016/s0031-9422(02)00035-3",
      pmid: "11909631",
      url: "https://doi.org/10.1016/s0031-9422(02)00035-3",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ojewole2006: {
      title: "Vasodilatory and hypoglycaemic effects of two pyrano-isoflavone extractives from Eriosema kraussianum N. E. Br. [Fabaceae] rootstock in experimental rat models",
      author: "Ojewole JA, Drewes SE, Khan F",
      journal: "Phytochemistry",
      publicationDate: "2006-03-01",
      doi: "10.1016/j.phytochem.2005.11.019",
      pmid: "16434072",
      url: "https://doi.org/10.1016/j.phytochem.2005.11.019",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ramesar2012: {
      title: "The effect of Kraussianone-2 (Kr2), a natural pyrano-isoflavone from Eriosema kraussianum, in an L-NAME-induced pre-eclamptic rat model",
      author: "Ramesar SV, Drewes SE, Gathiram P, Moodley J, Mackraj I",
      journal: "Phytotherapy Research",
      publicationDate: "2012-09-01",
      doi: "10.1002/ptr.3697",
      pmid: "22308016",
      url: "https://doi.org/10.1002/ptr.3697",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ateba2021: {
      title: "The Genus Eriosema (Fabaceae): From the Ethnopharmacology to an Evidence-Based Phytotherapeutic Perspective?",
      author: "Ateba SB, Njamen D, Krenn L",
      journal: "Frontiers in Pharmacology",
      publicationDate: "2021-05-07",
      doi: "10.3389/fphar.2021.641225",
      pmid: "34025412",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8138667/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "uBangalala", type: "TRADITIONAL_NAME", region: "South Africa (Zulu)" },
    { name: "Eriosema kraussianum", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [{ name: "Kraussianones", slug: "kraussianones", type: "pyrano-isoflavone" }],
  traditions: [
    {
      slug: "african-traditional-medicine",
      notes: "Zulu people have used Eriosema roots (uBangalala) for centuries for impotence, taken as a hot milk infusion or boiled decoction.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Eriosema is a plant in the pea family from South Africa. For centuries, Zulu people have used the roots of Eriosema species to treat impotence (erectile dysfunction). Most of these species come under the Zulu umbrella name uBangalala.\n\nThe roots are taken as a hot milk infusion, or pounded and boiled, in small doses in the morning and at night. Traditional advice is to take it 2 to 4 hours before sex, with effects reported to last 4 to 6 hours.",
      source: "ojewole2007",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Eriosema is a genus of about 150 species found in tropical and subtropical regions of Africa, the Americas, Asia and Australia. At least 25 species are used in traditional medicine, and some are eaten as food.",
      source: "ateba2021",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Scientists isolated five compounds called pyrano-isoflavones from the root. In a lab test on rabbit penile tissue, the most active one had 75% of the activity of Viagra (sildenafil).\n\nTechnical detail: structures confirmed by spectral data and single-crystal X-ray analysis; these compounds are known as kraussianones.",
      source: "drewes2002",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats, two root compounds lowered blood sugar. In isolated rat blood vessels, they first briefly tightened and then relaxed the vessel walls for longer. Viagra, by contrast, only relaxed them and didn't lower blood sugar.\n\nTechnical detail: compounds K1 and K2 at 20–80 mg/kg orally caused dose-dependent hypoglycaemia; at 100–2000 µg/mL they produced biphasic contraction-then-relaxation of rat portal veins.",
      source: "ojewole2006",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In pregnant rats with a condition like pre-eclampsia (dangerously high blood pressure in pregnancy), one root compound reduced the rise in blood pressure and the number of pups that died. These are animal results only.\n\nTechnical detail: kraussianone-2 in L-NAME-treated Sprague-Dawley rats; lowered soluble fms-like tyrosine kinase-1 (sFlt-1) and soluble endoglin.",
      source: "ramesar2012",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Across the Eriosema genus, lab and animal studies report many effects, including on sexual function, estrogen-like activity, bone loss, blood fats, blood sugar, diarrhea and germs. Some traditional uses are supported by these studies, but many haven't been tested.",
      source: "ateba2021",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "There are no studies in people. How the body absorbs and handles Eriosema's compounds is unknown, and its safety, side effects and the conditions in which it shouldn't be used haven't been established.",
      source: "ojewole2007",
    },
  ],
  symptoms: [
    {
      slug: "sexual-health",
      notes: "A Zulu remedy for impotence; a root compound relaxed rabbit penile tissue in the lab, but it hasn't been tested in men.",
    },
  ],
});
