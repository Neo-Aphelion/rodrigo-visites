'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Run the shipped handlers unchanged. This is a small DOM stub for flow tests,
// not a browser or a substitute for checking layout and assistive technology.
function clientDemo() {
  const events = {};
  const root = {}, notice = {}, field = {focus() {}};
  const modal = {
    addEventListener() {}, querySelector() { return field; },
    showModal() { this.open = true; }, close() { this.open = false; }
  };
  const nodes = {'#root': root, '#modal': modal, '#notice': notice, '#content': field};
  const document = {
    documentElement: {}, querySelector: key => nodes[key],
    addEventListener: (event, fn) => { events[event] = fn; }
  };
  const context = vm.createContext({
    document, scrollY: 0, scrollTo() {}, setTimeout() {}, clearTimeout() {},
    matchMedia: () => ({matches: false})
  });
  context.window = context;
  for (const file of ['schedule.js', 'site.js']) {
    const src = fs.readFileSync(path.join(__dirname, '..', 'site', file), 'utf8');
    vm.runInContext(src, context, {filename: file});
  }
  const s = context.Schedule;
  const page = () => (modal.open ? modal : root).innerHTML;
  function click(...actions) {
    for (const action of actions) {
      const control = page().match(new RegExp('<button[^>]*data-action="' + action + '"[^>]*>'));
      assert(control, 'Missing action ' + action);
      assert.doesNotMatch(control[0], /\bdisabled\b/, 'Disabled action ' + action);
      events.click({target: {closest: () => ({dataset: {action}})}});
    }
  }
  function select(id, value) {
    const html = page().split('<select id="' + id + '">')[1]?.split('</select>')[0];
    assert(html?.includes('value="' + value + '"'), 'Missing choice ' + id + ' ' + value);
    events.change({target: {id, value}});
  }
  function blockDay(day) {
    // Each successful block removes at least its own start time.
    for (const time of s.slots(day, 'Brossard')) {
      if (s.slots(day, 'Brossard').includes(time)) {
        assert(s.add({day, time, status: 'blocked', clientId: 0}));
      }
    }
    assert.equal(s.slots(day, 'Brossard').length, 0);
  }
  function confirmed() {
    click('book', 'step:2', 'time:1030', 'request');
    const v = s.visits.at(-1);
    click('owner', 'approve:' + v.id, 'client');
    assert.equal(v.status, 'confirmed');
    return v;
  }
  return {s, page, click, select, blockDay, confirmed, notice};
}

test('full dates are skipped in both the date picker and first three shortcuts', () => {
  const {s, blockDay, click, page} = clientDemo();
  blockDay(s.days[0]);
  blockDay(s.days[2]);
  click('book', 'step:2');
  const shortcuts = [...page().matchAll(/data-action="date:(\d+)"/g)].map(m => Number(m[1]));
  assert.deepEqual(shortcuts, [1, 3, 4]);
  assert(page().includes('value="' + s.days[1] + '" selected'));
  for (const i of [0, 2]) assert(!page().includes('value="' + s.days[i] + '"'));
  click('date:3', 'time:0900', 'request');
  assert.equal(s.visits.at(-1).day, s.days[3]);
});

test('a full horizon offers a callback in both languages and adds it to the owner queue', () => {
  const {s, blockDay, click, page} = clientDemo();
  s.days.forEach(blockDay);
  click('book', 'step:2');
  assert.match(page(), /Demander un rappel/);
  assert.doesNotMatch(page(), /data-action="(?:date|time):/);
  click('lang');
  assert.match(page(), /Request a callback/);
  click('contact', 'callback', 'owner');
  assert.match(page(), /data-action="called:1"/);
});

test('the homepage reopens the active request and prevents a second hold until withdrawn', () => {
  const {s, click, page} = clientDemo();
  click('book', 'step:2', 'time:1030', 'request', 'home');
  const v = s.visits.at(-1);
  const count = s.visits.length;
  assert.match(page(), /Gérer ma visite/);
  click('my');
  assert.match(page(), /Demande reçue/);
  click('home', 'book:follow');
  assert.match(page(), /Demande reçue/);
  assert.equal(s.visits.length, count);
  click('cancel:' + v.id, 'release', 'book');
  assert.equal(v.status, 'cancelled');
  assert.match(page(), /id="area"/);
});

test('closing a reschedule preserves the confirmed time, saving releases it and requires approval', () => {
  const {s, click, page, confirmed} = clientDemo();
  const v = confirmed(), move = 'move:' + v.id;
  click('home', 'book', move);
  assert.match(page(), /vous libérez votre plage actuelle/);
  click('selectTime:1700', 'close');
  assert.equal(v.time, '10:30');
  assert.equal(v.status, 'confirmed');
  click('lang', move, 'selectTime:1700');
  assert.match(page(), /releases your current time/);
  click('saveVisit');
  assert.equal(v.status, 'pending');
  assert.equal(v.time, '17:00');
  assert(s.slots(v.day, v.area).includes('10:30'));
  assert(!s.slots(v.day, v.area).includes('17:00'));
  click('owner', 'approve:' + v.id, 'client');
  assert.match(page(), /Visit confirmed/);
  assert.equal(v.status, 'confirmed');
});

test('declining a move to another day releases the proposed time and allows a new request', () => {
  const {s, click, page, select, confirmed} = clientDemo();
  const v = confirmed(), oldDay = v.day;
  click('move:' + v.id);
  select('editday', s.days[4]);
  click('selectTime:0900', 'saveVisit');
  assert.equal(v.day, s.days[4]);
  assert.equal(v.status, 'pending');
  click('owner', 'cancel:' + v.id, 'release', 'client');
  assert.equal(v.status, 'cancelled');
  assert(s.slots(oldDay, v.area).includes('10:30'));
  assert(s.slots(v.day, v.area).includes('09:00'));
  click('book', 'step:2');
  assert.match(page(), /data-action="time:1030"/);
});

test('a full target day disables moving, and a late conflict preserves the original visit', () => {
  const {s, blockDay, click, page, select, confirmed, notice} = clientDemo();
  const v = confirmed(), original = {...v};
  blockDay(s.days[5]);
  click('move:' + v.id);
  select('editday', s.days[5]);
  assert.match(page(), /Aucune heure libre/);
  assert.match(page(), /data-action="saveVisit"[^>]*disabled/);
  select('editday', s.days[6]);
  click('selectTime:0900');
  assert(s.add({day: s.days[6], time: '09:00', status: 'blocked', clientId: 0}));
  click('saveVisit');
  assert.match(notice.textContent, /plus libre/);
  assert.deepEqual({...v}, original);
});
