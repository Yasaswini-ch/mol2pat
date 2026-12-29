# P2 Human Verification — `data/profiles/profiles.csv` (35 rows)

**Verified by:** Divya (P2) · **Date:** 29 Dec 2026
**Action:** Read-only check against the three PDF figures. **`data/profiles/profiles.csv` was NOT edited** — reporting observations and citation mismatches only.

## 1. Midazolam (15 rows) — `1742-4682-4-13.pdf` (PMC1853074), Fig 2 top panel, p. 4
* **Source / Author mismatch:** CSV cites "Kuepfer 2007"; the PDF first author for `doi:10.1186/1742-4682-4-13` is **Vossen et al. (2007)** (with Mandema et al. data re-plotted).
* **Curve observations:**
  * Checked the top panel (`MIDAZOLAM`, semi-log `µmol/L`, converted at MW `325.77 g/mol`) and black dots (experimental data).
  * 15 black dots match the 15 CSV rows overall, though minor fluctuations/deviations appear when reading by eye on the semi-log y-axis (within ~10–15% tolerance noted in D-047; digitisation of a digitisation).
    * Largest visual ambiguity/deviation spots when re-reading by eye:
    * **`0.08 h` (`22.2 ng/mL`) and `0.17–0.25 h` (`136.8–120.5 ng/mL`):** very tight horizontal clustering around the peak with a sharp jump on the semi-log y-axis.
    * **`4.0–5.0 h` (`10.8–6.5 ng/mL`):** the experimental black dots sit noticeably below the solid simulation line, so eye readings easily shift if compared to the line instead of the dots.

## 2. Diclofenac (11 rows) — `13318_2019_Article_558.pdf` (PMC6746683), Fig 1, p. 6
* **Source:** Matches **Leuratti et al. (2019)** (`doi:10.1007/s13318-019-00558-8`).
* **Curve observations:**
  * Checked the 5-s i.v. bolus curve (linear y-axis, `ng/mL`).
  * Early points (`0.05–0.50 h`) and overall shape match; `Cmax` at `0.05 h` is `17,800 ng/mL` vs reported Table 2 `17,712.50 ng/mL` (+0.5%).
  * Late points (`0.67–2.0 h`, below `1,500 ng/mL`) sit tightly near the linear x-axis, consistent with D-054 (prefer `endpoints.csv` for AUC).

## 3. Doxorubicin (9 rows) — `CAM4-9-882.pdf` (PMC6997100), Fig 1A Part A, p. 7
* **Source / Author mismatch:** CSV cites "Chiorean 2020"; the PDF first author for `doi:10.1002/cam4.2728` is **Villalobos et al. (2020)**.
* **Curve observations:**
  * Checked Part A `75 mg/m²` doxorubicin-only curve (semi-log, `ng/mL`, arithmetic mean).
  * All 9 points (`0.25–72 h`) match the plotted curve closely; peak `2,700 ng/mL` at `0.25 h` aligns with Table 3 geometric mean `2,570 ng/mL`.
* **Table 1 Part A confirmation (`CAM4-9-882.pdf`, journal p. 885):**
  * Confirmed **81.6 kg** (mean weight, SD 17.3) and **1.9 m²** (mean BSA, SD 0.2) are from the **Part A (`n = 25`)** column, not Overall (`n = 49`: 83.5 kg, 2.0 m²).
  * Dose calculation confirmed: `75 mg/m² × 1.9 m² ÷ 81.6 kg = 1.746 mg/kg`[cite: 29].
