import { useEffect, useMemo, useRef, useState } from "react";

// "Watch the deadzone": one toy token (width 256, a few outlier channels)
// rotated three ways and then quantised per token with round-to-nearest,
// as in the paper's Equation 1. Bars tween between states so the reader can
// see the outlier spread (or not) and small values collapse to zero.

const D = 256;
const BLOCK = 16;
const MODES = {
  none: {
    name: "no rotation",
    color: "#d55e00",
    cap: "A few outlier channels set the step size for the whole token, so almost every other value falls inside the deadzone and is rounded to zero: the quantiser deletes signal rather than adding noise. In the paper's models, unrotated inputs have crest factors of 7.5–47, and 93–98% of the down-projection input's values fall in the deadzone.",
  },
  block: {
    name: "block Hadamard",
    color: "#cc79a7",
    cap: "Rotating in independent blocks (here 16 blocks of 16) spreads each outlier only inside its own block, so that block keeps its peak and still sets a coarse step for everyone else. This is what happens to Qwen3-4B's down-projection input (width 9728 = 19 × 512): crest factor 6.98 and three to four times the error power of a fully rotated input.",
  },
  full: {
    name: "full-width Hadamard",
    color: "#0072b2",
    cap: "A full-width Hadamard mixes every value with every other. The outlier's energy is spread over all 256 coordinates, the token looks Gaussian, the step shrinks, and the deadzone holds almost no energy, so the error behaves like noise. For 9728 the paper uses H₇₆ ⊗ H₁₂₈, built from Paley's construction.",
  },
};
const ORDER = ["none", "block", "full"];

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussians(n, seed) {
  const r = rng(seed);
  const out = [];
  while (out.length < n) {
    const u = Math.max(r(), 1e-12);
    const v = r();
    const m = Math.sqrt(-2 * Math.log(u));
    out.push(m * Math.cos(2 * Math.PI * v), m * Math.sin(2 * Math.PI * v));
  }
  return out.slice(0, n);
}

// In-place normalised fast Walsh–Hadamard transform on a power-of-two slice.
function fwht(x) {
  const n = x.length;
  for (let h = 1; h < n; h *= 2) {
    for (let i = 0; i < n; i += 2 * h) {
      for (let j = i; j < i + h; j++) {
        const a = x[j];
        const b = x[j + h];
        x[j] = a + b;
        x[j + h] = a - b;
      }
    }
  }
  const s = 1 / Math.sqrt(n);
  for (let i = 0; i < n; i++) x[i] *= s;
  return x;
}

const TOKEN = (() => {
  const h = gaussians(D, 7);
  // Outlier channels, all inside one 16-wide block, plus one milder one.
  [
    [70, 34],
    [73, -26],
    [77, 20],
    [78, -15],
    [201, 7],
  ].forEach(([i, v]) => {
    h[i] = v;
  });
  return h;
})();
const SIGNS = (() => {
  const r = rng(11);
  return Array.from({ length: D }, () => (r() < 0.5 ? -1 : 1));
})();
const GAUSS_REF = (() => {
  const g = gaussians(D, 23);
  const rms = Math.sqrt(g.reduce((s, v) => s + v * v, 0) / D);
  return g.reduce((m, v) => Math.max(m, Math.abs(v)), 0) / rms;
})();

function rotate(mode) {
  if (mode === "none") return TOKEN.slice();
  const x = TOKEN.map((v, i) => v * SIGNS[i]);
  if (mode === "full") return fwht(x);
  const out = [];
  for (let b = 0; b < D; b += BLOCK) out.push(...fwht(x.slice(b, b + BLOCK)));
  return out;
}

function quantise(x, bits, alpha) {
  const qmax = 2 ** (bits - 1) - 1;
  const peak = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  const step = Math.max((alpha * peak) / qmax, 1e-8);
  const q = x.map((v) => step * Math.max(-qmax, Math.min(qmax, Math.round(v / step))));
  const energy = x.reduce((s, v) => s + v * v, 0);
  let dzCount = 0;
  let dzEnergy = 0;
  let errPow = 0;
  x.forEach((v, i) => {
    if (Math.abs(v) < step / 2) {
      dzCount++;
      dzEnergy += v * v;
    }
    errPow += (q[i] - v) ** 2;
  });
  const rms = Math.sqrt(energy / D);
  return {
    q,
    step,
    qmax,
    crest: peak / rms,
    dzShare: dzCount / D,
    dzEnergy: dzEnergy / energy,
    errPow: errPow / energy,
  };
}

const W = 560;
const H = 260;
const PX0 = 34;
const PX1 = W - 10;
const PY0 = 16;
const PY1 = H - 30;
const MID = (PY0 + PY1) / 2;
const BAR = (PX1 - PX0) / D;

const fmt = (x, d = 1) => (+x).toFixed(d);
const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

function QuantiserPlayground() {
  const [mode, setMode] = useState("none");
  const [quant, setQuant] = useState(false);
  const [bits, setBits] = useState(4);
  const [alpha, setAlpha] = useState(1);
  const [playing, setPlaying] = useState(true);

  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const rotated = useMemo(() => Object.fromEntries(ORDER.map((m) => [m, rotate(m)])), []);
  const Q = useMemo(() => quantise(rotated[mode], bits, alpha), [rotated, mode, bits, alpha]);
  const target = quant ? Q.q : rotated[mode];
  // The y-scale follows the un-quantised peak of the current rotation, so the
  // outlier's shrinking is visible as the whole token growing on screen.
  const targetScale = (PY1 - PY0) / 2 / (rotated[mode].reduce((m, v) => Math.max(m, Math.abs(v)), 0) * 1.05);

  // Tween the displayed bars and scale toward the target.
  const [disp, setDisp] = useState({ vals: rotated.none, scale: targetScale });
  // Last frame drawn, written only from the animation callback, so a new
  // tween starts wherever the previous one was interrupted.
  const lastFrame = useRef(disp);
  useEffect(() => {
    const from = lastFrame.current;
    const t0 = performance.now();
    const dur = reduce ? 0 : 650;
    let raf = 0;
    const tick = (now) => {
      const t = dur ? Math.min(1, (now - t0) / dur) : 1;
      const e = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      const next = {
        vals: target.map((v, i) => from.vals[i] + (v - from.vals[i]) * e),
        scale: from.scale + (targetScale - from.scale) * e,
      };
      lastFrame.current = next;
      setDisp(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, targetScale, reduce]);

  // Autoplay: none → quantise → block → quantise → full → quantise, until
  // the reader touches a control. Off under reduced motion.
  const stage = useRef(0);
  useEffect(() => {
    if (!playing || reduce) return undefined;
    const id = setInterval(() => {
      stage.current = (stage.current + 1) % 6;
      setMode(ORDER[Math.floor(stage.current / 2)]);
      setQuant(stage.current % 2 === 1);
    }, 1900);
    return () => clearInterval(id);
  }, [playing, reduce]);

  const take = (fn) => (...args) => {
    setPlaying(false);
    fn(...args);
  };

  const M = MODES[mode];
  const dzHalf = (Q.step / 2) * disp.scale;
  const levels = [];
  if (Q.qmax <= 15) {
    for (let k = -Q.qmax; k <= Q.qmax; k++) {
      if (k !== 0) levels.push(MID - k * Q.step * disp.scale);
    }
  }
  const src = rotated[mode];

  const btn = (active) =>
    `rounded-full border px-2.5 py-0.5 text-[12.5px] transition ${
      active
        ? "border-zinc-800 bg-zinc-800 text-white dark:border-zinc-200 dark:bg-zinc-200 dark:text-zinc-900"
        : "border-zinc-300 text-zinc-700 hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-300"
    }`;
  const selectCls =
    "rounded border border-zinc-300 bg-white px-1 py-0.5 text-[12.5px] text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200";

  return (
    <div className="quant-playground mt-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`One token of width 256 under ${M.name}${quant ? `, quantised to ${bits} bits` : ""}: crest factor ${fmt(Q.crest)}, ${pct(Q.dzShare, 0)} of values in the deadzone`}
        className="block h-auto w-full rounded-lg border border-zinc-200 bg-[#fafaf8] dark:border-zinc-800"
      >
        <rect x={PX0} y={PY0} width={PX1 - PX0} height={PY1 - PY0} fill="#fff" stroke="#e3e3de" />
        {levels.map((y, i) =>
          y > PY0 && y < PY1 ? <line key={i} x1={PX0} x2={PX1} y1={y} y2={y} stroke="#eceae4" /> : null
        )}
        <rect
          x={PX0}
          y={Math.max(PY0, MID - dzHalf)}
          width={PX1 - PX0}
          height={Math.min(PY1 - PY0, 2 * dzHalf)}
          fill="#d9d9d4"
          opacity="0.55"
        />
        {mode === "block" &&
          Array.from({ length: D / BLOCK - 1 }, (_, b) => (
            <line
              key={b}
              x1={PX0 + (b + 1) * BLOCK * BAR}
              x2={PX0 + (b + 1) * BLOCK * BAR}
              y1={PY0}
              y2={PY1}
              stroke="#cc79a7"
              strokeOpacity="0.25"
              strokeDasharray="2 3"
            />
          ))}
        {quant &&
          src.map((v, i) => {
            const y = MID - v * disp.scale;
            return (
              <rect
                key={`g${i}`}
                x={PX0 + i * BAR + 0.15}
                y={Math.max(PY0, Math.min(y, MID))}
                width={Math.max(BAR - 0.3, 0.6)}
                height={Math.min(Math.abs(MID - y), (PY1 - PY0) / 2)}
                fill="#999"
                opacity="0.25"
              />
            );
          })}
        {disp.vals.map((v, i) => {
          const y = MID - v * disp.scale;
          const deleted = quant && Math.abs(src[i]) < Q.step / 2;
          return deleted ? (
            <rect key={i} x={PX0 + i * BAR + 0.15} y={MID - 0.8} width={Math.max(BAR - 0.3, 0.6)} height="1.6" fill="#e5322d" />
          ) : (
            <rect
              key={i}
              x={PX0 + i * BAR + 0.15}
              y={Math.max(PY0, Math.min(y, MID))}
              width={Math.max(BAR - 0.3, 0.6)}
              height={Math.max(0.6, Math.min(Math.abs(MID - y), (PY1 - PY0) / 2))}
              fill={M.color}
            />
          );
        })}
        <line x1={PX0} x2={PX1} y1={MID} y2={MID} stroke="#bbb" strokeWidth="0.6" />
        <text x={PX0 - 4} y={MID} textAnchor="end" dominantBaseline="central" className="qp-lbl">
          0
        </text>
        <text x={PX0 + 6} y={PY0 + 11} className="qp-stat" fill={M.color}>
          {M.name}
          {quant ? ` · quantised, ${bits} bits` : ""}
        </text>
        <text x={PX1 - 6} y={PY0 + 11} textAnchor="end" className="qp-lbl">
          grey band: deadzone |x| &lt; s/2{quant ? " · red: rounded to zero" : ""}
        </text>
        <text x={PX0} y={H - 12} className="qp-lbl">
          coordinate 1 … 256 of one token{mode === "block" ? " · dashed: 16-wide rotation blocks" : ""}
        </text>
      </svg>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-zinc-600 dark:text-zinc-400">
        <div className="inline-flex flex-wrap gap-1.5">
          {ORDER.map((m) => (
            <button key={m} type="button" className={btn(mode === m)} onClick={take(() => setMode(m))}>
              {MODES[m].name}
            </button>
          ))}
        </div>
        <button type="button" className={btn(quant)} onClick={take(() => setQuant((q) => !q))}>
          {quant ? "un-quantise" : "quantise"}
        </button>
        <label className="inline-flex items-center gap-1.5">
          bits
          <select value={bits} onChange={take((e) => setBits(+e.target.value))} className={selectCls}>
            {[3, 4, 6, 8].map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <label className="inline-flex items-center gap-1.5">
          clip α
          <input
            type="range"
            min="0.5"
            max="1"
            step="0.05"
            value={alpha}
            onChange={take((e) => setAlpha(+e.target.value))}
            className="w-[80px] accent-blue-700"
          />
          <span className="min-w-[2.2em] tabular-nums text-zinc-800 dark:text-zinc-200">{fmt(alpha, 2)}</span>
        </label>
        {!reduce && (
          <button type="button" className={btn(false)} onClick={() => setPlaying((p) => !p)}>
            {playing ? "❚❚ pause" : "▶ play"}
          </button>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-[13px] sm:grid-cols-4">
        {[
          ["crest factor", `${fmt(Q.crest)}`, `Gaussian ≈ ${fmt(GAUSS_REF)}`],
          ["values in deadzone", pct(Q.dzShare, 0), "rounded to zero"],
          ["energy deleted", pct(Q.dzEnergy), "by the deadzone"],
          ["error power", pct(Q.errPow), "relative to the token"],
        ].map(([k, v, sub]) => (
          <div key={k} className="border-t-2 border-zinc-700 pt-1 dark:border-zinc-400">
            <div className="text-xs text-zinc-500 dark:text-zinc-400">{k}</div>
            <div className="text-lg font-bold tabular-nums" style={{ color: M.color }}>
              {v}
            </div>
            <div className="text-[11.5px] text-zinc-500 dark:text-zinc-500">{sub}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <b>{M.name[0].toUpperCase() + M.name.slice(1)}.</b> {M.cap}
      </p>
    </div>
  );
}

export default QuantiserPlayground;
