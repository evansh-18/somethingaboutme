"use client";

import type { CSSProperties } from "react";
import type { Beat, Section } from "@/lib/story";
import { INK, TOTAL } from "@/lib/story";
import { Barcode, Dots, Mark, Plus } from "./art";
import { BeatArt } from "./beat-art";
import { Closing } from "./closing";

const LINKS = [
  { id: "rajasthan", label: "Story" },
  { id: "tresra", label: "Tresra" },
  { id: "closing", label: "Contact" },
];

export function SiteNav() {
  return (
    <header className="nav">
      <a className="brand" href="#hero">
        <Mark />
        <span>Devanshindoriya</span>
      </a>
      <nav className="nav-links" aria-label="Sections">
        {LINKS.map((link) => (
          <a key={link.id} href={`#${link.id}`}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function BeatBody({ beat, index }: { beat: Beat; index: number }) {
  return (
    <>
      <span className="beat-num" aria-hidden>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="beat-copy">
        <p className="kicker">{beat.kicker}</p>
        <div className="lines">
          {beat.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
      {beat.art ? <BeatArt kind={beat.art} /> : null}
    </>
  );
}

export function Frame({
  section,
  flow = false,
  beat,
  anchor = false,
}: {
  section: Section;
  flow?: boolean;
  beat?: Beat;
  anchor?: boolean;
}) {
  const Heading = section.id === "hero" ? "h1" : "h2";
  const wash = {
    "--tl": `rgb(${section.gradient.tl.join(" ")})`,
    "--tr": `rgb(${section.gradient.tr.join(" ")})`,
    "--bl": `rgb(${section.gradient.bl.join(" ")})`,
    "--br": `rgb(${section.gradient.br.join(" ")})`,
    color: INK[section.tone],
  } as CSSProperties;

  return (
    <article
      id={anchor ? section.id : undefined}
      data-frame={section.id}
      data-tone={section.tone}
      className={flow ? "frame frame-flow wash-bg" : "frame"}
      style={flow ? wash : { ...wash, opacity: section.id === "hero" ? 1 : 0 }}
      aria-hidden={flow || section.id === "hero" ? undefined : true}
    >
      {flow ? <SiteNav /> : null}
      {section.index ? (
        <p className="index">
          <span className="index-num">{section.index}</span>
          <span className="index-rest"> / {TOTAL}</span>
        </p>
      ) : null}
      <p className="side left">{section.left}</p>
      {section.mid ? (
        <p className="side mid" style={{ left: section.mid.x }}>
          {section.mid.label}
        </p>
      ) : null}
      {section.rights?.map((label) => (
        <p key={label.label} className="side right" style={{ left: label.x }}>
          {label.label}
        </p>
      ))}
      <p className="vertical">{section.vertical}</p>

      {flow && beat ? (
        <div className="beat beat-shown">
          <BeatBody beat={beat} index={section.beats.indexOf(beat)} />
        </div>
      ) : null}
      {!flow && section.beats.length > 0
        ? section.beats.map((item, index) => (
            <div key={item.kicker} data-beat={index} className="beat" style={{ opacity: 0 }} aria-hidden>
              <BeatBody beat={item} index={index} />
            </div>
          ))
        : null}

      {section.kind === "closing" ? (
        <Closing />
      ) : (
        <div className="title-block">
          <p className="eyebrow">{section.eyebrow}</p>
          <Heading className="display">
            {section.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </Heading>
          {section.tagline ? <p className="tagline">{section.tagline}</p> : null}
          {section.facts ? (
            <dl className="facts">
              {section.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      )}

      {section.portrait ? (
        <div className="portrait-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/devansh-cutout.png"
            alt="Devansh Indoriya"
            width={1086}
            height={1448}
            className="portrait"
          />
        </div>
      ) : null}
      {section.arch ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="arch" src="/rajasthan-arch.svg" alt="" />
          <svg className="arch-bubbles" viewBox="0 0 90 130" fill="none" stroke="currentColor" aria-hidden>
            <rect x="12" y="8" width="66" height="20" rx="10" strokeWidth="2.2" />
            <rect x="22" y="46" width="46" height="16" rx="6" fill="currentColor" stroke="none" />
            <circle cx="34" cy="84" r="3.4" fill="currentColor" stroke="none" />
            <circle cx="45" cy="84" r="3.4" fill="currentColor" stroke="none" />
            <circle cx="56" cy="84" r="3.4" fill="currentColor" stroke="none" />
          </svg>
        </>
      ) : null}
      {section.plate ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="plate" src={section.plate} alt="" />
      ) : null}
      {section.edgeSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="edge-plate" src={section.edgeSrc} alt="" />
      ) : null}

      {section.beats.length > 0 ? (
        <ol className="rail">
          {section.beats.map((item, index) => (
            <li key={item.kicker} data-tick={index} className={flow && beat === item ? "on" : undefined}>
              <span>{item.kicker}</span>
            </li>
          ))}
        </ol>
      ) : null}

      {section.dots ? (
        <div className="edge">
          <Dots />
        </div>
      ) : null}

      {section.kind === "closing" ? null : section.hint === "portfolio" ? (
        <div className="hint hint-portfolio">
          <span>Portfolio</span>
          <Plus />
          <Barcode />
        </div>
      ) : (
        <div className="hint">
          <span>Scroll</span>
          <Plus />
        </div>
      )}
    </article>
  );
}
