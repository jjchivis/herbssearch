import { run } from "./lib/populate-herb";

// Quince (Cydonia oblonga), from four Iranian trials of quince syrup or sauce
// (Zohalinezhad et al. 2015; Jafari-Dehkordi et al. 2017; Shakeri et al. 2018;
// Naeimi et al. 2019), a review of plants for reflux (Salehi et al. 2017) and
// the Oregon State and RHS plant profiles.

run({
  name: "Quince",
  profile: {
    family: "Rosaceae",
    genus: "Cydonia",
    species: "oblonga",
    nativeRange: "Iran and Turkestan (western Asia)",
    partsUsed: "The fruit, cooked or made into syrup or sauce (not the seeds)",
  },
  sources: {
    zohalinezhad: {
      title: "Effects of Quince syrup on clinical symptoms of children with symptomatic gastroesophageal reflux disease: A double-blind randomized controlled clinical trial",
      author: "Zohalinezhad ME, Imanieh MH, Samani SM, Mohagheghzadeh A, et al.",
      journal: "Complementary Therapies in Clinical Practice",
      publicationDate: "2015-11-01",
      doi: "10.1016/j.ctcp.2015.09.005",
      pmid: "26573454",
      url: "https://doi.org/10.1016/j.ctcp.2015.09.005",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    naeimi: {
      title: "Comparison of the efficacy of ranitidine and quince syrup on gastroesophageal reflux disease in children",
      author: "Naeimi M, Kianifar H, Memariani Z, Kamalinejad M, et al.",
      journal: "Complementary Therapies in Medicine",
      publicationDate: "2019-08-01",
      doi: "10.1016/j.ctim.2019.06.007",
      pmid: "31331564",
      url: "https://doi.org/10.1016/j.ctim.2019.06.007",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    shakeri: {
      title: "A comparative study of ranitidine and quince (Cydonia oblonga mill) sauce on gastroesophageal reflux disease (GERD) in pregnancy: a randomised, open-label, active-controlled clinical trial",
      author: "Shakeri A, Hashempur MH, Mojibian M, Aliasl F, et al.",
      journal: "Journal of Obstetrics and Gynaecology",
      publicationDate: "2018-10-01",
      doi: "10.1080/01443615.2018.1431210",
      pmid: "29553843",
      url: "https://doi.org/10.1080/01443615.2018.1431210",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    jafari: {
      title: "Comparison of quince with vitamin B6 for treatment of nausea and vomiting in pregnancy: a randomised clinical trial",
      author: "Jafari-Dehkordi E, Hashem-Dabaghian F, Aliasl F, Aliasl J, et al.",
      journal: "Journal of Obstetrics and Gynaecology",
      publicationDate: "2017-11-01",
      doi: "10.1080/01443615.2017.1322046",
      pmid: "28631509",
      url: "https://doi.org/10.1080/01443615.2017.1322046",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    salehi: {
      title: "Medicinal Plants for Management of Gastroesophageal Reflux Disease: A Review of Animal and Human Studies",
      author: "Salehi M, Karegar-Borzi H, Karimi M, Rahimi R",
      journal: "Journal of Alternative and Complementary Medicine",
      publicationDate: "2017-02-01",
      doi: "10.1089/acm.2016.0233",
      pmid: "27996295",
      url: "https://doi.org/10.1089/acm.2016.0233",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    osu: {
      title: "Cydonia oblonga",
      author: "Breen P",
      organization: "Landscape Plants, Department of Horticulture, Oregon State University",
      url: "https://landscapeplants.oregonstate.edu/plants/cydonia-oblonga",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
    rhs: {
      title: "Cydonia oblonga (F) (quince)",
      organization: "Royal Horticultural Society",
      url: "https://www.rhs.org.uk/plants/5160/cydonia-oblonga-f/details",
      sourceType: "secondary",
      tier: "TIER_5_SECONDARY",
    },
  },
  synonyms: [
    { name: "Common Quince", type: "COMMON_NAME" },
    { name: "Cydonia vulgaris", type: "SCIENTIFIC_SYNONYM" },
  ],
  constituents: [],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Quince is a small deciduous tree native to Iran and Turkestan. Its round or pear-shaped, fuzzy, golden-yellow fruit is used for flavoring and preserves.",
      source: "osu",
    },
    {
      category: "TRADITIONAL",
      summary:
        "In traditional medicine, quince is used as a stomach tonic, to boost appetite, and for nausea, vomiting and upper stomach pain. A thick quince fruit concentrate (quince sauce) is used for many digestive problems.",
      source: "shakeri",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 137 pregnant women with acid reflux (GERD), 4 weeks of quince sauce after meals eased symptoms about as well as the acid drug ranitidine. The study was open-label, so women knew which treatment they got.",
      source: "shakeri",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 80 children with reflux, quince syrup eased symptoms about as well as the acid drug omeprazole over 7 weeks, with no clear difference between them.",
      source: "zohalinezhad",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 96 children with suspected reflux, adding quince syrup to ranitidine reduced vomiting, refusal to eat, burping and belly pain more than ranitidine alone. Trouble swallowing and choking while eating didn't improve more.",
      source: "naeimi",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In 76 pregnant women with mild to moderate morning sickness, a tablespoon of quince syrup three times a day for a week reduced nausea and vomiting more than vitamin B6.",
      source: "jafari",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A review of plants for reflux found that quince markedly reduced reflux symptoms in human studies, comparable to omeprazole, and the benefit lasted after people stopped taking it.",
      source: "salehi",
    },
  ],
  safety: [
    {
      category: "TOXICITY",
      description:
        "Quince seeds contain toxins. Remove them if you plan to eat the fruit.",
      source: "rhs",
    },
    {
      category: "TOXICITY",
      description:
        "The RHS lists the fruit as ornamental and not to be eaten by pets.",
      source: "rhs",
    },
    {
      category: "PREGNANCY",
      description:
        "The morning sickness trial in pregnant women was small and short: 76 women took quince syrup for 1 week, with a check at 2 weeks.",
      source: "jafari",
    },
  ],
  symptoms: [
    { slug: "indigestion", notes: "Quince syrup and sauce eased acid reflux symptoms in children and pregnant women in small trials." },
    { slug: "occasional-nausea", notes: "Quince syrup reduced morning sickness more than vitamin B6 in one trial." },
    { slug: "pregnancy-and-childbirth", notes: "Tested for reflux and morning sickness in pregnancy in small trials." },
  ],
  preparations: [
    {
      slug: "syrup",
      notes: "Quince syrup was used in trials for reflux and morning sickness.",
      source: "jafari",
    },
    {
      slug: "culinary-preparation",
      notes: "The fruit is cooked into preserves and used for flavoring.",
      source: "osu",
    },
  ],
});
