# Module 9 Quick Reference: Cheat Sheet & Glossary

Summary document for the **`Resources`** button in Module 9 (`MSA Connection to SPC`: `Why MSA Before SPC`, `Gage R&R`, `Bias / Linearity / Stability` & `Attribute Kappa`)

---

## 1. Core Equation & Resolution Rule
$$\sigma^2_{\text{observed}} = \sigma^2_{\text{part}} + \sigma^2_{\text{gage}}$$
- **10-to-1 Resolution Rule:** Gage resolution (`Resolution`) must be $\le \frac{1}{10} \times \text{Tolerance}$

---

## 2. Gage R&R Acceptance Criteria (AIAG MSA 4th Edition)

| Metric | Formula | Pass (`Acceptable`) | Conditional (`Marginal`) | Fail (`Unacceptable`) |
|---|---|---|---|---|
| **`%GRR (%SV)`** *(vs TV)* | $\frac{\text{GRR}}{\text{TV}} \times 100\%$ | **`≤ 10%`** | `> 10% – 30%` | **`> 30%`** |
| **`%Tolerance`** *(plant decision basis)* | $\frac{6 \times \text{GRR}}{\text{USL} - \text{LSL}} \times 100\%$ | **`≤ 10%`** | `> 10% – 30%` | **`> 30%`** |
| **`ndc`** *(Distinct Categories)* | $\text{int}\!\left(1.41 \times \frac{\text{PV}}{\text{GRR}}\right)$ | **`>= 5`** | `—` | **`< 5`** |

- **Must pass both `%GRR` and `ndc`** · When both `%Tolerance` and `%SV` exist, use `%Tolerance`

- **If `EV > AV`:** Repair/improve the measuring instrument, measurement fixture, or increase gage resolution
- **If `AV > EV`:** Standardize the measurement method (`WI`), use a **Ratchet Stop Micrometer**, and train Appraisers

---

## 3. Accuracy: Bias, Linearity, Stability & Attribute Kappa
- **Bias:** $\bar{X}_{\text{obs}} - \text{Reference}$ (`0` must fall within the `95% CI`)
- **Linearity:** Check Bias with **5 sizes** of Master covering the Operating Range (Slope should be close to `0`)
- **Stability:** Measure the Master Check Standard every shift/day and plot on an **$\bar{X}$-$R$ Control Chart**
- **Attribute MSA (`Kappa`):** $\kappa \ge 0.75$ (Good) | $< 0.40$ (Poor — use Visual Boundary Samples)

---

## 4. Glossary

| Term (EN) | Meaning (EN) |
|---|---|
| **MSA (Measurement Systems Analysis)** | Analysis of the capability and reliability of a measurement system |
| **Repeatability (`EV`)** | Variation when the same appraiser uses the same gage to measure the same part repeatedly |
| **Reproducibility (`AV`)** | Variation in the average of measurements made by different appraisers |
| **`ndc` (Number of Distinct Categories)** | Number of data categories that the measurement system can distinguish (must be `>= 5` to be usable) |
| **Bias** | Systematic difference between the average observed measurement and the reference standard value |
| **Linearity** | Consistency of Bias across the operating range of the measuring instrument |
| **Stability** | Consistency of the measurement system over time |
| **Kappa ($\kappa$)** | Index measuring agreement in Attribute (Pass/Fail) inspection |