'use strict';
(function (g) {
  /** Approximate kg CO2e factors; India grid ~0.71 kg/kWh, one 14.2 kg LPG cylinder ~42 kg. Edit freely. */
  const F = { car: 0.17, bike: 0.04, bus: 0.08, train: 0.03, flight: 0.15, kwh: 0.71, lpg: 42, diet: { veg: 1100, mixed: 1500, nonveg: 1900 } };
  const WEEKS = 52;
  function annual(i) {
    if (!(i.diet in F.diet)) throw new Error('Unknown diet');
    const parts = {
      Car: i.car * WEEKS * F.car, 'Two-wheeler': i.bike * WEEKS * F.bike, Bus: i.bus * WEEKS * F.bus, 'Train/metro': i.train * WEEKS * F.train,
      Flights: i.flight * F.flight, Electricity: i.kwh * 12 * F.kwh, 'LPG cooking': i.lpg * 12 * F.lpg, Diet: F.diet[i.diet],
    };
    const totalKg = Object.values(parts).reduce((a, b) => a + b, 0);
    const top = Object.entries(parts).sort((a, b) => b[1] - a[1])[0][0];
    return { parts, totalKg, top };
  }
  const api = { annual, F };
  if (typeof module === 'object') module.exports = api; else g.CarbonLens = api;
})(this);
