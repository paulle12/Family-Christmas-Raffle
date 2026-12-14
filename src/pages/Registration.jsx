
import React, { useState } from 'react';
import { range, shuffle, key } from '../game.js';
import '../styles/registration.css';

export default function Registration({
  players,
  setPlayers,
  settings,
  setSettings,
  onComplete,
  setError,
  tone
}) {
  const [name, setName] = useState('');
  const [numbers, setNumbers] = useState([]);

  const updateSetting = (field, value) =>
    setSettings(previous => ({
      ...previous,
      [field]: value
    }));

  function register(event) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName || numbers.length !== 8) {
      return setError(
        'Enter a name and choose exactly eight numbers.'
      );
    }

    if (
      players.some(
        player =>
          player.name.toLowerCase() ===
          trimmedName.toLowerCase()
      )
    ) {
      return setError('That name is already registered.');
    }

    if (
      players.some(
        player => key(player.numbers) === key(numbers)
      )
    ) {
      return setError(
        'That exact ticket already exists. Change a number!'
      );
    }

    setPlayers(previous => [
      ...previous,
      {
        id: crypto.randomUUID(),
        name: trimmedName,
        numbers: [...numbers].sort((a, b) => a - b)
      }
    ]);

    setName('');
    setNumbers([]);
    setError('');
    tone();
  }

  function toggleNumber(number) {
    setNumbers(previous =>
      previous.includes(number)
        ? previous.filter(value => value !== number)
        : previous.length < 8
          ? [...previous, number]
          : previous
    );
  }

  return (
    <section className="christmas-registration">

      {/* BACKGROUND SPARKLES */}
      <div
        className="reg-sparkles"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            style={{
              '--sparkle-x': `${(i * 37 + 11) % 100}%`,
              '--sparkle-y': `${(i * 23 + 7) % 100}%`,
              '--sparkle-delay': `${i * 0.23}s`,
              '--sparkle-size': `${3 + i % 4}px`
            }}
          />
        ))}
      </div>

      {/* REGISTRATION PANEL */}
      <article className="reg-panel reg-selection-panel">

        <form
          className="reg-form"
          onSubmit={register}
        >

          <label className="reg-field">
            <span>Player name</span>

            <input
              value={name}
              maxLength={32}
              onChange={event =>
                setName(event.target.value)
              }
              placeholder="Paul's favorite family member"
              autoComplete="off"
            />
          </label>

          <div className="reg-selection-header">

            <strong
              className={
                numbers.length === 8
                  ? 'reg-selection-count reg-count-complete'
                  : 'reg-selection-count'
              }
            >
              {numbers.length}/8 selected
            </strong>

            <div className="reg-selection-actions">

              <button
                type="button"
                className="reg-quiet reg-lucky-pick"
                onClick={() =>
                  setNumbers(
                    shuffle(range(50)).slice(0, 8)
                  )
                }
              >
                Lucky Pick
              </button>

              <button
                type="button"
                className="reg-quiet"
                onClick={() => setNumbers([])}
              >
                Clear
              </button>

            </div>

          </div>

          {/* NUMBER ORNAMENTS */}
          <div className="reg-number-board">

            {range(50).map(number => {
              const selected = numbers.includes(number);

              return (
                <button
                  type="button"
                  key={number}
                  aria-pressed={selected}
                  className={[
                    'reg-ornament',
                    selected ? 'reg-ornament-selected' : ''
                  ].join(' ')}
                  onClick={() => toggleNumber(number)}
                  disabled={
                    numbers.length === 8 && !selected
                  }
                >
                  <span>{number}</span>
                </button>
              );
            })}

          </div>

          {/* SELECTION PROGRESS */}
          <div
            className="reg-progress"
            role="progressbar"
            aria-label="Numbers selected"
            aria-valuemin={0}
            aria-valuemax={8}
            aria-valuenow={numbers.length}
          >
            <div
              className="reg-progress-fill"
              style={{
                width: `${numbers.length / 8 * 100}%`
              }}
            />
          </div>

          <button
            type="submit"
            className="reg-primary"
          >
            Register Player
          </button>

        </form>

      </article>

      {/* GUEST LIST PANEL */}
      <article className="reg-panel reg-guest-panel">

        <div className="reg-guest-header">

          <h2>Guest List</h2>

          <span className="reg-guest-count">
            {players.length}
          </span>

        </div>

        <div className="reg-gold-divider" />

        <div className="reg-guest-list">

          {players.length === 0 && (
            <p className="reg-empty">
              No players registered yet.
            </p>
          )}

          {players.map(player => (
            <div
              className="reg-ticket"
              key={player.id}
            >

              <div className="reg-ticket-header">

                <strong>{player.name}</strong>

                <button
                  type="button"
                  className="reg-remove"
                  onClick={() =>
                    setPlayers(previous =>
                      previous.filter(
                        item => item.id !== player.id
                      )
                    )
                  }
                >
                  Remove
                </button>

              </div>

              <div className="reg-ticket-numbers">

                {player.numbers.map(number => (
                  <span
                    className="
                      reg-ornament
                      reg-ornament-selected
                      reg-ticket-ornament
                    "
                    key={number}
                  >
                    <span>{number}</span>
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

        {/* HOST SETTINGS */}
        <details className="reg-settings">

          <summary>Host settings</summary>

          <div className="reg-settings-content">

            <label className="reg-field">
              <span>Event name</span>

              <input
                value={settings.title}
                onChange={event =>
                  updateSetting(
                    'title',
                    event.target.value
                  )
                }
              />
            </label>

            <label className="reg-field">
              <span>Slots budget ($)</span>

              <input
                type="number"
                min="40"
                step="5"
                value={settings.budget}
                onChange={event =>
                  updateSetting(
                    'budget',
                    +event.target.value
                  )
                }
              />
            </label>

            <label className="reg-field">
              <span>Jackpot ($)</span>

              <input
                type="number"
                min="1"
                value={settings.jackpot}
                onChange={event =>
                  updateSetting(
                    'jackpot',
                    +event.target.value
                  )
                }
              />
            </label>

            <label className="reg-field">
              <span>Animation speed</span>

              <select
                value={settings.speed}
                onChange={event =>
                  updateSetting(
                    'speed',
                    +event.target.value
                  )
                }
              >
                <option value="1">Showtime</option>
                <option value="0.1">Fast testing</option>
              </select>
            </label>

          </div>

        </details>

        <button
          type="button"
          className="reg-primary"
          onClick={onComplete}
        >
          Registration Complete
        </button>

      </article>

    </section>
  );
}
