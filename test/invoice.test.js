const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const item = (price, qty, hsn) => ({ price, qty, hsn, name: 'Fixture item' });
const order = (items, coupon = '') => ({ id: 1002, items, coupon, ...pricing.computeTotals(items, coupon) });
const figures = o => { const {subtotal, discount, tax, total} = invoice.computeInvoiceFigures(o); return [subtotal, discount, tax, total]; };
const mixed = () => order([item(640, 1, '1006'), item(190, 2, '1512')], 'SAVE10');
const capped = () => order([item(1120, 2, '1508')], 'SAVE10');

test('18% items without coupon already match checkout', () => {
  assert.deepEqual(figures(order([item(140, 1, '0902'), item(180, 2, '2106')])), [500, 0, 90, 590]);
});
test('CURRENT BEHAVIOUR: SAVE10 uses gross plus GST and fallback rate', () => {
  assert.deepEqual(figures(mixed()), [1020, 120.36, 183.6, 1083.24]);
});
test('CURRENT BEHAVIOUR: SAVE10 ignores discount cap', () => {
  assert.deepEqual(figures(capped()), [2240, 264.32, 403.2, 2378.88]);
});
test('CURRENT BEHAVIOUR: missing explicit rate ignores HSN', () => {
  assert.deepEqual(figures(order([item(450, 2, '0405'), item(190, 2, '1512')])), [1280, 0, 230.4, 1510.4]);
});
test('empty order without coupon yields zero figures', () => {
  assert.deepEqual(figures(order([])), [0, 0, 0, 0]);
});

test('regression: order 1002 invoice reconciles with billed GST and total', () => {
  const o = mixed();
  assert.deepEqual(figures(o), [1020, 102, 45.9, 963.9]);
  assert.deepEqual(invoice.computeInvoiceFigures(o).rows.map(r => [r.gstPercent, r.lineTax]), [[5, 28.8], [5, 17.1]]);
  assert.doesNotMatch(invoice.render(o), /Accountant Reconciliation Notice/);
});
