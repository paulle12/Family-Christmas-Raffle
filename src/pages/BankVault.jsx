
import React from 'react';
import { money, total } from '../game.js';
import Lena from '../assets/river-pout.png';
import '../styles/bankVault.css';

export default function BankVault({
  players,
  settings,
  prizes,
  setPrizes,
  setError,
  onBack,
  onComplete,
}) {
  function start() {
    if (
      prizes.length !== players.length ||
      prizes.some(
        prize =>
          !Number.isInteger(prize) ||
          prize < 20 ||
          prize % 5
      ) ||
      total(prizes) !== settings.budget
    ) {
      return setError(
        'Prizes must be $5 increments, at least $20 each, and sum to the budget.'
      );
    }

    onComplete();
  }

  return (
    <article className="vault-page">

      {/* Festive Background Decorations */}

      <div className="vault-decorations" aria-hidden="true">
        <span>✦</span>
        <span>❄</span>
        <span>✧</span>
        <span>✦</span>
        <span>❄</span>
        <span>✧</span>
      </div>

      {/* Lena's Header */}

      <div className="vault-header">
        <div className="vault-portrait">
          <img
            src={Lena}
            alt="Lena"
            className="vault-character"
          />
          <span className="vault-sparkle">✦</span>
          <span className="vault-sparkle second">✧</span>
        </div>

        <div className="vault-heading">
          <small className="vault-eyebrow">
            ✦ CHRISTMAS SWEEPSTAKES ✦
          </small>

          <h2>
            Lena's
            <span>Vault Picks!</span>
          </h2>
        </div>
      </div>

      <div className="peppermint-divider" />

      {/* Sweepstakes Prize Board */}

      <div className="vault-summary">
        <div className="vault-stat">
          <small>PLAYERS</small>
          <strong>{players.length}</strong>
        </div>

        <div className="vault-stat">
          <small>PRIZE POOL</small>
          <strong>{money(settings.budget)}</strong>
        </div>

        <div className="vault-stat">
          <small>JACKPOT</small>
          <strong>{money(settings.jackpot)}</strong>
        </div>
      </div>

      {/* Prize Configuration */}

      <div className="vault-prize-heading">
        <h3>🎁 Pick your prizes</h3>
        <p>
          Set the prize amounts before starting the show.
          Every prize will be awarded once.
        </p>
      </div>

      <div className="prizes">
        {prizes.map((prize, index) => (
          <label key={index}>
            Prize {index + 1}

            <input
              type="number"
              min="20"
              step="5"
              value={prize}
              onChange={event =>
                setPrizes(previous =>
                  previous.map((value, i) =>
                    i === index
                      ? +event.target.value
                      : value
                  )
                )
              }
            />
          </label>
        ))}
      </div>

      {/* Budget Total */}

      <div className="vault-total">
        <span>Total prize money</span>

        <strong
          className={
            total(prizes) === settings.budget
              ? 'vault-total-valid'
              : 'vault-total-invalid'
          }
        >
          {money(total(prizes))} / {money(settings.budget)}
        </strong>
      </div>

      {/* Navigation */}

      <div className="vault-actions">
        <button
          className="quiet vault-back"
          onClick={onBack}
        >
          Back
        </button>

        <button
          className="primary vault-start"
          onClick={start}
        >
          Lock in
        </button>
      </div>

    </article>
  );
}
