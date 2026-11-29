import { run } from "./lib/populate-herb";

// Dayak Onion (Eleutherine bulbosa), from a 2025 zebrafish toxicity and
// inflammation study (Ferreira et al.), a 2024 lab study of forest onion extract
// for metabolic syndrome (Permatasari et al.) and a 2025 rodent pre-eclampsia
// study (Asmalinda et al.).

run({
  name: "Dayak Onion",
  profile: {
    family: "Iridaceae",
    genus: "Eleutherine",
    species: "bulbosa",
    nativeRange: "Tropical America; now grown widely in Southeast Asia, especially Borneo",
    partsUsed: "The red bulb",
  },
  sources: {
    ferreira2025: {
      title: "Toxicity and Anti-inflammatory Effects of Eleutherine bulbosa (Miller) Urb, Ethanolic Extract, in Zebrafish (Danio rerio)",
      author: "Ferreira DP, Holanda FH, Borges SF, da S Ramos R, Shinkai VMT, de Souza GC, et al.",
      journal: "Anti-Inflammatory & Anti-Allergy Agents in Medicinal Chemistry",
      publicationDate: "2025-01-01",
      doi: "10.2174/0118715230352701241130053455",
      pmid: "39757604",
      url: "https://doi.org/10.2174/0118715230352701241130053455",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    permatasari2024: {
      title: "Novel Functional Food Properties of Forest Onion (Eleutherine bulbosa Merr.) Phytochemicals for Treating Metabolic Syndrome: New Insights from a Combined Computational and In Vitro Approach",
      author: "Permatasari HK, Abshori NF, Syahputra RA, Harahap U, Amalia N, Kumalawati DA, et al.",
      journal: "Nutrients",
      publicationDate: "2024-05-10",
      doi: "10.3390/nu16101441",
      pmid: "38794679",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11124081/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    asmalinda2025: {
      title: "The effect of giving 96% ethanol extract of dayak onion bulb on blood pressure reduction in a preclampsia mice model",
      author: "Asmalinda W, Irwanto I, Prasetyo B",
      journal: "Open Veterinary Journal",
      publicationDate: "2025-11-30",
      doi: "10.5455/OVJ.2025.v15.i11.36",
      pmid: "41630741",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12861426/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Forest Onion", type: "COMMON_NAME" },
    { name: "Bawang Dayak", type: "TRADITIONAL_NAME", region: "Indonesia (Borneo)" },
    { name: "Marupazinho", type: "TRADITIONAL_NAME", region: "Brazil" },
    { name: "Eleutherine americana", type: "SCIENTIFIC_SYNONYM" },
    { name: "Eleutherine palmifolia", type: "SCIENTIFIC_SYNONYM" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Dayak onion is a small plant of the iris family with a red, onion-like bulb and white flowers. It isn't a true onion. In Brazil, where it's called marupazinho, it's often used in traditional medicine for:\n- High blood pressure\n- Ulcers\n- Constipation\n- Gut infections",
      source: "ferreira2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, a forest onion extract blocked enzymes that digest fat, starch and sugar. In mouse fat cells, it also affected proteins involved in handling fats and sugar. The authors suggest it could be a functional food for metabolic syndrome, but it hasn't been tested in people.\n\nTechnical detail: inhibited pancreatic lipase, α-glucosidase and α-amylase; reduced MAPK8, PPARG, HMGCR, CPT-1 and GLP-1 expression in 3T3-L1 cells.",
      source: "permatasari2024",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In female rodents with a condition like pre-eclampsia (dangerously high blood pressure in pregnancy), a Dayak onion bulb extract lowered the top number of blood pressure (systolic). The effect on the bottom number (diastolic) was unclear. This is an animal study only.\n\nTechnical detail: 96% ethanol extract at 90, 100 and 125 mg/kg; 30 animals in five groups.",
      source: "asmalinda2025",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In zebrafish, a bulb extract reduced swelling caused by an irritant at very low doses.\n\nTechnical detail: hexane fraction of the ethanolic extract; carrageenan-induced abdominal edema inhibited by 66.2% and 62.4% at 2.5 mg/kg.",
      source: "ferreira2025",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "In zebrafish, a concentrated bulb extract was quite toxic at higher doses, although low doses appeared safe. There are no safety studies in people.\n\nTechnical detail: LD50 346.74 mg/kg for the hexane fraction of the ethanolic extract.",
      source: "ferreira2025",
    },
    {
      category: "PREGNANCY",
      description:
        "Although it has been studied for high blood pressure in pregnancy, that research was in animals only. Its safety in pregnant women is unknown.",
      source: "asmalinda2025",
    },
  ],
  symptoms: [
    { slug: "high-blood-pressure", notes: "Traditionally used for high blood pressure; lowered systolic pressure in pregnant rodents." },
    { slug: "constipation", notes: "Used for constipation in Brazilian folk medicine." },
    { slug: "stomach-ulcers", notes: "Used for ulcers in Brazilian folk medicine." },
  ],
});
