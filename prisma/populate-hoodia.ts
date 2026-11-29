import { run } from "./lib/populate-herb";

// Hoodia (Hoodia gordonii), from a 2011 randomized controlled trial in
// overweight women (Blom et al.), a 2014 review of its physiological effects
// (Smith & Krygsman) and a 2016 paper on its traditional use and patenting
// (Amusan).

run({
  name: "Hoodia",
  profile: {
    family: "Apocynaceae",
    genus: "Hoodia",
    species: "gordonii",
    nativeRange: "The Kalahari and Namib deserts of southern Africa",
    partsUsed: "The fleshy stems",
  },
  sources: {
    blom2011: {
      title: "Effects of 15-d repeated consumption of Hoodia gordonii purified extract on safety, ad libitum energy intake, and body weight in healthy, overweight women: a randomized controlled trial",
      author: "Blom WA, Abrahamse SL, Bradford R, Duchateau GS, Theis W, Orsi A, et al.",
      journal: "The American Journal of Clinical Nutrition",
      publicationDate: "2011-11-01",
      doi: "10.3945/ajcn.111.020321",
      pmid: "21993434",
      url: "https://doi.org/10.3945/ajcn.111.020321",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    smith2014: {
      title: "Hoodia gordonii: to eat, or not to eat",
      author: "Smith C, Krygsman A",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2014-06-21",
      doi: "10.1016/j.jep.2014.06.033",
      pmid: "24955559",
      url: "https://doi.org/10.1016/j.jep.2014.06.033",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    amusan2016: {
      title: "Politics of biopiracy: an adventure into Hoodia/Xhoba patenting in Southern Africa",
      author: "Amusan L",
      journal: "African Journal of Traditional, Complementary, and Alternative Medicines",
      publicationDate: "2016-11-23",
      doi: "10.21010/ajtcam.v14i1.11",
      pmid: "28480387",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5411860/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Hoodia gordonii", type: "SCIENTIFIC_SYNONYM" },
    { name: "Xhoba", type: "TRADITIONAL_NAME", region: "Southern Africa (San)" },
    { name: "Bushman's Hat", type: "COMMON_NAME" },
    { name: "Kalahari Cactus", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "P57", slug: "p57", type: "pregnane glycoside" }],
  traditions: [
    {
      slug: "african-traditional-medicine",
      notes: "The San and Khoe peoples of southern Africa used hoodia as food, medicine and a source of water long before Europeans arrived.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Hoodia is a spiny, cactus-like succulent from the deserts of southern Africa (it isn't a true cactus). The San and Khoe peoples used it as food, medicine and a source of water. A South African research body patented it without their consent and sold the rights to a drug company, raising questions about fair sharing of the benefits.\n\nTechnical detail: patented by the South African Council for Scientific and Industrial Research (CSIR) and licensed to Phytopharm.",
      source: "amusan2016",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 15-day trial, 49 overweight women living in a clinic took a hoodia extract or a placebo in a yogurt drink twice a day. Hoodia didn't reduce how much they ate or their body weight compared with the placebo. It also caused more side effects.\n\nTechnical detail: purified extract (HgPE) 1,110 mg twice daily, 1 hour before breakfast and dinner; 25 hoodia vs 24 placebo; ad libitum intake from standardized menus.",
      source: "blom2011",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Hoodia became famous worldwide as an appetite suppressant, but peer-reviewed studies of its effects are sparse. Much of the positive information comes from patents and advertising. A 2014 review concluded that any loss of appetite and weight may be partly a result of its serious side effects at the high doses needed.\n\nTechnical detail: the pregnane glycoside P57, long assumed to cause appetite suppression, has been questioned; the review included new rodent data.",
      source: "smith2014",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In the 15-day trial, hoodia was less well tolerated than placebo. Women taking it had:\n- Nausea and vomiting\n- Unusual skin sensations\n- Rises in blood pressure, pulse and heart rate\n- Changes in liver-related blood tests (bilirubin and alkaline phosphatase)\n\nThere were no serious side effects.",
      source: "blom2011",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "A review found that hoodia extracts have a range of side effects, which question whether they're suitable to eat. It concluded that the weight loss seen may come partly from these side effects.",
      source: "smith2014",
    },
  ],
  preparations: [
    { slug: "extract", notes: "Sold as an extract for weight loss; a trial used 1,110 mg twice a day.", source: "blom2011" },
  ],
});
