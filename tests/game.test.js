import test from 'node:test';
import assert from 'node:assert/strict';
import { pool, total, range, shuffle, key, matches, winners, randomInt } from '../src/game.js';
test('pool respects count, budget and minimum', () => { for (const [count, budget] of [[2,40],[8,400],[12,605]]) { const prizes = pool(count,budget); assert.equal(prizes.length,count); assert.equal(total(prizes),budget); assert.ok(prizes.every(p => p >= 20 && p % 5 === 0)); } assert.throws(() => pool(8,100)); });
test('shuffle preserves values and source', () => { const values = range(50); assert.deepEqual(shuffle(values).sort((a,b)=>a-b),values); assert.equal(values[0],1); });
test('ticket matching and ties', () => { const numbers = range(8); assert.equal(key([...numbers].reverse()),key(numbers)); assert.equal(matches(numbers,[1,2]),2); const players = [{numbers},{numbers:[1,2,3,4,5,6,7,9]}]; assert.equal(winners(players,range(9)).length,2); });
test('random range', () => { for(let i=0;i<100;i++) assert.ok(randomInt(50)>=0 && randomInt(50)<50); });
