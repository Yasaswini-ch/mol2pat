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
// Fifteen slides, following the department's Sample Abstract Review Format
// for its section order. No section is added that the format does not list.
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
    fontSize: 13, bold: true, color: THEME.colors.accent1, align: "center",
    isTextBox: true, charSpacing: 1 });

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
    { text: "Academic Batch : 2023 \u2013 2027", options: { fontSize: 11, color: "8FB8C4" } },
  ], { x: 0.7, y: 5.45, w: 11.9, h: 1.3, align: "center", color: "FFFFFF", isTextBox: true });

  s.addNotes("Roll numbers and the college name still need filling in - they are not recorded " +
    "anywhere in the project repository, so they are left blank rather than guessed.");
}

// --- 2. Contents -----------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Front" });
  s.addText("Contents", { placeholder: "title" });
  const items = [
    ["01", "Abstract"], ["02", "Objective"], ["03", "Literature survey"],
    ["04", "Existing system"], ["05", "Limitations"], ["06", "Proposed system"],
    ["07", "S/w & H/w requirements"], ["08", "Data collection"], ["09", "System overview"],
    ["10", "Methodology \u2013 algorithms"], ["11", "Conclusion"], ["12", "Future work"],
    ["13", "References"],
  ];
  items.forEach(([num, label], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.55 + col * 6.2, y = 1.5 + row * 0.75;
    card(s, { x, y, w: 5.85, h: 0.62, name: `toc-${num}` });
    s.addText(num, { x: x + 0.14, y, w: 0.6, h: 0.62, fontSize: 16, bold: true,
      color: THEME.colors.accent1, align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(label, { x: x + 0.78, y, w: 4.9, h: 0.62, fontSize: 15, color: C.text1,
      valign: "middle", isTextBox: true, margin: 0 });
  });
}

pres.addSection({ title: "Abstract & Objective" });

// --- 3. Abstract -----------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Abstract & Objective" });
  s.addText("Abstract", { placeholder: "title" });

  s.addText("Before a new drug is given to a person, someone has to decide the dose. That decision " +
    "needs to know how much of the drug will be in the blood and for how long \u2014 the " +
    "concentration-time curve. Machine learning can already predict the two numbers that set the " +
    "shape of that curve from the molecule's structure alone: clearance, how fast the body removes " +
    "the drug, and volume of distribution, how widely it spreads.",
    { x: 0.55, y: 1.35, w: 12.2, h: 1.1, fontSize: 14.5, color: C.text1, isTextBox: true });

  card(s, { x: 0.55, y: 2.6, w: 12.2, h: 0.95, fill: "FDF0D6", name: "gap-card" });
  s.addText([
    { text: "The gap: ", options: { bold: true, color: "8A5A00" } },
    { text: "these predictions are reported as single numbers, and a single number cannot support " +
      "a dose decision. The typical prediction in this field is wrong by a factor of two to five. " +
      "What is missing is a band around it that comes with a promise \u2014 and a check that the " +
      "promise is kept.", options: { color: "5C4200" } },
  ], { x: 0.8, y: 2.72, w: 11.7, h: 0.75, fontSize: 13.5, isTextBox: true });

  s.addText("This project attaches a calibrated confidence band to the predicted exposure using split " +
    "conformal prediction, and then measures whether the band does what it claims. We attach it to " +
    "the quantity actually reported \u2014 total exposure and peak concentration \u2014 rather than to " +
    "the two parameters, and show that this transfer is exact. The band is tested on 183 drugs the " +
    "model has never seen, chosen so their core chemical structures are also unseen.",
    { x: 0.55, y: 3.7, w: 12.2, h: 1.15, fontSize: 14.5, color: C.text1, isTextBox: true });

  card(s, { x: 0.55, y: 5.0, w: 12.2, h: 0.95, fill: "E3F4EF", name: "result-card" });
  s.addText([
    { text: "Result: ", options: { bold: true, color: "05594A" } },
    { text: "at a 90% promise the band covers ", options: { color: "04352C" } },
    { text: "91.8%", options: { bold: true, color: "05594A" } },
    { text: " of held-out drugs \u2014 the promise is kept. The honest cost is width: 8.7-fold either " +
      "side of the prediction, which we report rather than hide.", options: { color: "04352C" } },
  ], { x: 0.8, y: 5.12, w: 11.7, h: 0.75, fontSize: 13.5, isTextBox: true });

  s.addText("The contribution is the calibration layer, not the predictor.",
    { x: 0.55, y: 6.1, w: 12.2, h: 0.35, fontSize: 13, italic: true, bold: true,
      color: THEME.colors.accent5, isTextBox: true });
}

// --- 4. Objective ----------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Abstract & Objective" });
  s.addText("Objective", { placeholder: "title" });
  s.addText("To predict a drug's human concentration-time curve from its molecular structure, and to " +
    "attach a confidence band whose coverage is stated in advance and then measured.",
    { x: 0.55, y: 1.3, w: 12.2, h: 0.6, fontSize: 15.5, bold: true, color: C.text2, isTextBox: true });

  [[1, "Predict the two parameters",
    "From structure alone, predict clearance and volume of distribution. Target accuracy is the published ceiling, R\u00B2 around 0.5 \u2014 not higher, because the limit is biological rather than algorithmic."],
   [2, "Calibrate a band on the reported quantity",
    "Attach a split-conformal interval to total exposure and peak concentration at a stated confidence level, using a calibration set the model is never trained on."],
   [3, "Simulate the curve",
    "Carry the parameters and the band through a one-compartment model to produce a full curve, with a separate population-variability band that is never merged with it."],
   [4, "Let an agent use the band",
    "A tool-calling agent reads the intervals and declines to rank two drugs whose intervals overlap \u2014 behaviour a single number cannot support."],
   [5, "Measure, do not assume",
    "Report empirical coverage against held-out human data at four confidence levels, with the interval width each level costs."],
  ].forEach(([n, head, body], i) => {
    iconRow(s, { n, head, body, x: 0.55, y: 2.15 + i * 0.95, w: 12.2,
      fill: i === 4 ? THEME.colors.accent2 : THEME.colors.accent1 });
  });

  s.addNotes("Step 5 is what makes this a project rather than a re-implementation. Steps 1 to 4 " +
    "exist in the literature; measuring the band against held-out human data is what we add.");
}

pres.addSection({ title: "Survey & System" });

// --- 5. Literature survey --------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Survey & System" });
  s.addText("Literature survey", { placeholder: "title" });
  const head = ["S.No", "Title and authors", "Year and journal", "Dataset used", "Approach", "Outcome", "Limitations"];
  s.addTable([
    head.map((h) => ({ text: h, options: TH })),
    [{ text: "1." },
     { text: "\u201CMachine Learning and Hybrid Modeling Approaches for Predicting Human Pharmacokinetics\u201D\nY. Jia et al.  \u2014 base paper" },
     { text: "2025\nJ. Med. Chem.\n68(7) 7737\u20137750" },
     { text: "Human IV data, 1,352 compounds" },
     { text: "Consensus ML for CL and VDss, then a physiologically based model for full profiles" },
     { text: "CL R\u00B2 0.48, VDss R\u00B2 0.60. Endpoints: 43% of AUC and 39% of Cmax within 2-fold" },
     { text: "No scaffold split. Its shaded band is a model-choice envelope, with no coverage claim" }],
    [{ text: "2." },
     { text: "\u201CPrediction of human clearance with a directed message-passing neural network\u201D\nLi et al." },
     { text: "2024\n[ reference to be completed ]" },
     { text: "Human IV clearance" },
     { text: "Directed message-passing neural network" },
     { text: "Clearance R\u00B2 0.546 \u2014 the highest figure we found" },
     { text: "Accuracy only; no interval and no coverage measurement" }],
    [{ text: "3." },
     { text: "\u201CTrend Analysis of a Database of Intravenous Pharmacokinetic Parameters in Humans for 1352 Drug Compounds\u201D\nF. Lombardo et al." },
     { text: "2018\nDrug Metab. Dispos.\n46(11) 1466\u20131477" },
     { text: "1,352 human IV drugs \u2014 our source" },
     { text: "Curated compilation of measured human IV parameters" },
     { text: "The standard reference dataset; 1,283 compounds redistributed publicly" },
     { text: "Population mean values only, so it describes the typical patient, not the spread" }],
    [{ text: "4." },
     { text: "\u201CAlgorithmic Learning in a Random World\u201D\nV. Vovk, A. Gammerman, G. Shafer;\nand J. Lei et al. (2018)" },
     { text: "2005 Springer;\nJ. Am. Stat. Assoc.\n113(523) 2018" },
     { text: "Method, not a dataset" },
     { text: "Conformal prediction: turns held-out errors into intervals with finite-sample coverage" },
     { text: "The machinery we apply. Coverage holds for any underlying model" },
     { text: "Needs exchangeability between calibration and test \u2014 which a scaffold split breaks" }],
    [{ text: "5.", options: { bold: true } },
     { text: "The gap these four leave", options: { bold: true, color: THEME.colors.dk2 } },
     { text: "\u2014" }, { text: "\u2014" },
     { text: "Accuracy is widely reported; bands are sometimes drawn; conformal prediction is well established",
       options: { bold: true, color: THEME.colors.dk2 } },
     { text: "No work we found states a coverage level for a PK band and then measures it",
       options: { bold: true, color: THEME.colors.dk2 } },
     { text: "That measurement is what this project adds", options: { bold: true, color: THEME.colors.dk2 } }],
  ], { x: 0.55, y: 1.35, w: 12.2, colW: [0.5, 2.5, 1.7, 1.6, 2.1, 2.0, 1.8], rowH: 0.3, ...TBL });
  s.addNotes("Row 2's reference is genuinely incomplete in our project and is marked so rather than guessed. " +
    "Row 5 is not a paper - it is the gap the first four leave.");
}

// --- 6. Existing system ----------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Survey & System" });
  s.addText("Existing system", { placeholder: "title" });

  // The base paper's own Figure 1, reproduced whole and unaltered. Its
  // licence is CC-BY-NC-ND: every remark we make about it sits in the
  // column to the right, never drawn on top of the figure.
  s.addImage({ path: img("assets/jia2025_fig1_workflow.png"),
    x: 0.55, y: 1.32, w: 7.75, h: 3.98, objectName: "jia-fig1" });
  s.addText([
    { text: "Figure 1, \u201CWorkflow of the study\u201D, from Y. Jia et al., ", options: { color: THEME.colors.accent5 } },
    { text: "J. Med. Chem.", options: { italic: true, color: THEME.colors.accent5 } },
    { text: " 2025, 68(7), 7737\u20137750, doi:10.1021/acs.jmedchem.5c00340. Reproduced unaltered " +
      "under CC-BY-NC-ND 4.0. PBPK sketch within it adapted with permission from ref. 4, " +
      "\u00A9 2023 Mavroudis, Teutonico, Abos and Pillai.", options: { color: THEME.colors.accent5 } },
  ], { x: 0.55, y: 5.38, w: 7.75, h: 0.75, fontSize: 9, isTextBox: true });

  card(s, { x: 8.55, y: 1.32, w: 4.2, h: 2.35, name: "what-shows" });
  s.addText([
    { text: "What it shows\n", options: { bold: true, color: THEME.colors.dk2, fontSize: 14 } },
    { text: "Measured PK profiles and parameters are split into training and test sets. " +
      "Four descriptor sets are crossed with three ML algorithms, cross-validated, and the best " +
      "models kept. A new chemical\u2019s predicted parameters then feed either a PBPK simulation " +
      "(hybrid) or a second ML model (hierarchical) to produce a concentration-time curve.",
      options: { fontSize: 11.5 } },
  ], { x: 8.8, y: 1.44, w: 3.7, h: 2.12, color: C.text1, isTextBox: true });

  card(s, { x: 8.55, y: 3.85, w: 4.2, h: 2.28, fill: "FBE3E4", name: "where-stops" });
  s.addText([
    { text: "Where it stops\n", options: { bold: true, color: "8A1F22", fontSize: 14 } },
    { text: "There is no calibration block anywhere in this workflow. The one evaluation box reads " +
      "R\u00B2, MAE, GMFE \u2014 all measures of ", options: { fontSize: 11.5 } },
    { text: "accuracy", options: { bold: true, italic: true, fontSize: 11.5 } },
    { text: ". None of them says how often the truth should fall inside a band, so the pipeline " +
      "ends at a number with nothing to check.", options: { fontSize: 11.5 } },
  ], { x: 8.8, y: 3.97, w: 3.7, h: 2.05, color: "5C1416", isTextBox: true });

  s.addText("So the distinction this project draws is not between showing a band and not showing " +
    "one \u2014 it is between a band that depicts a modelling choice, and a band that makes a " +
    "falsifiable promise.", { x: 0.55, y: 6.25, w: 12.2, h: 0.45, fontSize: 13, bold: true,
    color: C.text2, isTextBox: true });

  s.addNotes("This is the base paper's own workflow figure, so it cannot be argued with. Point at " +
    "the 'Performance evaluation' box: R2, MAE, GMFE are all accuracy. There is no coverage anywhere, " +
    "and no calibration step. That absence is the project.");
}

// --- 7. Limitations ---------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Survey & System" });
  s.addText("Limitations of the existing system", { placeholder: "title" });

  [["No coverage guarantee",
    "A band is drawn, but nothing states how often the truth should fall inside it, so there is nothing to check.", "C1292E"],
   ["Uncertainty attached to the wrong quantity",
    "Intervals, where given, sit on clearance and volume. The decision is made on exposure. Pushing two intervals through a simulator is not the same as calibrating the one being reported.", "C1292E"],
   ["Leakage control is weak",
    "Removing training compounds with identical descriptors still lets close analogues through \u2014 two different molecules can differ in descriptors and be near-identical chemically.", "C1292E"],
   ["An easier split than prospective use",
    "An 88/12 split leaves test compounds sharing core structures with training. A new drug candidate is structurally new by definition.", "C1292E"],
   ["Population spread and model error are conflated",
    "Between-patient variability and how wrong the model is are different questions. Merged into one band, neither can be read.", "C1292E"],
   ["Applicability domain assumed, not tested",
    "Similarity to the training set is used to decide when to trust a prediction, without checking that similarity actually tracks error. We measured it here: it does not.", "F2A81D"],
  ].forEach(([head, body, col], i) => {
    const y = 1.32 + i * 0.89;
    card(s, { x: 0.55, y, w: 12.2, h: 0.80, name: `lim-${i}` });
    s.addShape(pres.ShapeType.ellipse, { x: 0.72, y: y + 0.17, w: 0.46, h: 0.46,
      fill: { color: col }, objectName: `lim-dot-${i}` });
    s.addText(String(i + 1), { x: 0.72, y: y + 0.17, w: 0.46, h: 0.46, fontSize: 14, bold: true,
      color: "FFFFFF", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(head, { x: 1.35, y: y + 0.06, w: 11.2, h: 0.3, fontSize: 13.5, bold: true,
      color: col === "F2A81D" ? "8A5A00" : "8A1F22", isTextBox: true, margin: 0, valign: "middle" });
    s.addText(body, { x: 1.35, y: y + 0.35, w: 11.2, h: 0.42, fontSize: 11.5, color: C.text1,
      isTextBox: true, margin: 0 });
  });

  s.addNotes("Item 2 is the one the whole project turns on. Items 3 and 4 are why our accuracy looks " +
    "lower than the published figures - we made the task harder on purpose.");
}

// --- 8. Proposed system -----------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Survey & System" });
  s.addText("Proposed system", { placeholder: "title" });

  card(s, { x: 0.55, y: 1.3, w: 12.2, h: 0.9, fill: "E3F4EF", name: "prop-card" });
  s.addText([
    { text: "Attach the confidence band to the quantity being reported, not to the parameters behind it \u2014 " },
    { text: "and prove the transfer is exact rather than assuming it.", options: { bold: true } },
  ], { x: 0.8, y: 1.42, w: 11.7, h: 0.68, fontSize: 14.5, color: "04352C", isTextBox: true });

  s.addText("Why the transfer is exact, in one line of algebra", { x: 0.55, y: 2.4, w: 12.2, h: 0.32,
    fontSize: 14, bold: true, color: C.text2, isTextBox: true });

  card(s, { x: 0.55, y: 2.77, w: 12.2, h: 1.5, name: "math-card" });
  s.addText([
    { text: "AUC = Dose \u00F7 CL", options: { bold: true, fontSize: 15, color: THEME.colors.dk2 } },
    { text: "   so   ", options: { fontSize: 13 } },
    { text: "log AUC = log Dose \u2212 log CL", options: { bold: true, fontSize: 15, color: THEME.colors.dk2 } },
    { text: "\nThe dose is the same in the predicted and the observed quantity, so it cancels in a difference:",
      options: { fontSize: 12.5 } },
    { text: "\n| \u0394 log AUC |  =  | \u0394 log CL |", options: { bold: true, fontSize: 16, color: THEME.colors.accent2 } },
    { text: "   \u2014 exactly, not approximately.", options: { fontSize: 13, italic: true } },
  ], { x: 0.8, y: 2.86, w: 11.7, h: 1.42, color: C.text1, isTextBox: true });

  s.addText([
    { text: "What that buys.  ", options: { bold: true, color: THEME.colors.dk2 } },
    { text: "The error on exposure and the error on the parameter are the same number. So several " +
      "hundred clearance measurements calibrate the AUC band directly \u2014 no transfer step, and no " +
      "dependence on measured curves, which are desperately scarce. The same argument carries volume " +
      "of distribution to peak concentration.", options: { color: C.text1 } },
  ], { x: 0.55, y: 4.4, w: 12.2, h: 0.8, fontSize: 13, isTextBox: true });

  s.addText("Where the shortcut stops \u2014 stated, because it bounds what we claim",
    { x: 0.55, y: 5.2, w: 12.2, h: 0.3, fontSize: 13, bold: true, color: "8A5A00", isTextBox: true });
  card(s, { x: 0.55, y: 5.55, w: 12.2, h: 0.95, fill: "FDF0D6", name: "stop2" });
  s.addText("It holds only because AUC and bolus Cmax each depend on ONE parameter. It fails for the " +
    "concentration at any particular hour, for the AUC a real measured curve actually gives you, for " +
    "an infusion rather than a bolus, and for every two-compartment endpoint \u2014 all of which depend " +
    "on clearance AND volume together.",
    { x: 0.8, y: 5.67, w: 11.7, h: 0.75, fontSize: 12.5, color: "5C4200", isTextBox: true });

  s.addNotes("If one slide carries the project, it is this one. The amber box stops a reviewer asking " +
    "'why not do this for everything' - because it only works for these two endpoints.");
}

pres.addSection({ title: "Implementation" });

// --- 9. Requirements --------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Implementation" });
  s.addText("Software and hardware requirements", { placeholder: "title" });
  s.addText("Every version is pinned exactly, because two of these packages conflict if resolved freely.",
    { x: 0.55, y: 1.22, w: 12.2, h: 0.3, fontSize: 12.5, italic: true,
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
    [{ text: "MolVS" }, { text: "0.1.1" }, { text: "Salt stripping, tautomers" }],
    [{ text: "Matplotlib" }, { text: "3.9.2" }, { text: "Every figure in this deck" }],
    [{ text: "pytest" }, { text: "8.3.3" }, { text: "358 tests, green on every commit" }],
    [{ text: "anthropic" }, { text: "0.40.0" }, { text: "Tool-calling agent" }],
  ], { x: 0.55, y: 1.98, w: 6.0, colW: [2.15, 1.55, 2.3], rowH: 0.27, ...TBL });

  s.addText("Hardware", { x: 6.85, y: 1.62, w: 5.9, h: 0.32, fontSize: 15, bold: true,
    color: C.text2, isTextBox: true });
  s.addTable([
    [{ text: "Hardware requirement", options: TH }, { text: "Used", options: TH }],
    [{ text: "Processor" }, { text: "Standard laptop CPU" }],
    [{ text: "RAM" }, { text: "8 GB" }],
    [{ text: "Disk" }, { text: "~2 GB for data, models, figures" }],
    [{ text: "GPU" }, { text: "Not required" }],
  ], { x: 6.85, y: 1.98, w: 5.9, colW: [2.9, 3.0], rowH: 0.27, ...TBL });

  card(s, { x: 6.85, y: 3.55, w: 5.9, h: 1.45, fill: "E3F4EF", name: "nogpu" });
  s.addText([
    { text: "No GPU needed \u2014 deliberately.\n", options: { bold: true, color: "05594A" } },
    { text: "The reported model is a random forest that fits in under a minute on a laptop. The " +
      "contribution is the calibration layer, so the predictor was kept cheap enough that anyone " +
      "on the team can re-run the whole pipeline.", options: { fontSize: 12 } },
  ], { x: 7.1, y: 3.67, w: 5.4, h: 1.22, fontSize: 13, color: "04352C", isTextBox: true });

  card(s, { x: 6.85, y: 5.2, w: 5.9, h: 1.3, fill: "FDF0D6", name: "conflict" });
  s.addText([
    { text: "Why the pins are exact.\n", options: { bold: true, color: "8A5A00" } },
    { text: "Chemprop 2.1.x and every PyTDC release cap NumPy below 2, which RDKit 2024.9.6 needs. " +
      "PyTDC therefore lives in a second requirements file and a separate environment.",
      options: { fontSize: 12 } },
  ], { x: 7.1, y: 5.32, w: 5.4, h: 1.08, fontSize: 13, color: "5C4200", isTextBox: true });
}

// --- 10. Data collection ----------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Implementation" });
  s.addText("Data collection", { placeholder: "title" });

  s.addText("Dataset description", { x: 0.55, y: 1.25, w: 6.1, h: 0.3, fontSize: 14, bold: true,
    color: C.text2, isTextBox: true });
  s.addText([
    { text: "a.  Type of dataset:          ", options: { bold: true } },
    { text: "Tabular \u2014 one row per drug, not images\n" },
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

  s.addText("From raw download to frozen splits", { x: 0.55, y: 4.0, w: 6.1, h: 0.3, fontSize: 14,
    bold: true, color: C.text2, isTextBox: true });
  s.addTable([
    [{ text: "Stage", options: TH }, { text: "Count", options: TH }, { text: "What happened", options: TH }],
    [{ text: "Redistributed file" }, { text: "1,283" }, { text: "Starting point" }],
    [{ text: "Discarded: above 900 Da" }, { text: "\u221292" }, { text: "Base paper's cutoff" }],
    [{ text: "Discarded: duplicates" }, { text: "\u2212212" }, { text: "By InChIKey, one source kept" }],
    [{ text: "Curated set" }, { text: "1,218", options: { bold: true } }, { text: "Both targets present" }],
    [{ text: "Train / Calib / Test" }, { text: "852 / 183 / 183", options: { bold: true } }, { text: "Scaffold split, frozen" }],
  ], { x: 0.55, y: 4.35, w: 6.1, colW: [2.4, 1.2, 2.5], rowH: 0.27, ...TBL });

  stat(s, { x: 6.95, y: 1.3, w: 1.85, value: "1,218", label: "drugs with both\nparameters" });
  stat(s, { x: 8.9, y: 1.3, w: 1.85, value: "183", label: "held-out test drugs,\nunseen scaffolds" });
  stat(s, { x: 10.85, y: 1.3, w: 1.85, value: "3", label: "measured human\ncurves", color: THEME.colors.accent2 });

  card(s, { x: 6.95, y: 2.8, w: 5.8, h: 1.7, fill: THEME.colors.lt2, name: "split-card" });
  s.addText([
    { text: "Three splits, and why there are three.\n", options: { bold: true, color: THEME.colors.dk2 } },
    { text: "Train fits the model. ", options: { fontSize: 12 } },
    { text: "Calibrate", options: { bold: true, fontSize: 12 } },
    { text: " is never trained on \u2014 its errors set the band's width, and touching it would void " +
      "every coverage number. Test is only ever measured on. All three are checked pairwise disjoint " +
      "by InChIKey on every test run.", options: { fontSize: 12 } },
  ], { x: 7.2, y: 2.92, w: 5.3, h: 1.48, color: C.text1, isTextBox: true });

  card(s, { x: 6.95, y: 4.65, w: 5.8, h: 1.85, fill: "FDF0D6", name: "curves-card" });
  s.addText([
    { text: "Why only 3 measured curves?\n", options: { bold: true, color: "8A5A00" } },
    { text: "Across two systematic screens we examined 21 compounds over 81 papers and obtained zero " +
      "further usable curves. Adult, single-dose intravenous studies with a readable concentration " +
      "plot are rare in the open-access literature. This is a finding about the field, not a " +
      "shortfall of effort \u2014 and it is why the exactness argument matters: our coverage numbers " +
      "rest on several hundred parameter measurements, not on these three curves.",
      options: { fontSize: 11.5 } },
  ], { x: 7.2, y: 4.77, w: 5.3, h: 1.62, color: "5C4200", isTextBox: true });

  s.addNotes("Expect the question 'only three curves?'. The amber box is the answer, and the key " +
    "point is that the headline coverage figures do not depend on them at all.");
}

// --- 11. System overview ----------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Implementation" });
  s.addText("System overview", { placeholder: "title" });
  s.addImage({ path: img("assets/arch_proposed.png"), x: 1.42, y: 1.28, w: 10.5, h: 6.05,
    objectName: "arch-proposed" });
  s.addNotes("Compare this with the previous slide. The data, model and output layers are the same " +
    "shape as everyone else's. The middle column - calibrate, conformal quantile, endpoint band - " +
    "is what the existing workflow has no equivalent of.");
}

// --- 12. Methodology --------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Implementation" });
  s.addText("Methodology and algorithms", { placeholder: "title" });

  s.addText("1.  Predictor", { x: 0.55, y: 1.25, w: 6.0, h: 0.3, fontSize: 14, bold: true,
    color: C.text2, isTextBox: true });
  s.addText([
    { text: "Morgan fingerprint", options: { bold: true } },
    { text: " (radius 2, 2048 bits, chirality kept) \u2192 " },
    { text: "random forest", options: { bold: true } },
    { text: " of 500 trees, fitted per target on the training split only.\n" },
    { text: "VDss also takes physicochemical descriptors; clearance does not benefit from them. " +
      "That was measured, not assumed.\n" },
    { text: "Per-drug uncertainty = the standard deviation across the 500 trees.", options: { italic: true } },
  ], { x: 0.55, y: 1.58, w: 6.0, h: 1.35, fontSize: 12, color: C.text1, isTextBox: true });

  s.addText("2.  Split conformal calibration", { x: 0.55, y: 3.0, w: 6.0, h: 0.3, fontSize: 14,
    bold: true, color: C.text2, isTextBox: true });
  card(s, { x: 0.55, y: 3.33, w: 6.0, h: 1.62, name: "conf-card" });
  s.addText([
    { text: "Take the absolute errors on the calibration split. The band's half-width is the quantile\n",
      options: { fontSize: 11.5 } },
    { text: "\u2308 (n+1)(1\u2212\u03B1) \u2309 \u00F7 n\n", options: { bold: true, fontSize: 14, color: THEME.colors.dk2 } },
    { text: "At n = 183 and a 90% level this is 166/183 = ", options: { fontSize: 11.5 } },
    { text: "90.71%", options: { bold: true, fontSize: 11.5, color: THEME.colors.accent2 } },
    { text: " \u2014 the 90.71st percentile, not the 90th. That correction is what makes coverage " +
      "\u201Cat least 90%\u201D rather than \u201Croughly 90%\u201D.", options: { fontSize: 11.5 } },
  ], { x: 0.8, y: 3.43, w: 5.5, h: 1.46, color: C.text1, isTextBox: true });

  s.addText("3.  Simulation", { x: 0.55, y: 5.05, w: 6.0, h: 0.3, fontSize: 14, bold: true,
    color: C.text2, isTextBox: true });
  s.addText("One-compartment IV model. The band is symmetric in log space, so it is multiplicative " +
    "on the real scale: half-width q means a factor of 10^q.",
    { x: 0.55, y: 5.36, w: 6.0, h: 0.52, fontSize: 12, color: C.text1, isTextBox: true });

  s.addText("4.  Two bands, never merged", { x: 0.55, y: 5.92, w: 6.0, h: 0.3, fontSize: 14,
    bold: true, color: C.text2, isTextBox: true });
  s.addText("The conformal band is measured and carries a coverage claim. The population " +
    "band (30% variability) is assumed and carries none.",
    { x: 0.55, y: 6.23, w: 6.0, h: 0.52, fontSize: 12, color: C.text1, isTextBox: true });

  s.addImage({ path: img("studies/adaptive_intervals/fig_adaptive_intervals.png"),
    x: 6.85, y: 1.3, w: 5.9, h: 4.16, objectName: "fig-adaptive" });
  s.addText("Per-drug interval widths. Normalising by the model's own disagreement widens the band " +
    "for drugs it is unsure about, at the same overall coverage: the most confident quarter reaches " +
    "\u00B14.3-fold and the least confident \u00B113.9-fold, against a fixed \u00B18.7-fold.",
    { x: 6.85, y: 5.55, w: 5.9, h: 1.0, fontSize: 10.5, color: THEME.colors.accent5, isTextBox: true });

  s.addNotes("The ceiling-bracket formula is the most technical thing in the deck. If asked why not " +
    "just the 90th percentile: because then coverage is approximate rather than guaranteed.");
}

pres.addSection({ title: "Closing" });

// --- 13. Conclusion ---------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CLOSING_DARK", sectionTitle: "Closing" });
  s.addText("Conclusion", { placeholder: "title" });

  [["A band with a promise, and the promise is kept",
    "At a 90% nominal level the AUC band covers 91.8% of 183 held-out drugs. Across four confidence levels and two endpoints, all eight measurements sit inside the confidence interval of what was promised."],
   ["The transfer to the reported endpoint is exact",
    "Because AUC and bolus Cmax each depend on one parameter, the error on the endpoint equals the error on the parameter identically \u2014 so several hundred measurements calibrate the band, and it does not depend on scarce curves."],
   ["Propagating parameter intervals is valid but unusable",
    "The envelope over-covers at 25,619-fold wide against the endpoint route's 37-fold, and sampling inside it \u2014 the construction that looks most like a confidence band \u2014 guarantees nothing at all."],
   ["Similarity-based applicability domains do not work here",
    "Structural similarity to the training set carries no information about this model's error (Spearman \u22120.002); the model's own disagreement does (+0.307 and +0.434)."],
   ["The cost is stated, not hidden",
    "A 90% band spans 8.7-fold either side. That is wide, and it is what a defensible claim on this data costs. Our accuracy (R\u00B2 0.336 and 0.503) is below published figures measured without a scaffold split, and is not the contribution."],
  ].forEach(([h, b], i) => {
    const y = 1.32 + i * 1.03;
    s.addShape(pres.ShapeType.ellipse, { x: 0.6, y: y + 0.12, w: 0.5, h: 0.5,
      fill: { color: THEME.colors.accent2 }, objectName: `cdot-${i}` });
    s.addText(String(i + 1), { x: 0.6, y: y + 0.12, w: 0.5, h: 0.5, fontSize: 15, bold: true,
      color: "04252E", align: "center", valign: "middle", isTextBox: true, margin: 0 });
    s.addText(h, { x: 1.3, y: y, w: 11.4, h: 0.33, fontSize: 15, bold: true,
      color: THEME.colors.accent1, isTextBox: true, margin: 0, valign: "middle" });
    s.addText(b, { x: 1.3, y: y + 0.33, w: 11.4, h: 0.66, fontSize: 12, color: "DCE9EC",
      isTextBox: true, margin: 0 });
  });

  s.addText("The contribution is the calibration layer, not the predictor.", { x: 0.6, y: 6.55,
    w: 12.1, h: 0.34, fontSize: 13, italic: true, bold: true, color: THEME.colors.accent2,
    align: "center", isTextBox: true });
}

// --- 14. Future work --------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Closing" });
  s.addText("Future work", { placeholder: "title" });

  [["More measured human curves",
    "The single most valuable addition. A concentration-level coverage figure, rather than one on endpoints only, needs a profile set an order of magnitude larger than three.", THEME.colors.accent2],
   ["Two-compartment model",
    "Our one-compartment model under-predicts the peak in a known direction \u2014 79 ng/mL against an observed 2,700 for doxorubicin. A second compartment fixes the curve's head and its slow terminal phase.", THEME.colors.accent1],
   ["Multi-task learning, behind a safety check",
    "Fraction-unbound and permeability as auxiliary tasks. Prepared but deliberately not run: a shared encoder fits the representation to calibration and test drugs too, which would void every coverage number.", THEME.colors.accent1],
   ["Oral dosing and multiple doses",
    "Everything here is a single intravenous dose in adults. Absorption, repeated dosing, and paediatric or organ-impairment adjustment are out of scope today.", THEME.colors.accent5],
   ["Conditional rather than marginal coverage",
    "Our guarantee holds across the population of drugs, not for a named drug. Per-drug widths improve the ordering but do not convert the guarantee.", THEME.colors.accent5],
  ].forEach(([h, b, col], i) => {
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

  s.addText("Item 1 is highlighted because it would change what this project can claim, rather than " +
    "only how well it performs.", { x: 0.55, y: 6.72, w: 12.2, h: 0.3, fontSize: 11, italic: true,
    color: "8A5A00", isTextBox: true, margin: 0 });
}

// --- 15. References ---------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Closing" });
  s.addText("References", { placeholder: "title" });
  const refs = [
    "[1]  Y. Jia et al., \u201CMachine Learning and Hybrid Modeling Approaches for Predicting Human Pharmacokinetics\u201D, Journal of Medicinal Chemistry, vol. 68, no. 7, pp. 7737\u20137750, 2025, doi: 10.1021/acs.jmedchem.5c00340.  Open access at PMC11998014.  Figure 1 of this paper is reproduced on slide 6 under CC-BY-NC-ND 4.0.",
    "[2]  F. Lombardo, G. Berellini and R. S. Obach, \u201CTrend Analysis of a Database of Intravenous Pharmacokinetic Parameters in Humans for 1352 Drug Compounds\u201D, Drug Metabolism and Disposition, vol. 46, no. 11, pp. 1466\u20131477, 2018, doi: 10.1124/dmd.118.082966.",
    "[3]  V. Vovk, A. Gammerman and G. Shafer, Algorithmic Learning in a Random World. Springer, 2005, doi: 10.1007/b106715.",
    "[4]  J. Lei, M. G\u2019Sell, A. Rinaldo, R. J. Tibshirani and L. Wasserman, \u201CDistribution-Free Predictive Inference for Regression\u201D, Journal of the American Statistical Association, vol. 113, no. 523, pp. 1094\u20131111, 2018, doi: 10.1080/01621459.2017.1307116.",
    "[5]  G. W. Bemis and M. A. Murcko, \u201CThe Properties of Known Drugs. 1. Molecular Frameworks\u201D, Journal of Medicinal Chemistry, vol. 39, no. 15, pp. 2887\u20132893, 1996, doi: 10.1021/jm9602928.",
    "[6]  C. Leuratti et al., \u201CPharmacokinetics of Diclofenac after Intravenous Administration\u201D, European Journal of Drug Metabolism and Pharmacokinetics, vol. 44, pp. 681\u2013689, 2019, doi: 10.1007/s13318-019-00558-8.  PMC6746683.",
    "[7]  V. M. Villalobos et al., \u201CPharmacokinetics of Doxorubicin\u201D, Cancer Medicine, vol. 9, pp. 882\u2013893, 2020, doi: 10.1002/cam4.2728.  PMC6997100.",
  ];
  s.addText(refs.map((t, i) => ({ text: t, options: { breakLine: i < refs.length - 1 } })),
    { x: 0.55, y: 1.32, w: 12.2, h: 3.85, fontSize: 11.5, color: C.text1, isTextBox: true,
      paraSpaceAfter: 8 });

  card(s, { x: 0.55, y: 5.25, w: 12.2, h: 0.85, fill: "FDF0D6", name: "ref-gap" });
  s.addText([
    { text: "[8]  Li et al. (2024), cited for a clearance R\u00B2 of 0.546  \u2014  ", options: { bold: true, color: "8A5A00" } },
    { text: "reference incomplete. The figure appears in our comparison and no full bibliographic " +
      "record for it exists in the project yet. It is flagged rather than filled in from memory, " +
      "and will be supplied at source or removed along with the figure.", options: { color: "5C4200" } },
  ], { x: 0.8, y: 5.37, w: 11.7, h: 0.65, fontSize: 12, isTextBox: true });

  s.addText("Code, data, frozen splits, the fitted model and every figure of ours:  github.com/Yasaswini-ch/mol2pat",
    { x: 0.55, y: 6.3, w: 12.2, h: 0.35, fontSize: 13, bold: true, color: C.text2, isTextBox: true });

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
