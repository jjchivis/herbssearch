import { run } from "./lib/populate-herb";

// Cowslip (Primula veris, also P. elatior), from the EMA Community herbal
// monographs on Primula root (EMA/HMPC/104095/2012) and Primula flower
// (EMA/HMPC/136582/2012), both dated 19 September 2012.

run({
  name: "Cowslip",
  profile: {
    family: "Primulaceae",
    genus: "Primula",
    species: "veris",
    nativeRange: "Europe and western Asia",
    partsUsed: "The root and rootstock, and the flowers",
  },
  sources: {
    emaRoot: {
      title: "Community herbal monograph on Primula veris L. and/or Primula elatior (L.) Hill, radix (EMA/HMPC/104095/2012)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      publicationDate: "2012-09-19",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-primula-veris-l-and-or-primula-elatior-l-hill-radix_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    emaFlower: {
      title: "Community herbal monograph on Primula veris L. and/or Primula elatior (L.) Hill, flos (EMA/HMPC/136582/2012)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      publicationDate: "2012-09-19",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-primula-veris-l-and-or-primula-elatior-l-hill-flos_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
  },
  synonyms: [
    { name: "Primula", type: "COMMON_NAME" },
    { name: "Primrose Root", type: "COMMON_NAME" },
    { name: "Oxlip", type: "COMMON_NAME" },
    { name: "Primula elatior", type: "SCIENTIFIC_SYNONYM" },
    { name: "Primulae Radix", type: "TRADITIONAL_NAME" },
    { name: "Primulae Flos", type: "TRADITIONAL_NAME" },
  ],
  traditions: [
    {
      slug: "european-folk-medicine",
      notes: "Cowslip root and flowers are traditional European remedies to loosen mucus in a cough with a cold.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Cowslip is a spring wildflower of European meadows, with clusters of nodding yellow flowers. Based on long-standing use, European regulators accept both its root and its flowers as traditional herbal medicines. They're used to help loosen mucus and make it easier to cough up when you have a cough with a cold.\n\nThis is based on long use, not on clinical trials.\n\nTechnical detail: traditional use as an expectorant; covers Primula veris and/or Primula elatior (oxlip); separate monographs for radix and flos.",
      source: "emaRoot",
    },
    {
      category: "TRADITIONAL",
      summary:
        "European guidance for the root, for adults and teenagers, is 0.2 to 0.5 g of cut root in 150 mL of boiling water as a tea, 3 times a day. Tinctures and extracts are also used. Most root preparations aren't recommended for children under 12, but a few liquid extracts and tinctures have doses for children from age 4. See a doctor if the cough lasts more than 1 week.",
      source: "emaRoot",
    },
    {
      category: "TRADITIONAL",
      summary:
        "European guidance for the flowers, for adults and teenagers, is 1 g of cut flowers in 150 mL of boiling water as a tea, 3 times a day. A liquid extract can be taken at 1 to 3 mL up to 3 times a day, but no more than 6 mL a day. Flower preparations aren't recommended for children under 12.",
      source: "emaFlower",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Use with caution if you have gastritis (an inflamed stomach lining) or a stomach ulcer. See a doctor if you get shortness of breath, a fever, or mucus that looks like pus.",
      source: "emaRoot",
    },
    {
      category: "ALLERGY",
      description:
        "Don't use cowslip if you're allergic to it or to other Primula plants, such as primroses.",
      source: "emaFlower",
    },
    {
      category: "PREGNANCY",
      description:
        "Its safety in pregnancy and breastfeeding hasn't been established, so it isn't recommended at these times.",
      source: "emaRoot",
    },
    {
      category: "DOSAGE",
      description:
        "Too much cowslip root may cause an upset stomach, vomiting or diarrhea. No other side effects or medicine interactions are known.",
      source: "emaRoot",
    },
  ],
  symptoms: [
    { slug: "cough", notes: "Accepted in Europe as a traditional remedy to loosen mucus in a cough with a cold." },
    { slug: "chest-congestion", notes: "Traditionally used to help loosen and cough up mucus." },
  ],
  preparations: [
    { slug: "tea-infusion", notes: "Root: 0.2 to 0.5 g in 150 mL of boiling water, 3 times a day.", source: "emaRoot" },
    { slug: "extract", notes: "Flower liquid extract: 1 to 3 mL up to 3 times a day, no more than 6 mL a day.", source: "emaFlower" },
    { slug: "tincture", notes: "Root tincture: 0.5 to 1 g, 3 times a day for adults.", source: "emaRoot" },
  ],
});
