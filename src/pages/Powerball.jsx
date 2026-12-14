
import React, { useRef, useState } from 'react';
import {
  range,
  matches,
  winners,
  money,
  randomInt,
  wait
} from '../game.js';

import '../styles/powerball.css';

function Ornament({
  number,
  matched = false,
  latest = false,
  large = false
}) {
  return (
    <span
      className={[
        'pb-ornament',
        matched ? 'pb-ornament-hit' : '',
        latest ? 'pb-ornament-latest' : '',
        large ? 'pb-ornament-large' : ''
      ].join(' ')}
    >
      <span className="pb-ornament-number">
        {number}
      </span>
    </span>
  );
}

export default function Powerball({
  players,
  jackpot,
  speed,
  setBusy,
  tone,
  onComplete
}) {
  const [drawn, setDrawn] = useState([]);
  const [ball, setBall] = useState(null);
  const [champion, setChampion] = useState(null);
  const [ties, setTies] = useState([]);
  const [drawing, setDrawing] = useState(false);

  const lock = useRef(false);

  async function draw() {
    if (
      lock.current ||
      champion ||
      ties.length ||
      drawn.length === 50
    ) return;

    lock.current = true;

    setDrawing(true);
    setBusy(true);

    tone(280);

    try {
      const available = range(50).filter(
        number => !drawn.includes(number)
      );

      const number =
        available[randomInt(available.length)];

      setBall(null);

      await wait(1900 * speed);

      const next = [...drawn, number];

      setBall(number);
      setDrawn(next);

      tone(740);

      const winningPlayers = winners(players, next);

      if (winningPlayers.length === 1) {
        setChampion(winningPlayers[0]);
      } else if (winningPlayers.length > 1) {
        setTies(winningPlayers);
      }
    } finally {
      setDrawing(false);
      setBusy(false);
      lock.current = false;
    }
  }

  function resolveTie() {
    if (lock.current || !ties.length) return;

    setChampion(ties[randomInt(ties.length)]);
    setTies([]);

    tone(990);
  }

  const rankedPlayers = [...players].sort(
    (a, b) =>
      matches(b.numbers, drawn) -
      matches(a.numbers, drawn)
  );

  return (
    <section className="christmas-powerball">

      {/* GOLDEN BACKGROUND SPARKLES */}
      <div className="pb-sparkles" aria-hidden="true">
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

      {/* CHRISTMAS JACKPOT HEADER */}
      <header className="pb-header">

        <div className="pb-title-decoration">
          <span />
          <i />
          <span />
        </div>

        <h2 className="pb-title">
          Christmas Jackpot
        </h2>

        <div className="pb-jackpot">
          {money(jackpot)}
        </div>

        <div className="pb-gold-divider" />

      </header>

      {/* MAIN GAME DASHBOARD */}
      <div className="pb-dashboard">

        {/* LEFT: DRAWING MACHINE */}
        <div className="pb-draw-panel">

          <div className="pb-draw-area">

            {/* SPINNING CAGE */}
            <div className="pb-machine">

              <div
                className={[
                  'pb-cage',
                  drawing ? 'pb-rolling' : ''
                ].join(' ')}
                style={{
                  '--draw-duration': `${1.9 * speed}s`
                }}
              >
                <div className="pb-cage-glass">

                  {range(9).map((number, i) => (
                    <div
                      className="pb-cage-ball"
                      key={number}
                      style={{ '--i': i }}
                    >
                      <Ornament
                        number={
                          drawn.length
                            ? (
                                (drawn.length * 7 + i * 3)
                                % 50
                              ) + 1
                            : number
                        }
                        matched
                      />
                    </div>
                  ))}

                </div>
              </div>

              <div className="pb-cage-base" />

            </div>

            {/* LATEST NUMBER */}
            <div className="pb-result">

              <span className="pb-result-label">
                {drawing ? 'DRAWING' : 'LATEST NUMBER'}
              </span>

              <div
                className={[
                  'pb-result-ornament',
                  drawing ? 'pb-result-waiting' : ''
                ].join(' ')}
                aria-live="polite"
                key={ball ?? 'waiting'}
              >
                <Ornament
                  number={drawing ? '?' : ball ?? '?'}
                  matched
                  large
                />
              </div>

            </div>

          </div>

          {/* DRAW CONTROLS */}
          <div className="pb-controls">

            {champion ? (
              <>
                <div className="pb-winner">
                  <small>CHRISTMAS CHAMPION</small>

                  <h3>{champion.name}</h3>

                  <strong>{money(jackpot)}</strong>
                </div>

                <button
                  className="pb-button"
                  onClick={() => onComplete(champion)}
                >
                  GRAND FINALE
                </button>
              </>
            ) : ties.length ? (
              <>
                <div className="pb-showdown">
                  <strong>Jackpot Showdown</strong>

                  <span>
                    {ties
                      .map(player => player.name)
                      .join(' & ')}
                  </span>
                </div>

                <button
                  className="pb-button"
                  onClick={resolveTie}
                >
                  RANDOM TIEBREAKER
                </button>
              </>
            ) : (
              <button
                className="pb-button"
                disabled={drawing || drawn.length === 50}
                onClick={draw}
              >
                {drawing
                  ? 'DRAWING…'
                  : 'DRAW NEXT BALL'}
              </button>
            )}

          </div>

          <p className="pb-rule">
            Match all eight numbers to win.
          </p>

        </div>

        {/* RIGHT: PERMANENT NUMBER BOARD */}
        <div className="pb-number-panel">

          <div className="pb-board-header">

            <h3>Number Board</h3>

            <span className="pb-draw-count">
              {drawn.length} / 50 DRAWN
            </span>

          </div>

          <div className="pb-number-board">

            {range(50).map(number => (
              <Ornament
                key={number}
                number={number}
                matched={drawn.includes(number)}
                latest={number === ball}
              />
            ))}

          </div>

          <div className="pb-progress-track">
            <div
              className="pb-progress-fill"
              style={{
                width: `${drawn.length / 50 * 100}%`
              }}
            />
          </div>

        </div>

      </div>

      {/* PLAYER TICKETS */}
      <div className="pb-tickets-heading">
        <h3>Christmas Tickets</h3>

        <span>
          {players.length} PLAYERS
        </span>
      </div>

      <div className="pb-tickets">

        {rankedPlayers.map(player => {
          const count = matches(player.numbers, drawn);

          return (
            <div
              key={player.id}
              className={[
                'pb-ticket',
                count === 7 ? 'pb-ticket-close' : '',
                count === 8 ? 'pb-ticket-complete' : ''
              ].join(' ')}
            >

              <div className="pb-ticket-header">

                <h3>{player.name}</h3>

                <strong>{count}/8</strong>

              </div>

              <div className="pb-ticket-numbers">

                {player.numbers.map(number => (
                  <Ornament
                    key={number}
                    number={number}
                    matched={drawn.includes(number)}
                    latest={number === ball}
                  />
                ))}

              </div>

              <div className="pb-ticket-progress">
                <div
                  style={{
                    width: `${count / 8 * 100}%`
                  }}
                />
              </div>

              <div className="pb-ticket-status">

                {count === 7 && (
                  <span>ONE NUMBER AWAY</span>
                )}

                {count === 8 && (
                  <span>ALL EIGHT MATCHED</span>
                )}

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}
