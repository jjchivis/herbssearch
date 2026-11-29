import { run } from "./lib/populate-herb";

// Guaçatonga (Casearia sylvestris), from a 2026 patent and literature review
// on wound healing and pain (Soutier et al.), a 2022 rodent study of
// gastric ulcers (de Oliveira et al.) and a 2023 rat pregnancy safety study
// (Nagaoka et al.).

run({
  name: "Guaçatonga",
  profile: {
    family: "Salicaceae",
    genus: "Casearia",
    species: "sylvestris",
    nativeRange: "Tropical and subtropical America, especially Brazil",
    partsUsed: "The leaves",
  },
  sources: {
    soutier2026: {
      title: "Mapping the Technological and Pharmacological Landscape of Casearia sylvestris: An Evidence-Based Prospection for Wound Healing and Pain Management",
      author: "Soutier LG, Silva YPS, Gurski CS, Carneiro J, Reolon JB, Pontarolo R, et al.",
      journal: "Chemistry & Biodiversity",
      publicationDate: "2026-05-01",
      doi: "10.1002/cbdv.71292",
      pmid: "42127251",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13170992/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    deoliveira2022: {
      title: "Gastroprotective and gastric healing effects of the aqueous extract of Casearia sylvestris in rodents: Ultrasound, histological and biochemical analyzes",
      author: "de Oliveira BMM, Serpa PZ, da Costa Zanatta ME, Aires BA, Steffler AM, Somensi LB, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2022-08-20",
      doi: "10.1016/j.jep.2022.115660",
      pmid: "35995277",
      url: "https://doi.org/10.1016/j.jep.2022.115660",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    nagaoka2023: {
      title: "Maternal-fetal safety evaluation of an aqueous extract of Casearia sylvestris leaves in rats",
      author: "Nagaoka LT, Jorge BC, Stein J, Manoel BM, Valente LC, de Toledo LL, et al.",
      journal: "Birth Defects Research",
      publicationDate: "2023-10-06",
      doi: "10.1002/bdr2.2257",
      pmid: "37800320",
      url: "https://doi.org/10.1002/bdr2.2257",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Guacatonga", type: "COMMON_NAME" },
    { name: "Erva-de-bugre", type: "TRADITIONAL_NAME", region: "Brazil" },
  ],
  constituents: [{ name: "Clerodane diterpenes", slug: "clerodane-diterpenes", type: "diterpenoid" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Guaçatonga is a small tree native to the Americas, also called erva-de-bugre in Brazil. Its leaves are widely used in South America for inflammation and stomach and gut problems. It's listed in Brazil's public health system (SUS) and is used for diarrhea, wounds, pain and ulcers.",
      source: "nagaoka2023",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In rats, a water extract of the leaves, prepared like the traditional tea, protected the stomach from ulcers caused by alcohol and by the painkiller piroxicam. It also helped existing ulcers heal.\n\nTechnical detail: 3–300 mg/kg; acetic-acid ulcer healing model; antisecretory activity in pylorus-ligated rats; GSH, SOD and GST measured.",
      source: "deoliveira2022",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A 2026 review of patents and studies found generally supportive but varied lab and animal evidence for guaçatonga in wound healing and pain. Products in development include sprays, films and treatments for mouth sores during cancer therapy. Its effects are mainly linked to clerodane diterpenes and flavonoids. There are no clinical trials.\n\nTechnical detail: 8 of 41 patent families and 7 of 51 articles included; oral mucositis formulations.",
      source: "soutier2026",
    },
  ],
  safety: [
    {
      category: "PREGNANCY",
      description:
        "Avoid during pregnancy. In pregnant rats, a guaçatonga leaf extract given during early pregnancy caused skeletal problems in the unborn pups, such as extra ribs and changes in the breastbone. The mothers showed no signs of poisoning.\n\nTechnical detail: 175, 350 or 700 mg/kg from gestational day 6 to 15; skeletal anomalies at 350 and 700 mg/kg; increased placental basal zone and female anogenital distance.",
      source: "nagaoka2023",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "There are no clinical studies, and its chemistry isn't standardized, so its safety in people hasn't been established.",
      source: "soutier2026",
    },
  ],
  symptoms: [
    { slug: "stomach-ulcers", notes: "Protected against and helped heal stomach ulcers in rats." },
    { slug: "wounds-and-burns", notes: "Traditionally used on wounds; studied for wound healing in animals." },
    { slug: "diarrhea", notes: "Used for diarrhea in Brazilian folk medicine." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "The leaves are made into a water extract or tea.", source: "deoliveira2022" },
  ],
});
