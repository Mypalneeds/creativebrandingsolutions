export function Rays({ id = "ray" }: { id?: string }) {
  const n = 18;
  return (
    <svg viewBox="-500 -500 1000 1000" className="absolute inset-0 size-full animate-spin-rays" aria-hidden>
      <defs>
        <radialGradient id={id} r="1">
          <stop offset="0" stopColor="#FD8201" stopOpacity=".55" />
          <stop offset="1" stopColor="#F84520" stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2, w = 0.09;
        const pt = (t: number) => `${Math.cos(t) * 520},${Math.sin(t) * 520}`;
        return <path key={i} d={`M0,0 L${pt(a - w)} L${pt(a + w)} Z`} fill={`url(#${id})`} />;
      })}
    </svg>
  );
}


