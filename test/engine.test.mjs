import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeMenu } from '../src/engine.mjs';

test('classifies Stars, Plowhorses, Puzzles, and Dogs accurately', () => {
  const res = analyzeMenu([
    { name: 'Star Dish', price: 30, foodCost: 6, unitsSold: 400 },
    { name: 'Plowhorse Dish', price: 12, foodCost: 5, unitsSold: 450 },
    { name: 'Puzzle Dish', price: 32, foodCost: 7, unitsSold: 40 },
    { name: 'Dog Dish', price: 11, foodCost: 6, unitsSold: 30 },
  ], { deliveryFeePct: 30, packagingCost: 1.5 });

  const byName = Object.fromEntries(res.items.map(i => [i.name, i]));
  assert.equal(byName['Star Dish'].quadrant, 'Star');
  assert.equal(byName['Plowhorse Dish'].quadrant, 'Plowhorse');
  assert.equal(byName['Puzzle Dish'].quadrant, 'Puzzle');
  assert.equal(byName['Dog Dish'].quadrant, 'Dog');
  assert.ok(byName['Star Dish'].deliveryMarkupPrice > byName['Star Dish'].price);
});

test('delivery price preserves dish margin including packaging at zero and positive commission', () => {
  const dish = { price: 14, foodCost: 5, unitsSold: 1 };
  for (const [deliveryFeePct, expected] of [[0, 15], [25, 20]]) {
    const [item] = analyzeMenu([dish], { deliveryFeePct, packagingCost: 1 }).items;
    assert.equal(item.deliveryMarkupPrice, expected);
    assert.equal(expected * (1 - deliveryFeePct / 100) - dish.foodCost - 1, item.contributionMargin);
  }
});

test('delivery price is unavailable when commission consumes all proceeds or more', () => {
  for (const deliveryFeePct of [100, 110]) {
    const [item] = analyzeMenu([{ price: 14, foodCost: 5 }], { deliveryFeePct, packagingCost: 1 }).items;
    assert.equal(item.deliveryMarkupPrice, null);
  }
});
