import { useState } from 'react';

export default function TechIcon({ slug, name, size = 20 }) {
  const [failed, setFailed] = useState(false);

  // Fallback: inicial en cuadrado
  if (!slug || failed) {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: size,
          height: size,
          borderRadius: 4,
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          fontFamily: 'var(--font-mono)',
          fontSize: size * 0.45,
          color: 'var(--text-tertiary)',
          fontWeight: 600,
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/white`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ flexShrink: 0, opacity: 0.9 }}
      aria-hidden="true"
    />
  );
}