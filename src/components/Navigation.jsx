import React from 'react';

const stages = [
  ['register', 'Tickets'],
  ['setup', 'Bank vault'],
  ['slots', 'Santa’s Slots'],
  ['power', 'Powerball'],
  ['final', 'Finale']
];

export default function Navigation({ stage }) {
  return (
    <nav>
      {stages.map(([id, label]) => (
        <span
          key={id}
          className={stage === id ? 'active' : ''}
          aria-current={stage === id ? 'step' : undefined}
        >
          {label}
        </span>
      ))}
    </nav>
  );
}