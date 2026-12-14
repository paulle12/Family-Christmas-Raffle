export const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
export const money = (amount) => `$${amount}`;
export const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export function randomInt(n) {
  if (!Number.isSafeInteger(n) || n < 1 || n > 2 ** 32) throw Error('Invalid random range');
  const buffer = new Uint32Array(1);
  const limit = Math.floor(2 ** 32 / n) * n;
  do { globalThis.crypto.getRandomValues(buffer); } while (buffer[0] >= limit);
  return buffer[0] % n;
}

export function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const key = numbers => [...numbers].sort((a, b) => a - b).join(',');
export const matches = (numbers, drawn) => numbers.filter(n => drawn.includes(n)).length;
export const winners = (players, drawn) => players.filter(p => matches(p.numbers, drawn) === 8);
export const total = prizes => prizes.reduce((sum, prize) => sum + prize, 0);

export function pool(count, budget) {
  if (!Number.isInteger(count) || count < 2 || !Number.isInteger(budget) || budget % 5 || budget < count * 20) {
    throw Error('Budget must cover at least $20 per player and be a multiple of $5.');
  }
  const prizes = Array(count).fill(20);
  // Allocate extra money in weighted tiers, keeping every prize editable.
  const weights = range(count);
  const extra = (budget - count * 20) / 5;
  const weightTotal = total(weights);
  weights.forEach((weight, i) => { prizes[i] += 5 * Math.floor(extra * weight / weightTotal); });
  for (let i = count - 1; total(prizes) < budget; i = (i + count - 1) % count) prizes[i] += 5;
  return prizes;
}

// Lowest to highest symbol value. Filenames are resolved in SlotMachine.jsx.
export const icons = [
  'banana.png', 'beach-pink.png', 'boat.png', 'city.png',
  'kong-surprise.png', 'orange-glasses.png', 'windy-beach.png', 'PaulSanta.png',
];

const standard = [[0,1,2], [1,1,2], [2,2,2], [3,3,3],
  [4,4,4], [5,5,5], [6,6,6], [7,7,7]];

export function prizeCombination(prize, tiers) {
  const rank = tiers.indexOf(prize);
  if (rank < 0 || tiers.length > 512) throw Error('Invalid prize tiers');
  if (rank === tiers.length - 1) return standard[7].map(i => icons[i]);
  if (tiers.length <= 8) {
    const index = Math.floor(rank * 7 / (tiers.length - 1));
    return standard[index].map(i => icons[i]);
  }
  // Extra tiers: unique ordered combinations, sorted by total symbol value.
  const combinations = [];
  for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) for (let c = 0; c < 8; c++) {
    if (a === 7 && b === 7 && c === 7) continue;
    combinations.push([a,b,c]);
  }
  combinations.sort((a,b) => total(a) - total(b));
  return combinations[Math.floor(rank * 511 / (tiers.length - 1))].map(i => icons[i]);
}

// Retained for compatibility with any existing consumers.
export function prizeSymbol(prize, tiers) {
  return prizeCombination(prize, tiers)[0];
}
