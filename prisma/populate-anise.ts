import { run } from "./lib/populate-herb";

// Anise (Pimpinella anisum), from the European Medicines Agency's monographs
// on aniseed and anise oil (2013), a Cochrane review of herbal medicines for
// functional dyspepsia (Báez et al. 2023), and trials of anise for menopausal
// hot flashes (Nahidi et al. 2012), breast milk volume (Khalili et al. 2023)
// and depression in irritable bowel syndrome (Mosaffa-Jahromi et al. 2017).
// The Native American Ethnobotany Database groups anise with burnet saxifrage,
// so its records are left out.

run({
  name: "Anise",
  profile: {
    family: "Apiaceae",
    genus: "Pimpinella",
    species: "anisum",
    partsUsed: "The dried fruits (aniseed) and the oil distilled from them",
  },
  sources: {
    emaFruit: {
      title: "Community herbal monograph on Pimpinella anisum L., fructus (EMA/HMPC/321184/2012)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      publicationDate: "2013-11-12",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-pimpinella-anisum-l-fructus_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    emaOil: {
      title: "Community herbal monograph on Pimpinella anisum L., aetheroleum (EMA/HMPC/321185/2012)",
      organization: "European Medicines Agency, Committee on Herbal Medicinal Products (HMPC)",
      publicationDate: "2013-11-12",
      url: "https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-pimpinella-anisum-l-aetheroleum_en.pdf",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    cochrane: {
      title: "Non-Chinese herbal medicines for functional dyspepsia",
      author: "Báez G, Vargas C, Arancibia M, Papuzinski C, et al.",
      journal: "Cochrane Database of Systematic Reviews",
      publicationDate: "2023-06-15",
      doi: "10.1002/14651858.CD013323.pub2",
      pmid: "37323050",
      url: "https://doi.org/10.1002/14651858.CD013323.pub2",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    nahidi: {
      title: "The Study on the Effects of Pimpinella anisum on Relief and Recurrence of Menopausal Hot Flashes",
      author: "Nahidi F, Kariman N, Simbar M, Mojab F",
      journal: "Iranian Journal of Pharmaceutical Research",
      publicationDate: "2012-10-01",
      pmid: "24250540",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3813162/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    khalili: {
      title: "The effect of Pimpinella Anisum herbal tea on human milk volume and weight gain in the preterm infant: a randomized controlled clinical trial",
      author: "Khalili S, Amiri-Farahani L, Haghani S, Bordbar A, et al.",
      journal: "BMC Complementary Medicine and Therapies",
      publicationDate: "2023-01-21",
      doi: "10.1186/s12906-023-03848-6",
      pmid: "36681821",
      url: "https://doi.org/10.1186/s12906-023-03848-6",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    mosaffa: {
      title: "Effectiveness of Anise Oil for Treatment of Mild to Moderate Depression in Patients With Irritable Bowel Syndrome: A Randomized Active and Placebo-Controlled Clinical Trial",
      author: "Mosaffa-Jahromi M, Tamaddon AM, Afsharypuor S, Salehi A, et al.",
      journal: "Journal of Evidence-Based Complementary & Alternative Medicine",
      publicationDate: "2017-01-01",
      doi: "10.1177/2156587216628374",
      pmid: "26873392",
      url: "https://doi.org/10.1177/2156587216628374",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Aniseed", type: "COMMON_NAME" },
    { name: "Anise Seed", type: "COMMON_NAME" },
    { name: "Green Anise", type: "COMMON_NAME" },
    { name: "Anisi fructus", type: "TRADITIONAL_NAME" },
  ],
  constituents: [
    { name: "Anethole", slug: "anethole", type: "phenylpropanoid" },
    { name: "Estragole", slug: "estragole", type: "phenylpropanoid" },
  ],
  traditions: [
    {
      slug: "european-folk-medicine",
      notes: "Long used in Europe as a tea for wind, bloating and cramping in the gut, and to loosen phlegm in coughs with colds.",
    },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "European regulators recognize aniseed tea as a traditional herbal medicine for:\n- mild, cramping stomach and gut complaints, including bloating and wind\n- loosening phlegm in a cough with a cold\nThis is based only on long-standing use, not on clinical trials.",
      source: "emaFruit",
    },
    {
      category: "PRECLINICAL",
      summary:
        "A water extract of aniseed didn't damage genes in a standard bacterial test. Anethole, the main flavor compound, showed a weak ability to damage genes in lab tests, but is unlikely to do so in the body.\n\nTechnical detail: Ames test, Salmonella typhimurium TA98, TA100 and TA102, negative.",
      source: "emaFruit",
    },
    {
      category: "PRECLINICAL",
      summary:
        "Anise oil contains estragole. In mice, estragole and some of its breakdown products caused cancer, mainly liver tumors. At high concentrations in lab and animal studies, anethole acted like estrogen and reduced fertility. European regulators judge neither a concern for adults using anise oil short-term at normal doses.",
      source: "emaOil",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A Cochrane review of herbal medicines for ongoing indigestion with no clear cause (functional indigestion) found one trial of anise, with 107 people. Anise improved symptoms more than placebo, but the evidence was of low certainty.\n\nTechnical detail: SMD −2.30 (95% CI −2.79 to −1.80); 1 study, 107 participants; low-certainty evidence (GRADE).",
      source: "cochrane",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial, 72 women with menopausal hot flashes took anise capsules or potato starch capsules 3 times a day for 4 weeks. Hot flashes became less frequent and less severe in the anise group, with no change in the placebo group.\n\nTechnical detail: double-blind; 330 mg Pimpinella anisum per capsule; 4 weeks of treatment then 4 weeks of follow-up.",
      source: "nahidi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 7-day trial, mothers of babies born before 32 weeks, who pumped milk for their babies in intensive care, drank anise tea, a placebo tea or nothing. Mothers who drank anise tea pumped more milk on most days. The babies' weight didn't differ between groups.\n\nTechnical detail: randomized, three groups (intervention, placebo, control); milk volume higher than both placebo and control on days 3–7 (p < 0.05).",
      source: "khalili",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a 4-week trial, 120 people with irritable bowel syndrome (IBS) and mild to moderate depression took anise oil, a comparison product (Colpermin) or a placebo. Depression scores improved more with anise oil than with either comparison, and the benefit was still there 2 weeks later. The trial measured depression, not IBS symptoms.\n\nTechnical detail: randomized, double-blind; Beck Depression Inventory-II; outcomes at week 4 and follow-up at week 6.",
      source: "mosaffa",
    },
  ],
  safety: [
    {
      category: "ALLERGY",
      description:
        "Don't use it if you're allergic to anise, to anethole, or to related plants in the carrot family, such as caraway, celery, coriander, dill and fennel. Allergic reactions affecting the skin or breathing can occur.",
      source: "emaFruit",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "Aniseed tea isn't recommended for children under 12, because there isn't enough safety data.",
      source: "emaFruit",
    },
    {
      category: "CONTRAINDICATION",
      description:
        "Don't give anise oil to anyone under 18, because of a lack of data and because it contains estragole.",
      source: "emaOil",
    },
    {
      category: "PREGNANCY",
      description: "Medicinal anise isn't recommended in pregnancy, because its safety hasn't been established.",
      source: "emaFruit",
    },
    {
      category: "BREASTFEEDING",
      description:
        "European regulators don't recommend medicinal anise while breastfeeding, because its safety hasn't been established. This is despite a small trial in which anise tea increased the amount of milk mothers pumped.",
      source: "emaFruit",
    },
    {
      category: "TOXICITY",
      description:
        "Swallowing 1 to 5 mL of anise oil has been linked to nausea, vomiting, seizures and fluid in the lungs.",
      source: "emaOil",
    },
    {
      category: "DOSAGE",
      description:
        "For adults and children over 12, European regulators describe 1 to 3.5 g of crushed aniseed steeped in 150 mL of boiling water, 3 times a day. Don't use it for more than 2 weeks, and see a doctor if symptoms continue or get worse.",
      source: "emaFruit",
    },
    {
      category: "DOSAGE",
      description:
        "For adults, European regulators describe 50 to 200 microliters of anise oil, 3 times a day, for no more than 2 weeks.",
      source: "emaOil",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "The tea and the oil have different safety limits. The amount of estragole in aniseed tea is small, and isn't considered a concern for short-term use in adults and children over 12. The oil isn't for anyone under 18.",
      source: "emaFruit",
    },
  ],
  symptoms: [
    { slug: "bloating", notes: "European regulators recognize it as a traditional remedy for bloating and wind." },
    {
      slug: "indigestion",
      notes:
        "A traditional remedy for mild, cramping stomach complaints. In one trial in a Cochrane review, it eased ongoing indigestion; the evidence was of low certainty.",
    },
    { slug: "cough", notes: "European regulators recognize it as a traditional remedy to loosen phlegm in coughs with colds." },
    {
      slug: "menopause-symptoms",
      notes: "Anise capsules reduced how often and how badly hot flashes struck in a 4-week trial of 72 women.",
    },
    {
      slug: "breast-milk-supply",
      notes:
        "Anise tea increased pumped milk in a 7-day trial of mothers of premature babies. European regulators still don't recommend medicinal anise while breastfeeding, because its safety hasn't been established.",
    },
    {
      slug: "ibs",
      notes: "Anise oil improved depression in people with IBS in a 4-week trial. The trial didn't measure IBS symptoms.",
    },
  ],
  preparations: [
    {
      slug: "tea-infusion",
      notes: "Crushed aniseed steeped in boiling water is the traditional form described by European regulators.",
      source: "emaFruit",
    },
    { slug: "essential-oil", notes: "Anise oil is taken by mouth in small, measured doses; not for under-18s.", source: "emaOil" },
    { slug: "capsule", notes: "Powdered anise in capsules was used in a hot-flash trial.", source: "nahidi" },
    { slug: "culinary-preparation", notes: "Foods and drinks flavored with anise are an everyday source of estragole. Short-term medicinal use adds little by comparison.", source: "emaOil" },
  ],
});
