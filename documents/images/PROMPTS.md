# Image prompts for the Molecule to Patient docs

Prompts for a matching set of explanatory images, in the visual style of the
Affinity repo's `docs/images`. Facts checked against the repo on 29 Dec 2026;
rechecked 2 Jan 2027, when the only stale number was the test count
(289 → 359). Every other figure in this file — the coverage table in
prompt 8, the fold widths in 9, the accept/decline figures in 14, the R² and
8.7× in 17, the split and discard counts in 5 and 10 — re-verified against
`documents/RESULTS.md`, `documents/DECISIONS.md` and the CSV headers
themselves.

**Eleven of the nineteen images have been rendered and committed beside this
file.** Still missing: 0 (logo), 3, 4, 5, 6, 8, 10 and 16.

## How to use this

1. Generate the **logo** first (prompt 0) and save it as `logo.png`.
2. For every other image, paste the **style block**, then the image's prompt,
   in one message. Attach `logo.png`, plus one finished image you like as a
   style reference. That reference does more for consistency than any wording.
3. Ask for 16:9 at the highest resolution offered.
4. Read every word and number in the result against the prompt. To fix a slip:
   *"Keep everything identical. Only change the text 'X' to 'Y'."*
5. Save under the filename given with each prompt.

**Best order:** 0, 1, 2, 3, 5, 7, 8. Those seven tell the whole story. The rest
support specific documents.

---

## Style block (paste before every prompt except the logo)

```text
STYLE. Follow exactly. This is one image in a matching set.

Format: 16:9 landscape technical infographic, crisp flat vector look, like a
polished product-documentation slide. High resolution, sharp text.

Background: very pale blue-white (#F3F8FE) with a barely visible soft blue glow
in the top-right corner. No pattern, no texture.

Colours, each with one fixed meaning:
- Navy #0C224A: titles and main text
- Slate #546376: subtitles and secondary text
- Blue #257DE0: predictions, main flow, arrows
- Light blue #C5DDF9: uncertainty bands
- Teal #14A098: guaranteed, checked or passed
- Orange #F47230: the molecule, and the single most important highlight
- Coral red #E5554F: problems, failures and forbidden routes only

Cards: white, 16px rounded corners, 1px pale blue border (#D5E3F2), very soft
shadow. Generous padding.
Icons: simple two-tone line icons inside pale tinted circles, all with the same
stroke weight.
Arrows: thin, straight or right-angled, small solid heads. They never cross
text or each other.
Type: Inter or a similar clean sans-serif. Bold navy title, regular slate
subtitle, bold card headings, regular card text. Nothing smaller than is
comfortable to read when the image is 900px wide.
Layout: strict grid, equal gaps, equal card sizes within a row, wide margins.
Place the attached logo small in the top-left corner, unchanged.

TEXT RULES. Render only the text written in quotes in the prompt, spelled
exactly. Do not add captions, numbers, labels, logos or watermarks. Do not
repeat any label.

AVOID: photorealism, 3D renders, dark backgrounds, neon, glowing DNA helixes,
robots, brains, stock-photo doctors, heavy gradients, clutter, and chemical
structures with impossible bonds.
```

---

## 0. Logo · `logo.png`

```text
Design a simple app-style logo mark on a plain white background, square format.

Concept: a molecule becoming a patient's blood-concentration curve. A clean
hexagon outline in orange (#F47230) sits on the left. From its right-hand
vertex a smooth line in blue (#257DE0) starts high and falls in a gentle
exponential decay to the right. A soft light-blue band (#C5DDF9) surrounds the
line, following its shape.

Flat vector, bold even strokes, rounded line ends, balanced and centred, still
recognisable at 32 pixels. No text, no letters, no gradients, no shadow, no
extra shapes.
```

---

## 1. Cover · `Cover Page Diagram.png`

```text
Create a clean, spacious cover image.

Upper centre, stacked and centred:
- small orange outlined pill: "UNCERTAINTY-AWARE PHARMACOKINETICS"
- very large bold navy title: "From Molecule to Patient"
- slate subtitle: "Predicting a drug's human blood curve, and saying how sure we are"

Middle: three equal white cards in a row, joined by two thin orange arrows.
Each has an icon in a pale circle, a bold heading and one slate line.
1. hexagon molecule icon, "Molecule", "Chemical structure"
2. bar-with-range icon, "Calibrated Model", "Prediction plus honest range"
3. falling curve inside a soft band icon, "Human Curve", "Drug level over time"

Bottom centre: one wide white card with a small orange heading "THE TEAM" and
one navy line "Yasaswini  |  Divya  |  Sravani  |  Siri"

Leave plenty of empty space. This should feel calm and confident.
```

## 2. Problem statement · `Problem Statement diagram.png`

```text
Title, top left: "Problem Statement"
Subtitle: "Why a single predicted number is not enough"

Centre: a friendly flat illustration of a scientist at a laptop inside a pale
blue circle, with a speech bubble containing "?". Caption below, bold:
"Which molecule do we trust?"

Two white cards on the left and two on the right, equal sizes. Each has a coral
circle with a white cross, a bold heading and one slate line.
Left top: "One number, no range", "The model never says how unsure it is"
Left bottom: "Confident but wrong", "A bad estimate can mean a bad dose"
Right top: "Slow to measure", "Real curves need human studies"
Right bottom: "Known gap", "Papers call for intervals, few provide them"

Bottom: a full-width light-blue rounded bar with a target icon and the text
"Need: a predicted curve with a range that is proven to hold."
Make "Need:" bold.
```

## 3. Proposed solution · `Proposed Solution diagram.png`

```text
Title: "Proposed Solution"
Subtitle: "From structure to a curve we can check"

Top row: six equal white cards with blue outlines, joined left to right by small
blue arrows. Each has a blue numbered pill on its top edge, a small illustration,
a bold heading, and exactly the three short lines given. Render those lines and
no others.

"01" "Structure"
  "A SMILES string in"
  "One molecule at a time"
  "No 3D structure needed"

"02" "Clean and Standardise"
  "Strip salts, canonicalise"
  "Drop anything above 900 Da"
  "One InChIKey per compound"

"03" "Predict CL and VDss"
  "Morgan fingerprint, 2048 bits"
  "Random forest, 500 trees"
  "Descriptors for VDss only"

"04" "Calibrate the Range"
  "183 drugs held back, never trained on"
  "Rank how wrong the model was on each"
  "Take the 90.71st percentile as q"

"05" "Simulate the Curve"
  "One-compartment IV model"
  "1,000 virtual patients at 30% CV"
  "Band goes on the reported exposure"

"06" "Check Against Truth"
  "How often does the truth land inside?"
  "91.8% against a 90% promise"
  "Measured on 183 unseen drugs"

Below: a full-width solid blue bar with white text "TWO RANGES, NEVER MERGED"

Below that: two large panels side by side.
Left panel, teal outline, teal heading "Calibrated interval". Three teal rows
with white text:
"How wrong could the model be?"
"Comes from measured errors"
"Carries a coverage guarantee"
Right panel, slate outline, slate heading "Population band". Three slate rows
with white text:
"How much do people differ?"
"Assumes 30% variation"
"Carries no guarantee"

Keep a clear gap between the panels, with no arrow or overlap between them.

DO NOT write "propagate", or any line about pushing CL and VDss ranges through
the simulator. The band is calibrated on the reported exposure. Propagating
parameter ranges is the route this project exists to reject.
```

## 4. How it works, in plain language · `How Molecule to Patient Works.png`

```text
Title, centred: "How It Works, in Plain Language"
Subtitle: "Four ideas, no pharmacology needed"

A 2 by 2 grid of large equal white cards. Each has a simple illustration on the
left, and a numbered heading and short text on the right.

"1. Two numbers describe a drug"
"How fast the body clears it, and how widely it spreads."
Illustration: a water tank with a tap draining it.

"2. Two numbers draw the curve"
"Spread sets the starting height. Clearance and spread set how fast it falls."
Illustration: a smooth falling blue curve on two plain axes.

"3. Past mistakes set the range"
"We test on 183 unseen drugs and measure how far off we were."
Illustration: a row of vertical error bars sorted from short to tall, with one
near the tall end highlighted in orange.

"4. Then we check the promise"
"A 90% range should hold the truth about 9 times in 10."
Illustration: ten dots in a row, nine teal and one coral.
```

---

## 5. Complete system architecture · `Complete System Architecture.png`

```text
Title, centred: "Molecule to Patient: Complete System Architecture"
Subtitle: "Four stages, from a structure to a checked human curve"

Dense but orderly layered diagram. Each layer is a full-width panel with a
coloured header strip and an icon, holding equal white cards. Each card has an
icon, a bold name and exactly the one slate line given. Thin arrows connect the
layers downward.

Layer 1, orange header "Data"
"Lombardo 2018": "1,283 human IV records of clearance and volume"
"Standardise": "Salt strip, MolVS, InChIKey, drop above 900 Da"
"Frozen splits": "852 train / 183 calibrate / 183 test, split by scaffold"
"Curated curves": "3 measured human curves, read from published papers"

Layer 2, blue header "Stage 1: Predict"
"Morgan fingerprint": "2048 bits, radius 2, chirality kept"
"RDKit descriptors": "Added for VDss only. Measured, not assumed"
"Random forests": "500 trees per target. This is the model of record"

Arrow label: "CL and VDss, both on a log10 scale"

Layer 3, two panels side by side with a clear gap:
Left panel, teal header "Stage 2: Calibrate"
"Split conformal": "Errors measured on the 183 calibration drugs"
"AUC interval": "90.71st percentile gives q = 0.94, a factor of 8.7"
Right panel, blue header "Stage 3: Simulate"
"One-compartment IV": "A full curve from those two numbers alone"
"Virtual patients": "1,000 draws at 30% CV, always reported separately"

Layer 4, navy header "Stage 4: Evaluate"
"Coverage": "91.8% of truths inside a 90% band, on 183 unseen drugs"
"Fold error": "GMFE 2.48 on clearance, 2.22 on volume"
"Physical checks": "Catches unit slips and impossible curves"

Bottom strip, pale blue, heading "Outputs", with three small pills:
"Results tables", "Interactive web page", "Compound ranking"

DO NOT add Chemprop, GNN, D-MPNN or deep learning anywhere. The reported
numbers come from random forests. DO NOT add an LLM or AI agent layer, or put
"AI" in any header. No code calls an LLM.
```

## 6. Technology stack · `Technology Stack diagram.png`

```text
Title: "Technology Stack"
Subtitle: "Built entirely on open tools"

One large white rounded panel with eight rows, alternating white and very pale
blue. Bold navy label on the left, small white pills with icons on the right.
Use simple generic icons, not invented brand logos. Render exactly these eight
rows, in this order, and no others.

"Language": "Python 3.11+"
"Chemistry": "RDKit", "MolVS"
"Models": "scikit-learn - random forest, the model of record", "Chemprop - tested, not adopted"
"Numerics": "NumPy", "SciPy", "pandas"
"Charts": "Matplotlib"
"Frontend": "HTML", "CSS", "JavaScript"
"Testing": "pytest"
"Environment": "Docker", "Make"

Right of the panel, three small stacked white cards:
"359 tests"
"Pinned versions"
"Checksummed data"

DO NOT add a deep learning, GNN or D-MPNN row, and do not put Chemprop ahead of
scikit-learn. DO NOT add an "AI orchestration" or "LLM agent" row. DO NOT list
an editor or IDE such as VS Code: it is not a dependency.
```

## 7. Conformal calibration · `Conformal Calibration diagram.png`

```text
Title, centred: "How the Range Earns Its Guarantee"
Subtitle: "Split conformal prediction in five steps"

Five equal white cards in a row joined by blue arrows. Each has a numbered teal
circle, a small illustration, a bold heading and one slate line.
1. "Hold drugs back", "183 the model never trained on". Illustration: a
   small group of dots set apart from a larger group.
2. "Predict them", "Compare with the known values". Illustration: pairs of
   blue and navy dots joined by short lines.
3. "Sort the errors", "Smallest to largest". Illustration: vertical bars
   rising left to right.
4. "Pick the 90% mark", "Call this width q". Illustration: the same bars,
   with a dashed orange line near the tall end labelled "q".
5. "Add it to every prediction", "Prediction plus or minus q".
   Illustration: a blue dot with a teal range bar above and below.

Bottom: two equal boxes side by side.
Teal box with a tick icon: "What it promises", "About 90% of drugs fall inside
their range, across the whole group."
Coral outlined box with a cross icon: "What it does not promise", "That any one
particular drug has a 90% chance."
```

## 8. Headline result · `Coverage Results diagram.png`

```text
Title: "Does the Range Hold?"
Subtitle: "Total drug exposure (AUC), 183 unseen test drugs, scaffold split"

Left third: a large white card with a teal ring gauge almost full. In its
centre, very large bold: "91.8%". Below: "of drugs inside a 90% range" and in
smaller slate text "168 of 183".

Right two thirds: a white card with the heading "Promised vs measured" and a
clean four-row table with columns "Promised", "Measured", "Range either side".
"95%"  "96.7%"  "22.1x"
"90%"  "91.8%"  "8.7x"
"80%"  "82.0%"  "4.3x"
"70%"  "67.8%"  "3.0x"
Highlight the 90% row in pale teal.

Bottom: a full-width light-blue bar with a balance icon and the text
"The range is wide because it is honest. Our claim is that it is right, not that it is narrow."

Do not draw any other chart. Do not add any other number.
```

## 9. Why we calibrate the endpoint · `Calibration Routes diagram.png`

```text
Title: "Three Ways to Put a Range on a Curve"
Subtitle: "Only one is both valid and useful"

Three tall equal white cards side by side. Each has a coloured top strip, a
small curve illustration, a bold heading, two short lines and a verdict pill at
the bottom.

Card 1, slate strip: "Combine both ranges"
Illustration: a blue falling curve inside a band so tall it nearly fills the
chart.
"Valid, but far too wide"
"25,619-fold at 1 hour"
Slate pill: "Valid, not useful"

Card 2, coral strip: "Sample inside the ranges"
Illustration: a tangle of thin curves forming a neat-looking band.
"Looks like a real range"
"Has no guarantee at all"
Coral pill: "Never do this"

Card 3, teal strip, slightly emphasised with a teal outline: "Calibrate the
reported value"
Illustration: a blue falling curve inside a moderate, even band.
"Valid and usable"
"37-fold at 1 hour"
Teal pill: "What we do"
```

---

## 10. Data flow · `Data Flow Diagram.png`

```text
Title: "Data Flow Diagram"
Subtitle: "From raw download to frozen splits"

A left-to-right flow. Rounded blue-outlined boxes are processes, white
cylinders are stored data, all joined by thin navy arrows.

Cylinder "Lombardo 2018 data", arrow labelled "1,247 drugs with both values"
Process "Clean structures", small text "Strip salts, canonicalise, drop above 900 Da"
Process "Make InChIKeys", small text "One ID per compound"
A coral dashed arrow drops from the cleaning process to a small coral-outlined
box "29 discarded, reasons logged"
Main arrow labelled "1,218 drugs"
Process "Balanced scaffold split", small text "No core structure shared between sets"

This splits into three stacked cylinders on the right:
blue "Train: 852", small text "Fit the model"
teal "Calibration: 183", small text "Measure errors, never train"
orange "Test: 183", small text "Report results"

Bottom: a full-width pale teal bar with a lock icon: "Splits are frozen. They are
never rebuilt."
```

## 11. Leakage prevention · `Leakage Prevention diagram.png`

```text
Small light-blue pill, centred: "DATA INTEGRITY"
Title, centred: "Keeping the Test Honest"
Subtitle: "Four ways results go wrong, and what stops each one"

Left: a pale coral panel with a coral header pill "What could go wrong". Four
white rounded rows, each with a coral cross, a bold heading and a slate line:
"Same drug twice", "Seen in training, then tested"
"Lookalike drugs", "Same core in both sets"
"Training on calibration", "The guarantee disappears"
"Quietly redoing splits", "Old results stop meaning anything"

Centre: a blue shield with a white tick and the text "Leakage checks". One arrow
enters from the left and one leaves to the right.

Right: a pale teal panel with a teal header pill "What stops it". Four matching
rows with teal ticks:
"InChIKey matching", "One ID per compound"
"Scaffold split", "New core structures at test time"
"Code guard", "Refuses to fit on calibration data"
"Frozen files", "A new split gets a new name"

Align each left row exactly with the right row that answers it.
```

## 12. Data files · `Data Model Diagram.png`

```text
Title, centred: "Data Files and Their Columns"
Subtitle: "CSV files linked by InChIKey"

Three table cards in a row, each with a navy header with white text and rows
below in a clean monospace-style font. Put "KEY" in bold orange beside inchikey.

Table "splits: train, calib, test"
KEY inchikey
smiles
cl_log10
vdss_log10
source

Table "profiles.csv"
KEY inchikey
name
time_h
conc_ng_ml
dose_mg_kg
infusion_min
source

Table "endpoints.csv"
KEY inchikey
name
auc_ng_h_ml
auc_basis
cmax_ng_ml
dose_mg_kg
n_subjects
dispersion
source

Thin connector lines join the three inchikey rows, each labelled "same compound".

Below, four small white pills under the heading "Fixed units":
"Clearance: L/h/kg", "Volume: L/kg", "Concentration: ng/mL", "Time: hours"
```

## 13. Sequence diagram · `Sequence Diagram.png`

```text
Title, centred: "Sequence Diagram"
Subtitle: "What happens when one molecule is predicted"

A UML sequence diagram. Five navy header boxes with white text across the top,
each with a dashed vertical lifeline:
"User", "pipeline.py", "predict.py", "simulate.py", "conformal.py"

Solid arrows are calls, dashed arrows are replies. Evenly spaced, top to bottom,
each label directly above its arrow:
1. User to pipeline.py: "1. SMILES and calibration errors"
2. pipeline.py to predict.py: "2. Predict parameters"
3. predict.py to pipeline.py, dashed: "3. CL and VDss"
4. pipeline.py to simulate.py: "4. Simulate 1,000 virtual patients"
5. simulate.py to pipeline.py, dashed: "5. Curves"
6. pipeline.py to conformal.py: "6. Find the 90% error width"
7. conformal.py to pipeline.py, dashed: "7. Width q"
8. pipeline.py to simulate.py: "8. Compute AUC"
9. simulate.py to pipeline.py, dashed: "9. AUC value"
10. pipeline.py to conformal.py: "10. Build AUC interval"
11. conformal.py to pipeline.py, dashed: "11. Interval"
12. pipeline.py to User, dashed: "12. Median curve, population band, AUC interval"

Every arrow must start and end exactly on the lifelines named.
```

## 14. Ranking decision flow · `Agent Decision Flow.png`

```text
Title: "Knowing When Not to Answer"
Subtitle: "Compounds with too wide a range are declined, not ranked"

Left to right flow:
White card "Compound" with an orange hexagon icon.
Blue-outlined card "Predict value and range".
Amber decision diamond "Range narrow enough?"
Up from the diamond, teal arrow labelled "Yes", to a teal card "Rank it".
Down from the diamond, coral arrow labelled "No", to a coral-outlined card
"Decline, and say why".

Below: a wide white card headed "Measured on 183 test drugs, clearance" with two
equal boxes:
Teal box: "117 accepted", "Average error 0.350"
Slate box: "66 declined", "Average error 0.473"
Small slate line under both: "Error in log10 units. Lower is better."

Do not draw a robot or a chat window.
```

---

## 15. Use cases · `Use Case Diagram.png`

```text
Title: "Use Case Diagram"
Subtitle: "Who uses the project, and for what"

UML use case diagram. A large white rounded boundary in the centre titled
"Molecule to Patient", holding seven equal blue-outlined ovals in two tidy
columns.
Left column: "Predict a human curve", "See the calibrated range", "Rank compounds", "Explore the web page"
Right column: "Curate a measured curve", "Rebuild the results", "Run the tests"

Simple line-figure actors outside the boundary:
Left side: "Researcher", joined by thin lines to all four ovals in the left column.
Right side: "Team member", joined by thin lines to all three ovals in the right column.

Lines must not cross.
```

## 16. What is new · `Research Gap diagram.png`

```text
Title: "Where This Project Fits"
Subtitle: "Three mature pieces, joined for the first time to our knowledge"

Left: three stacked white cards, each with an icon, a bold heading, a slate line
and a small slate pill reading "Exists".
"Predict drug properties", "Structure to clearance and volume"
"Simulate the curve", "Two numbers to a full curve"
"Conformal ranges", "Guaranteed intervals, used in other fields"

Three blue arrows converge from these cards on one large card on the right with
a strong orange outline and an orange pill reading "Our contribution":
"A calibrated range, carried to human exposure"
"With its coverage actually measured"

Bottom: a pale blue bar with the text "We extend Jia et al. 2025, which predicts
human curves as single estimates."
```

## 17. Known limits · `Known Limitations diagram.png`

```text
Title: "What We Do Not Claim"
Subtitle: "Limits stated up front"

A 3 by 2 grid of equal white cards. Each has a slate line icon in a pale circle,
a bold heading and one slate line. Neutral and calm, no red and no warning signs.
"Group guarantee only", "Not a promise about one drug"
"Three measured curves", "A sanity check, not validation"
"Wide ranges", "8.7x either side at 90%"
"Modest point accuracy", "Clearance R² 0.336, VDss R² 0.503"
"One-compartment model", "Peak level tends to read low"
"Assumed patient spread", "30% is stated, not measured"

Bottom: a pale teal bar with the text "The coverage result rests on 183 drugs,
not on the three curves."
```

## 18. Future scope · `Future Scope diagram.png`

```text
Title: "Future Scope"
Subtitle: "What comes next"

Left: one tall white card with a blue tick and the heading "Built Today". Seven
rows with small blue ticks:
"Structure cleaning and frozen splits"
"Clearance and volume models"
"Calibrated AUC interval"
"Curve simulator"
"Compound ranking that can decline"
"Three curated human curves"
"Interactive web page"

Right: a 3 by 2 grid of equal white cards, each with a blue icon in a pale
circle, a bold heading and one slate line:
"Better difficulty signal", "Know which drugs are hard"
"LLM assistant", "Ask questions in plain words"
"Two-compartment model", "Closer peak predictions"
"Measured patient spread", "Replace the 30% assumption"
"More human curves", "Beyond open-access papers"
"Reported endpoints", "Use values papers state directly"

Bottom: a thin timeline with three points: solid blue "Now", outlined blue
"15 Jan 2027: Integration handover", orange "1 Mar 2027: Submission"
```

---

## Slips the generator introduced, found 2 Jan 2027

Checked every word of the eleven rendered images against these prompts and
against the repo. **The five from prompts 7, 9, 11, 14 and 17 are clean.** The
other six each gained something the prompt never asked for, so rule 4 under
"How to use this" is not optional — a generator will invent plausible detail
in a gap:

| Image | What it says | What is true |
|---|---|---|
| use case, future scope | "Streamlit GUI", "Streamlit interface" | There is no Streamlit. `grep -ril streamlit` finds nothing; the frontend is `frontend/index.html` plus `css/` and `js/`, and prompt 6 says so |
| use case | "289 unit & integration tests" | 359. This one came from this file and is now fixed |
| data files | a `splits.csv` with a `split` column | No such file and no such column. Three files — `train.csv`, `calib.csv`, `test.csv` — and membership is which file a row is in. Prompt 12 had it right |
| sequence | `q_AUC = 0.94`, then `AUC 1420` and interval `[410, 4920]` | Those contradict each other. q = 0.941 in log10 is ×/÷ 8.73, so 1420 gives [163, 12396]. The shown interval implies q = 0.54 |
| cover | conformal "trained on 183 calibration drugs" | **Calibrated** on them, never trained. I-4 backwards |
| cover | Sravani "Data Engineering & Evaluation", Siri "Web Interface & Pipeline" | Swapped. P3 owns Track D, the simulator; P4 owns Track B, profiles and evaluation. CLAUDE.md §5 is the authority |

The arithmetic one is the lesson: a generator will render a formula and a
worked example that do not agree, and both look right. **Never let an image
carry a number a reader could recompute** — that is the last rule in the
section below, and the sequence diagram broke it.

---

## Keep these right when you edit a prompt

- **Leave no gap for the generator to fill.** Every slip found so far landed in
  a place the prompt left open: a card with a heading and no body, a row with a
  label and no content. The generator fills those with something plausible and
  wrong - Streamlit, a `split` column, an LLM agent. Write every line you want,
  and write a DO NOT line for the wrong thing it is most likely to reach for.
  The prompts should also be detailed enough that the finished image explains
  itself on a projector without anyone narrating it.
- **Do not show Chemprop as the main model.** The reported numbers come from
  random forests. Chemprop was tested and kept, but not adopted (D-025).
- **Do not show a working LLM agent.** The ranking and decline logic is built;
  no code calls an LLM yet. That is why it sits under Future Scope.
- **Never merge the calibrated interval with the population band** (I-7).
- **Never write that one drug has 90% coverage.** The promise is about the group.
- **Never quote the three curves as validation** of the 91.8%.
- If results are regenerated, update prompts 8, 9, 14 and 17 first.
- Use the real plots in `results/` and `studies/` wherever a reader needs data.
  An image generator draws charts that look right and are not.
