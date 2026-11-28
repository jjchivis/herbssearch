import { run } from "./lib/populate-herb";

// Oak Bark (Quercus robur, also Q. petraea and Q. pubescens), from the EMA
// Community herbal monograph on Quercus cortex (EMA/HMPC/3203/2009, final
// 25 November 2010) and a 2020 randomized trial of an oak-wood extract
// (Robuvit) after hysterectomy (Ferianec et al.). Robuvit is made from the
// wood, not the bark; the page says so.

run({
  name: "Oak Bark",
  profile: {
    family: "Fagaceae",
    genus: "Quercus",
    species: "robur",
    nativeRange: "Europe and western Asia",
    partsUsed: "The dried bark of young branches",
  },
  sources: {
    ema: {
      title: "Community herbal monograph on Quercus robur L., Quercus petraea (Matt.) Liebl., Quercus pubescens Willd., cortex (EMA/HMPC/3203/2009)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      publicationDate: "2010-11-25",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-quercus-robur-l-quercus-petraea-matt-liebl-quercus-pubescens-willd-cortex_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    ferianec2020: {
      title: "The Oak-wood Extract Robuvit® Improves Recovery and Oxidative Stress after Hysterectomy: A Randomized, Double-blind, Placebo-controlled Pilot Study",
      author: "Ferianec V, Fülöp M, Ježovičová M, Radošinská J, Husseinová M, Feriancová M, et al.",
      journal: "Nutrients",
      publicationDate: "2020-03-27",
      doi: "10.3390/nu12040913",
      pmid: "32230721",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7230691/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "English Oak", type: "COMMON_NAME" },
    { name: "Pedunculate Oak", type: "COMMON_NAME" },
    { name: "Quercus Cortex", type: "TRADITIONAL_NAME" },
  ],
  constituents: [{ name: "Tannins", slug: "tannins", type: "polyphenol" }],
  traditions: [
    {
      slug: "european-folk-medicine",
      notes: "Oak bark is a long-established European remedy for mild diarrhea, sore mouth and gums, skin inflammation and itchy piles.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Based on long-standing use, European regulators accept oak bark as a traditional herbal medicine for:\n- Mild diarrhea (as a tea or capsules)\n- Minor inflammation of the mouth or skin (as a rinse, poultice or bath)\n- Itching and burning from piles (hemorrhoids), once a doctor has ruled out anything serious\n\nThis is based on long use, not on clinical trials.\n\nTechnical detail: traditional-use indications; preparations include comminuted bark as tea or decoction, powdered bark and a dry ethanolic extract.",
      source: "ema",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Typical adult doses in the European guidance:\n- Diarrhea: 3 g of cut bark in 250 mL of water, three times a day, for no more than 3 days\n- Mouth or skin: a decoction of 20 g per liter as a rinse, or 5 g per liter added to a 20-minute bath, for no more than 1 week",
      source: "ema",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Note: this study used an extract of oak wood, not bark. In a trial in women recovering from a hysterectomy, an oak-wood extract (Robuvit, 300 mg a day) for 4 weeks improved general and mental health scores and lowered oxidative stress compared with a placebo. By 8 weeks, both groups had improved equally.\n\nTechnical detail: randomized, double-blind, placebo-controlled pilot (ISRCTN 11457040); extract standardized to at least 40% ellagitannins; SF-36 questionnaire; MMP-9 activity also fell.",
      source: "ferianec2020",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Don't use oak bark baths on open wounds, large areas of damaged skin, or skin infections. Hot baths aren't advised if you have a fever or an infection, heart failure or high blood pressure.",
      source: "ema",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "Oak bark taken by mouth may slow the absorption of other medicines. Take it at least 1 hour before or after other medicines.",
      source: "ema",
    },
    {
      category: "PREGNANCY",
      description:
        "Its safety in pregnancy and breastfeeding hasn't been established, so it isn't recommended at these times. It isn't recommended for children and teenagers under 18 either, because of a lack of data.",
      source: "ema",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Allergic reactions have been reported. See a doctor if diarrhea keeps coming back or there's blood in the stool, or if you have rectal bleeding while using it for piles.",
      source: "ema",
    },
  ],
  symptoms: [
    {
      slug: "diarrhea",
      notes: "Accepted in Europe as a traditional remedy for mild diarrhea, for up to 3 days.",
    },
    {
      slug: "skin-irritation",
      notes: "Used in Europe as a traditional rinse, poultice or bath for minor skin and mouth inflammation.",
    },
  ],
});
