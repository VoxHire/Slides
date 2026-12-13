// Slide building blocks. Classes match kit.css; step state comes from the enclosing <Slide>.
import { type CSSProperties, type ElementType, type ReactNode, useEffect, useRef } from "react";
import { useBrand, useFrame } from "./Deck";
import { type IconName, svgIcon } from "./icons";
import { Scene, type SceneDef } from "./scene";
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Classes of an element tied to step n: now (n is current, 0 included), cur, done. */
export function useStepCls() {
  const { k } = useFrame();
  return (n: number) => cx(n === k && "now", k > 0 && n === k && "cur", k > 0 && n < k && "done");
}

/** The 1280x720 slide. theme: dark hero slides (cover, closing). */
export function Page({ theme, className, children }: { theme?: "midnight" | "forest"; className?: string; children: ReactNode }) {
  const { on } = useFrame();
  return (
    <section className={cx("gn-slide", theme && "gn-slide-hero theme-" + theme, on && "gn-live", className)}>
      {theme ? <div className="gn-fan" aria-hidden="true" /> : null}
      <div className="gn-blob-a" aria-hidden="true" />
      {theme ? null : <div className="gn-blob-b" aria-hidden="true" />}
      {children}
    </section>
  );
}

/** Brand logo from <Deck brand>; dark = the on-dark variant for cover/closing. Renders nothing if unset. */
export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  const b = useBrand();
  const src = dark ? b.logoOnDark ?? b.logo : b.logo;
  return src ? <img className={className ?? (dark ? "cover-logo" : "gn-logo")} src={src} alt={b.name} /> : null;
}

/** Title pill, section tag, logo; then the lead sentence. */
export function Head({ title, section, lead }: { title: ReactNode; section: string; lead?: ReactNode }) {
  return (
    <>
      <header className="gn-slide-head">
        <h2 className="gn-title">{title}</h2>
        <span className="gn-section">{section}</span>
        <span className="gn-spacer" />
        <Logo />
      </header>
      {lead ? <p className="gn-lead">{lead}</p> : null}
    </>
  );
}

export const Body = ({ children }: { children: ReactNode }) => <div className="gn-slide-body">{children}</div>;
export const Row = ({ grow, children }: { grow?: boolean; children: ReactNode }) => (
  <div className={cx("gn-row", grow && "gn-row-grow")}>{children}</div>
);

/** Shows from step `at` on (rises in). */
export function In({ at, as: Tag = "div", className, style, children }: {
  at: number; as?: ElementType; className?: string; style?: CSSProperties; children: ReactNode;
}) {
  const { k } = useFrame();
  return <Tag className={cx(className, k < at && "out")} data-in={at} style={style}>{children}</Tag>;
}

export const Tile = ({ icon }: { icon: IconName }) => (
  <span className="gn-tile" dangerouslySetInnerHTML={{ __html: svgIcon(icon) }} />
);

/** Highlighted band at the bottom of a slide; clay = a trade-off or failure. */
export const Band = ({ clay, children }: { clay?: boolean; children: ReactNode }) => (
  <div className={clay ? "band-clay gn-band" : "gn-mint gn-band"}><i className="dot" /><p className="txt">{children}</p></div>
);

export type StepItem = { t: ReactNode; d: ReactNode; warn?: boolean };

/** Side panel of steps; the current one opens. Numbering starts at `from`. */
export function Steps({ label, items, from = 1, keyHint = true, top }: {
  label: string; items: StepItem[]; from?: number; keyHint?: boolean; top?: ReactNode;
}) {
  const { k, go } = useFrame();
  const cls = useStepCls();
  return (
    <nav className="steps gn-glass" aria-label={label}>
      <div className="steps-head">
        <span className="gn-eyebrow">{label}</span>
        {keyHint ? <span className="steps-key">bước kế <kbd>→</kbd></span> : null}
      </div>
      {top}
      <ol>
        {items.map((s, i) => {
          const n = from + i;
          return (
            <li key={n}>
              <button type="button" data-step={n} className={cx(s.warn && "warn", cls(n))}
                aria-current={k > 0 && n === k ? "step" : undefined} onClick={() => go(n)}>
                <span className="n">{pad(n)}</span>
                <span className="tx"><b>{s.t}</b><span className="d">{s.d}</span></span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** One caption line per step under a wide scene; item 0 is the overview. */
export function Caption({ items }: { items: { t: ReactNode; d: ReactNode }[] }) {
  const cls = useStepCls();
  return (
    <div className="cap gn-glass" aria-live="polite">
      {items.map((c, n) => (
        <div key={n} className={cx("cap-item", cls(n))} data-step={n}>
          <span className="n">{pad(n)}</span>
          <div><b>{c.t}</b><span>{c.d}</span></div>
          {n === 0 ? <span className="cap-key">bước kế <kbd>→</kbd></span> : null}
        </div>
      ))}
    </div>
  );
}

/** 3D scene. flows[k] dims the other flow ("ans" | "syn" | "all") at step k. */
export function Scene3D({ def, flows, label, className, style }: {
  def: SceneDef; flows?: string[]; label?: string; className?: string; style?: CSSProperties;
}) {
  const { k, on } = useFrame();
  const el = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);
  useEffect(() => {
    const s = new Scene(el.current!, def);
    scene.current = s;
    return () => { s.destroy(); scene.current = null; };
  }, [def]);
  useEffect(() => {
    const s = scene.current!;
    if (on) s.start(); else s.stop();
  }, [on, def]);
  useEffect(() => { scene.current!.setStep(k); }, [k, def]);
  return (
    <div ref={el} className={cx("stage3d", className)} style={style} data-flow={flows ? flows[k] || "all" : undefined}
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />
  );
}

export const pad = (n: number) => String(n).padStart(2, "0");
