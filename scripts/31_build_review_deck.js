// Abstract review deck for "From Molecule to Patient".
//
// Structure follows the department's Sample Abstract Review Format: title,
// contents, abstract, objective, literature survey table, existing system,
// limitations, proposed system, requirements, data collection, system
// overview, references. Nothing else is taken from that sample.
//
// Figures are the committed ones in results/ and studies/ - no figure is
// drawn for the deck, so every picture in it is a result that regenerates.
//
//   npm install pptxgenjs && node build.js
//
const pptxgen = require("pptxgenjs");
const path = require("path");
const REPO = process.argv[2] || "C:/Opensource/Moltopa/molecule-to-patient";
const img = (p) => path.join(REPO, p);

const THEME = {
  name: "Mol2Pat Review",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "04252E", lt1: "FFFFFF",
    dk2: "025E73", lt2: "EAF2F4",
    accent1: "02A6A6", accent2: "F2A81D", accent3: "0B3C49",
    accent4: "C1292E", accent5: "5C7A89", accent6: "8FB8C4",
    hlink: "025E73", folHlink: "5C7A89",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";            // 13.3 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.author = "Yasaswini, Divya, Sravani, Siri";
pres.subject = "Abstract Review";
pres.title = "From Molecule to Patient";
const C = pres.SchemeColor;

const SHORT = "From Molecule to Patient: Uncertainty-Aware ML for Human Pharmacokinetics";

// ---------------------------------------------------------------- layouts
pres.defineSlideMaster({
  title: "TITLE_DARK",
  background: { color: THEME.colors.dk1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.7, y: 0.55, w: 11.9, h: 1.5,
        fontSize: 32, bold: true, color: C.background1, align: "center", valign: "middle" }, text: " " } },
    { placeholder: { options: { name: "body", type: "body", x: 0.7, y: 2.2, w: 11.9, h: 4.8,
        fontSize: 14, color: C.background1, align: "center" }, text: " " } },
  ],
});

pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.55, y: 0.3, w: 12.2, h: 0.8,
        fontSize: 30, bold: true, color: C.text2, align: "left", valign: "middle" }, text: " " } },
    { placeholder: { options: { name: "body", type: "body", x: 0.55, y: 1.25, w: 12.2, h: 5.55,
        fontSize: 15, color: C.text1, align: "left" }, text: " " } },
    { text: { text: SHORT, options: { x: 0.55, y: 6.95, w: 9.6, h: 0.35, fontSize: 9,
        color: THEME.colors.accent5, align: "left", isTextBox: true, margin: 0, valign: "middle" } } },
    { text: { text: "Batch A5", options: { x: 10.3, y: 6.95, w: 1.8, h: 0.35, fontSize: 9, bold: true,
        color: THEME.colors.accent5, align: "right", isTextBox: true, margin: 0, valign: "middle" } } },
    { placeholder: { options: { name: "slideNumber", type: "sldNum", x: 12.35, y: 6.95, w: 0.45, h: 0.35,
        fontSize: 10, bold: true, color: C.text2, align: "right", valign: "middle" } } },
  ],
});

pres.defineSlideMaster({
  title: "CLOSING_DARK",
  background: { color: THEME.colors.dk1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.55, y: 0.3, w: 12.2, h: 0.8,
        fontSize: 30, bold: true, color: THEME.colors.accent2, align: "left", valign: "middle" }, text: " " } },
    { placeholder: { options: { name: "body", type: "body", x: 0.55, y: 1.25, w: 12.2, h: 5.55,
        fontSize: 15, color: C.background1, align: "left" }, text: " " } },
    { text: { text: SHORT, options: { x: 0.55, y: 6.95, w: 9.6, h: 0.35, fontSize: 9,
        color: THEME.colors.accent6, align: "left", isTextBox: true, margin: 0, valign: "middle" } } },
    { text: { text: "Batch A5", options: { x: 10.3, y: 6.95, w: 1.8, h: 0.35, fontSize: 9, bold: true,
        color: THEME.colors.accent6, align: "right", isTextBox: true, margin: 0, valign: "middle" } } },
    { placeholder: { options: { name: "slideNumber", type: "sldNum", x: 12.35, y: 6.95, w: 0.45, h: 0.35,
        fontSize: 10, bold: true, color: THEME.colors.accent2, align: "right", valign: "middle" } } },
  ],
});

// ------------------------------------------------------------- helpers
// A numbered circle + heading + body, the deck's one repeated motif.
function iconRow(s, { n, head, body, x, y, w, fill }) {
  s.addShape(pres.ShapeType.ellipse, { x, y, w: 0.46, h: 0.46, fill: { color: fill || THEME.colors.accent1 },
    objectName: `dot-${n}` });
  s.addText(String(n), { x, y, w: 0.46, h: 0.46, fontSize: 15, bold: true, color: "FFFFFF",
    align: "center", valign: "middle", isTextBox: true, margin: 0 });
  s.addText(head, { x: x + 0.62, y: y - 0.02, w: w - 0.62, h: 0.32, fontSize: 15, bold: true,
    color: C.text2, isTextBox: true, margin: 0, valign: "middle" });
  s.addText(body, { x: x + 0.62, y: y + 0.29, w: w - 0.62, h: 0.62, fontSize: 12.5,
    color: C.text1, isTextBox: true, margin: 0 });
}

// A tinted card. No edge stripes anywhere in this deck.
function card(s, { x, y, w, h, fill, name }) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.06,
    fill: { color: fill || THEME.colors.lt2 }, line: { color: fill || THEME.colors.lt2, width: 0 },
    objectName: name });
}

function stat(s, { x, y, w, value, label, color }) {
  s.addText(value, { x, y, w, h: 0.78, fontSize: 40, bold: true, color: color || C.text2,
    align: "center", isTextBox: true, margin: 0, valign: "middle" });
  s.addText(label, { x, y: y + 0.76, w, h: 0.55, fontSize: 11, color: THEME.colors.accent5,
    align: "center", isTextBox: true, margin: 0 });
}

const TBL = {
  fontSize: 10, fontFace: "Calibri", border: { type: "solid", color: "D6E3E7", pt: 0.5 },
  color: THEME.colors.dk1, valign: "top",
};
const TH = { fill: { color: THEME.colors.dk2 }, color: "FFFFFF", bold: true, fontSize: 10 };

// =====================================================================
pres.addSection({ title: "Front" });

// --- 1. Title --------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Front" });
  s.addText("From Molecule to Patient", { placeholder: "title" });
  s.addText("Uncertainty-Aware Machine Learning for Predicting Human Pharmacokinetics", {
    x: 0.7, y: 1.85, w: 11.9, h: 0.5, fontSize: 17, italic: true,
    color: THEME.colors.accent2, align: "center", isTextBox: true });

  s.addText("PROJECT BATCH : A5   |   SECTION 1", { x: 0.7, y: 2.5, w: 11.9, h: 0.35,
    fontSize: 13, bold: true, color: THEME.colors.accent1, align: "center", isTextBox: true,
    charSpacing: 1 });

  card(s, { x: 1.35, y: 3.0, w: 5.1, h: 2.25, fill: "0B3C49", name: "members-card" });
  s.addText("PROJECT MEMBERS", { x: 1.35, y: 3.12, w: 5.1, h: 0.3, fontSize: 11, bold: true,
    color: THEME.colors.accent2, align: "center", isTextBox: true, charSpacing: 1 });
  s.addText([
    { text: "Yasaswini", options: { bold: true, breakLine: false } },
    { text: "   (Roll No. ________)", options: { color: "8FB8C4", breakLine: true } },
    { text: "Divya  (Bandi Sridurga Gnaneswari)", options: { bold: true, breakLine: false } },
    { text: "   (Roll No. ________)", options: { color: "8FB8C4", breakLine: true } },
    { text: "Sravani", options: { bold: true, breakLine: false } },
    { text: "   (Roll No. ________)", options: { color: "8FB8C4", breakLine: true } },
    { text: "Siri  (Maddu Sirivalli)", options: { bold: true, breakLine: false } },
    { text: "   (Roll No. ________)", options: { color: "8FB8C4" } },
  ], { x: 1.6, y: 3.5, w: 4.6, h: 1.6, fontSize: 12, color: "FFFFFF", isTextBox: true,
    paraSpaceAfter: 5 });

  card(s, { x: 6.85, y: 3.0, w: 5.1, h: 2.25, fill: "0B3C49", name: "guide-card" });
  s.addText("PROJECT GUIDE", { x: 6.85, y: 3.12, w: 5.1, h: 0.3, fontSize: 11, bold: true,
    color: THEME.colors.accent2, align: "center", isTextBox: true, charSpacing: 1 });
  s.addText([
    { text: "Ms. D. B. Santoshi\n", options: { bold: true, fontSize: 14 } },
    { text: "Assistant Professor\n", options: { fontSize: 12 } },
    { text: "Department of Computer Science and Engineering (AI & ML)", options: { fontSize: 11, color: "CFE3E8" } },
  ], { x: 7.1, y: 3.6, w: 4.6, h: 1.5, fontSize: 12, color: "FFFFFF", align: "center",
    isTextBox: true });

  s.addText([
    { text: "Department of Computer Science and Engineering (AI & ML)\n", options: { bold: true, fontSize: 12 } },
    { text: "[ COLLEGE NAME TO BE FILLED ]\n", options: { fontSize: 12, color: "F2A81D", bold: true } },
    { text: "Academic Batch : 2023 – 2027", options: { fontSize: 11, color: "8FB8C4" } },
  ], { x: 0.7, y: 5.45, w: 11.9, h: 1.3, align: "center", color: "FFFFFF", isTextBox: true });

  s.addNotes("Abstract review, batch A5. Four members, guide Ms. D. B. Santoshi. " +
    "Roll numbers and the college name still need filling in - they are not recorded anywhere in the project repository.");
}

// --- 2. Contents -----------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Front" });
  s.addText("Contents", { placeholder: "title" });

  const items = [
    ["01", "Abstract"], ["02", "Objective"], ["03", "Key terms in one line each"],
    ["04", "Literature survey"], ["05", "Existing system"], ["06", "Limitations of the existing system"],
    ["07", "Proposed system"], ["08", "Software and hardware requirements"], ["09", "Data collection"],
    ["10", "System overview"], ["11", "System modules"], ["12", "Methodology and algorithms"],
    ["13", "Results"], ["14", "Conclusion"], ["15", "Future work"], ["16", "References"],
  ];
  items.forEach(([num, label], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.55 + col * 6.2, y = 1.45 + row * 0.66;
    card(s, { x, y, w: 5.85, h: 0.54, name: `toc-${num}` });
    s.addText(num, { x: x + 0.14, y, w: 0.6, h: 0.54, fontSize: 15, bold: true,
      color: THEME.colors.accent1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(label, { x: x + 0.78, y, w: 4.9, h: 0.54, fontSize: 14, color: C.text1,
      valign: "middle", isTextBox: true, margin: 0 });
  });
  s.addNotes("Sixteen sections. Slide 3 is a glossary, added because the audience will not have pharmacology.");
}

pres.addSection({ title: "Abstract & Objective" });

// --- 3. Abstract -----------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Abstract & Objective" });
  s.addText("Abstract", { placeholder: "title" });

  s.addText(
    "Before a new drug is given to a person, someone has to decide the dose. That decision needs " +
    "to know how much of the drug will be in the blood and for how long — the concentration-time " +
    "curve. Machine learning can already predict the two numbers that set the shape of that curve " +
    "from the molecule's structure alone: clearance, how fast the body removes the drug, and volume " +
    "of distribution, how widely it spreads through the body.",
    { x: 0.55, y: 1.3, w: 12.2, h: 1.15, fontSize: 14, color: C.text1, isTextBox: true });

  card(s, { x: 0.55, y: 2.55, w: 12.2, h: 1.0, fill: "FDF0D6", name: "gap-card" });
  s.addText([
    { text: "The gap: ", options: { bold: true, color: "8A5A00" } },
    { text: "these predictions are reported as single numbers, and a single number cannot " +
      "support a dose decision. The typical prediction in this field is wrong by a factor of two " +
      "to five. What is missing is a band around the prediction that comes with a promise — and a " +
      "check that the promise is kept.", options: { color: "5C4200" } },
  ], { x: 0.8, y: 2.68, w: 11.7, h: 0.78, fontSize: 13.5, isTextBox: true });

  s.addText(
    "This project attaches a calibrated confidence band to the predicted exposure using split " +
    "conformal prediction, and then measures whether the band does what it claims. We attach it to " +
    "the quantity actually reported — total exposure (AUC) and peak concentration — rather than to " +
    "the two parameters, and we show this transfer is exact rather than approximate. We then test " +
    "the band on 183 drugs the model has never seen, chosen so their core chemical structures are " +
    "also unseen.",
    { x: 0.55, y: 3.7, w: 12.2, h: 1.2, fontSize: 14, color: C.text1, isTextBox: true });

  card(s, { x: 0.55, y: 5.0, w: 12.2, h: 1.05, fill: "E3F4EF", name: "result-card" });
  s.addText([
    { text: "Result: ", options: { bold: true, color: "05594A" } },
    { text: "at a 90% promise the band covers ", options: { color: "04352C" } },
    { text: "91.8%", options: { bold: true, color: "05594A" } },
    { text: " of held-out drugs. The promise is kept. The honest cost is width: the band spans " +
      "8.7-fold either side of the prediction, and we report that rather than hiding it.",
      options: { color: "04352C" } },
  ], { x: 0.8, y: 5.14, w: 11.7, h: 0.8, fontSize: 13.5, isTextBox: true });

  s.addText("The contribution is the calibration layer, not the predictor.", { x: 0.55, y: 6.2, w: 12.2,
    h: 0.35, fontSize: 13, italic: true, bold: true, color: THEME.colors.accent5, isTextBox: true });

  s.addNotes("Read the orange box and the green box aloud if short of time - they are the whole abstract. " +
    "91.8% against a 90% promise is the central result and it is a measurement, not a construction.");
}

// --- 4. Objective ----------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Abstract & Objective" });
  s.addText("Objective", { placeholder: "title" });

  s.addText("To predict a drug's human blood concentration-time curve from its molecular structure, " +
    "and to attach a confidence band whose coverage is stated in advance and then measured.",
    { x: 0.55, y: 1.28, w: 12.2, h: 0.6, fontSize: 15, bold: true, color: C.text2, isTextBox: true });

  const rows = [
    [1, "Predict the two parameters", "From the molecule's structure alone, predict clearance and volume of distribution. Target accuracy is the published ceiling, R\u00B2 around 0.5 — not higher, because the limit is biological."],
    [2, "Calibrate a band on the reported quantity", "Attach a split-conformal interval to total exposure and peak concentration, at a stated confidence level, using a calibration set the model never trained on."],
    [3, "Simulate the curve", "Carry the parameters and the band through a one-compartment pharmacokinetic model to produce a full curve with its band, plus a separate population-variability band."],
    [4, "Let an agent use the band", "A tool-calling agent reads the intervals and declines to rank two drugs whose intervals overlap — behaviour a single number cannot support."],
    [5, "Measure, do not assume", "Report empirical coverage against held-out human data at four confidence levels, with the interval width each level costs."],
  ];
  rows.forEach(([n, head, body], i) => {
    iconRow(s, { n, head, body, x: 0.55, y: 2.0 + i * 0.97, w: 12.2,
      fill: i === 4 ? THEME.colors.accent2 : THEME.colors.accent1 });
  });

  s.addNotes("Step 5 is the one that makes this a project rather than a re-implementation. " +
    "Steps 1 to 4 exist in the literature; measuring the band against held-out human data is what we add.");
}

// --- 5. Key terms ----------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Abstract & Objective" });
  s.addText("Key terms in one line each", { placeholder: "title" });
  s.addText("Every term this deck uses, in plain words. Nothing later depends on knowing more than this.",
    { x: 0.55, y: 1.22, w: 12.2, h: 0.32, fontSize: 12.5, italic: true,
      color: THEME.colors.accent5, isTextBox: true });

  const terms = [
    ["Clearance (CL)", "How fast the body removes the drug. Sets how quickly the curve falls."],
    ["Volume of distribution (VDss)", "How widely the drug spreads through the body. Sets the curve's starting height."],
    ["AUC", "Area under the concentration-time curve — total exposure. For an IV dose, AUC = Dose \u00F7 CL."],
    ["Cmax", "The peak concentration. For an IV bolus, Cmax = Dose \u00F7 VDss."],
    ["Fold error", "Predicted \u00F7 observed. \u201CWithin 2-fold\u201D means between half and double the true value."],
    ["Coverage", "Of all the drugs, the fraction whose true value landed inside its stated band. The thing we measure."],
    ["Conformal prediction", "A way of turning past errors into a band with a guaranteed coverage level, assuming no particular error distribution."],
    ["Calibration set", "Drugs held aside, never trained on, whose errors set the band's width. Touching it voids every coverage number."],
    ["Scaffold split", "Test drugs whose core chemical skeleton never appears in training. A harder, more honest test than a random split."],
    ["InChIKey", "A fixed-length fingerprint of a structure. The only safe way to check the same drug is not in two splits."],
    ["Marginal vs conditional", "Our promise holds across the whole population of drugs, not for any one named drug."],
    ["Applicability domain", "The chemical space where a model's predictions are supposed to be trustworthy."],
  ];
  terms.forEach(([t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.55 + col * 6.2, y = 1.68 + row * 0.85;
    card(s, { x, y, w: 5.85, h: 0.75, name: `term-${i}` });
    s.addText(t, { x: x + 0.16, y: y + 0.04, w: 5.55, h: 0.26, fontSize: 12, bold: true,
      color: C.text2, isTextBox: true, margin: 0 });
    s.addText(d, { x: x + 0.16, y: y + 0.29, w: 5.55, h: 0.42, fontSize: 10.5, color: C.text1,
      isTextBox: true, margin: 0 });
  });
  s.addNotes("Offer this slide to the panel rather than reading it. The two that matter for the result " +
    "are coverage and calibration set.");
}

pres.addSection({ title: "Literature Survey" });

// --- 6-7. Literature survey -------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Literature Survey" });
  s.addText("Literature survey", { placeholder: "title" });
  const head = ["S.No", "Title and authors", "Year and journal", "Dataset used", "Approach", "Outcome", "Limitations"];
  const w = [0.5, 2.5, 1.7, 1.6, 2.1, 2.0, 1.8];
  s.addTable([
    head.map((h) => ({ text: h, options: TH })),
    [{ text: "1." },
     { text: "\u201CMachine Learning and Hybrid Modeling Approaches for Predicting Human Pharmacokinetics\u201D\nY. Jia et al.  — our base paper" },
     { text: "2025\nJ. Med. Chem.\n68(7) 7737\u20137750" },
     { text: "Human IV data, 1,352 compounds (Lombardo 2018)" },
     { text: "Consensus ML for CL and VDss, then a physiologically based model to produce full profiles" },
     { text: "CL R\u00B2 0.48, VDss R\u00B2 0.60. Endpoints: 43% of AUC and 39% of Cmax within 2-fold" },
     { text: "No scaffold split — 88/12, leakage controlled only by removing identical descriptors. Shaded band is a model-choice envelope, with no coverage claim" }],
    [{ text: "2." },
     { text: "\u201CPrediction of human clearance with a directed message-passing neural network\u201D\nLi et al." },
     { text: "2024\n[ reference to be completed ]" },
     { text: "Human IV clearance" },
     { text: "Directed message-passing neural network (D-MPNN)" },
     { text: "Clearance R\u00B2 0.546 — the highest figure we found" },
     { text: "Accuracy only; no interval and no coverage measurement" }],
    [{ text: "3." },
     { text: "\u201CTrend Analysis of a Database of Intravenous Pharmacokinetic Parameters in Humans for 1352 Drug Compounds\u201D\nF. Lombardo, G. Berellini, R. S. Obach" },
     { text: "2018\nDrug Metab. Dispos.\n46(11) 1466\u20131477" },
     { text: "1,352 human IV drugs — the source of our data" },
     { text: "Curated compilation of measured human IV parameters, with trend analysis" },
     { text: "The standard reference dataset for this task; 1,283 compounds are redistributed publicly" },
     { text: "Population mean values only, so it describes the typical patient and not the spread between patients" }],
  ], { x: 0.55, y: 1.35, w: 12.2, colW: w, rowH: 0.3, ...TBL });
  s.addNotes("Row 2's reference is genuinely incomplete in our project and is marked as such rather than guessed. " +
    "Row 1 is the paper this project builds on.");
}

{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Literature Survey" });
  s.addText("Literature survey  (continued)", { placeholder: "title" });
  const head = ["S.No", "Title and authors", "Year and journal", "Dataset used", "Approach", "Outcome", "Limitations"];
  const w = [0.5, 2.5, 1.7, 1.6, 2.1, 2.0, 1.8];
  s.addTable([
    head.map((h) => ({ text: h, options: TH })),
    [{ text: "4." },
     { text: "\u201CAlgorithmic Learning in a Random World\u201D\nV. Vovk, A. Gammerman, G. Shafer" },
     { text: "2005\nSpringer (book)" },
     { text: "Method, not a dataset" },
     { text: "Introduces conformal prediction: turns held-out errors into intervals with finite-sample coverage, free of distributional assumptions" },
     { text: "The machinery this project applies. Coverage holds for any underlying model" },
     { text: "Requires exchangeability between calibration and test data — which a scaffold split deliberately breaks" }],
    [{ text: "5." },
     { text: "\u201CDistribution-Free Predictive Inference for Regression\u201D\nJ. Lei, M. G\u2019Sell, A. Rinaldo, R. J. Tibshirani, L. Wasserman" },
     { text: "2018\nJ. Am. Stat. Assoc.\n113(523) 1094\u20131111" },
     { text: "Method, not a dataset" },
     { text: "Split conformal prediction and its normalised variant, which widens the interval where the model is less certain" },
     { text: "Gives the exact finite-sample level we use and the per-compound width method" },
     { text: "Guarantee is marginal, not conditional — it holds across the population, never for one named compound" }],
    [{ text: "6." },
     { text: "Our reading of the gap across all of the above", options: { bold: true, color: THEME.colors.dk2 } },
     { text: "\u2014", options: { bold: true } },
     { text: "\u2014", options: { bold: true } },
     { text: "Accuracy is widely reported; bands are sometimes drawn; conformal prediction is well established in ML",
       options: { bold: true, color: THEME.colors.dk2 } },
     { text: "No work we found states a coverage level for a PK band and then measures whether it is achieved",
       options: { bold: true, color: THEME.colors.dk2 } },
     { text: "That measurement is what this project adds", options: { bold: true, color: THEME.colors.dk2 } }],
  ], { x: 0.55, y: 1.35, w: 12.2, colW: w, rowH: 0.3, ...TBL });
  s.addNotes("Row 6 is not a paper - it is the gap the first five rows leave, stated as a row so the panel can see how we got there.");
}

pres.addSection({ title: "System" });

// --- 8. Existing system ----------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "System" });
  s.addText("Existing system", { placeholder: "title" });
  s.addText("How human pharmacokinetics is predicted today, and where it stops.",
    { x: 0.55, y: 1.22, w: 12.2, h: 0.3, fontSize: 12.5, italic: true,
      color: THEME.colors.accent5, isTextBox: true });

  const steps = [
    ["Molecule", "SMILES string\nfor the structure", THEME.colors.accent5],
    ["Fingerprint", "Structure turned\ninto a feature vector", THEME.colors.accent5],
    ["ML model", "Predicts CL and\nVDss, R\u00B2 \u2248 0.5", THEME.colors.accent5],
    ["PK model", "Parameters carried\nthrough to a curve", THEME.colors.accent5],
    ["A single\ncurve", "Reported as one line,\nor a band with no\ncoverage claim", THEME.colors.accent4],
  ];
  steps.forEach(([t, d, col], i) => {
    const x = 0.55 + i * 2.5;
    card(s, { x, y: 1.75, w: 2.15, h: 1.5, fill: i === 4 ? "FBE3E4" : THEME.colors.lt2, name: `ex-${i}` });
    s.addText(t, { x: x + 0.1, y: 1.85, w: 1.95, h: 0.45, fontSize: 13, bold: true, color: col,
      align: "center", isTextBox: true, margin: 0 });
    s.addText(d, { x: x + 0.1, y: 2.32, w: 1.95, h: 0.85, fontSize: 10.5, color: C.text1,
      align: "center", isTextBox: true, margin: 0 });
    if (i < 4) s.addText("\u2192", { x: x + 2.18, y: 1.75, w: 0.3, h: 1.5, fontSize: 20, bold: true,
      color: THEME.colors.accent1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  });

  card(s, { x: 0.55, y: 3.5, w: 12.2, h: 1.25, fill: "FBE3E4", name: "stop-card" });
  s.addText([
    { text: "Where it stops.  ", options: { bold: true, color: "8A1F22" } },
    { text: "The pipeline ends at a number. A predicted AUC of 2,000 ng\u00B7h/mL is only actionable " +
      "alongside a statement of how wrong it might be — and in this field it might be wrong by two " +
      "to five fold. Some published work does draw a shaded region around the curve, but it shows how " +
      "much the prediction moves when a modelling choice is varied. It carries no probability and no " +
      "claim about how often the truth falls inside it.", options: { color: "5C1416" } },
  ], { x: 0.8, y: 3.63, w: 11.7, h: 1.0, fontSize: 13, isTextBox: true });

  s.addText("So the distinction this project draws is not between showing a band and not showing one. It is between:",
    { x: 0.55, y: 4.95, w: 12.2, h: 0.3, fontSize: 13, bold: true, color: C.text1, isTextBox: true });

  card(s, { x: 0.55, y: 5.35, w: 5.95, h: 1.15, fill: THEME.colors.lt2, name: "band-a" });
  s.addText([
    { text: "A band that depicts a modelling choice\n", options: { bold: true, color: THEME.colors.accent5 } },
    { text: "Shows sensitivity. Makes no promise. Cannot be checked, so it cannot be wrong.",
      options: { fontSize: 12 } },
  ], { x: 0.8, y: 5.48, w: 5.45, h: 0.9, fontSize: 13, color: C.text1, isTextBox: true });

  card(s, { x: 6.8, y: 5.35, w: 5.95, h: 1.15, fill: "E3F4EF", name: "band-b" });
  s.addText([
    { text: "A band that makes a falsifiable promise\n", options: { bold: true, color: "05594A" } },
    { text: "States a coverage level in advance, then measures it. Can be shown to have failed.",
      options: { fontSize: 12 } },
  ], { x: 7.05, y: 5.48, w: 5.45, h: 0.9, fontSize: 13, color: "04352C", isTextBox: true });

  s.addNotes("The honest version of our claim. We are NOT saying nobody shows uncertainty - they do. " +
    "We are saying nobody states a coverage level and then checks it. The second box is this project.");
}

// --- 9. Limitations of existing system --------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "System" });
  s.addText("Limitations of the existing system", { placeholder: "title" });

  const lims = [
    ["No coverage guarantee", "A band is drawn, but no statement says how often the truth should fall inside it, so there is nothing to check.", "C1292E"],
    ["Uncertainty attached to the wrong quantity", "Intervals, where given, sit on clearance and volume. The decision is made on exposure. Pushing two intervals through a simulator is not the same as calibrating the one being reported.", "C1292E"],
    ["Leakage control is weak", "Removing training compounds with identical descriptors still lets close analogues through. Two different molecules can differ in descriptors and be near-identical chemically.", "C1292E"],
    ["Easier split than prospective use", "An 88/12 split leaves test compounds sharing core structures with training. A new drug candidate is structurally new by definition.", "C1292E"],
    ["Population spread and model error are conflated", "Between-patient variability and how wrong the model is are different questions. Merged into one band, neither can be read.", "C1292E"],
    ["Applicability domain assumed, not tested", "Similarity to the training set is used to decide when to trust a prediction, without checking that similarity actually tracks error.", "F2A81D"],
  ];
  lims.forEach(([head, body, col], i) => {
    const y = 1.32 + i * 0.89;
    card(s, { x: 0.55, y, w: 12.2, h: 0.80, name: `lim-${i}` });
    s.addShape(pres.ShapeType.ellipse, { x: 0.72, y: y + 0.18, w: 0.46, h: 0.46,
      fill: { color: col }, objectName: `lim-dot-${i}` });
    s.addText(String(i + 1), { x: 0.72, y: y + 0.18, w: 0.46, h: 0.46, fontSize: 14, bold: true,
      color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(head, { x: 1.35, y: y + 0.07, w: 11.2, h: 0.3, fontSize: 13.5, bold: true,
      color: col === "F2A81D" ? "8A5A00" : "8A1F22", isTextBox: true, margin: 0, valign: "middle" });
    s.addText(body, { x: 1.35, y: y + 0.36, w: 11.2, h: 0.42, fontSize: 11.5, color: C.text1,
      isTextBox: true, margin: 0 });
  });

  s.addText("Item 6 is amber because we tested it and it is now a result of ours, not just a criticism — see slide 15.",
    { x: 0.55, y: 6.72, w: 9.6, h: 0.3, fontSize: 10, italic: true, color: "8A5A00",
      isTextBox: true, margin: 0 });

  s.addNotes("Item 2 is the one the whole project turns on. Items 3 and 4 are why our accuracy looks lower " +
    "than the published figures - we made the task harder on purpose.");
}

// --- 10. Proposed system ---------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "System" });
  s.addText("Proposed system", { placeholder: "title" });

  card(s, { x: 0.55, y: 1.3, w: 12.2, h: 0.95, fill: "E3F4EF", name: "prop-card" });
  s.addText([
    { text: "Attach the confidence band to the quantity being reported, not to the parameters behind it — " },
    { text: "and prove the transfer is exact rather than assuming it.", options: { bold: true } },
  ], { x: 0.8, y: 1.43, w: 11.7, h: 0.7, fontSize: 14.5, color: "04352C", isTextBox: true });

  s.addText("Why the transfer is exact, in one line of algebra", { x: 0.55, y: 2.45, w: 12.2, h: 0.32,
    fontSize: 14, bold: true, color: C.text2, isTextBox: true });

  card(s, { x: 0.55, y: 2.82, w: 12.2, h: 1.5, name: "math-card" });
  s.addText([
    { text: "AUC = Dose \u00F7 CL", options: { bold: true, fontSize: 15, color: THEME.colors.dk2 } },
    { text: "   so   ", options: { fontSize: 13 } },
    { text: "log AUC = log Dose \u2212 log CL", options: { bold: true, fontSize: 15, color: THEME.colors.dk2 } },
    { text: "\nThe dose is the same in the predicted and the observed quantity, so it cancels in a difference:",
      options: { fontSize: 12.5 } },
    { text: "\n| \u0394 log AUC |  =  | \u0394 log CL |", options: { bold: true, fontSize: 16, color: THEME.colors.accent2 } },
    { text: "   \u2014 exactly, not approximately.", options: { fontSize: 13, italic: true } },
  ], { x: 0.8, y: 2.91, w: 11.7, h: 1.38, color: C.text1, isTextBox: true });

  s.addText([
    { text: "What that buys.  ", options: { bold: true, color: THEME.colors.dk2 } },
    { text: "The error on exposure and the error on the parameter are the same number. So several " +
      "hundred clearance measurements calibrate the AUC band directly — no transfer step, and no " +
      "dependence on measured curves, which are desperately scarce. The same argument carries volume " +
      "of distribution to peak concentration.", options: { color: C.text1 } },
  ], { x: 0.55, y: 4.42, w: 12.2, h: 0.78, fontSize: 13, isTextBox: true });

  s.addText("Where the shortcut stops — stated, because it bounds what we claim", { x: 0.55, y: 5.2,
    w: 12.2, h: 0.3, fontSize: 13, bold: true, color: "8A5A00", isTextBox: true });
  card(s, { x: 0.55, y: 5.55, w: 12.2, h: 0.95, fill: "FDF0D6", name: "stop2" });
  s.addText("It holds only because AUC and bolus Cmax each depend on ONE parameter. It fails for the " +
    "concentration at any particular hour, for the AUC a real measured curve actually gives you, for " +
    "an infusion rather than a bolus, and for every two-compartment endpoint — all of which depend on " +
    "clearance AND volume together.",
    { x: 0.8, y: 5.68, w: 11.7, h: 0.75, fontSize: 12.5, color: "5C4200", isTextBox: true });

  s.addNotes("If one slide carries the project, it is this one. The amber box is what stops a reviewer " +
    "asking 'so why not do this for everything' - because it only works for these two endpoints.");
}

// --- 11. Requirements -------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "System" });
  s.addText("Software and hardware requirements", { placeholder: "title" });
  s.addText("Every version is pinned exactly in requirements.txt, because two of these packages conflict " +
    "if resolved freely.", { x: 0.55, y: 1.22, w: 12.2, h: 0.3, fontSize: 12.5, italic: true,
    color: THEME.colors.accent5, isTextBox: true });

  s.addText("Software", { x: 0.55, y: 1.62, w: 6.0, h: 0.32, fontSize: 15, bold: true,
    color: C.text2, isTextBox: true });
  s.addTable([
    [{ text: "Software requirement", options: TH }, { text: "Version", options: TH }, { text: "Used for", options: TH }],
    [{ text: "Python" }, { text: "3.12.0" }, { text: "Whole project" }],
    [{ text: "RDKit" }, { text: "2024.9.6" }, { text: "Structures, fingerprints, InChIKey" }],
    [{ text: "scikit-learn" }, { text: "1.5.2" }, { text: "Random forest (reported model)" }],
    [{ text: "Chemprop" }, { text: "2.2.0" }, { text: "D-MPNN ensemble (built, not adopted)" }],
    [{ text: "NumPy / pandas / SciPy" }, { text: "2.1.3 / 2.2.3 / 1.14.1" }, { text: "Numerics and data handling" }],
    [{ text: "MolVS" }, { text: "0.1.1" }, { text: "Salt stripping, tautomer canonicalisation" }],
    [{ text: "Matplotlib" }, { text: "3.9.2" }, { text: "Every figure in this deck" }],
    [{ text: "pytest" }, { text: "8.3.3" }, { text: "358 tests, green on every commit" }],
    [{ text: "anthropic" }, { text: "0.40.0" }, { text: "Tool-calling agent (Stage 3)" }],
  ], { x: 0.55, y: 1.98, w: 6.0, colW: [2.15, 1.55, 2.3], rowH: 0.26, ...TBL });

  s.addText("Hardware", { x: 6.85, y: 1.62, w: 5.9, h: 0.32, fontSize: 15, bold: true,
    color: C.text2, isTextBox: true });
  s.addTable([
    [{ text: "Hardware requirement", options: TH }, { text: "Used", options: TH }],
    [{ text: "Processor" }, { text: "Standard laptop CPU" }],
    [{ text: "RAM" }, { text: "8 GB" }],
    [{ text: "Disk" }, { text: "~2 GB for data, models and figures" }],
    [{ text: "GPU" }, { text: "Not required" }],
  ], { x: 6.85, y: 1.98, w: 5.9, colW: [2.9, 3.0], rowH: 0.26, ...TBL });

  card(s, { x: 6.85, y: 3.5, w: 5.9, h: 1.5, fill: "E3F4EF", name: "nogpu" });
  s.addText([
    { text: "No GPU needed — deliberately.\n", options: { bold: true, color: "05594A" } },
    { text: "The reported model is a random forest that fits in under a minute on a laptop. " +
      "The contribution is the calibration layer, so the predictor was kept cheap enough that " +
      "anyone on the team can re-run the whole pipeline.", options: { fontSize: 12 } },
  ], { x: 7.1, y: 3.63, w: 5.4, h: 1.25, fontSize: 13, color: "04352C", isTextBox: true });

  card(s, { x: 6.85, y: 5.25, w: 5.9, h: 1.25, fill: "FDF0D6", name: "conflict" });
  s.addText([
    { text: "Why the pins are exact.\n", options: { bold: true, color: "8A5A00" } },
    { text: "Chemprop 2.1.x and every PyTDC release cap NumPy below 2, which RDKit 2024.9.6 needs. " +
      "PyTDC therefore lives in a second requirements file and a separate environment.",
      options: { fontSize: 12 } },
  ], { x: 7.1, y: 5.38, w: 5.4, h: 1.0, fontSize: 13, color: "5C4200", isTextBox: true });

  s.addNotes("If asked why no deep learning on a GPU: we built the Chemprop ensemble and did not adopt it. " +
    "Slide on future work explains that decision.");
}

pres.addSection({ title: "Data & Method" });

// --- 12. Data collection ----------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Data & Method" });
  s.addText("Data collection", { placeholder: "title" });

  s.addText("Dataset description", { x: 0.55, y: 1.25, w: 6.0, h: 0.3, fontSize: 14, bold: true,
    color: C.text2, isTextBox: true });
  s.addText([
    { text: "a.  Type of dataset:          ", options: { bold: true } },
    { text: "Tabular — one row per drug, not images\n" },
    { text: "b.  Source:                          ", options: { bold: true } },
    { text: "Lombardo 2018 human IV compilation,\n                                              via the public PKSmart redistribution\n" },
    { text: "c.  Compounds available:   ", options: { bold: true } },
    { text: "1,283 redistributed (paper covers 1,352)\n" },
    { text: "d.  After curation:              ", options: { bold: true } },
    { text: "1,218 with both CL and VDss\n" },
    { text: "e.  Targets:                         ", options: { bold: true } },
    { text: "Clearance (L/h/kg) and volume of\n                                              distribution (L/kg), both on a log scale\n" },
    { text: "f.  Measured curves:          ", options: { bold: true } },
    { text: "3, curated by hand from published\n                                              intravenous studies" },
  ], { x: 0.55, y: 1.6, w: 6.1, h: 2.3, fontSize: 11.5, color: C.text1, isTextBox: true });

  s.addText("From raw download to frozen splits", { x: 0.55, y: 4.0, w: 6.0, h: 0.3, fontSize: 14,
    bold: true, color: C.text2, isTextBox: true });
  s.addTable([
    [{ text: "Stage", options: TH }, { text: "Count", options: TH }, { text: "What happened", options: TH }],
    [{ text: "Redistributed file" }, { text: "1,283" }, { text: "Starting point" }],
    [{ text: "Discarded: above 900 Da" }, { text: "\u221292" }, { text: "Base paper's small-molecule cutoff" }],
    [{ text: "Discarded: duplicate structures" }, { text: "\u2212212" }, { text: "Resolved by InChIKey, one source kept" }],
    [{ text: "Curated set" }, { text: "1,218", options: { bold: true } }, { text: "Both targets present" }],
    [{ text: "Train / Calibrate / Test" }, { text: "852 / 183 / 183", options: { bold: true } }, { text: "Scaffold split, frozen by seed and commit" }],
  ], { x: 0.55, y: 4.35, w: 6.1, colW: [2.4, 1.2, 2.5], rowH: 0.26, ...TBL });

  stat(s, { x: 6.95, y: 1.3, w: 1.85, value: "1,218", label: "drugs with both\nparameters" });
  stat(s, { x: 8.9, y: 1.3, w: 1.85, value: "183", label: "held-out test drugs,\nunseen scaffolds" });
  stat(s, { x: 10.85, y: 1.3, w: 1.85, value: "3", label: "measured human\ncurves", color: THEME.colors.accent2 });

  card(s, { x: 6.95, y: 2.75, w: 5.8, h: 1.75, fill: THEME.colors.lt2, name: "split-card" });
  s.addText([
    { text: "Three splits, and why there are three.\n", options: { bold: true, color: THEME.colors.dk2 } },
    { text: "Train fits the model. ", options: { fontSize: 12 } },
    { text: "Calibrate", options: { bold: true, fontSize: 12 } },
    { text: " is never trained on — its errors set the band's width, and touching it would void every " +
      "coverage number in the project. Test is only ever measured on. All three are checked to be " +
      "pairwise disjoint by InChIKey on every single test run.", options: { fontSize: 12 } },
  ], { x: 7.2, y: 2.88, w: 5.3, h: 1.5, color: C.text1, isTextBox: true });

  card(s, { x: 6.95, y: 4.65, w: 5.8, h: 2.0, fill: "FDF0D6", name: "curves-card" });
  s.addText([
    { text: "Why only 3 measured curves?\n", options: { bold: true, color: "8A5A00" } },
    { text: "Across two systematic screens we examined 21 compounds over 81 papers and obtained " +
      "zero further usable curves. Adult, single-dose intravenous studies with a readable " +
      "concentration plot are simply rare in the open-access literature. This is a finding about " +
      "the field, not a shortfall of effort — and it is exactly why the exactness argument on the " +
      "previous slide matters: our coverage numbers rest on several hundred parameter measurements, " +
      "not on these three curves.", options: { fontSize: 11.5 } },
  ], { x: 7.2, y: 4.78, w: 5.3, h: 1.75, color: "5C4200", isTextBox: true });

  s.addNotes("Expect the question 'only three curves?'. The amber box is the answer, and the key point " +
    "is that the headline coverage figures do not depend on them at all.");
}

// --- 13. System overview ----------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Data & Method" });
  s.addText("System overview", { placeholder: "title" });

  const stages = [
    ["STAGE 1", "Predict", "Structure \u2192 clearance and volume, with the forest's own disagreement as an uncertainty signal", THEME.colors.dk2],
    ["STAGE 2", "Calibrate & simulate", "Conformal band on the reported endpoint, then a one-compartment curve, plus a separate population band", THEME.colors.accent1],
    ["STAGE 3", "Agent", "Reads the intervals and declines to rank drugs whose bands overlap", THEME.colors.accent5],
    ["STAGE 4", "Evaluate", "Fold error, and \u2014 the point \u2014 empirical coverage against held-out human data", THEME.colors.accent2],
  ];
  stages.forEach(([tag, name, body, col], i) => {
    const x = 0.55 + i * 3.14;
    card(s, { x, y: 1.35, w: 2.85, h: 2.05, name: `stage-${i}` });
    s.addShape(pres.ShapeType.roundRect, { x, y: 1.35, w: 2.85, h: 0.42, rectRadius: 0.06,
      fill: { color: col }, line: { color: col, width: 0 }, objectName: `stage-tag-${i}` });
    s.addText(tag, { x, y: 1.35, w: 2.85, h: 0.42, fontSize: 10.5, bold: true, color: "FFFFFF",
      align: "center", valign: "middle", isTextBox: true, margin: 0, charSpacing: 1 });
    s.addText(name, { x: x + 0.12, y: 1.85, w: 2.6, h: 0.35, fontSize: 15, bold: true,
      color: C.text2, align: "center", isTextBox: true, margin: 0 });
    s.addText(body, { x: x + 0.12, y: 2.22, w: 2.6, h: 1.05, fontSize: 11, color: C.text1,
      align: "center", isTextBox: true, margin: 0 });
    if (i < 3) s.addText("\u2192", { x: x + 2.87, y: 1.35, w: 0.25, h: 2.05, fontSize: 18, bold: true,
      color: THEME.colors.accent1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  });

  s.addText("The data path, with the one rule that protects every number", { x: 0.55, y: 3.6, w: 12.2,
    h: 0.3, fontSize: 14, bold: true, color: C.text2, isTextBox: true });

  const flow = [
    ["Raw download", "Lombardo via PKSmart"],
    ["Standardise", "Salts, tautomers, InChIKey, 900 Da cutoff"],
    ["Scaffold split", "852 / 183 / 183, frozen"],
    ["Fit", "Train split ONLY"],
    ["Calibrate", "Calibration errors \u2192 band width"],
    ["Report", "Coverage measured on test"],
  ];
  flow.forEach(([t, d], i) => {
    const x = 0.55 + i * 2.08;
    card(s, { x, y: 3.98, w: 1.78, h: 1.0, fill: i === 3 ? "E3F4EF" : THEME.colors.lt2, name: `flow-${i}` });
    s.addText(t, { x: x + 0.07, y: 4.06, w: 1.64, h: 0.3, fontSize: 11.5, bold: true,
      color: C.text2, align: "center", isTextBox: true, margin: 0 });
    s.addText(d, { x: x + 0.07, y: 4.36, w: 1.64, h: 0.56, fontSize: 9.5, color: C.text1,
      align: "center", isTextBox: true, margin: 0 });
    if (i < 5) s.addText("\u203A", { x: x + 1.79, y: 3.98, w: 0.28, h: 1.0, fontSize: 20, bold: true,
      color: THEME.colors.accent5, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  });

  card(s, { x: 0.55, y: 5.2, w: 12.2, h: 1.3, fill: "FBE3E4", name: "invariant" });
  s.addText([
    { text: "The invariant the whole project rests on.  ", options: { bold: true, color: "8A1F22" } },
    { text: "The calibration split is never trained on and never even read during fitting. " +
      "Split conformal prediction has no guarantee otherwise — if any code path were ever to fit on " +
      "it, every coverage number in this deck would be void rather than merely wrong. It is enforced " +
      "by an automated test that runs on every commit, not by anyone remembering.",
      options: { color: "5C1416" } },
  ], { x: 0.8, y: 5.33, w: 11.7, h: 1.05, fontSize: 13, isTextBox: true });

  s.addNotes("Stage 4 is where the contribution lands. The red box is worth pausing on - it is the " +
    "difference between a measured guarantee and a decorative one.");
}

// --- 14. System modules -----------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Data & Method" });
  s.addText("System modules", { placeholder: "title" });
  s.addText("Nine modules, each owned by a named member, with frozen interfaces between them so the " +
    "four tracks can run in parallel.", { x: 0.55, y: 1.22, w: 12.2, h: 0.3, fontSize: 12.5,
    italic: true, color: THEME.colors.accent5, isTextBox: true });

  s.addTable([
    [{ text: "Module", options: TH }, { text: "What it does", options: TH },
     { text: "Stage", options: TH }, { text: "Owner", options: TH }, { text: "Lines", options: TH }],
    [{ text: "data.py", options: { bold: true } }, { text: "Loads the compilation, applies the unit conversion, holds the frozen splits" }, { text: "1" }, { text: "Yasaswini" }, { text: "423" }],
    [{ text: "standardize.py", options: { bold: true } }, { text: "Salt stripping, tautomer canonicalisation, InChIKey, weight cutoff, leakage control" }, { text: "1" }, { text: "Yasaswini" }, { text: "226" }],
    [{ text: "predict.py", options: { bold: true } }, { text: "Structure \u2192 clearance and volume. Random forest and Chemprop ensemble" }, { text: "1" }, { text: "Yasaswini" }, { text: "736" }],
    [{ text: "conformal.py", options: { bold: true } }, { text: "Split conformal at the endpoint, including per-compound widths" }, { text: "2" }, { text: "Divya" }, { text: "157" }],
    [{ text: "simulate.py", options: { bold: true } }, { text: "One-compartment IV model, virtual patient population" }, { text: "2" }, { text: "Sravani" }, { text: "183" }],
    [{ text: "agent.py", options: { bold: true } }, { text: "Tool-calling agent that abstains when intervals overlap" }, { text: "3" }, { text: "Divya" }, { text: "194" }],
    [{ text: "evaluate.py", options: { bold: true } }, { text: "Fold error, GMFE, within-fold, and coverage" }, { text: "4" }, { text: "Siri" }, { text: "139" }],
    [{ text: "profiles.py", options: { bold: true } }, { text: "Curated human curves and the domain trap checks" }, { text: "4" }, { text: "Siri" }, { text: "\u2014" }],
    [{ text: "pipeline.py", options: { bold: true } }, { text: "End-to-end integration across all four stages" }, { text: "all" }, { text: "Yasaswini" }, { text: "98" }],
  ], { x: 0.55, y: 1.62, w: 12.2, colW: [1.85, 6.0, 0.75, 1.9, 1.7], rowH: 0.3, ...TBL });

  card(s, { x: 0.55, y: 5.05, w: 6.0, h: 1.45, fill: THEME.colors.lt2, name: "contracts" });
  s.addText([
    { text: "Frozen interfaces.\n", options: { bold: true, color: THEME.colors.dk2 } },
    { text: "Function signatures and file formats between modules cannot change without both leads " +
      "agreeing. That is what makes four people working at once possible rather than merely hopeful.",
      options: { fontSize: 12 } },
  ], { x: 0.8, y: 5.18, w: 5.5, h: 1.2, fontSize: 13, color: C.text1, isTextBox: true });

  card(s, { x: 6.75, y: 5.05, w: 6.0, h: 1.45, fill: "E3F4EF", name: "tests-card" });
  s.addText([
    { text: "358 automated tests.\n", options: { bold: true, color: "05594A" } },
    { text: "Green on every commit. Four of them assert the splits are disjoint on the committed data, " +
      "so the project's central assumption is checked by a machine rather than trusted.",
      options: { fontSize: 12 } },
  ], { x: 7.0, y: 5.18, w: 5.5, h: 1.2, fontSize: 13, color: "04352C", isTextBox: true });

  s.addNotes("Line counts are real and come from the repository. Be ready to say that simulate.py is " +
    "still largely the original scaffold - Track D has not been started by its owner.");
}

// --- 15. Methodology --------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Data & Method" });
  s.addText("Methodology and algorithms", { placeholder: "title" });

  s.addText("1.  Predictor", { x: 0.55, y: 1.25, w: 6.0, h: 0.3, fontSize: 14, bold: true,
    color: C.text2, isTextBox: true });
  s.addText([
    { text: "Morgan fingerprint", options: { bold: true } },
    { text: " (radius 2, 2048 bits, chirality kept) \u2192 " },
    { text: "random forest", options: { bold: true } },
    { text: " of 500 trees, fitted per target on the training split only.\n" },
    { text: "Volume of distribution also takes physicochemical descriptors; clearance does not benefit " +
      "from them. That was measured, not assumed.\n" },
    { text: "Per-drug uncertainty = the standard deviation across the 500 trees.", options: { italic: true } },
  ], { x: 0.55, y: 1.58, w: 6.0, h: 1.3, fontSize: 12, color: C.text1, isTextBox: true });

  s.addText("2.  Split conformal calibration", { x: 0.55, y: 2.95, w: 6.0, h: 0.3, fontSize: 14,
    bold: true, color: C.text2, isTextBox: true });
  card(s, { x: 0.55, y: 3.28, w: 6.0, h: 1.62, name: "conf-card" });
  s.addText([
    { text: "Take the absolute errors on the calibration split. The band's half-width is the quantile\n",
      options: { fontSize: 11.5 } },
    { text: "\u2308 (n+1)(1\u2212\u03B1) \u2309 \u00F7 n\n", options: { bold: true, fontSize: 14, color: THEME.colors.dk2 } },
    { text: "At n = 183 and a 90% level this is 166/183 = ", options: { fontSize: 11.5 } },
    { text: "90.71%", options: { bold: true, fontSize: 11.5, color: THEME.colors.accent2 } },
    { text: " \u2014 the 90.71st percentile, not the 90th. That correction is what makes coverage " +
      "\u201Cat least 90%\u201D rather than \u201Croughly 90%\u201D.", options: { fontSize: 11.5 } },
  ], { x: 0.8, y: 3.38, w: 5.5, h: 1.46, color: C.text1, isTextBox: true });

  s.addText("3.  Simulation", { x: 0.55, y: 5.0, w: 6.0, h: 0.3, fontSize: 14, bold: true,
    color: C.text2, isTextBox: true });
  s.addText("One-compartment IV model. The band is symmetric in log space, so it is " +
    "multiplicative on the real scale: half-width q means a factor of 10^q.",
    { x: 0.55, y: 5.31, w: 6.0, h: 0.52, fontSize: 12, color: C.text1, isTextBox: true });

  s.addText("4.  Two bands, never merged", { x: 0.55, y: 5.85, w: 6.0, h: 0.3, fontSize: 14,
    bold: true, color: C.text2, isTextBox: true });
  s.addText("The conformal band is measured and carries a coverage claim. The population band " +
    "(30% variability between patients) is assumed and carries none. Merging them would misstate " +
    "what is guaranteed.", { x: 0.55, y: 6.17, w: 6.0, h: 0.7, fontSize: 12, color: C.text1,
    isTextBox: true });

  s.addImage({ path: img("studies/adaptive_intervals/fig_adaptive_intervals.png"),
    x: 6.85, y: 1.3, w: 5.9, h: 4.16, objectName: "fig-adaptive" });
  s.addText("Per-drug interval widths: normalising by the model's own disagreement widens the band " +
    "for drugs it is unsure about, at the same overall coverage. Most confident quarter \u00B14.3-fold, " +
    "least confident \u00B113.9-fold, against a fixed \u00B18.7-fold.",
    { x: 6.85, y: 5.55, w: 5.9, h: 0.95, fontSize: 10.5, color: THEME.colors.accent5, isTextBox: true });

  s.addNotes("The ceiling-bracket formula is the single most technical thing in the deck. " +
    "If asked why not just take the 90th percentile: because then coverage is approximate, not guaranteed.");
}

pres.addSection({ title: "Results" });

// --- 16. Results: accuracy --------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Results" });
  s.addText("Results  \u2014  parameter accuracy", { placeholder: "title" });

  s.addTable([
    [{ text: "Target", options: TH }, { text: "n", options: TH }, { text: "R\u00B2 (log)", options: TH },
     { text: "RMSE", options: TH }, { text: "GMFE", options: TH }, { text: "Within 2-fold", options: TH },
     { text: "Within 3-fold", options: TH }],
    [{ text: "Clearance" }, { text: "183" }, { text: "0.336", options: { bold: true } }, { text: "0.531" },
     { text: "2.48" }, { text: "50.3%" }, { text: "67.8%" }],
    [{ text: "Volume of distribution" }, { text: "183" }, { text: "0.503", options: { bold: true } },
     { text: "0.453" }, { text: "2.22" }, { text: "56.8%" }, { text: "71.6%" }],
  ], { x: 0.55, y: 1.35, w: 12.2, colW: [3.2, 0.8, 1.4, 1.4, 1.4, 2.0, 2.0], rowH: 0.34, ...TBL });

  card(s, { x: 0.55, y: 2.65, w: 6.0, h: 1.9, fill: "FDF0D6", name: "lower" });
  s.addText([
    { text: "Yes, this is below the published figures.\n", options: { bold: true, color: "8A5A00", fontSize: 14 } },
    { text: "Published: 0.48 and 0.60. Ours: 0.336 and 0.503.\n", options: { fontSize: 12 } },
    { text: "The two are not measured on the same task. ", options: { bold: true, fontSize: 12 } },
    { text: "Theirs: an 88/12 split whose test drugs share core structures with training. Ours: a " +
      "scaffold split where they cannot, with duplicates removed by InChIKey.", options: { fontSize: 12 } },
  ], { x: 0.8, y: 2.78, w: 5.5, h: 1.65, color: "5C4200", isTextBox: true });

  card(s, { x: 6.75, y: 2.65, w: 6.0, h: 1.9, fill: "E3F4EF", name: "ceiling" });
  s.addText([
    { text: "And R\u00B2 \u2248 0.5 is the ceiling, not a waypoint.\n", options: { bold: true, color: "05594A", fontSize: 14 } },
    { text: "Clearance is set by metabolic enzymes and transporters. A single fluorine blocking a site " +
      "of metabolism can shift it several-fold while barely changing the fingerprint. Accuracy has been " +
      "flat across forests, consensus models and message-passing networks alike \u2014 the pattern you see " +
      "when the limit is the structure\u2019s information, not the model.", options: { fontSize: 12 } },
  ], { x: 7.0, y: 2.78, w: 5.5, h: 1.65, color: "04352C", isTextBox: true });

  s.addText("Average fold error is 0.96 and 0.87 — close to 1, so there is no large systematic bias in " +
    "either direction. The error is spread, not offset, which is why a symmetric band is the right shape.",
    { x: 0.55, y: 4.72, w: 12.2, h: 0.5, fontSize: 12.5, color: C.text1, isTextBox: true });

  card(s, { x: 0.55, y: 5.3, w: 12.2, h: 1.2, fill: THEME.colors.lt2, name: "instrumental" });
  s.addText([
    { text: "Why we did not chase a better number.  ", options: { bold: true, color: THEME.colors.dk2 } },
    { text: "Conformal calibration is distribution-free: it makes no assumption about how good the " +
      "model underneath is. A better predictor would give narrower bands at the same coverage — worth " +
      "having, but it would not change what is being promised, nor whether the promise is kept. " +
      "The band is the contribution.", options: { color: C.text1 } },
  ], { x: 0.8, y: 5.43, w: 11.7, h: 0.95, fontSize: 13, isTextBox: true });

  s.addNotes("This is the slide a panel will push on. Both boxes are the answer, and the bottom card " +
    "is why the answer is not defensive.");
}

// --- 17. Results: coverage (the central one) --------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Results" });
  s.addText("Results  \u2014  empirical coverage  (the central result)", { placeholder: "title" });

  s.addImage({ path: img("results/fig1_calibration.png"), x: 0.55, y: 1.3, w: 6.3, h: 3.01,
    objectName: "fig-calibration" });
  s.addText("Empirical against nominal coverage. On the diagonal is a kept promise.",
    { x: 0.55, y: 4.38, w: 6.3, h: 0.35, fontSize: 10.5, color: THEME.colors.accent5, isTextBox: true });

  s.addTable([
    [{ text: "Endpoint", options: TH }, { text: "Promised", options: TH }, { text: "Delivered", options: TH },
     { text: "95% CI", options: TH }, { text: "Band width", options: TH }],
    [{ text: "AUC" }, { text: "95%" }, { text: "96.7%", options: { bold: true } }, { text: "93.0\u201398.5%" }, { text: "\u00B122.1-fold" }],
    [{ text: "AUC" }, { text: "90%" }, { text: "91.8%", options: { bold: true, color: "05594A" } }, { text: "86.9\u201395.0%" }, { text: "\u00B18.7-fold" }],
    [{ text: "AUC" }, { text: "80%" }, { text: "82.0%", options: { bold: true } }, { text: "75.8\u201386.9%" }, { text: "\u00B14.3-fold" }],
    [{ text: "AUC" }, { text: "70%" }, { text: "67.8%" }, { text: "60.7\u201374.1%" }, { text: "\u00B13.0-fold" }],
    [{ text: "Cmax" }, { text: "95%" }, { text: "95.6%" }, { text: "91.6\u201397.8%" }, { text: "\u00B18.9-fold" }],
    [{ text: "Cmax" }, { text: "90%" }, { text: "90.7%", options: { bold: true, color: "05594A" } }, { text: "85.6\u201394.1%" }, { text: "\u00B15.9-fold" }],
    [{ text: "Cmax" }, { text: "80%" }, { text: "79.2%" }, { text: "72.8\u201384.5%" }, { text: "\u00B13.6-fold" }],
    [{ text: "Cmax" }, { text: "70%" }, { text: "68.3%" }, { text: "61.2\u201374.6%" }, { text: "\u00B12.6-fold" }],
  ], { x: 7.05, y: 1.3, w: 5.7, colW: [1.15, 1.05, 1.15, 1.35, 1.0], rowH: 0.26, ...TBL });

  card(s, { x: 0.55, y: 4.8, w: 12.2, h: 1.0, fill: "E3F4EF", name: "kept" });
  s.addText([
    { text: "At all eight points the delivered coverage sits inside the 95% confidence interval of " +
      "what was promised. ", options: { bold: true, color: "05594A" } },
    { text: "The guarantee is kept throughout. Largest shortfall 2.2 points, largest excess 1.8 — and " +
      "three of the eight sit slightly below nominal, all at the lower levels, none significantly so. " +
      "We report those three rather than quoting only the levels that over-cover.",
      options: { color: "04352C" } },
  ], { x: 0.8, y: 4.93, w: 11.7, h: 0.8, fontSize: 13, isTextBox: true });

  card(s, { x: 0.55, y: 5.9, w: 12.2, h: 0.85, fill: "FDF0D6", name: "cost" });
  s.addText([
    { text: "The honest cost is width.  ", options: { bold: true, color: "8A5A00" } },
    { text: "A 90% band on AUC spans 8.7-fold either side — a 76-fold total range. For a " +
      "first-in-human dose that is wide, and it is what a defensible 90% claim on this data costs. " +
      "Narrowing it without weakening the guarantee needs a better predictor, not a different calibration.",
      options: { color: "5C4200" } },
  ], { x: 0.8, y: 6.0, w: 11.7, h: 0.68, fontSize: 12.5, isTextBox: true });

  s.addNotes("The one slide to get right. 91.8% against 90% is the headline. Do not oversell it - " +
    "say the width out loud, because a reviewer who finds it themselves will trust nothing else.");
}

// --- 18. Results: why not propagate -----------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Results" });
  s.addText("Results  \u2014  why not propagate the parameters?", { placeholder: "title" });

  // 2200x880 source = 2.50 ratio; full width would stretch it 2x, so it is
  // sized to the available height and centred instead.
  s.addImage({ path: img("studies/endpoint_vs_propagation/fig_endpoint_vs_propagation.png"),
    x: 3.54, y: 1.3, w: 6.25, h: 2.50, objectName: "fig-propagation" });

  s.addTable([
    [{ text: "Route", options: TH }, { text: "Guarantee", options: TH },
     { text: "Width at 1 hour", options: TH }, { text: "Usable?", options: TH }],
    [{ text: "Envelope of the clearance \u00D7 volume box" },
     { text: "Valid \u2014 it over-covers, 92.9\u201398.4% against a 90% promise" },
     { text: "25,619-fold" }, { text: "No", options: { bold: true, color: "C1292E" } }],
    [{ text: "Sampling inside that box" },
     { text: "None at all", options: { bold: true, color: "C1292E" } },
     { text: "\u2014" }, { text: "No", options: { bold: true, color: "C1292E" } }],
    [{ text: "Calibrating the reported endpoint", options: { bold: true } },
     { text: "Valid", options: { bold: true } }, { text: "37-fold", options: { bold: true } },
     { text: "Yes", options: { bold: true, color: "05594A" } }],
  ], { x: 0.55, y: 3.88, w: 12.2, colW: [3.6, 4.6, 2.0, 2.0], rowH: 0.32, ...TBL });

  card(s, { x: 0.55, y: 5.3, w: 6.0, h: 1.5, fill: "FDF0D6", name: "useless" });
  s.addText([
    { text: "Useless, not wrong \u2014 and we were the ones who were wrong.\n",
      options: { bold: true, color: "8A5A00" } },
    { text: "We predicted the envelope would be invalid, wrote that down, measured it, and it " +
      "over-covers. We report the refutation. What disqualifies it is width: four orders of magnitude, " +
      "with its lower bound below the detection limit for 55% of drugs.", options: { fontSize: 11.5 } },
  ], { x: 0.8, y: 5.42, w: 5.5, h: 1.32, fontSize: 12.5, color: "5C4200", isTextBox: true });

  card(s, { x: 6.75, y: 5.3, w: 6.0, h: 1.5, fill: "FBE3E4", name: "dangerous" });
  s.addText([
    { text: "The dangerous one is the middle row.\n", options: { bold: true, color: "8A1F22" } },
    { text: "Sampling inside the box produces a cloud of curves that looks exactly like a confidence " +
      "band \u2014 narrow where they agree, wide where they diverge \u2014 and guarantees nothing. " +
      "Our code refuses the parameters as calibration inputs so it cannot be written by accident.",
      options: { fontSize: 11.5 } },
  ], { x: 7.0, y: 5.42, w: 5.5, h: 1.32, fontSize: 12.5, color: "5C1416", isTextBox: true });

  s.addNotes("An examiner may ask exactly this question, so it has its own slide. " +
    "The amber box is also the deck's evidence that we report our own failed predictions.");
}

// --- 19. Results: against measured curves + the null result -----------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Results" });
  s.addText("Results  \u2014  measured curves, and a null result", { placeholder: "title" });

  s.addImage({ path: img("results/fig2_profiles.png"), x: 0.55, y: 1.3, w: 7.3, h: 2.69,
    objectName: "fig-profiles" });
  s.addTable([
    [{ text: "Drug", options: TH }, { text: "Observed half-life", options: TH },
     { text: "From our model", options: TH }, { text: "AUC predicted / observed", options: TH }],
    [{ text: "Diclofenac" }, { text: "0.47 h" }, { text: "0.73 h" }, { text: "1.38" }],
    [{ text: "Doxorubicin" }, { text: "32.9 h" }, { text: "16.9 h" }, { text: "0.78" }],
    [{ text: "Midazolam" }, { text: "1.67 h" }, { text: "2.40 h" }, { text: "1.90" }],
  ], { x: 0.55, y: 4.12, w: 7.3, colW: [1.8, 2.0, 1.8, 1.7], rowH: 0.28, ...TBL });
  s.addText("Agreement within 0.78\u20131.90 fold says the simulator is arithmetically right. Three drugs " +
    "is far too few to validate the predictions, and we say so. The half-life gap on doxorubicin is the " +
    "one-compartment model's known limit, not a bug.",
    { x: 0.55, y: 5.42, w: 7.3, h: 0.7, fontSize: 10.5, color: THEME.colors.accent5, isTextBox: true });

  card(s, { x: 8.1, y: 1.3, w: 4.65, h: 5.2, fill: THEME.colors.lt2, name: "null-card" });
  s.addText("The null result", { x: 8.35, y: 1.42, w: 4.15, h: 0.35, fontSize: 16, bold: true,
    color: C.text2, isTextBox: true });
  s.addText("Does similarity to the training set predict where our model fails?",
    { x: 8.35, y: 1.78, w: 4.15, h: 0.5, fontSize: 12, italic: true, color: THEME.colors.accent5,
      isTextBox: true });
  s.addTable([
    [{ text: "Predictor of error", options: TH }, { text: "Correlation", options: TH }],
    [{ text: "Similarity to training set" }, { text: "\u22120.002", options: { bold: true, color: "C1292E" } }],
    [{ text: "Similarity to calibration set" }, { text: "\u22120.076" }],
    [{ text: "Model's own disagreement (CL)" }, { text: "+0.307", options: { bold: true, color: "05594A" } }],
    [{ text: "Model's own disagreement (VDss)" }, { text: "+0.434", options: { bold: true, color: "05594A" } }],
  ], { x: 8.35, y: 2.35, w: 4.15, colW: [2.75, 1.4], rowH: 0.3, ...TBL });
  s.addText([
    { text: "Zero. Not weak \u2014 zero.\n", options: { bold: true, color: "8A1F22" } },
    { text: "And not for want of range: similarity runs from 0.09 to 0.90 across the test set, from " +
      "an unrelated structure to a close analogue, and the error does not move.\n\n",
      options: { fontSize: 11.5 } },
    { text: "Why that matters: ", options: { bold: true, fontSize: 11.5 } },
    { text: "this is the standard way of deciding when to trust a prediction, and the construction " +
      "our base paper uses. Here it would have selected drugs no better than chance.\n\n",
      options: { fontSize: 11.5 } },
    { text: "So our bands are normalised by the model's own disagreement, which does rank its errors.",
      options: { fontSize: 11.5, italic: true } },
  ], { x: 8.35, y: 3.78, w: 4.15, h: 2.68, fontSize: 12, color: C.text1, isTextBox: true });

  s.addNotes("Be careful with the null result: it is a measurement on OUR model with OUR fingerprint. " +
    "It is not a refutation of the base paper, and saying so is both more accurate and harder to attack.");
}

pres.addSection({ title: "Closing" });

// --- 20. Conclusion ---------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CLOSING_DARK", sectionTitle: "Closing" });
  s.addText("Conclusion", { placeholder: "title" });

  const pts = [
    ["A band with a promise, and the promise is kept", "At a 90% nominal level the AUC band covers 91.8% of 183 held-out drugs, and all eight reported levels sit inside the confidence interval of what was promised."],
    ["The transfer to the reported endpoint is exact", "Because AUC and bolus Cmax each depend on one parameter, the error on the endpoint equals the error on the parameter identically. Several hundred measurements calibrate the band, so it does not depend on scarce curves."],
    ["Propagating parameter intervals is valid but unusable", "The envelope over-covers at 25,619-fold wide, and sampling inside it \u2014 the construction that looks most like a confidence band \u2014 guarantees nothing at all."],
    ["Similarity-based applicability domains do not work here", "Structural similarity to training carries no information about this model's error; the model's own disagreement does."],
    ["The cost is stated, not hidden", "A 90% band spans 8.7-fold either side. That is wide, and it is what a defensible claim on this data costs."],
  ];
  pts.forEach(([h, b], i) => {
    const y = 1.32 + i * 1.03;
    s.addShape(pres.ShapeType.ellipse, { x: 0.6, y: y + 0.12, w: 0.5, h: 0.5,
      fill: { color: THEME.colors.accent2 }, objectName: `cdot-${i}` });
    s.addText(String(i + 1), { x: 0.6, y: y + 0.12, w: 0.5, h: 0.5, fontSize: 15, bold: true,
      color: "04252E", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(h, { x: 1.3, y: y, w: 11.4, h: 0.33, fontSize: 15, bold: true,
      color: THEME.colors.accent1, isTextBox: true, margin: 0, valign: "middle" });
    s.addText(b, { x: 1.3, y: y + 0.33, w: 11.4, h: 0.68, fontSize: 12, color: "DCE9EC",
      isTextBox: true, margin: 0 });
  });

  s.addText("The contribution is the calibration layer, not the predictor.", { x: 0.6, y: 6.55, w: 12.1,
    h: 0.34, fontSize: 13, italic: true, bold: true, color: THEME.colors.accent2, align: "center",
    isTextBox: true });

  s.addNotes("Five points. If time is short, points 1 and 2 are the project.");
}

// --- 21. Future work --------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Closing" });
  s.addText("Future work", { placeholder: "title" });

  const fw = [
    ["More measured human curves", "The single most valuable addition. A concentration-level coverage figure, rather than one on endpoints only, needs a profile set an order of magnitude larger than three.", THEME.colors.accent2],
    ["Two-compartment model", "Our one-compartment model under-predicts the peak in a known direction \u2014 79 ng/mL against an observed 2,700 for doxorubicin. A second compartment fixes the curve's head and its slow terminal phase.", THEME.colors.accent1],
    ["Multi-task learning, behind a safety check", "Fraction-unbound and permeability as auxiliary tasks. Prepared but deliberately not run: a shared encoder fits the representation to calibration and test drugs too, which would void every coverage number. Any such table must treat calibration and test identically.", THEME.colors.accent1],
    ["Oral dosing and multiple doses", "Everything here is a single intravenous dose in adults. Absorption, repeated dosing, and paediatric or organ-impairment adjustment are all out of scope today.", THEME.colors.accent5],
    ["Conditional rather than marginal coverage", "Our guarantee holds across the population of drugs, not for a named drug. Per-drug widths improve the ordering but do not convert the guarantee.", THEME.colors.accent5],
  ];
  fw.forEach(([h, b, col], i) => {
    const y = 1.32 + i * 1.07;
    card(s, { x: 0.55, y, w: 12.2, h: 0.96, name: `fw-${i}` });
    s.addShape(pres.ShapeType.ellipse, { x: 0.74, y: y + 0.24, w: 0.48, h: 0.48,
      fill: { color: col }, objectName: `fw-dot-${i}` });
    s.addText(String(i + 1), { x: 0.74, y: y + 0.24, w: 0.48, h: 0.48, fontSize: 14, bold: true,
      color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(h, { x: 1.38, y: y + 0.08, w: 11.2, h: 0.3, fontSize: 14, bold: true,
      color: C.text2, isTextBox: true, margin: 0, valign: "middle" });
    s.addText(b, { x: 1.38, y: y + 0.37, w: 11.2, h: 0.55, fontSize: 11.5, color: C.text1,
      isTextBox: true, margin: 0 });
  });

  s.addText("Item 1 is highlighted because it is the one that would change what this project can claim, " +
    "rather than only how well it performs.", { x: 0.55, y: 6.72, w: 12.2, h: 0.3, fontSize: 11,
    italic: true, color: "8A5A00", isTextBox: true, margin: 0 });

  s.addNotes("Item 3 is worth stating carefully - it is not 'we ran out of time', it is 'we stopped " +
    "because running it naively would invalidate the result'.");
}

// --- 22. References ---------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Closing" });
  s.addText("References", { placeholder: "title" });

  const refs = [
    "[1]  Y. Jia et al., \u201CMachine Learning and Hybrid Modeling Approaches for Predicting Human Pharmacokinetics\u201D, Journal of Medicinal Chemistry, vol. 68, no. 7, pp. 7737\u20137750, 2025, doi: 10.1021/acs.jmedchem.5c00340.  Open access at PMC11998014.",
    "[2]  F. Lombardo, G. Berellini and R. S. Obach, \u201CTrend Analysis of a Database of Intravenous Pharmacokinetic Parameters in Humans for 1352 Drug Compounds\u201D, Drug Metabolism and Disposition, vol. 46, no. 11, pp. 1466\u20131477, 2018, doi: 10.1124/dmd.118.082966.",
    "[3]  V. Vovk, A. Gammerman and G. Shafer, Algorithmic Learning in a Random World. Springer, 2005, doi: 10.1007/b106715.",
    "[4]  J. Lei, M. G\u2019Sell, A. Rinaldo, R. J. Tibshirani and L. Wasserman, \u201CDistribution-Free Predictive Inference for Regression\u201D, Journal of the American Statistical Association, vol. 113, no. 523, pp. 1094\u20131111, 2018, doi: 10.1080/01621459.2017.1307116.",
    "[5]  G. W. Bemis and M. A. Murcko, \u201CThe Properties of Known Drugs. 1. Molecular Frameworks\u201D, Journal of Medicinal Chemistry, vol. 39, no. 15, pp. 2887\u20132893, 1996, doi: 10.1021/jm9602928.",
    "[6]  C. Leuratti et al., \u201CPharmacokinetics of Diclofenac after Intravenous Administration\u201D, European Journal of Drug Metabolism and Pharmacokinetics, vol. 44, pp. 681\u2013689, 2019, doi: 10.1007/s13318-019-00558-8.  PMC6746683.",
    "[7]  V. M. Villalobos et al., \u201CPharmacokinetics of Doxorubicin\u201D, Cancer Medicine, vol. 9, pp. 882\u2013893, 2020, doi: 10.1002/cam4.2728.  PMC6997100.",
  ];
  s.addText(refs.map((t, i) => ({ text: t, options: { breakLine: i < refs.length - 1 } })),
    { x: 0.55, y: 1.32, w: 12.2, h: 3.6, fontSize: 11.5, color: C.text1, isTextBox: true,
      paraSpaceAfter: 8 });

  card(s, { x: 0.55, y: 5.05, w: 12.2, h: 0.85, fill: "FDF0D6", name: "ref-gap" });
  s.addText([
    { text: "[8]  Li et al. (2024), cited for a clearance R\u00B2 of 0.546  \u2014  ", options: { bold: true, color: "8A5A00" } },
    { text: "reference incomplete. This figure appears in our comparison and no full bibliographic " +
      "record for it exists in the project yet. It is flagged here rather than filled in from memory, " +
      "and will be supplied at source or removed along with the figure.", options: { color: "5C4200" } },
  ], { x: 0.8, y: 5.18, w: 11.7, h: 0.65, fontSize: 12, isTextBox: true });

  s.addText("Code, data, frozen splits, the fitted model and every figure in this deck:  " +
    "github.com/Yasaswini-ch/mol2pat", { x: 0.55, y: 6.1, w: 12.2, h: 0.35, fontSize: 13, bold: true,
    color: C.text2, isTextBox: true });
  s.addText("Every figure shown regenerates from the committed splits and model, and carries the commit " +
    "hash of the code that produced it.", { x: 0.55, y: 6.42, w: 12.2, h: 0.35, fontSize: 11,
    italic: true, color: THEME.colors.accent5, isTextBox: true });

  s.addNotes("Reference 8 is deliberately shown as incomplete. If a panel member asks, that is the " +
    "honest answer: we found the figure quoted but not its source, and we will not invent a citation.");
}

// =====================================================================
(async () => {
  const out = process.argv[3] || "Abstract_Review_Mol2Pat.pptx";
  await pres.writeFile({ fileName: out });
  const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");
  await applyTheme(out, THEME);
  console.log("  wrote " + out);
})();
