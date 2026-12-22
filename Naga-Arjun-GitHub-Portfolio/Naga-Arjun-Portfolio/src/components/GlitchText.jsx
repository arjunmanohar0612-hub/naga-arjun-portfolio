import { useState } from 'react';

export function GlitchText({ text, as = 'h1', className = '' }) {
  const Tag = as;
  const [burstKey, setBurstKey] = useState(0);

  return (
    <Tag
      className={`glitch-wrapper ${className}`.trim()}
      onMouseEnter={() => setBurstKey((k) => k + 1)}
      data-burst={burstKey}
    >
      <span className="glitch-base">{text}</span>
      <span className="glitch-layer glitch-layer--cyan" aria-hidden="true">
        {text}
      </span>
      <span className="glitch-layer glitch-layer--crimson" aria-hidden="true">
        {text}
      </span>
      <span className="glitch-layer glitch-layer--neon" aria-hidden="true">
        {text}
      </span>
    </Tag>
  );
}
