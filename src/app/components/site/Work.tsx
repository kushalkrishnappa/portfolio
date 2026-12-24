"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { caseStudies } from "@/data/caseStudies";
import { playPlate } from "@/lib/plates";
import { useMotion } from "./motion";

const order = ["fleet", "alerts", "harness", "rollout", "identities", "auth"].map((id) => caseStudies.find((c) => c.id === id)!);

const items = (a: string[]) => a.map((s, i) => <Fragment key={s}>{i > 0 && " "}<span>{s}</span></Fragment>);

/** Selected work: cover-flow. Native scroll-snap does the moving; this sets tilt, the active case,
    the depth panel and the 7 s auto-advance (driven by the progress bar's animationend). */
export default function Work() {
  const { paused, reduce } = useMotion();
  const cf = useRef<HTMLDivElement>(null), strip = useRef<HTMLDivElement>(null);
  const frame = useRef(0), touch = useRef({ x: 0, y: 0 }), held = useRef(paused);
  const plates = useRef<(() => void)[]>([]);
  const [cur, setCur] = useState(0);
  const [auto, setAuto] = useState(false);
  const [vis, setVis] = useState(false);
  const c = order[cur];

  const cards = () => [...strip.current!.querySelectorAll<HTMLElement>(".cfc")];

  // per-frame transform writes stay imperative: no re-render while scrolling
  const layout = useCallback(() => {
    frame.current = 0;
    const s = strip.current!, els = cards();
    const mid = s.scrollLeft + s.clientWidth / 2, step = els[1].offsetLeft - els[0].offsetLeft;
    const ang = matchMedia("(max-width:600px)").matches ? 24 : 40;
    const ds = els.map((el) => (el.offsetLeft + el.offsetWidth / 2 - mid) / step);
    els.forEach((el, i) => {
      const d = Math.max(-1, Math.min(1, ds[i])), a = Math.min(Math.abs(ds[i]), 2);
      el.style.transform = `perspective(1200px) translateZ(${-a * 110}px) rotateY(${-d * ang}deg) scale(${1 - a * 0.06})`;
      el.style.opacity = String(1 - a * 0.24);
      el.style.filter = a > 0.05 ? `saturate(${1 - a * 0.3})` : "";
      el.style.zIndex = String(10 - Math.round(a * 2));
    });
    setCur(ds.reduce((b, d, i) => (Math.abs(d) < Math.abs(ds[b]) ? i : b), 0));
  }, []);

  const scrollToCard = useCallback((i: number, behavior: ScrollBehavior) => {
    const s = strip.current!, el = cards()[(i + order.length) % order.length];
    s.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - s.clientWidth / 2, behavior });
  }, []);
  const go = (i: number) => scrollToCard(i, reduce ? "auto" : "smooth");
  const user = (i: number) => { setAuto(false); go(i); };

  // `reduce` arrives after mount. Declared before the hash effect, so a #case- link wins on first load.
  useEffect(() => setAuto(!reduce), [reduce]);

  useEffect(() => {
    // motion budget: only the centred case animates
    const running = [...strip.current!.querySelectorAll("canvas")].map((cv) =>
      playPlate(cv, cv.dataset.plate!, () => held.current || !cv.closest(".cfc")!.classList.contains("on")));
    plates.current = running;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0, rootMargin: "-25% 0px" });
    io.observe(cf.current!);
    addEventListener("resize", layout);
    layout();
    return () => {
      running.forEach((r) => r.stop()); io.disconnect(); removeEventListener("resize", layout);
      cancelAnimationFrame(frame.current); frame.current = 0;
    };
  }, [layout]);

  useEffect(() => { held.current = paused; plates.current.forEach((run) => run()); }, [cur, paused]);

  useEffect(() => {
    // Impact and Experience link to #case-<id>
    const showHash = () => {
      const i = cards().findIndex((el) => "#" + el.id === location.hash);
      if (i < 0) return;
      setAuto(false); scrollToCard(i, "auto"); cf.current!.scrollIntoView();
    };
    addEventListener("hashchange", showHash);
    showHash();
    return () => removeEventListener("hashchange", showHash);
  }, [scrollToCard]);

  return (
    <section id="work" aria-labelledby="h-work">
      <div className="head"><h2 id="h-work">Selected work</h2></div>
      <div ref={cf} className={["cf", auto && "auto", vis && "vis", paused && "held"].filter(Boolean).join(" ")} id="cf">
        <ol className="cf-nav" id="cfnav" aria-label="Jump to a case study">
          {order.map((o, i) => (
            <li key={o.id}>
              <button type="button" aria-current={i === cur || undefined} onClick={() => user(i)}>
                <span>{String(i + 1).padStart(2, "0")}</span> <span className="t">{o.title}</span>
              </button>
            </li>
          ))}
        </ol>
        {/* any hand on the strip (drag, scrollbar, sideways swipe or wheel) ends the slideshow;
            a vertical page scroll passing over it does not */}
        <div ref={strip} className="strip" id="strip" role="region" tabIndex={0}
          aria-label="Case studies, scroll sideways or use the arrow keys"
          onScroll={() => { frame.current ||= requestAnimationFrame(layout); }}
          onClick={(e) => {
            const i = cards().indexOf((e.target as Element).closest<HTMLElement>(".cfc")!);
            if (i >= 0 && i !== cur) user(i);
          }}
          onKeyDown={(e) => {
            if (e.altKey || e.metaKey || e.ctrlKey || e.target !== e.currentTarget) return;
            const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
            if (k) { e.preventDefault(); user(cur + k); }
          }}
          onPointerDown={(e) => { if (e.pointerType !== "touch") setAuto(false); }}
          onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchMove={(e) => {
            const dx = Math.abs(e.touches[0].clientX - touch.current.x);
            if (dx > 8 && dx > Math.abs(e.touches[0].clientY - touch.current.y)) setAuto(false);
          }}
          onWheel={(e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) setAuto(false); }}
          onAnimationEnd={(e) => { if (e.animationName === "cfbar") go(cur + 1); }}>
          {order.map((o, i) => (
            <article key={o.id} id={`case-${o.id}`} className={i === cur ? "cfc on" : "cfc"} aria-current={i === cur || undefined}>
              <canvas data-plate={o.id} role="img" aria-label={o.caption} />
              <div className="cap">
                <p className="label">{items([o.org, o.year])}</p>
                <h3>{o.title}</h3>
                <p className="metric">{o.metric}</p>
                <p className="ctx">{o.context}</p>
              </div>
              <span className="bar" />
            </article>
          ))}
        </div>
        <div className="cf-ctl">
          <button type="button" id="cfpp" className="pp" hidden={reduce} onClick={() => setAuto(!auto)}
            aria-label={auto ? "Pause slideshow" : "Play slideshow"}>{auto ? "❚❚" : "▶"}</button>
        </div>
        {/* no announcements while it runs itself; a click means someone is reading, so stop swapping the text */}
        <div className="depth" id="depth" aria-live={auto ? "off" : "polite"} onClick={() => setAuto(false)}>
          <p className="label">{c.title}</p>
          <p>{c.result}</p>
          {/* not keyed: the open state carries across case switches */}
          <details>
            <summary>{c.chose ? "Problem, build and trade-off" : "Problem and build"}</summary>
            <h4>Problem</h4><p>{c.problem}</p>
            <h4>Built</h4><p>{c.built}</p>
            {c.chose && <><h4>Chose</h4><p>{c.chose}</p></>}
          </details>
          {c.link && <p><a href={c.link.href}>{c.link.label}</a></p>}
          <p className="tags list">{items(c.stack)}</p>
        </div>
      </div>
    </section>
  );
}
