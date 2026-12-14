# Paul's Merry Money Madness

Local React + Vite family sweepstakes. No backend or accounts.

## Run
Requires Node.js 18+ (Node 22 recommended).

```sh
npm install
npm run dev
```
Open the localhost URL printed by Vite. Use browser fullscreen for the TV. Initial dependency installation requires internet; the running game does not use external services. `npm run build` creates a production bundle; `npm run preview` serves it locally. `npm test` runs utility tests.

## Structure
- `src/App.jsx`: shared state and stage transitions
- `src/pages/`: five screens, each with its own CSS
- `src/components/`: shared layout and snowfall
- `src/hooks/useSound.js`: optional audio
- `src/game.js`: random draws, prize pool, ticket matching
- `src/assets/`: place custom family images here

## Rules and limitations
Register at least two players, each with eight distinct numbers from 1–50. Duplicate tickets and names are rejected. Configure the slot budget and jackpot in Host settings. The vault suggests a weighted prize pool; edit it before starting. Slots award one randomly selected remaining prize per player. Powerball draws without replacement; simultaneous winners enter a random tiebreaker. All results are in memory; refreshing loses the session. Settings remain when using Reset session. Use Fast testing to shorten animations. No original game.js or CSS was supplied, so these files are newly implemented rather than exact copies. No family images are included.
