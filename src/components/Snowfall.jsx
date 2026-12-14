import React from 'react';

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `-${i * 0.83}s`,
            animationDuration: `${9 + (i % 8)}s`,
            fontSize: `${10 + (i % 12)}px`
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}