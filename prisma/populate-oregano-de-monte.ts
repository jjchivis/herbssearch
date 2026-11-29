import { run } from "./lib/populate-herb";

// Oregano de Monte (Lippia origanoides), from a 2024 chemical study of the
// decoctions used by Quilombola women in Pará, Brazil (da Cruz Albino et al.),
// a 2025 review of Lippia alba and L. origanoides (Correia et al.), a 2025
// metabolomics study (Parolin Trindade et al.) and a 2024 diabetic rat study
// (Miranda et al.).

run({
  name: "Oregano de Monte",
  profile: {
    family: "Verbenaceae",
    genus: "Lippia",
    species: "origanoides",
    nativeRange: "Tropical America, including the Cerrado and Caatinga of Brazil",
    partsUsed: "The leaves and flowering tops; also their essential oil",
  },
  sources: {
    albino2024: {
      title: "Qualitative chemical characterization of salva-de-marajó (Lippia origanoides, Verbenaceae) preparations",
      author: "da Cruz Albino R, Toledo E Silva MV, Ferreira VP, Pierucci APTR, Bizzo HR, Gama PE, et al.",
      journal: "Fitoterapia",
      publicationDate: "2024-11-20",
      doi: "10.1016/j.fitote.2024.106302",
      pmid: "39577776",
      url: "https://doi.org/10.1016/j.fitote.2024.106302",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    correia2025: {
      title: "Phytochemical Diversity and Therapeutic Perspectives of Volatile and Nonvolatile Fractions of Lippia alba and Lippia origanoides: Current Advances and Research Gaps",
      author: "Correia VMS, da Silva AC, da Silva MGG, da Silva ÍLA, Caldas CP, Luna VDS, et al.",
      journal: "Chemistry & Biodiversity",
      publicationDate: "2025-12-10",
      doi: "10.1002/cbdv.202503149",
      pmid: "41370303",
      url: "https://doi.org/10.1002/cbdv.202503149",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    trindade2025: {
      title: "Sources of variation of the chemical composition of Lippia origanoides Kunth (Verbenaceae)",
      author: "Parolin Trindade G, Perez Pinheiro G, Silva AAR, Porcari AM, Sawaya ACHF",
      journal: "Natural Product Research",
      publicationDate: "2025-02-11",
      doi: "10.1080/14786419.2025.2463119",
      pmid: "39934998",
      url: "https://doi.org/10.1080/14786419.2025.2463119",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    miranda2024: {
      title: "Hypoglycemic and hypolipidemic effects of Lippia origanoides Kunth in diabetic rats",
      author: "Miranda VC, Pereira YLG, da Paz APS, de Souza KR, da Silva MCF, Muto NA, et al.",
      journal: "Food Science & Nutrition",
      publicationDate: "2024-05-13",
      doi: "10.1002/fsn3.4162",
      pmid: "39055210",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11266940/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Salva-de-marajó", type: "TRADITIONAL_NAME", region: "Brazil" },
    { name: "Mountain Oregano", type: "COMMON_NAME" },
    { name: "Orégano de Monte", type: "TRADITIONAL_NAME", region: "Latin America" },
  ],
  constituents: [
    { name: "Carvacrol", slug: "carvacrol", type: "monoterpene phenol" },
    { name: "Thymol", slug: "thymol", type: "monoterpene phenol" },
    { name: "Naringenin", slug: "naringenin", type: "flavonoid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Oregano de monte is an aromatic shrub of the verbena family, native to the Americas. It's widely used in Brazilian folk medicine. In Brazil it's called salva-de-marajó.",
      source: "trindade2025",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Quilombola women (descendants of escaped enslaved Africans) in Oriximiná, in Brazil's Pará State, use it for painful periods. They drink a decoction of the leaves and flowering tops, or sit in a bath over its steam.",
      source: "albino2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Its essential oil is rich in carvacrol and thymol, the same aromatic compounds that give oregano and thyme their scent. The tea contains flavonoids such as orientin and vitexin.\n\nTechnical detail: carvacrol up to 61.9%, thymol up to 17.0% and p-cymene up to 24.9% of the oil.",
      source: "albino2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab and animal studies, extracts and the essential oil have acted against germs and as antioxidants, and have shown calming and heart-related effects. Most research has looked at the essential oil. Far fewer studies have looked at the water and alcohol extracts that are closer to traditional use.\n\nTechnical detail: naringenin and eriodictyol are the main non-volatile markers; pinocembrin also reported.",
      source: "correia2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In diabetic rats, an oregano de monte extract lowered blood sugar, triglycerides and cholesterol, including LDL (\"bad\") cholesterol. It also protected the liver and kidneys.\n\nTechnical detail: hydroalcoholic extract 75, 150 and 250 mg/kg orally in alloxan-diabetic rats; glibenclamide as positive control.",
      source: "miranda2024",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "There are no studies of oregano de monte in people, so its safety, including in pregnancy, hasn't been established.",
      source: "correia2025",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Its chemistry varies from plant to plant and with the age of the leaves, so the strength of teas and oils can differ.",
      source: "trindade2025",
    },
  ],
  symptoms: [
    { slug: "menstrual-discomfort", notes: "Used by Quilombola women in Brazil as a tea and steam bath for painful periods." },
    { slug: "high-blood-sugar", notes: "Lowered blood sugar and blood fats in diabetic rats." },
  ],
  preparations: [
    { slug: "decoction", notes: "Leaves and flowering tops boiled and drunk, or used as a steam sitz bath.", source: "albino2024" },
    { slug: "essential-oil", notes: "The oil is rich in carvacrol and thymol.", source: "albino2024" },
  ],
});
