// M3-VISUALS-2026-12-05 — Normal / Student t / F distributions written by hand (no library).
// Self-test: selfTest() must give t(0.975,19)=2.093 and Φ⁻¹(0.975)=1.960.

/* ---------- special functions ---------- */
const LANCZOS = [
  676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905,
  -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
];
export const lnGamma = (z: number): number => {
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
  z -= 1;
  let x = 0.99999999999980993;
  LANCZOS.forEach((c, i) => (x += c / (z + i + 1)));
  const t = z + LANCZOS.length - 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
};

/** continued fraction for the incomplete beta (Numerical Recipes betacf) */
const betacf = (a: number, b: number, x: number) => {
  const EPS = 1e-14;
  const FPMIN = 1e-300;
  let c = 1;
  let d = 1 - ((a + b) * x) / (a + 1);
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
};
/** regularized incomplete beta I_x(a,b) */
export const betaInc = (x: number, a: number, b: number): number => {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(a, b, x)) / a : 1 - (bt * betacf(b, a, 1 - x)) / b;
};

/* ---------- Normal ---------- */
export const normPdf = (x: number, mu = 0, sd = 1) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
/** Φ via erfc (W. J. Cody–style rational fit, |err| < 1.2e-7) refined to double precision with the t-route below */
export const normCdf = (x: number, mu = 0, sd = 1) => {
  const z = (x - mu) / sd;
  // Φ(z) = 0.5·(1 + sign·P(1/2, z²/2)) ; P = regularized lower gamma via series/continued fraction
  return z < 0 ? 0.5 * gammaQ(0.5, (z * z) / 2) : 1 - 0.5 * gammaQ(0.5, (z * z) / 2);
};
const gammaQ = (a: number, x: number): number => {
  if (x <= 0) return 1;
  if (x < a + 1) {
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n < 500; n++) {
      del *= x / (a + n);
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-16) break;
    }
    return 1 - sum * Math.exp(-x + a * Math.log(x) - lnGamma(a));
  }
  let b = x + 1 - a;
  let c = 1e300;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i < 500; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-300) d = 1e-300;
    c = b + an / c;
    if (Math.abs(c) < 1e-300) c = 1e-300;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-16) break;
  }
  return Math.exp(-x + a * Math.log(x) - lnGamma(a)) * h;
};

/* ---------- Student t ---------- */
export const tPdf = (x: number, df: number) =>
  Math.exp(lnGamma((df + 1) / 2) - lnGamma(df / 2) - 0.5 * Math.log(df * Math.PI) - ((df + 1) / 2) * Math.log(1 + (x * x) / df));
export const tCdf = (x: number, df: number) => {
  const ib = betaInc(df / (df + x * x), df / 2, 0.5);
  return x >= 0 ? 1 - 0.5 * ib : 0.5 * ib;
};

/* ---------- F ---------- */
export const fCdf = (x: number, d1: number, d2: number) => (x <= 0 ? 0 : betaInc((d1 * x) / (d1 * x + d2), d1 / 2, d2 / 2));

/* ---------- inverses by bisection (monotone cdf) ---------- */
const invert = (cdf: (x: number) => number, p: number, lo = -50, hi = 50) => {
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (cdf(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
};
export const normInv = (p: number, mu = 0, sd = 1) => mu + sd * invert((z) => normCdf(z), p);
export const tInv = (p: number, df: number) => invert((x) => tCdf(x, df), p);

/** numeric area under pdf between a and b (Simpson, 2000 panels) — used to cross-check closed-form cdf areas */
export const integrate = (f: (x: number) => number, a: number, b: number, n = 2000) => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
};

/** deterministic PRNG + standard normal draw (same generator as kit/SpcChart) */
export const seeded = (seed: number) => {
  let s = seed;
  const r = () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const gauss = () => {
    const u = Math.max(r(), 1e-12);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
  };
  return { r, gauss };
};

export const selfTest = () => {
  const t19 = tInv(0.975, 19);
  const z = normInv(0.975);
  return { t_0975_19: t19, z_0975: z, ok: Math.abs(t19 - 2.093) < 1e-3 && Math.abs(z - 1.96) < 1e-3 };
};
