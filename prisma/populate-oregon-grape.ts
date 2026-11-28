import { run } from "./lib/populate-herb";

// Oregon Grape (Mahonia aquifolium, syn. Berberis aquifolium), from a 2018
// review of its skin trials (Janeczek et al.), a 2017 systematic review of
// topical botanicals for psoriasis (Farahnik et al.), a placebo-controlled
// psoriasis trial (Wiesenauer & Lüdtke 1996), a report of three psoriasis
// trials (Gulliver & Donsky 2005), an eczema trial (Donsky & Clarke 2007) and a
// lab study of its antimicrobial alkaloids (Slobodníková et al. 2004).
// The Native American Ethnobotany Database was unreachable when this page was
// written (DNS failure, 2026-11-28); add it when it's back.

run({
  name: "Oregon Grape",
  profile: {
    family: "Berberidaceae",
    genus: "Mahonia",
    species: "aquifolium",
    nativeRange: "Western North America",
    partsUsed: "The bark of the stem and root (in creams and ointments)",
  },
  sources: {
    janeczek2018: {
      title: "Review of the Efficacy and Safety of Topical Mahonia aquifolium for the Treatment of Psoriasis and Atopic Dermatitis",
      author: "Janeczek M, Moy L, Lake EP, Swan J",
      journal: "The Journal of Clinical and Aesthetic Dermatology",
      publicationDate: "2018-12-01",
      pmid: "30666279",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6334833/",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    farahnik2017: {
      title: "Topical Botanical Agents for the Treatment of Psoriasis: A Systematic Review",
      author: "Farahnik B, Sharma D, Alban J, Sivamani RK",
      journal: "American Journal of Clinical Dermatology",
      publicationDate: "2017-08-01",
      doi: "10.1007/s40257-017-0266-0",
      pmid: "28289986",
      url: "https://doi.org/10.1007/s40257-017-0266-0",
      sourceType: "systematic_review",
      tier: "TIER_2_SYSTEMATIC_REVIEW",
    },
    wiesenauer1996: {
      title: "Mahonia aquifolium in patients with psoriasis vulgaris – an intraindividual study",
      author: "Wiesenauer M, Lüdtke R",
      journal: "Phytomedicine",
      publicationDate: "1996-11-01",
      doi: "10.1016/S0944-7113(96)80058-4",
      pmid: "23195075",
      url: "https://doi.org/10.1016/S0944-7113(96)80058-4",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    gulliver2005: {
      title:
        "A report on three recent clinical trials using Mahonia aquifolium 10% topical cream and a review of the worldwide clinical experience with Mahonia aquifolium for the treatment of plaque psoriasis",
      author: "Gulliver WP, Donsky HJ",
      journal: "American Journal of Therapeutics",
      publicationDate: "2005-09-01",
      doi: "10.1097/01.mjt.0000174350.82270.da",
      pmid: "16148424",
      url: "https://doi.org/10.1097/01.mjt.0000174350.82270.da",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    donsky2007: {
      title: "Reliéva, a Mahonia aquifolium extract for the treatment of adult patients with atopic dermatitis",
      author: "Donsky H, Clarke D",
      journal: "American Journal of Therapeutics",
      publicationDate: "2007-09-01",
      doi: "10.1097/MJT.0b013e31814002c1",
      pmid: "17890932",
      url: "https://doi.org/10.1097/MJT.0b013e31814002c1",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
    slobodnikova2004: {
      title: "Antimicrobial activity of Mahonia aquifolium crude extract and its major isolated alkaloids",
      author: "Slobodníková L, Kost'álová D, Labudová D, Kotulová D, Kettmann V",
      journal: "Phytotherapy Research",
      publicationDate: "2004-08-01",
      doi: "10.1002/ptr.1517",
      pmid: "15476315",
      url: "https://doi.org/10.1002/ptr.1517",
      sourceType: "peer_reviewed",
      tier: "TIER_3_PEER_REVIEWED",
    },
  },
  synonyms: [
    { name: "Berberis aquifolium", type: "SCIENTIFIC_SYNONYM" },
    { name: "Mahonia", type: "COMMON_NAME" },
    { name: "Holly-leaved Barberry", type: "COMMON_NAME" },
    { name: "Mountain Grape", type: "COMMON_NAME" },
  ],
  constituents: [
    { name: "Berberine", slug: "berberine", type: "alkaloid" },
    { name: "Jatrorrhizine", slug: "jatrorrhizine", type: "alkaloid" },
  ],
  evidence: [
    {
      category: "TRADITIONAL",
      summary:
        "Oregon grape bark has traditionally been used for infections of the skin and of moist linings such as the mouth, applied directly to the affected spot.\n\nTechnical detail: traditional use for localized skin and mucosal infections.",
      source: "slobodnikova2004",
    },
    {
      category: "PRECLINICAL",
      summary:
        "In lab tests, a bark extract and its two main alkaloids, berberine and jatrorrhizine, slowed the growth of:\n- Acne bacteria and skin staph bacteria taken from people with severe acne\n- Candida yeast taken from women with repeated vaginal yeast infections\n\nTechnical detail: minimum inhibitory concentrations against 20 strains each of coagulase-negative staphylococci, Propionibacterium acnes and Candida sp.",
      source: "slobodnikova2004",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Oregon grape is native to the United States. A 2018 review found 8 trials of Oregon grape applied to the skin: 7 in psoriasis and 1 in eczema. Five of the 7 psoriasis trials, and the eczema trial, found a real improvement. Side effects were minimal. No trials have been done for other skin conditions.\n\nTechnical detail: risk of bias was unclear or low (Cochrane Risk of Bias Tool).",
      source: "janeczek2018",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In a trial with 82 people with psoriasis, each person put an Oregon grape bark ointment on one side of the body and a placebo ointment on the other, for about 4 weeks. Patients rated the Oregon grape side as better, but their doctors didn't see a clear difference.\n\nTechnical detail: randomized, placebo-controlled, within-person (left/right) design, run by 22 family physicians in Germany; significant difference for patient but not physician ratings on a three-level scale.",
      source: "wiesenauer1996",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "Three open trials tested a 10% Oregon grape cream for mild to moderate psoriasis:\n- In 39 people over 12 weeks, skin scores and quality of life improved within 4 weeks, and the benefit lasted a month after stopping.\n- In 32 people treating one side with the cream and the other with a standard prescription cream, 63% rated Oregon grape as good as or better than the standard cream.\n- In 33 people over 1 month, the Oregon grape side did as well as or better than a cream without the extract.\n\nIn open trials, people know what they're using, which can affect the results.\n\nTechnical detail: modified PASI and Dermatology Life Quality Index improved significantly after 4 weeks in study 1; the standard treatment in study 2 included calcipotriol (Dovonex) cream; 84% rated the Mahonia side good to excellent.",
      source: "gulliver2005",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "In an open trial with 42 adults with eczema, an Oregon grape cream used for 12 weeks improved eczema scores compared with the start. People also reported less itching. There was no comparison group.\n\nTechnical detail: Reliéva cream, a homeopathic product containing a proprietary Mahonia aquifolium extract (Psorberine); Eczema Area and Severity Index improved significantly from baseline (P < 0.05).",
      source: "donsky2007",
    },
    {
      category: "HUMAN_RESEARCH",
      summary:
        "A 2017 review of plant-based skin treatments for psoriasis found that Oregon grape was among the most studied and most effective. But overall the evidence is still limited in amount and quality.\n\nTechnical detail: 27 controlled and uncontrolled trials of topical botanicals; the others most studied were indigo naturalis, aloe vera and, to a lesser degree, capsaicin.",
      source: "farahnik2017",
    },
  ],
  safety: [
    {
      category: "ADVERSE_EFFECT",
      description:
        "In a psoriasis trial with 82 people, 4 had side effects from the ointment, including itching, burning and allergic skin reactions.",
      source: "wiesenauer1996",
    },
    {
      category: "ADVERSE_EFFECT",
      description:
        "Plant-based psoriasis treatments put on the skin, including Oregon grape, most often cause:\n- Skin irritation and redness\n- Itching\n- Burning or pain",
      source: "farahnik2017",
    },
  ],
  symptoms: [
    {
      slug: "eczema",
      notes: "An open 12-week trial of an Oregon grape cream improved eczema scores in 42 adults; there was no comparison group.",
    },
    {
      slug: "acne",
      notes: "Lab research only: its bark extract and alkaloids slowed acne bacteria taken from patients.",
    },
    {
      slug: "skin-irritation",
      notes: "Mostly studied as a cream for psoriasis, with several small trials reporting improvement.",
    },
  ],
});
