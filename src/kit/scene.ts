// 3D scene engine: blocks on a board, flows as paths with pulses, labels pinned to projected anchors.
// Board coordinates: x east, y south, z up. Every running animation is transform or opacity
// (compositor); labels follow blocks by math, never by reading layout.
import { type IconName, svgIcon } from "./icons";

export type Kind =
  | "core" | "accent" | "data" | "client" | "ext" | "warn" | "mute" | "none"
  | "filter" | "beam" | "gbase" | "gcore" | "gtop" | "gcube";
export type FlowKind = "ans" | "syn" | "warn";

export type Block = {
  g?: string; // group: a step lights groups
  x: number; y: number; w: number; d: number; h: number;
  k: Kind;
  icon?: IconName; img?: string; // top face: glyph or image URL
  z?: number; fz?: number; // resting height; fz also floats
  t?: string; s?: string; n?: string; // label title, subtitle, number
  pos?: "below" | "left" | "right"; a?: [number, number]; az?: number; lift?: number;
  fl?: "ans" | "syn"; hi?: boolean; cls?: string; cls2?: string;
};
export type Path = { g?: string; d: string; f: FlowKind; n?: number }; // d: "M x y H x V y …"
export type Step = { on: string[]; p?: string[] } | null;
export type SceneDef = {
  W: number; H: number; rx: number; rz: number; k: number; ox?: number; oy?: number;
  bare?: boolean; arrows?: boolean; spin?: number; sway?: number;
  zones?: { x: number; y: number; w: number; d: number }[];
  blocks: Block[]; paths?: Path[]; steps?: Step[];
};

let S = 1; // deck scale, for drag speed
export const setScale = (s: number) => { S = s; };

const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s: string) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
// CSS cubic-bezier(.22,.61,.36,1) (--ease), so labels ride with blocks that CSS animates
const EASE = (() => {
  const x1 = .22, y1 = .61, x2 = .36, y2 = 1;
  const ax = 1 - 3 * x2 + 3 * x1, bx = 3 * x2 - 6 * x1, cx = 3 * x1;
  const ay = 1 - 3 * y2 + 3 * y1, by = 3 * y2 - 6 * y1, cy = 3 * y1;
  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let s = t;
    for (let i = 0; i < 8; i++) {
      const x = ((ax * s + bx) * s + cx) * s - t, dx = (3 * ax * s + 2 * bx) * s + cx;
      if (Math.abs(x) < 1e-5 || !dx) break;
      s -= x / dx;
    }
    return ((ay * s + by) * s + cy) * s;
  };
})();
const LIFT = 16, RISE_MS = 450, GROW_MS = 900, PERSP = 2600;
const corners = (d: string) => {
  const pts: [number, number][] = [];
  let x = 0, y = 0;
  for (const m of d.matchAll(/([MHV])\s*(-?[\d.]+)(?:\s+(-?[\d.]+))?/g)) {
    if (m[1] === "M") { x = +m[2]; y = +m[3]; } else if (m[1] === "H") x = +m[2]; else y = +m[2];
    pts.push([x, y]);
  }
  return pts;
};

type Anchor = { x: number; y: number; top: number; z0: number; from: number; to: number; t: number; delay: number };

// Scenes on screen; one rAF loop draws them only while something eases.
const live = new Set<Scene>();
const all = new Set<Scene>();
let raf = 0;
function tick(now: number) {
  raf = 0;
  let more = false;
  live.forEach((s) => { if (s.frame(now)) more = true; });
  if (more) raf = requestAnimationFrame(tick);
}
const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
export const redrawAll = () => {
  all.forEach((s) => { s.stale = true; s.frame(performance.now()); });
  kick();
};

export class Scene {
  rx: number; rz: number; on = false; t0 = performance.now(); tLive = -1e9;
  board: HTMLElement; blks: HTMLElement[]; lbs: HTMLElement[]; pels: Element[];
  ancs: Anchor[]; anims: Animation[] = []; live: Animation[] = [];
  busyUntil = 0; stale = true; drag = false; sw = 0; sh = 0;
  private bye = new AbortController();
  private ro?: ResizeObserver;

  constructor(private st: HTMLElement, private c: SceneDef) {
    this.rx = c.rx; this.rz = c.rz;
    const g = (b: { g?: string }) => (b.g ? ` data-g="${b.g}"` : "");
    const blocks = c.blocks.map((b, i) => {
      const top = b.img ? `<img src="${b.img}" alt="">` : b.icon ? svgIcon(b.icon) : "";
      const z = b.z ?? b.fz ?? 0;
      const s = `left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.d}px;--h:${b.h}px;--z0:${z}px;--i:${i}`;
      const cls = ["blk", "k-" + b.k, b.fl ? "fl-" + b.fl : "", b.cls2 || "", b.fz != null ? "floatz" : ""].join(" ");
      return `<div class="${cls}" style="${s}"${g(b)}><i class="sh"></i><i class="f t">${top}</i><i class="f n"></i><i class="f s"></i><i class="f e"></i><i class="f w"></i></div>`;
    }).join("");
    const paths = (c.zones || []).map((r) => `<rect class="zone" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.d}" rx="22"/>`).join("")
      + (c.paths || []).map((p) => `<path class="p f-${p.f}" d="${p.d}"${c.arrows ? ' marker-end="url(#arr)"' : ""}${g(p)}/>`).join("");
    const labels = c.blocks.filter((b) => b.t).map((b) => {
      const cls = ["lb", b.pos || "", b.fl ? "fl-" + b.fl : "", b.hi ? "hi" : "", b.cls || ""].join(" ");
      return `<div class="${cls}" style="--lift:${b.lift || 30}px"${g(b)}><b>${b.n ? `<span class="n">${esc(b.n)}</span>` : ""}${esc(b.t!)}</b>${b.s ? `<span>${esc(b.s)}</span>` : ""}</div>`;
    }).join("");
    st.innerHTML = `<div class="board${c.bare ? " bare" : ""}" style="width:${c.W}px;height:${c.H}px"><svg class="floor" width="${c.W}" height="${c.H}" viewBox="0 0 ${c.W} ${c.H}" aria-hidden="true">${c.arrows ? '<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 10 5 0 10z" fill="context-stroke"/></marker></defs>' : ""}${paths}</svg><div class="pls"></div>${blocks}</div><div class="lbls">${labels}</div>`;
    this.board = st.querySelector<HTMLElement>(".board")!;
    this.blks = [...st.querySelectorAll<HTMLElement>(".blk")];
    this.lbs = [...st.querySelectorAll<HTMLElement>(".lb")];
    // label anchors in board space; z follows the block's lift and entrance growth
    this.ancs = c.blocks.map((b, i) => ({ b, i })).filter((o) => o.b.t).map(({ b, i }) => {
      const a = b.a || [.5, .5], z0 = b.z ?? b.fz ?? 0;
      return { x: b.x + a[0] * b.w, y: b.y + a[1] * b.d, top: b.az ?? b.h, z0, from: z0, to: z0, t: 0, delay: i * 60 + 250 };
    });
    // pulses: HTML dots, speed fixed in board px per second
    const pls = st.querySelector(".pls")!;
    if (!RM) (c.paths || []).forEach((p) => {
      const pts = corners(p.d), seg = [0];
      for (let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const len = seg[seg.length - 1], dur = Math.max(1.2, len / 110) * 1000, n = p.n ?? 2;
      const kf = pts.map((q, i) => ({ transform: `translate(${q[0]}px,${q[1]}px)`, offset: seg[i] / len }));
      for (let j = 0; j < n; j++) {
        const e = document.createElement("i");
        e.className = "pl f-" + p.f;
        if (p.g) e.dataset.g = p.g;
        pls.appendChild(e);
        const an = e.animate(kf, { duration: dur, iterations: Infinity, delay: -j * dur / n, easing: "linear" });
        an.pause();
        this.anims.push(an);
      }
    });
    this.pels = [...st.querySelectorAll(".p,.pl")];
    this.size();
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(() => { this.size(); this.stale = true; kick(); });
      this.ro.observe(st);
    }
    // drag to orbit; double-click resets
    let d: { x: number; y: number; rx: number; rz: number } | null = null;
    const opt = { signal: this.bye.signal };
    st.addEventListener("pointerdown", (e) => {
      d = { x: e.clientX, y: e.clientY, rx: this.rx, rz: this.rz };
      this.drag = true; kick(); st.setPointerCapture(e.pointerId); st.classList.add("dragging");
    }, opt);
    st.addEventListener("pointermove", (e) => {
      if (!d) return;
      this.rz = d.rz + (e.clientX - d.x) * .35 / S;
      this.rx = Math.min(80, Math.max(28, d.rx - (e.clientY - d.y) * .3 / S));
      if (!this.on) this.frame(performance.now());
    }, opt);
    const end = () => { d = null; this.drag = false; this.stale = true; kick(); st.classList.remove("dragging"); };
    st.addEventListener("pointerup", end, opt);
    st.addEventListener("pointercancel", end, opt);
    st.addEventListener("dblclick", () => { this.rx = c.rx; this.rz = c.rz; this.stale = true; kick(); }, opt);
    all.add(this);
    this.frame(this.t0);
  }

  size() { this.sw = this.st.offsetWidth; this.sh = this.st.offsetHeight; }
  angle(now: number) {
    const c = this.c, t = (now - this.t0) / 1000;
    return this.rz + (this.on && !RM ? (c.spin ? t * c.spin : c.sway ? Math.sin(t * 2 * Math.PI / 16) * c.sway : 0) : 0);
  }
  // px, not %, so compositor keyframes do not depend on box size
  boardTf(rz: number) {
    const c = this.c;
    return `translate(${(c.ox || 0) - c.W / 2}px,${(c.oy || 0) - c.H / 2}px) scale(${c.k}) rotateX(${this.rx}deg) rotateZ(${rz}deg)`;
  }
  // screen position (stage px, unscaled) of label i at board angle rz
  place(i: number, rz: number, now: number) {
    const c = this.c, a = this.ancs[i], grow = RM ? 1 : EASE((now - this.tLive - a.delay) / GROW_MS), bo = c.bare ? 0 : 1.5;
    const q = new DOMMatrix().scale(c.k, c.k, 1).rotateAxisAngle(1, 0, 0, this.rx).rotateAxisAngle(0, 0, 1, rz)
      .transformPoint(new DOMPoint(a.x + bo - c.W / 2, a.y + bo - c.H / 2, this.z(a, now) + a.top * grow));
    const f = PERSP / (PERSP - q.z), px = this.sw / 2, py = this.sh * .35;
    return `${(px + (this.sw / 2 + (c.ox || 0) + q.x - px) * f).toFixed(1)}px ${(py + (this.sh / 2 + (c.oy || 0) + q.y - py) * f).toFixed(1)}px`;
  }
  drop() { this.live.forEach((a) => a.cancel()); this.live = []; }
  // one sway period as keyframes, started at t0 so the phase matches angle()
  handoff(now: number) {
    const c = this.c;
    this.drop(); this.stale = false;
    if (!c.spin && !c.sway) return;
    const N = c.spin ? 1 : 48, P = c.spin ? 360 / c.spin * 1000 : 16000;
    const rzAt = (j: number) => this.rz + (c.spin ? j * 360 : Math.sin(j / N * 2 * Math.PI) * c.sway!);
    const off = [...Array(N + 1).keys()].map((j) => j / N);
    const go = (el: HTMLElement, kf: Keyframe[]) => {
      const an = el.animate(kf, { duration: P, iterations: Infinity, easing: "linear" });
      an.startTime = this.t0; this.live.push(an);
    };
    go(this.board, off.map((o) => ({ transform: this.boardTf(rzAt(o * N)), offset: o })));
    this.lbs.forEach((e, i) => go(e, off.map((o) => ({ translate: this.place(i, rzAt(o * N), now), offset: o }))));
  }
  // k = 0 shows the whole scene; k >= 1 lights steps[k-1] and fades everything else
  setStep(k: number) {
    const s = this.c.steps && k > 0 ? this.c.steps[k - 1] : null;
    const on = new Set(s ? s.on : []), pon = new Set(s ? s.p || [] : []);
    const mark = (el: HTMLElement, set: Set<string>) => {
      const g = el.dataset.g ?? "";
      el.classList.toggle("lit", !!s && set.has(g));
      el.classList.toggle("dim", !!s && !set.has(g));
    };
    this.blks.forEach((e) => mark(e, on));
    this.lbs.forEach((e) => mark(e, on));
    this.pels.forEach((e) => {
      const g = (e as HTMLElement).dataset.g ?? "";
      e.classList.toggle("act", !!s && pon.has(g));
      e.classList.toggle("off", !!s && !pon.has(g));
    });
    const now = performance.now();
    this.lbs.forEach((e, i) => {
      const a = this.ancs[i], to = a.z0 + (e.classList.contains("lit") ? LIFT : 0);
      if (to !== a.to) {
        a.from = this.z(a, now); a.to = to; a.t = now; this.stale = true;
        this.busyUntil = Math.max(this.busyUntil, now + RISE_MS);
      }
    });
    kick();
  }
  z(a: Anchor, now: number) { return RM ? a.to : a.from + (a.to - a.from) * EASE((now - a.t) / RISE_MS); }
  // draws one frame; returns true while it needs the next one (easing, dragging)
  frame(now: number) {
    if (this.on && !RM && !this.drag && now >= this.busyUntil) {
      if (this.stale || !this.live.length) this.handoff(now);
      return false;
    }
    if (RM && !this.drag && !this.stale) return false; // reduced motion: static until a step, drag or resize
    this.drop(); this.stale = !RM;
    const rz = this.angle(now);
    this.board.style.transform = this.boardTf(rz);
    for (let i = 0; i < this.lbs.length; i++) this.lbs[i].style.translate = this.place(i, rz, now);
    return this.drag || (this.on && !RM);
  }
  start() {
    this.on = true; this.tLive = performance.now(); this.anims.forEach((a) => a.play());
    // labels ride up with their blocks during the entrance
    this.busyUntil = this.ancs.length ? this.tLive + Math.max(...this.ancs.map((a) => a.delay)) + GROW_MS : 0;
    live.add(this); kick();
  }
  stop() { this.on = false; this.drop(); this.stale = true; this.anims.forEach((a) => a.pause()); live.delete(this); }
  destroy() {
    this.stop(); this.bye.abort(); this.ro?.disconnect(); this.anims.forEach((a) => a.cancel());
    all.delete(this); this.st.innerHTML = "";
  }
}
