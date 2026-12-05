"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const featherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    const feather = featherRef.current;
    if (!root || !ring || !feather) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.documentElement.classList.add("has-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let frame = 0;

    const place = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      feather.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(place);
    };

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!root.classList.contains("on")) {
        rx = x;
        ry = y;
        root.classList.add("on");
      }
      const target = event.target;
      const hot = target instanceof Element && !!target.closest("a, button");
      root.classList.toggle("hot", hot);
    };

    const down = () => root.classList.add("down");
    const up = () => root.classList.remove("down");
    const leave = (event: MouseEvent) => {
      if (!event.relatedTarget) root.classList.remove("on");
    };

    frame = requestAnimationFrame(place);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("mouseout", leave);

    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("mouseout", leave);
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor" aria-hidden>
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-ring-shape" />
      </div>
      <div ref={featherRef} className="cursor-feather">
        <span className="feather-glyph" />
      </div>
    </div>
  );
}
