export default function ProjectPattern({ slug, accent, accentSoft }) {
  const common = {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    borderRadius: 'inherit',
  };

  const patterns = {
    khataris: (
      <div style={common}>
        {/* Anillos concéntricos */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 260, height: 260, borderRadius: '50%', border: `1px solid ${accent}`, opacity: 0.5 }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 180, height: 180, borderRadius: '50%', border: `1px solid ${accent}`, opacity: 0.35 }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 100, height: 100, borderRadius: '50%', background: accentSoft, border: `1px solid ${accent}`, opacity: 0.6 }} />
        <div style={{ position: 'absolute', top: '30%', left: '30%', width: 6, height: 6, borderRadius: '50%', background: accent }} />
        <div style={{ position: 'absolute', top: '70%', left: '65%', width: 6, height: 6, borderRadius: '50%', background: accent }} />
        <div style={{ position: 'absolute', top: '55%', left: '25%', width: 4, height: 4, borderRadius: '50%', background: accent }} />
      </div>
    ),
    antojodehoy: (
      <div style={common}>
        {/* Grid gastronómico */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${accent}22 1px, transparent 1px), linear-gradient(90deg, ${accent}22 1px, transparent 1px)`, backgroundSize: '32px 32px', opacity: 0.8 }} />
        <div style={{ position: 'absolute', top: '20%', left: '20%', width: 80, height: 80, borderRadius: 12, background: accentSoft, border: `1px solid ${accent}`, opacity: 0.7 }} />
        <div style={{ position: 'absolute', bottom: '25%', right: '18%', width: 60, height: 60, borderRadius: 12, background: accentSoft, border: `1px solid ${accent}`, opacity: 0.6 }} />
        <div style={{ position: 'absolute', top: '45%', left: '55%', width: 40, height: 40, borderRadius: '50%', background: accent, opacity: 0.4 }} />
      </div>
    ),
    dtechpos: (
      <div style={common}>
        {/* Líneas tipo terminal/UI */}
        <div style={{ position: 'absolute', top: 24, left: 24, right: 24, height: 1, background: `${accent}66` }} />
        <div style={{ position: 'absolute', top: 24, left: 24, width: 8, height: 8, borderRadius: '50%', background: accent }} />
        <div style={{ position: 'absolute', top: 24, right: 24, width: 8, height: 8, borderRadius: '50%', background: accent }} />
        <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24, height: 1, background: `${accent}66` }} />
        <div style={{ position: 'absolute', top: '50%', left: '15%', right: '15%', height: 40, background: accentSoft, border: `1px solid ${accent}44`, borderRadius: 6, transform: 'translateY(-50%)' }} />
        <div style={{ position: 'absolute', top: '50%', left: '20%', width: 40, height: 4, background: accent, opacity: 0.6, transform: 'translateY(-50%)' }} />
      </div>
    ),
    machtia: (
      <div style={common}>
        {/* Patrón geométrico cultural — triángulos/rombos */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(45deg)', width: 120, height: 120, border: `1px solid ${accent}`, opacity: 0.5 }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(45deg)', width: 180, height: 180, border: `1px solid ${accent}`, opacity: 0.3 }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(45deg)', width: 60, height: 60, background: accentSoft, border: `1px solid ${accent}`, opacity: 0.7 }} />
        <div style={{ position: 'absolute', top: '25%', left: '25%', width: 4, height: 4, borderRadius: '50%', background: accent }} />
        <div style={{ position: 'absolute', bottom: '25%', right: '25%', width: 4, height: 4, borderRadius: '50%', background: accent }} />
      </div>
    ),
    iovia: (
      <div style={common}>
        {/* Grid horario */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${accent}15 1px, transparent 1px), linear-gradient(90deg, ${accent}15 1px, transparent 1px)`, backgroundSize: '20% 25%', opacity: 0.9 }} />
        <div style={{ position: 'absolute', top: '15%', left: '10%', width: '35%', height: '20%', background: accentSoft, border: `1px solid ${accent}`, opacity: 0.6, borderRadius: 4 }} />
        <div style={{ position: 'absolute', top: '40%', left: '50%', width: '40%', height: '20%', background: accentSoft, border: `1px solid ${accent}`, opacity: 0.6, borderRadius: 4 }} />
        <div style={{ position: 'absolute', top: '70%', left: '20%', width: '30%', height: '15%', background: accentSoft, border: `1px solid ${accent}`, opacity: 0.6, borderRadius: 4 }} />
      </div>
    ),
  };

  return patterns[slug] || <div style={common} />;
}