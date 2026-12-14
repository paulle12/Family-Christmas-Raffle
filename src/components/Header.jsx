
import React from 'react';
import PaulSanta from '../assets/PaulSanta.png';
import '../styles/header.css';

export default function Header({ title, sound, onToggleSound }) {
  return (
    <header className="event-header">
      <div className="event-brand">

        <div className="santa-container">
          <img
            src={PaulSanta}
            alt="Santa Paul"
            className="santa-image"
          />
        </div>

        <div className="event-title-container">
          <div className="event-subtitle">
            ❄ THE ANNUAL FAMILY CASH BASH ❄
          </div>

          <h1 className="event-title">
            {title === "Paul's Merry Money Madness" ? (
              <>
                <span className="title-owner">Paul's</span>
                <span className="title-merry">Merry</span>
                <span className="title-main">Money Madness</span>
              </>
            ) : (
              title
            )}
          </h1>

          <div className="title-decoration">
            <span />
            ✦
            <span />
          </div>

          <span className="title-sparkle sparkle-one">✦</span>
          <span className="title-sparkle sparkle-two">✧</span>
          <span className="title-sparkle sparkle-three">✦</span>
          <span className="title-sparkle sparkle-four">✧</span>
        </div>

      </div>

      <button
        className="quiet sound-toggle"
        onClick={onToggleSound}
        aria-label={sound ? 'Mute sound' : 'Enable sound'}
      >
        {sound ? '🔊' : '🔇'}
      </button>
    </header>
  );
}
