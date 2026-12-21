import { run } from "./lib/populate-herb";

// Barley (Hordeum vulgare), from the US FDA health claim for soluble fiber and
// heart disease (21 CFR 101.81), a meta-analysis of barley beta-glucan and
// cholesterol (Ho et al. 2016), two blood sugar trials (Kim et al. 2024;
// Matsuoka et al. 2023), a review of barley gluten (Hanak et al. 2024) and the
// NC State Extension Plant Toolbox.

run({
  name: "Barley",
  profile: {
    family: "Poaceae",
    genus: "Hordeum",
    species: "vulgare",
    nativeRange: "The Middle East, where it was domesticated",
    partsUsed: "The grain",
  },
  sources: {
    fda: {
      title: "21 CFR 101.81 Health claims: Soluble fiber from certain foods and risk of coronary heart disease (CHD)",
      organization: "US Food and Drug Administration (Code of Federal Regulations)",
      url: "https://www.law.cornell.edu/cfr/text/21/101.81",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    ho: {
      title: "A systematic review and meta-analysis of randomized controlled trials of the effect of barley β-glucan on LDL-C, non-HDL-C and apoB for cardiovascular disease risk reduction",
      author: "Ho HV, Sievenpiper JL, Zurbau A, Blanco Mejia S, et al.",
      journal: "European Journal of Clinical Nutrition",
      publicationDate: "2016-11-01",
      doi: "10.1038/ejcn.2016.89",
      pmid: "27273067",
      url: "https://doi.org/10.1038/ejcn.2016.89",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    kim: {
      title: "Effect of Barley on Postprandial Blood Glucose Response and Appetite in Healthy Individuals: A Randomized, Double-Blind, Placebo-Controlled Trial",
      author: "Kim IS, Park SY, Park MJ, Kim KJ, et al.",
      journal: "Nutrients",
      publicationDate: "2024-11-15",
      doi: "10.3390/nu16223899",
      pmid: "39599684",
      url: "https://doi.org/10.3390/nu16223899",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    matsuoka: {
      title: "Co-ingestion of traditional Japanese barley mixed rice (Mugi gohan) with yam paste in healthy Japanese adults decreases postprandial glucose and insulin secretion in a randomized crossover trial",
      author: "Matsuoka T, Yamaji A, Kurosawa C, Shinohara M, et al.",
      journal: "Asia Pacific Journal of Clinical Nutrition",
      publicationDate: "2023-01-01",
      doi: "10.6133/apjcn.202303_32(1).0007",
      pmid: "36997484",
      url: "https://doi.org/10.6133/apjcn.202303_32(1).0007",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    hanak: {
      title: "Barley's gluten challenge: A path to hordein-free food and malt",
      author: "Hanak T, Andrzejczak OA, Hebelstrup K, Brinch-Pedersen H",
      journal: "Plant Physiology and Biochemistry",
      publicationDate: "2024-11-01",
      doi: "10.1016/j.plaphy.2024.109174",
      pmid: "39362126",
      url: "https://doi.org/10.1016/j.plaphy.2024.109174",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Hordeum vulgare (Barley)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/hordeum-vulgare/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Pearl Barley", type: "COMMON_NAME" },
    { name: "Mugi", type: "REGIONAL_NAME", region: "Japan" },
  ],
  constituents: [{ name: "Beta-Glucans", slug: "beta-glucans", type: "polysaccharide" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Barley is an annual grass first domesticated in the Middle East. Its grain is used for flour and for malt, which is fermented to make beer. It's also grown as animal feed and as a cover crop.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In Japan, barley is traditionally cooked with rice (mugi gohan) and eaten with grated yam.",
      source: "matsuoka",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "The US FDA allows foods made from whole grain barley and certain barley products to carry a health claim: soluble fiber from barley, as part of a diet low in saturated fat and cholesterol, may reduce the risk of heart disease. The claim applies to 3 g or more of beta-glucan fiber a day from oats, barley or both.\n\nTechnical detail: qualifying foods must supply at least 0.75 g of beta-glucan soluble fiber per serving.",
      source: "fda",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 14 trials (615 people) found that barley beta-glucan, at about 6.5 g a day for about 4 weeks, lowered LDL ('bad') cholesterol and non-HDL cholesterol compared with control diets.\n\nTechnical detail: LDL-C fell by 0.25 mmol/L (about 10 mg/dL); apoB didn't change.",
      source: "ho",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 67 healthy Korean adults, barley fiber from a beta-glucan-rich barley slowed the rise in blood sugar after eating and reduced the insulin needed, compared with rice flour. People also felt less hungry and fuller.",
      source: "kim",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 14 healthy Japanese adults, barley mixed into rice lowered blood sugar 15 minutes after eating compared with white rice. Eaten together with yam paste, it lowered the overall rise in blood sugar and insulin.",
      source: "matsuoka",
    },
  ],
  safety: [
    {
      category: "CONTRAINDICATION",
      description:
        "Barley contains gluten proteins (hordeins), which cause reactions in people with celiac disease or gluten sensitivity. Researchers are breeding ultra-low-gluten barley that may be safe for them, but ordinary barley isn't.",
      source: "hanak",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "In the Korean blood sugar trial, barley fiber slightly raised glucagon and triglycerides after the meal.",
      source: "kim",
    },
  ],
  symptoms: [
    { slug: "high-cholesterol", notes: "Barley beta-glucan lowered LDL cholesterol in a review of 14 trials; the FDA allows a heart health claim." },
    { slug: "high-blood-sugar", notes: "Barley slowed the rise in blood sugar after meals in small trials." },
  ],
  preparations: [
    {
      slug: "culinary-preparation",
      notes: "Eaten as whole grain barley, pearl barley, barley flakes, grits or flour.",
      source: "fda",
    },
    {
      slug: "powder",
      notes: "Barley fiber powder was used in the Korean blood sugar trial.",
      source: "kim",
    },
  ],
});
