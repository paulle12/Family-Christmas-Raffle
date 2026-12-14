
import React, { useEffect, useState } from 'react';
import { money, total } from '../game.js';
import '../styles/finale.css';

function AnimatedMoney({
  amount,
  delay = 0,
  duration = 1200
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame;
    let timer;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      setDisplay(amount);
      return;
    }

    setDisplay(0);

    timer = setTimeout(() => {
      const start = performance.now();

      function animate(now) {
        const progress = Math.min(
          (now - start) / duration,
          1
        );

        const eased = 1 - Math.pow(1 - progress, 3);

        setDisplay(Math.round(amount * eased));

        if (progress < 1) {
          frame = requestAnimationFrame(animate);
        }
      }

      frame = requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [amount, delay, duration]);

  return (
    <span aria-label={money(amount)}>
      <span aria-hidden="true">
        {money(display)}
      </span>
    </span>
  );
}

export default function Finale({
  payouts,
  champion,
  jackpot,
  onReset
}) {
  const finalPayouts = payouts
    .map(player => {
      const isChampion = player.id === champion?.id;

      return {
        ...player,
        isChampion,
        finalPrize:
          player.prize + (isChampion ? jackpot : 0)
      };
    })
    .sort((a, b) => b.finalPrize - a.finalPrize);

  const totalAwarded = total(
    finalPayouts.map(player => player.finalPrize)
  );

  const totalDelay =
    finalPayouts.length * 180 + 1200;

  return (
    <section className="christmas-finale">

      {/* GOLDEN BACKGROUND SPARKLES */}
      <div
        className="finale-sparkles"
        aria-hidden="true"
      >
        {Array.from({ length: 30 }, (_, i) => (
          <span
            key={i}
            style={{
              '--sparkle-x': `${(i * 37 + 11) % 100}%`,
              '--sparkle-y': `${(i * 23 + 7) % 100}%`,
              '--sparkle-delay': `${i * 0.19}s`,
              '--sparkle-size': `${3 + i % 4}px`
            }}
          />
        ))}
      </div>

      {/* PAYOUTS HEADER */}
      <header className="finale-header">

        <div className="finale-title-decoration">
          <span />
          <i />
          <span />
        </div>

        <h2 className="finale-title">
          Payouts
        </h2>

        <div className="finale-divider">
          <span />
        </div>

      </header>

      {/* VERTICAL PAYOUT LEDGER */}
      <div className="finale-ledger">

        {finalPayouts.map((player, index) => (
          <div
            key={player.id}
            className={[
              'finale-payout-row',
              player.isChampion
                ? 'finale-champion-row'
                : ''
            ].join(' ')}
            style={{
              '--row-delay': `${index * 180}ms`
            }}
          >

            <div className="finale-player">

              {player.isChampion && (
                <span className="finale-champion-label">
                  JACKPOT WINNER
                </span>
              )}

              <span className="finale-player-name">
                {player.name}
              </span>

            </div>

            <div className="finale-winnings">

              <div className="finale-amount">
                <AnimatedMoney
                  amount={player.finalPrize}
                  delay={index * 180 + 350}
                />
              </div>

              {player.isChampion && (
                <span className="finale-breakdown">
                  {money(player.prize)} Slots
                  {' + '}
                  {money(jackpot)} Jackpot
                </span>
              )}

            </div>

          </div>
        ))}

      </div>

      {/* TOTAL AWARDED */}
      <div
        className="finale-total"
        style={{
          '--total-delay': `${totalDelay}ms`
        }}
      >

        <div className="finale-divider">
          <span />
        </div>

        <span className="finale-total-label">
          TOTAL AWARDED
        </span>

        <div className="finale-total-amount">

          <AnimatedMoney
            amount={totalAwarded}
            delay={totalDelay}
            duration={1600}
          />

        </div>

      </div>

      {/* RESET BUTTON */}
      <footer className="finale-footer">

        <button
          className="finale-reset"
          onClick={onReset}
        >
          Start a New Christmas
        </button>

      </footer>

    </section>
  );
}
