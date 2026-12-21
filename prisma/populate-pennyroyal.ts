import { run } from "./lib/populate-herb";

// Pennyroyal (Mentha pulegium), from Memorial Sloan Kettering Cancer Center's
// About Herbs, a review of the plant (Amtaghri et al. 2024), poisoning reports
// (Anderson et al. 1996; Bakerink et al. 1996), a review of herbal
// abortifacients (Feng et al. 2023), a study in pregnant rats (El-Gazar et al.
// 2022), the Royal Horticultural Society and the Burke Herbarium.

run({
  name: "Pennyroyal",
  profile: {
    family: "Lamiaceae",
    genus: "Mentha",
    species: "pulegium",
    nativeRange: "Europe, North Africa and the Middle East",
    partsUsed: "The leaves and essential oil",
  },
  sources: {
    mskcc: {
      title: "Pennyroyal",
      organization: "Memorial Sloan Kettering Cancer Center, About Herbs",
      publicationDate: "2025-05-23",
      url: "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/pennyroyal",
      sourceType: "government",
      tier: "TIER_1_GOVERNMENT",
    },
    amtaghri: {
      title: "Mentha Pulegium: A Plant with Several Medicinal Properties",
      author: "Amtaghri S, Slaoui M, Eddouks M",
      journal: "Endocrine, Metabolic & Immune Disorders - Drug Targets",
      publicationDate: "2024-01-01",
      doi: "10.2174/1871530323666230914103731",
      pmid: "37711001",
      url: "https://doi.org/10.2174/1871530323666230914103731",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    anderson: {
      title: "Pennyroyal toxicity: measurement of toxic metabolite levels in two cases and review of the literature",
      author: "Anderson IB, Mullen WH, Meeker JE, Khojasteh-Bakht SC, et al.",
      journal: "Annals of Internal Medicine",
      publicationDate: "1996-04-15",
      doi: "10.7326/0003-4819-124-8-199604150-00004",
      pmid: "8633832",
      url: "https://doi.org/10.7326/0003-4819-124-8-199604150-00004",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    bakerink: {
      title: "Multiple organ failure after ingestion of pennyroyal oil from herbal tea in two infants",
      author: "Bakerink JA, Gospe SM Jr, Dimand RJ, Eldridge MW",
      journal: "Pediatrics",
      publicationDate: "1996-11-01",
      pmid: "8909490",
      url: "https://pubmed.ncbi.nlm.nih.gov/8909490/",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    feng: {
      title: "Toxicities of herbal abortifacients",
      author: "Feng C, Fay KE, Burns MM",
      journal: "American Journal of Emergency Medicine",
      publicationDate: "2023-06-01",
      doi: "10.1016/j.ajem.2023.03.005",
      pmid: "36924751",
      url: "https://doi.org/10.1016/j.ajem.2023.03.005",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    elgazar: {
      title: "Mentha pulegium L. (Pennyroyal, Lamiaceae) Extracts Impose Abortion or Fetal-Mediated Toxicity in Pregnant Rats; Evidenced by the Modulation of Pregnancy Hormones, MiR-520, MiR-146a, TIMP-1 and MMP-9 Protein Expressions, Inflammatory State, Certain Related Signaling Pathways, and Metabolite Profiling via UPLC-ESI-TOF-MS",
      author: "El-Gazar AA, Emad AM, Ragab GM, Rasheed DM",
      journal: "Toxins",
      publicationDate: "2022-05-16",
      doi: "10.3390/toxins14050347",
      pmid: "35622593",
      url: "https://doi.org/10.3390/toxins14050347",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    rhs: {
      title: "Mentha pulegium (pennyroyal)",
      organization: "Royal Horticultural Society, Plant Profile",
      url: "https://www.rhs.org.uk/plants/59137/mentha-pulegium/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Mentha pulegium, Burke Herbarium Image Collection",
      author: "Knoke D, Giblin D",
      organization: "Burke Museum Herbarium, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Mentha%20pulegium",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "European Pennyroyal", type: "COMMON_NAME" },
    { name: "Mosquito Plant", type: "COMMON_NAME" },
  ],
  constituents: [{ name: "Pulegone", slug: "pulegone", type: "monoterpene" }],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Pennyroyal is a fragrant mint up to half a meter tall, native to Europe, North Africa and the Middle East. It flavors traditional Moroccan drinks, and its leaves repel insects. Moroccan folk medicine used it for many conditions, including colds, coughs, stomach problems, pain and fever.",
      source: "amtaghri",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Folk uses of pennyroyal included bringing on periods and causing abortion. There is no scientific evidence for these or its other traditional uses, such as for colds, headaches or premenstrual symptoms.",
      source: "mskcc",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Pennyroyal is a highly aromatic, creeping perennial with tiny lilac flowers in whorls in summer. Unlike most mints, it is not edible.",
      source: "rhs",
    },
    {
      category: "TRADITIONAL",
      summary: "Pennyroyal was introduced to North America from Europe and grows in moist, disturbed places in Washington state.",
      source: "burke",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In pregnant rats, pennyroyal extracts damaged the uterus and placenta, harmed the developing young and sometimes ended the pregnancy.",
      source: "elgazar",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Pennyroyal is an extremely toxic herb. At least 24 cases of poisoning have been reported, including liver and kidney failure, low blood sugar, bleeding problems, seizures and death. The oil isn't recommended for internal use.",
      source: "mskcc",
    },
    {
      category: "TOXICITY",
      description:
        "A report of four people who swallowed pennyroyal included one death. A review of 18 earlier cases found moderate to severe poisoning in people who took at least 10 mL of pennyroyal oil.\n\nTechnical detail: pulegone is converted in the liver to menthofuran, a toxic metabolite.",
      source: "anderson",
    },
    {
      category: "TOXICITY",
      description:
        "Two babies were given home-brewed mint tea that turned out to contain pennyroyal. One died of liver failure with brain swelling. The other had liver damage and severe seizures. Some mint teas used as home remedies for colic contain pennyroyal.",
      source: "bakerink",
    },
    {
      category: "PREGNANCY",
      description:
        "Pennyroyal can cause miscarriage and other toxic effects. It should not be used during pregnancy or breastfeeding.",
      source: "mskcc",
    },
    {
      category: "PREGNANCY",
      description:
        "Pennyroyal is one of the herbs used for self-managed abortion that carries a real risk of serious illness and death. Doctors are warned to watch for liver, heart, kidney and blood problems in people who have taken it.",
      source: "feng",
    },
    {
      category: "DRUG_INTERACTION",
      description:
        "A 76-year-old woman developed sudden liver failure, possibly because pennyroyal tea interacted with medicines processed by the same liver enzymes.\n\nTechnical detail: CYP450 enzymes, including CYP1A2, CYP2E1 and CYP2C19.",
      source: "mskcc",
    },
    {
      category: "TOXICITY",
      description: "Pennyroyal is harmful if eaten.",
      source: "rhs",
    },
  ],
  symptoms: [
    { slug: "poisonous-plants", notes: "Pennyroyal oil and tea have caused liver failure and death." },
    { slug: "liver-safety-warnings", notes: "Pulegone is converted in the liver to a toxic compound that causes liver damage." },
    { slug: "pregnancy-and-childbirth", notes: "Can cause miscarriage; don't use it while pregnant or breastfeeding." },
  ],
  preparations: [
    { slug: "essential-oil", notes: "The oil is highly toxic and isn't recommended for internal use.", source: "mskcc" },
  ],
});
