import { run } from "./lib/populate-herb";

// Sweet violet (Viola odorata), from a meta-analysis of insomnia trials
// (Huang et al. 2022), trials for asthma cough in children (Qasemzadeh et al.
// 2015), fever in children with cancer (Tafazoli et al. 2020), sleep after
// menopause (Karimi et al. 2024) and COVID-19 symptoms (Adel Mehraban et al.
// 2023), and the NC State Extension, Burke Herbarium and PlantNET plant
// profiles. No drug interaction was found in these sources, so none is
// stated.

run({
  name: "Sweet Violet",
  profile: {
    family: "Violaceae",
    genus: "Viola",
    species: "odorata",
    nativeRange: "Europe, North Africa and the Middle East",
    partsUsed: "The flowers and leaves",
  },
  sources: {
    huang: {
      title: "The Efficacy of V. odorata Extract in the Treatment of Insomnia: A Systematic Review and Meta-Analysis",
      author: "Huang S, Huang Q, Zhou Z, Zhang J, et al.",
      journal: "Frontiers in Neurology",
      publicationDate: "2022-06-06",
      doi: "10.3389/fneur.2022.730311",
      pmid: "35734476",
      url: "https://doi.org/10.3389/fneur.2022.730311",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    qasemzadeh: {
      title: "The Effect of Viola odorata Flower Syrup on the Cough of Children With Asthma: A Double-Blind, Randomized Controlled Trial",
      author: "Qasemzadeh MJ, Sharifi H, Hamedanian M, Gharehbeglou M, et al.",
      journal: "Journal of Evidence-Based Complementary & Alternative Medicine",
      publicationDate: "2015-10-01",
      doi: "10.1177/2156587215584862",
      pmid: "25954025",
      url: "https://doi.org/10.1177/2156587215584862",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    tafazoli: {
      title: "The Effect of Viola Odorata L. Oil for Fever in Children: A Randomized Triple-blinded Placebo-controlled Clinical Trial",
      author: "Tafazoli V, Shahriari M, Heydari M, Nikbakht HA, et al.",
      journal: "Current Drug Discovery Technologies",
      publicationDate: "2020-01-01",
      doi: "10.2174/1570163816666190620142256",
      pmid: "31250761",
      url: "https://doi.org/10.2174/1570163816666190620142256",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    karimi: {
      title: "Effects of Viola odorata syrup on sleep quality in menopausal women: a randomized, triple-blind, controlled trial",
      author: "Karimi FZ, Nazari N, Lotfi F, Mazloom SR, et al.",
      journal: "Sleep & Breathing",
      publicationDate: "2024-06-01",
      doi: "10.1007/s11325-023-02979-x",
      pmid: "38177831",
      url: "https://doi.org/10.1007/s11325-023-02979-x",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    adel: {
      title: "Efficacy and safety of add-on Viola odorata L. in the treatment of COVID-19: A randomized double-blind controlled trial",
      author: "Adel Mehraban MS, Shirzad M, Mohammad Taghizadeh Kashani L, Ahmadian-Attari MM, et al.",
      journal: "Journal of Ethnopharmacology",
      publicationDate: "2023-03-25",
      doi: "10.1016/j.jep.2022.116058",
      pmid: "36535329",
      url: "https://doi.org/10.1016/j.jep.2022.116058",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    ncsu: {
      title: "Viola odorata (Common Violet, Sweet Violet)",
      organization: "North Carolina Extension Gardener Plant Toolbox, NC State University",
      url: "https://plants.ces.ncsu.edu/plants/viola-odorata/",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    burke: {
      title: "Viola odorata",
      author: "Knoke D, Giblin D",
      organization: "Burke Herbarium Image Collection, University of Washington",
      url: "https://www.burkeherbarium.org/imagecollection/taxon.php?Taxon=Viola%20odorata",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    plantnet: {
      title: "Viola odorata, Flora of NSW",
      author: "James TA",
      organization: "PlantNET (NSW Flora Online), Royal Botanic Gardens and Domain Trust",
      url: "https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?page=nswfl&lvl=sp&name=Viola~odorata",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Common Violet", type: "COMMON_NAME" },
    { name: "Sweet Blue Violet", type: "COMMON_NAME" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Traditional Persian medicine recommends sweet violet for easing the symptoms of respiratory infections.",
      source: "adel",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Sweet violet's leaves and flowers can be eaten. Its fragrance is used in perfumes, candies and liqueurs, and its flowers are candied.",
      source: "ncsu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "Sweet violet is widely grown in gardens and has occasionally gone wild in Australia.",
      source: "plantnet",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In North America it was introduced from Europe. It grows in sheltered, disturbed places with somewhat moist soil, on both coasts.",
      source: "burke",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of 5 trials (224 patients) found that sweet violet extract improved overall sleep quality, sleep duration and insomnia scores compared with a placebo in people with long-term insomnia. It didn't help people fall asleep faster.",
      source: "huang",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 84 women past menopause in Iran, violet syrup twice a day for a month improved sleep quality compared with a placebo.",
      source: "karimi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 182 children aged 2 to 12 with intermittent asthma, violet flower syrup added to their usual inhaler cleared their cough faster than a placebo. It worked faster in younger children.",
      source: "qasemzadeh",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 41 children with cancer and fever, violet oil rubbed around the belly button lowered temperature within 30 minutes, and fewer children needed paracetamol than with a placebo.",
      source: "tafazoli",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 108 outpatients with COVID-19, violet syrup added to usual care eased cough, muscle aches, headache and diarrhea faster than a placebo over 7 days.",
      source: "adel",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "The authors of the fever trial reported violet oil applied to the skin was safe in children with cancer. Most trials were small and short, and the safety of taking it by mouth for long periods hasn't been well studied.",
      source: "tafazoli",
    },
    {
      category: "PREPARATION_SPECIFIC",
      description:
        "Its natural spreading habit can make it weedy in some situations.",
      source: "ncsu",
    },
  ],
  symptoms: [
    { slug: "occasional-sleeplessness", notes: "Violet extract and syrup improved sleep quality in small trials." },
    { slug: "cough", notes: "Violet syrup cleared asthma cough in children faster in one trial; a Persian remedy for respiratory infections." },
    { slug: "fever", notes: "Violet oil on the skin lowered fever in children with cancer in one small trial." },
    { slug: "colds-and-congestion", notes: "Traditional Persian medicine uses it for respiratory infection symptoms." },
  ],
  preparations: [
    {
      slug: "syrup",
      notes: "Violet flower syrup (5 mL twice a day in adults) was used in the sleep and cough trials.",
      source: "karimi",
    },
    {
      slug: "oil",
      notes: "Violet oil was rubbed on the skin around the belly button in the fever trial.",
      source: "tafazoli",
    },
    {
      slug: "culinary-preparation",
      notes: "Leaves and flowers are edible, and the flowers are candied.",
      source: "ncsu",
    },
  ],
});
