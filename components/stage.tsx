"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { mixGradient, mixHex, mixOklab, paint, rgb } from "@/lib/color";
import { beatEnvelope, buildScroll, locate, smoothstep } from "@/lib/scroll";
import { INK, sections } from "@/lib/story";
import { Cursor } from "./cursor";
import { Frame, SiteNav } from "./frame";

const scrollMap = buildScroll(sections.map((section) => section.beats.length));

function subscribeReduced(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function Stage() {
  const reduced = useReducedMotion();
  useEffect(() => {
    document.documentElement.classList.toggle("reduce", reduced);
  }, [reduced]);
  if (reduced) return null;
  return <ScrollStage />;
}

function ScrollStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLDivElement>(null);
  const pxRef = useRef(900);
  const announced = useRef("");

  useEffect(() => {
    const stage = stageRef.current;
    const base = baseRef.current;
    const spacer = spacerRef.current;
    if (!stage || !base || !spacer) return;

    const frames = Array.from(stage.querySelectorAll<HTMLElement>("[data-frame]"));
    const beats = frames.map((frame) =>
      Array.from(frame.querySelectorAll<HTMLElement>("[data-beat]")),
    );
    const ticks = frames.map((frame) =>
      Array.from(frame.querySelectorAll<HTMLElement>("[data-tick]")),
    );

    let anim = 0;
    const cancelAnim = () => cancelAnimationFrame(anim);

    const apply = (scrollY: number) => {
      const px = pxRef.current;
      const { seg, t } = locate(scrollY / px, scrollMap);

      const opacity = frames.map(() => 0);
      const blur = frames.map(() => 0);
      const scale = frames.map(() => 1);

      let from = 0;
      let to = 0;
      let mix = 0;
      let shown = 0;

      if (seg.kind === "morph") {
        from = seg.from;
        to = seg.to;
        mix = smoothstep(t);
        // Colour moves the whole way. The frames crossfade through the middle,
        // so the screen is never an empty gradient.
        const swap = smoothstep(Math.min(1, Math.max(0, (t - 0.28) / 0.44)));
        opacity[from] = 1 - swap;
        blur[from] = 6 * swap;
        scale[from] = 1 - 0.015 * swap;
        opacity[to] = swap;
        blur[to] = 6 * (1 - swap);
        scale[to] = 0.985 + 0.015 * swap;
        shown = swap < 0.5 ? from : to;
      } else {
        shown = seg.section;
        from = shown;
        to = shown;
        opacity[shown] = 1;
      }

      const activeBeat =
        seg.kind === "beat" && beatEnvelope(t) > 0.35
          ? seg.beat
          : seg.kind === "gap"
            ? seg.after
            : -1;

      frames.forEach((frame, index) => {
        const amount = opacity[index];
        frame.style.opacity = String(amount);
        frame.style.filter = blur[index] > 0.05 ? `blur(${blur[index].toFixed(2)}px)` : "none";
        frame.style.transform = scale[index] === 1 ? "none" : `scale(${scale[index].toFixed(4)})`;
        frame.setAttribute("aria-hidden", amount > 0.2 ? "false" : "true");
        frame.classList.toggle("live", amount > 0.5);
        beats[index].forEach((node, beatIndex) => {
          const draw =
            index === shown && seg.kind === "beat" && seg.beat === beatIndex ? beatEnvelope(t) : 0;
          node.style.opacity = String(draw);
          node.style.setProperty("--draw", String(draw));
          node.setAttribute("aria-hidden", draw > 0.45 ? "false" : "true");
        });
        ticks[index].forEach((tick, beatIndex) => {
          tick.classList.toggle("on", index === shown && beatIndex === activeBeat);
        });
      });

      const fromSection = sections[from];
      const toSection = sections[to];
      paint(base, mixGradient(fromSection.gradient, toSection.gradient, mix));
      const ink = mixHex(INK[fromSection.tone], INK[toSection.tone], mix);
      document.documentElement.style.setProperty("--nav-ink", ink);
      document.documentElement.style.backgroundColor = rgb(
        mixOklab(fromSection.gradient.tl, toSection.gradient.tl, mix),
      );

      const speak = seg.kind === "morph" ? (t > 0.65 ? to : from) : shown;
      let message = sections[speak].eyebrow;
      if (seg.kind === "beat") {
        const beat = sections[speak].beats[seg.beat];
        if (beat && beatEnvelope(t) > 0.65) message = `${beat.kicker}. ${beat.lines.join(" ")}`;
      }
      const audible = seg.kind === "morph" ? Math.max(opacity[from], opacity[to]) : 1;
      if (liveRef.current && announced.current !== message && audible > 0.6) {
        announced.current = message;
        liveRef.current.textContent = message;
      }
    };

    const measure = () => {
      pxRef.current = window.innerHeight || 900;
      spacer.style.height = `${scrollMap.total * pxRef.current}px`;
      apply(window.scrollY);
    };

    const onScroll = () => apply(window.scrollY);

    const animateTo = (target: number) => {
      cancelAnim();
      const start = window.scrollY;
      const dist = target - start;
      const duration = Math.min(1300, Math.max(480, Math.abs(dist) * 0.28));
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - (1 - p) ** 3;
        window.scrollTo(0, start + dist * eased);
        if (p < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };

    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest("a");
      if (!link || !stage.contains(link)) return;
      const href = link.getAttribute("href") ?? "";
      if (!href.startsWith("#")) return;
      const index = sections.findIndex((section) => section.id === href.slice(1));
      if (index < 0) return;
      event.preventDefault();
      animateTo(scrollMap.restAt[index] * pxRef.current);
    };

    pxRef.current = window.innerHeight || 900;
    spacer.style.height = `${scrollMap.total * pxRef.current}px`;
    const params = new URLSearchParams(window.location.search);
    const at = params.get("at");
    if (at) {
      const index = sections.findIndex((section) => section.id === at);
      const beatValue = params.get("beat");
      const beat = beatValue == null ? Number.NaN : Number(beatValue);
      if (index >= 0) {
        const unit =
          Number.isInteger(beat) && scrollMap.beatAt[index][beat] != null
            ? scrollMap.beatAt[index][beat]
            : scrollMap.restAt[index];
        window.scrollTo(0, unit * pxRef.current);
      }
    }

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("wheel", cancelAnim, { passive: true });
    window.addEventListener("touchstart", cancelAnim, { passive: true });
    stage.addEventListener("click", onClick);
    return () => {
      cancelAnim();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("wheel", cancelAnim);
      window.removeEventListener("touchstart", cancelAnim);
      stage.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <div ref={spacerRef} className="spacer" />
      <div ref={stageRef} className="stage">
        <div ref={baseRef} className="wash" />
        <div className="grain" aria-hidden />
        <SiteNav />
        {sections.map((section) => (
          <Frame key={section.id} section={section} />
        ))}
        <div ref={liveRef} className="sr-only" aria-live="polite" />
      </div>
      <Cursor />
    </>
  );
}
