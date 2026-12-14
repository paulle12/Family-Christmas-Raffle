
import React, { useRef, useState } from 'react';
import {
  icons,
  money,
  prizeCombination,
  randomInt,
  shuffle,
  wait
} from '../game.js';

import '../styles/slotMachine.css';

const assets = import.meta.glob(
  '../assets/**/*.{png,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
);

function getAsset(filename) {
  const folders = [
    '../assets/slots/',
    '../assets/icons/',
    '../assets/'
  ];

  for (const folder of folders) {
    for (const extension of ['png', 'webp']) {
      const path = `${folder}${filename}.${extension}`;

      if (assets[path]) {
        return assets[path];
      }
    }
  }

  return undefined;
}

const artwork = {
  header: getAsset('ChristmasSlotHeader'),
  frame: getAsset('ChristmasSlotFrame'),
  background: getAsset('ChristmasSlotBackground'),
  garland: getAsset('ChristmasGarland'),
  button: getAsset('ChristmasSpinButton'),
  paytable: getAsset('ChristmasPaytableFrame')
};

function SlotIcon({ filename }) {
  const name = filename.replace(/\.(png|webp)$/i, '');
  const src = getAsset(name);

  return src ? (
    <img
      className="slot-icon"
      src={src}
      alt={name}
      draggable={false}
      data-symbol={name}
    />
  ) : (
    <span>{name}</span>
  );
}

export default function SlotMachine({
  players,
  prizes,
  speed,
  payouts,
  setPayouts,
  setBusy,
  tone,
  onComplete
}) {
  const [order] = useState(() => shuffle(players));
  const [remaining, setRemaining] = useState(() => [...prizes]);
  const [reels, setReels] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const lock = useRef(false);

  const tiers = [...new Set(prizes)].sort((a, b) => a - b);
  const current = order[payouts.length];
  const lastWinner = payouts.at(-1);

  const combination = prize => prizeCombination(prize, tiers);

  async function spin() {
    if (lock.current || !current || !remaining.length) return;

    lock.current = true;

    setSpinning(true);
    setCelebrating(false);
    setBusy(true);

    tone(220);

    try {
      const index = randomInt(remaining.length);
      const prize = remaining[index];
      const target = combination(prize);

      const strips = Array.from({ length: 3 }, (_, i) => [
        ...Array.from(
          { length: 30 + i * 12 },
          () => icons[randomInt(icons.length)]
        ),
        icons[randomInt(icons.length)],
        target[i],
        icons[randomInt(icons.length)]
      ]);

      setReels({
        strips,
        id: crypto.randomUUID()
      });

      await wait(5400 * speed);

      setRemaining(previous =>
        previous.filter((_, i) => i !== index)
      );

      setPayouts(previous => [
        ...previous,
        { ...current, prize }
      ]);

      setCelebrating(true);

      tone(880);
    } finally {
      setSpinning(false);
      setBusy(false);
      lock.current = false;
    }
  }

  const status = spinning
    ? `${current?.name} is spinning…`
    : lastWinner
      ? `${lastWinner.name} wins ${money(lastWinner.prize)}!`
      : 'The banker is ready.';

  return (
    <section
      className="christmas-slots"
      style={{
        '--slots-background': `url("${artwork.background}")`,
        '--spin-button': `url("${artwork.button}")`,
        '--paytable-frame': `url("${artwork.paytable}")`
      }}
    >
      <div className="slots-layout">

        {/* SLOT MACHINE */}
        <div className="machine-column">
          <div
            className={[
              'machine',
              spinning ? 'machine-active' : '',
              celebrating ? 'machine-winner' : ''
            ].join(' ')}
          >
            {/* Cabinet artwork */}
            <img
              className="cabinet-art"
              src={artwork.frame}
              alt=""
              draggable={false}
            />

            {/* Christmas marquee */}
            <img
              className="machine-marquee"
              src={artwork.header}
              alt="Christmas Slots"
              draggable={false}
            />

            {/* Decorative sparkles */}
            <div className="machine-sparkles" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i}>✦</span>
              ))}
            </div>

            {/* Three animated reels */}
            <div className="reels">
              {[0, 1, 2].map(i => (
                <div className={`window reel-${i}`} key={i}>
                  <div
                    key={reels?.id ?? 'initial'}
                    className={reels ? 'strip spinning' : 'strip'}
                    style={
                      reels
                        ? {
                            '--distance': `-${
                              (reels.strips[i].length - 3) *
                              100 /
                              reels.strips[i].length
                            }%`,
                            '--duration': `${
                              (2.3 + i * 1.5) * speed
                            }s`
                          }
                        : undefined
                    }
                  >
                    {(reels?.strips[i] ?? icons.slice(i, i + 3))
                      .map((item, j) => (
                        <div className="symbol" key={j}>
                          <SlotIcon filename={item} />
                        </div>
                      ))}
                  </div>
                </div>
              ))}

              <div className="winning-payline" />
            </div>

            {/* Dynamic winner message */}
            <div
              className="machine-status"
              aria-live="polite"
            >
              {status}
            </div>

            {/* Payout counter */}
            <div className="machine-progress">
              {payouts.length} / {players.length} PAYOUTS
            </div>

            {/* Dynamic spin button */}
            <div className="machine-controls">
              {current ? (
                <button
                  className="christmas-spin-button"
                  disabled={spinning}
                  onClick={spin}
                >
                  <span>
                    {spinning
                      ? 'Spinning…'
                      : `SPIN · ${current.name}`}
                  </span>
                </button>
              ) : (
                <button
                  className="christmas-spin-button"
                  onClick={onComplete}
                >
                  <span>POWERBALL →</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* PAYTABLE AND LEDGER */}
        <aside className="slots-sidebar">

          <div className="festive-paytable">

            <img
              className="paytable-garland"
              src={artwork.garland}
              alt=""
              draggable={false}
            />

            <h2 className="slots-heading">
              Paytable
            </h2>

            <div className="gold-divider" />

            <div className="paytable">
              {tiers.map(prize => (
                <div
                  key={prize}
                  className={[
                    'paytable-row',
                    prize === tiers.at(-1) ? 'top-prize' : '',
                    celebrating && lastWinner?.prize === prize
                      ? 'winning-prize'
                      : ''
                  ].join(' ')}
                >
                  <span className="paytable-icons">
                    {combination(prize).map((filename, i) => (
                      <SlotIcon
                        key={i}
                        filename={filename}
                      />
                    ))}
                  </span>

                  <b>{money(prize)}</b>
                </div>
              ))}
            </div>
          </div>

          {/* BANKER'S LEDGER */}
          <div className="festive-ledger">
            <h2 className="ledger-heading">
              Banker's Ledger
            </h2>

            {payouts.length === 0 && (
              <p className="empty-ledger">
                The Christmas winnings await!
              </p>
            )}

            {payouts.map(player => (
              <div className="ledger-entry" key={player.id}>
                <span>{player.name}</span>
                <b>{money(player.prize)}</b>
              </div>
            ))}

            <p className="ledger-reminder">
              Count out each payout before the next spin.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

