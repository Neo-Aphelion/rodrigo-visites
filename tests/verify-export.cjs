'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');

// Exercise the actual in-memory demo handlers. Never touch the system clipboard.
function demo(clipboard) {
  const handlers = {};
  const modal = {
    addEventListener() {},
    showModal() { this.open = true; },
    close() { this.open = false; }
  };
  const area = { isConnected: true, hidden: true, focus() {}, select() { this.selected = true; } };
  const date = { reportValidity() { return this.valid; } };
  const root = {}, status = {};
  const elements = {
    '#root': root, '#modal': modal, '#excel-text': area, '#excel-status': status,
    '#payment-day': date, '#content': { focus() {} }
  };
  const context = vm.createContext({
    Date: class extends Date {
      constructor(...args) { super(...(args.length ? args : [2026, 11, 28, 12])); }
    },
    document: {
      documentElement: {},
      addEventListener(type, handler) { handlers[type] = handler; },
      querySelector(key) { return elements[key]; }
    },
    navigator: { clipboard },
    scrollTo() {},
    matchMedia: () => ({ matches: false })
  });
  context.window = context;
  for (const file of ['schedule.js', 'site.js']) {
    vm.runInContext(fs.readFileSync(require.resolve('../site/' + file), 'utf8'), context);
  }
  function click(action) {
    handlers.click({ target: { closest: () => ({ dataset: { action } }) } });
  }
  function pay(method, day) {
    handlers.change({ target: { id: 'pay', value: method } });
    Object.assign(date, { valid: true, value: day });
    click('paid');
  }
  click('owner');
  click('tab:money');
  return { click, pay, modal, root, area, status };
}

test('completed visits only, six workbook fields, payment date through 31 days, both languages', async () => {
  let copied;
  const { click, pay, root, modal, status } = demo({ writeText(value) { copied = value; } });
  assert.doesNotMatch(root.innerHTML, /data-action="excel"/);
  click('finish:5');
  click('finish:1');
  assert.match(root.innerHTML, /Copier pour Excel/);
  click('payment:1');
  assert.match(modal.innerHTML, /value="2026-12-28" min="2026-12-28" max="2027-01-28"/);
  click('paid'); // Native validity check failed.
  assert.equal(modal.open, true);
  pay('transfer', '2027-01-28');
  click('receipt:1');
  assert.match(modal.innerHTML, /2027 · Virement/);
  click('close');
  click('lang');
  click('excel');
  await Promise.resolve();
  assert.match(status.textContent, /copied/);
  assert.match(modal.innerHTML, /Visites!A2.*Bilan!C5.*2026/s);
  assert.equal(copied, 'DEMO-20261228-0001\t46384\tSuivi\t105\t46415\tVirement\n' +
    'DEMO-20261229-0005\t46385\tPremière\t150\t\t');
  click('close');
  click('payment:5');
  pay('card', '2026-12-29');
  click('excel');
  assert.equal(copied.split('\n')[1], 'DEMO-20261229-0005\t46385\tPremière\t150\t46385\tCarte');
});

test('offline manual copy selects the same private-data-free snapshot', () => {
  const { click, pay, area, modal } = demo();
  click('finish:4');
  click('payment:4');
  pay('cash', '2026-12-30');
  click('excel');
  assert.match(modal.innerHTML, /<textarea [^>]*readonly/);
  assert.equal(area.selected, true);
  assert.equal(area.hidden, false);
  assert.equal(area.value, 'DEMO-20261229-0004\t46385\tSuivi\t125\t46386\tComptant');
});
