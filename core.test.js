const test = require('node:test'), assert = require('node:assert'), C = require('./core.js');
const base = { car: 0, bike: 0, bus: 0, train: 0, flight: 0, kwh: 100, lpg: 0, diet: 'veg' };
test('electricity maths', () => assert.ok(Math.abs(C.annual(base).parts.Electricity - 100 * 12 * 0.71) < 1e-9));
test('total equals sum of parts and top source is correct', () => {
  const r = C.annual({ ...base, flight: 20000 });
  assert.ok(Math.abs(r.totalKg - Object.values(r.parts).reduce((a, b) => a + b, 0)) < 1e-9);
  assert.equal(r.top, 'Flights');
});
test('unknown diet rejected', () => assert.throws(() => C.annual({ ...base, diet: 'x' })));
