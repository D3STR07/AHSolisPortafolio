export default function Monogram({ size = 40, glow = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-label="A.H. Solís"
      role="img"
      style={{
        filter: glow ? 'drop-shadow(0 0 12px var(--accent-glow))' : 'none',
        transition: 'filter 0.3s var(--ease)',
      }}
    >
      {/* A — dos trazos angulares */}
      <path
        d="M6 40 L14 8 L22 40"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Travesaño de la A */}
      <line x1="10.5" y1="28" x2="17.5" y2="28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />

      {/* Punto / separador */}
      <rect x="23" y="23" width="2" height="2" fill="var(--accent)" />

      {/* H — dos verticales + travesaño */}
      <line x1="27" y1="8" x2="27" y2="40" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
      <line x1="41" y1="8" x2="41" y2="40" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
      <line x1="27" y1="24" x2="41" y2="24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}