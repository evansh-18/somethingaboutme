export function Mark() {
  return (
    <svg className="logo-mark" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden>
      <rect x="0.7" y="0.7" width="9.2" height="9.2" strokeWidth="1.15" />
      <rect x="6.1" y="6.1" width="9.2" height="9.2" strokeWidth="1.15" />
    </svg>
  );
}

export function Plus() {
  return (
    <svg className="plus" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.15" aria-hidden>
      <path d="M8 2.4 V13.6 M2.4 8 H13.6" />
    </svg>
  );
}

const BARS = [1, 2, 1, 1, 3, 1, 2, 1, 4, 1, 2, 1, 1, 3, 1, 2, 1];

export function Barcode() {
  return (
    <svg className="barcode" viewBox="0 0 78 28" aria-hidden>
      {BARS.map((w, i) => {
        const x = BARS.slice(0, i).reduce((sum, n) => sum + n + 1.3, 0);
        return <rect key={i} x={x} y="0" width={w} height="28" fill="currentColor" />;
      })}
    </svg>
  );
}

export function Dots() {
  return (
    <div className="dots" aria-hidden>
      {Array.from({ length: 72 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

