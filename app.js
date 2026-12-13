'use strict';
function run() {
  const v = (id) => Math.max(0, +$('#' + id).value || 0), out = $('#out'); out.replaceChildren();
  const r = CarbonLens.annual({ car: v('car'), bike: v('bike'), bus: v('bus'), train: v('train'), flight: v('flight'), kwh: v('kwh'), lpg: v('lpg'), diet: $('#diet').value });
  out.append(el('div', { className: 'grid' }, stat('Your footprint', `${(r.totalKg / 1000).toFixed(2)} t CO2e/yr`), stat('Biggest source', r.top)),
    el('div', { className: 'card' }, ...Object.entries(r.parts).sort((a, b) => b[1] - a[1]).map(([k, kg]) =>
      el('div', {}, el('div', { className: 'sub' }, `${k}: ${(kg / 1000).toFixed(2)} t`), el('div', { className: 'bar', style: `width:${Math.max(1, (kg / r.totalKg) * 100)}%` })))));
}
document.querySelectorAll('input,select').forEach((i) => i.addEventListener('input', run)); run();
