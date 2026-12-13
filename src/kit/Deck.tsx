// Deck: 1280x720 slides scaled to the viewport in a native sideways scroller, one snap per slide.
// Right arrow advances the step on the current slide first, then the slide. #slide-N.K deep-links.
import {
  Children, createContext, type CSSProperties, isValidElement, type ReactElement, type ReactNode,
  useContext, useEffect, useRef, useState,
} from "react";
import { redrawAll, setScale } from "./scene";

type FrameCtx = { k: number; on: boolean; go: (k: number) => void };
const Ctx = createContext<FrameCtx>({ k: 0, on: false, go: () => {} });

/** Brand shown on slides: logo on light slides, logoOnDark on cover/closing. */
export type Brand = { name: string; logo?: string; logoOnDark?: string };
const BrandCtx = createContext<Brand>({ name: "" });
export const useBrand = () => useContext(BrandCtx);
/** Step state of the enclosing slide: k = current step (0 = overview), on = slide on screen. */
export const useFrame = () => useContext(Ctx);

export type SlideProps = { steps?: number; children: ReactNode };
/** A slide's step count; its body is the children. Must be a direct child of <Deck>. */
export function Slide({ children }: SlideProps) {
  return <>{children}</>;
}

const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (n: number) => String(n).padStart(2, "0");
const parse = (h: string, n: number) => {
  const m = /^#slide-(\d+)(?:\.(\d+))?$/.exec(h);
  return m ? [Math.min(n, Math.max(1, +m[1])) - 1, m[2] != null ? +m[2] : 0] as const : null;
};

export function Deck({ title, brand = { name: "" }, children }: { title: string; brand?: Brand; children: ReactNode }) {
  const slides = Children.toArray(children).filter(isValidElement) as ReactElement<SlideProps>[];
  const N = slides.length;
  const STEPS = slides.map((s) => s.props.steps ?? 0);
  const [state, setState] = useState({ cur: -1, at: new Array<number>(N).fill(0) });
  const ref = useRef(state);
  const deck = useRef<HTMLElement>(null);
  const frames = useRef<HTMLDivElement[]>([]);
  const navTo = useRef(-1); // while a key-driven smooth scroll passes other slides, only its target may become current
  const [idle, setIdle] = useState(false);

  const commit = (cur: number, at: number[]) => {
    ref.current = { cur, at };
    setState(ref.current);
  };
  const setStep = (i: number, k: number) => {
    const at = [...ref.current.at];
    at[i] = Math.max(0, Math.min(STEPS[i], k));
    commit(ref.current.cur, at);
  };
  // k: step to land on; by default step 0 going forward, the last step going back
  const setCur = (i: number, k?: number) => {
    const { cur } = ref.current;
    if (i === cur) { if (k != null) setStep(i, k); return; }
    const back = cur >= 0 && i < cur;
    const at = [...ref.current.at];
    at[i] = Math.max(0, Math.min(STEPS[i], k ?? (back ? STEPS[i] : 0)));
    commit(i, at);
  };
  const go = (i: number, k?: number, instant?: boolean) => {
    i = Math.max(0, Math.min(N - 1, i));
    const el = deck.current!;
    navTo.current = instant || RM ? -1 : i;
    el.scrollTo({ left: i * el.clientWidth, behavior: instant || RM ? "auto" : "smooth" });
    setCur(i, k);
  };
  const fwd = () => {
    const { cur, at } = ref.current;
    if (at[cur] < STEPS[cur]) setStep(cur, at[cur] + 1); else if (cur < N - 1) go(cur + 1);
  };
  const bwd = () => {
    const { cur, at } = ref.current;
    if (at[cur] > 0) setStep(cur, at[cur] - 1); else if (cur > 0) go(cur - 1);
  };
  // listeners are bound once and call the latest closures
  const api = useRef({ setCur, go, fwd, bwd });
  api.current = { setCur, go, fwd, bwd };

  useEffect(() => {
    const el = deck.current!;
    const fit = () => {
      const s = Math.min(innerWidth / 1280, innerHeight / 720);
      document.documentElement.style.setProperty("--s", String(s));
      setScale(s);
    };
    fit();
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (!e.isIntersecting || e.intersectionRatio <= .6) continue;
        const j = frames.current.indexOf(e.target as HTMLDivElement);
        if (navTo.current >= 0 && j !== navTo.current) continue;
        if (j === navTo.current) navTo.current = -1;
        api.current.setCur(j);
      }
    }, { root: el, threshold: [.6] });
    frames.current.forEach((f) => io.observe(f));
    // a scroll the user takes over (wheel, touch, drag) ends the key-driven one; settle on what is on screen
    const settle = () => {
      const j = Math.round(el.scrollLeft / el.clientWidth);
      if (navTo.current >= 0 && j !== navTo.current) return;
      navTo.current = -1;
      if (j !== ref.current.cur && j >= 0 && j < N) api.current.setCur(j);
    };
    const takeOver = () => { navTo.current = -1; };
    const fullscreen = () => {
      try {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else document.documentElement.requestFullscreen().catch(() => {});
      } catch { /* not allowed */ }
    };
    const key = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.key, onBtn = (e.target as Element).closest?.("button");
      if (k === "ArrowRight" || k === "PageDown" || (k === " " && !onBtn)) { e.preventDefault(); api.current.fwd(); }
      else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); api.current.bwd(); }
      else if (k === "Home") { e.preventDefault(); api.current.go(0, 0); }
      else if (k === "End") { e.preventDefault(); api.current.go(N - 1); }
      else if (k === "f" || k === "F") fullscreen();
    };
    const resize = () => {
      fit();
      if (ref.current.cur >= 0) el.scrollLeft = ref.current.cur * el.clientWidth;
      redrawAll();
    };
    let idleT = 0;
    const wake = () => { setIdle(false); clearTimeout(idleT); idleT = window.setTimeout(() => setIdle(true), 2600); };
    const hash = () => {
      const h = parse(location.hash, N);
      if (h && (h[0] !== ref.current.cur || h[1] !== ref.current.at[ref.current.cur])) api.current.go(h[0], h[1]);
    };
    el.addEventListener("scrollend", settle);
    el.addEventListener("wheel", takeOver, { passive: true });
    el.addEventListener("touchstart", takeOver, { passive: true });
    addEventListener("keydown", key);
    addEventListener("resize", resize);
    addEventListener("pointermove", wake);
    addEventListener("keydown", wake);
    addEventListener("hashchange", hash);
    addEventListener("gn-fullscreen", fullscreen);
    wake();
    const [start, startStep] = parse(location.hash, N) || [0, 0];
    requestAnimationFrame(() => { el.scrollLeft = start * el.clientWidth; api.current.setCur(start, startStep); });
    document.fonts?.ready.then(redrawAll);
    return () => {
      io.disconnect();
      el.removeEventListener("scrollend", settle);
      el.removeEventListener("wheel", takeOver);
      el.removeEventListener("touchstart", takeOver);
      removeEventListener("keydown", key);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", wake);
      removeEventListener("keydown", wake);
      removeEventListener("hashchange", hash);
      removeEventListener("gn-fullscreen", fullscreen);
      clearTimeout(idleT);
    };
  }, [N]);

  const { cur, at } = state;
  const k = cur >= 0 ? at[cur] : 0, n = cur >= 0 ? STEPS[cur] : 0;
  useEffect(() => { document.body.classList.toggle("idle", idle); }, [idle]);
  useEffect(() => {
    if (cur < 0) return;
    try { history.replaceState(null, "", "#slide-" + (cur + 1) + (k ? "." + k : "")); } catch { /* sandboxed */ }
  }, [cur, k]);

  return (
    <BrandCtx.Provider value={brand}>
      <div className="bar" style={{ "--p": cur < 0 ? 0 : (cur + (n ? k / (n + 1) : 0) + 1) / N } as CSSProperties} />
      <main className="deck" ref={deck} aria-roledescription="carousel" aria-label={title}>
        {slides.map((s, i) => (
          <div
            key={i}
            className={"frame" + (i === cur ? " on" : "")}
            id={"slide-" + (i + 1)}
            ref={(el) => { if (el) frames.current[i] = el; }}
            data-at={at[i]}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${N}`}
          >
            <Ctx.Provider value={{ k: at[i], on: i === cur, go: (k) => { if (i === ref.current.cur) setStep(i, k); } }}>
              {s.props.children}
            </Ctx.Provider>
          </div>
        ))}
      </main>
      <nav className="ctl" aria-label="Điều hướng slide">
        <button type="button" aria-label="Bước hoặc slide trước" onClick={bwd} disabled={cur === 0 && k === 0}>
          <svg viewBox="0 0 24 24" fill="none"><path d="m14.5 5-7 7 7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <span className="count" aria-live="polite">{pad(Math.max(cur, 0) + 1)} / {pad(N)}{n ? <em>{k}/{n}</em> : null}</span>
        <button type="button" aria-label="Bước hoặc slide sau" onClick={fwd} disabled={cur === N - 1 && k === n}>
          <svg viewBox="0 0 24 24" fill="none"><path d="m9.5 5 7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" aria-label="Toàn màn hình" onClick={() => dispatchEvent(new Event("gn-fullscreen"))}>
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </nav>
    </BrandCtx.Provider>
  );
}
