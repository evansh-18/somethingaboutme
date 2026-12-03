import Image from "next/image";

const label =
  "text-[9px] font-medium tracking-[0.14em] text-white sm:text-[11px] sm:tracking-[0.2em] lg:text-[clamp(10px,0.78vw,13px)] lg:tracking-[0.22em]";

function Mark() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" aria-hidden="true">
      <rect
        x="1.1"
        y="1.1"
        width="13.8"
        height="13.8"
        rx="1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function FeatherBadge() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="pointer-events-none absolute left-[64%] top-[34%] w-[11%] text-white"
      aria-hidden="true"
    >
      <circle
        cx="40"
        cy="40"
        r="27"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        fill="currentColor"
        d="M50.2 27.2c-2.4 1.2-8.6 5.4-12.8 12.2-3.6 5.8-5.2 11.2-5.6 14.2 4.8-2.2 9.4-6.8 13.2-12.6 2.6-4 4.6-8.2 5.2-13.8z"
      />
      <path
        d="M32.2 53.2c4.2-6.4 9.2-12.2 15.4-17.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <path
        d="M36.4 46.6c2.2-1.4 4.6-1.2 6.2.6M39.8 41.2c1.8-1.6 4-1.4 5.6.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Barcode() {
  const bars = [2, 1, 3, 1, 1, 2, 1, 3, 1, 2, 1, 1, 3, 1, 2];
  let x = 0;
  const shapes = bars.map((width, index) => {
    const rect = (
      <rect key={index} x={x} y="0" width={width} height="28" fill="currentColor" />
    );
    x += width + 1.15;
    return rect;
  });

  return (
    <svg viewBox={`0 0 ${x} 28`} className="h-7 w-[4.6vw] min-w-12 text-white" aria-hidden="true">
      {shapes}
    </svg>
  );
}

function Portrait({ className }: { className: string }) {
  return (
    <div className={className}>
      <Image
        src="/devansh.png"
        alt="Devansh Indoriya"
        width={791}
        height={1215}
        priority
        className="portrait-fade h-full w-auto max-w-none"
      />
      <FeatherBadge />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative h-dvh min-h-[640px] overflow-hidden text-white">
      <div className="hero-sky absolute inset-0" />

      <Portrait className="pointer-events-none absolute top-[3.5%] left-1/2 h-[142vh] w-max -translate-x-1/2" />

      <header className="absolute inset-x-[5%] top-[4.2%] z-10 flex items-center justify-between gap-3 sm:inset-x-[4%]">
        <a href="#top" className={`${label} flex shrink-0 items-center gap-2`}>
          <Mark />
          DEVANSHINDORIYA
        </a>
        <nav className={`${label} flex items-center gap-2.5 sm:gap-5 lg:gap-[3.2vw]`}>
          <a href="#story" className="transition-opacity hover:opacity-70">
            STORY
          </a>
          <a href="#tresra" className="transition-opacity hover:opacity-70">
            TRESRA
          </a>
          <a href="#contact" className="transition-opacity hover:opacity-70">
            CONTACT
          </a>
        </nav>
      </header>

      <p className={`${label} absolute top-[42%] left-[4%] z-10 hidden lg:block`}>
        ORIGIN
      </p>
      <p className={`${label} absolute top-[42%] left-[73%] z-10 hidden lg:block`}>
        WAVES
      </p>
      <p className={`${label} absolute top-[42%] left-[89.5%] z-10 hidden lg:block`}>
        TRESRA
      </p>

      <p className="absolute top-[71%] left-[3.1%] z-10 hidden font-medium tracking-[0.46em] text-white [writing-mode:vertical-rl] lg:block lg:text-[clamp(12px,1.05vw,16px)]">
        UNWRITTEN
      </p>

      <div className="absolute bottom-[6%] left-[6%] z-10 max-w-[90vw] lg:bottom-auto lg:top-[71.2%] lg:left-[12%]">
        <p className="text-[clamp(11px,1.05vw,16px)] font-medium tracking-wide text-white">
          The Maverick of the Unwritten
        </p>
        <h1 className="mt-[0.55vw] text-[clamp(2.15rem,5.7vw,5.5rem)] leading-[0.84] font-bold tracking-[-0.035em]">
          DEVANSH
          <br />
          INDORIYA
        </h1>
        <p className="mt-[0.7vw] text-[clamp(11px,0.85vw,14px)] text-white/80">
          Some roads are planned. His was carried.
        </p>
      </div>

      <p className={`${label} absolute top-[80.2%] left-[84.5%] z-10 hidden lg:block`}>
        PORTFOLIO
      </p>
      <svg
        viewBox="0 0 24 24"
        className="absolute top-[84.6%] left-[90.4%] z-10 hidden h-[1.7vw] w-[1.7vw] text-white lg:block"
        aria-hidden="true"
      >
        <path
          d="M12 3.5v17M3.5 12h17"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
        />
      </svg>
      <div className="absolute top-[90.4%] left-[88.6%] z-10 hidden lg:block">
        <Barcode />
      </div>
    </section>
  );
}
