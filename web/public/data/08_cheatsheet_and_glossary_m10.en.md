# Module 10 Quick Reference: Capstone Master Cheat Sheet

Summary document for the **`Resources`** button in Module 10 (Summary of 4 AIAG case studies and key formulas across the entire course)

---

## 1. Summary Table of 4 Industrial Case Studies (AIAG-Based)

| Case | Process | Data & Subgroup Size | Chart Used | Key Criteria / Results |
|---|---|---|---|---|
| **Case 1** | **Machining** (`Shaft OD`) | Variable, `n = 5` | **`X̄-R` + `Cp/Cpk`** | `UCL_X = 30.0028`, `Cpk = 8.08` → Detects Tool Wear `SG-16..20` |
| **Case 2** | **Assembly** (`Bolt Torque`) | Variable, `n = 1` (PLC) | **`I-MR`** | `LCL_I = 24.19` → Detects Clutch Slippage `PT-21..25` before breaching `LSL` |
| **Case 3** | **Defect Monitoring** | Attribute (variable `n_i`) | **`p` & `u` Chart** | `LOT-13` OOC `p` (`0.0875`), `LOT-17` OOC `u` (`0.1500`) |
| **Case 4** | **PPAP Release** (`Bracket`) | `100` pcs (`20 × 5`) | **3 Gates + `Cpk`** | `Cpk = 2.44 >= 1.67` (AIAG, Automotive) → **Meets the factory criterion; propose for PPAP Release approval** |

---

## 2. Master SPC Deployment Checklist (10-Module Integration)
1. **CTQ & MSA First:** Select CTQ from PFMEA → verify `10-to-1` Resolution, Bias/Linearity, and Gage R&R (`%GRR ≤ 10%`, `ndc >= 5`)
2. **Chart & Subgroup:** Choose the right Chart (`I-MR`, `X̄-R`, `X̄-S`, `p, np, c, u`) and collect Rational Subgroups continuously without mixing Streams
3. **Rules & OCAP:** Set `Mandatory Rules` + `>= 1 Optional Rule` → on OOC, execute **Pause → Contain Backtrack → Verify Gage/Data → 7 QC + 5 Why + Poka-Yoke**
4. **Sustain:** Audit shop-floor discipline with **LPA (`AIAG CQI-8`)** and update **PFMEA / Control Plan** in a closed loop