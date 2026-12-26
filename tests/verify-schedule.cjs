'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
require('../site/schedule.js');
const s = globalThis.Schedule;
const south = 'Brossard';
const island = 'Montréal';
const base = () => ({
  day: s.days[5], time: '12:00', area: south, service: 'first',
  clientId: 1, status: 'pending', method: 'sms'
});

test.beforeEach(() => s.reset());

test('ten consecutive local weekdays and a bookable example day', () => {
  const now = new Date();
  now.setHours(12, 0, 0, 0);
  assert.equal(s.days.length, 10);
  for (const day of s.days) {
    while ([0, 6].includes(now.getDay())) now.setDate(now.getDate() + 1);
    assert.match(day, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(day + 'T12:00:00').getTime(), now.getTime());
    now.setDate(now.getDate() + 1);
  }
  assert.deepEqual(s.slots(s.days[0], south), ['10:30', '11:00', '11:30', '16:30', '17:00']);
  assert.deepEqual(s.slots(s.days[0], island), ['11:00', '17:00']);
  assert.equal(s.visits.length, 6);
  assert.equal(new Set(s.visits.map(v => v.id)).size, 6);
});

test('example CAD prices and travel surcharge', () => {
  for (const area of [south, 'Longueuil', 'Saint-Lambert', island]) {
    const travel = area === island ? 20 : 0;
    assert.equal(s.price('first', area), 130 + travel);
    assert.equal(s.price('follow', area), 105 + travel);
  }
  assert.equal(s.price('other', island), null);
  assert.equal(s.price('first', ''), null);
});

test('timed holds affect text entry and check travel both before and after', () => {
  const visit = s.add(base());
  const { day } = visit;
  assert.equal(s.add({ ...base(), status: 'confirmed', clientId: 2 }), null);
  const near = s.slots(day, 'Longueuil');
  const far = s.slots(day, island);
  for (const time of ['11:00', '11:30', '12:00', '12:30', '13:00']) {
    assert(!near.includes(time));
    assert(!far.includes(time));
  }
  for (const time of ['10:30', '13:30']) {
    assert(near.includes(time));
    assert(!far.includes(time));
  }
  for (const time of ['10:00', '14:00']) assert(far.includes(time));
  assert.equal(s.set(visit.id, 'cancelled'), true);
  assert.equal(s.set(visit.id, 'confirmed'), false);
  assert(s.slots(day, south).includes('12:00'));
  assert(s.add({ ...base(), status: 'confirmed', method: 'phone' }));
});

test('moves are atomic, preserve status and release the old slot', () => {
  const visit = s.add(base());
  const { day, id } = visit;
  assert(s.slots(day, south, id).includes('12:30'));
  assert(s.move(id, day, '12:30'));
  assert.equal(visit.status, 'pending');
  assert.equal(s.move(id, s.days[0], '13:00'), false);
  assert.equal(visit.day, day);
  assert.equal(visit.time, '12:30');
  assert(s.set(id, 'confirmed'));
  assert(s.move(id, s.days[6], '09:00'));
  assert(s.slots(day, south).includes('12:30'));
  assert.equal(visit.status, 'confirmed');
  assert(!s.slots(s.days[6], south).includes('09:00'));
  assert(s.set(id, 'cancelled'));
  assert(!s.move(id, day, '12:30'));
});

test('private time holds an hour plus travel until removed', () => {
  const day = s.days[7];
  const block = s.add({ day, time: '16:00', area: south, status: 'blocked', clientId: 0 });
  assert(block);
  assert(!s.move(block.id, day, '09:00'));
  assert(!s.set(block.id, 'confirmed'));
  assert(!s.slots(day, island).includes('14:30'));
  assert(!s.slots(day, south).includes('17:00'));
  assert(s.set(block.id, 'cancelled'));
  assert(s.slots(day, south).includes('17:00'));
});

test('completion and payment are distinct, retained events', () => {
  const { id, day, time } = s.add(base());
  assert(!s.set(id, 'paid'));
  assert(!s.set(id, 'done'));
  assert(s.set(id, 'confirmed'));
  assert(!s.set(id, 'paid'));
  assert(s.set(id, 'done'));
  assert(!s.move(id, day, '14:30'));
  assert(s.set(id, 'paid'));
  assert(!s.set(id, 'paid'));
  assert(!s.set(id, 'cancelled'));
  assert(!s.slots(day, south).includes(time));
});

test('invalid input and out-of-hours bookings do not change the day', () => {
  const count = s.visits.length;
  for (const change of [
    { day: '1999-01-01' }, { time: '08:30' }, { time: '17:30' }, { time: '10:15' },
    { time: '9:00' }, { method: 'other' }, { clientId: 0 }, { clientId: 789 },
    { clientId: '1' }, { service: 'other' }, { status: 'paid' }, { area: 'Elsewhere' },
    { status: 'blocked', clientId: 2 }
  ]) assert.equal(s.add({ ...base(), ...change }), null);
  assert.equal(s.add(null), null);
  assert.equal(s.visits.length, count);
  assert.equal(s.set(9999, 'confirmed'), false);
  assert.equal(s.move(9999, s.days[0], '11:00'), false);
});

test('reset restores the initial data and retains array references', () => {
  const { clients, days, visits } = s;
  const initial = JSON.stringify({ clients, days, visits });
  clients.push({ id: 88, name: 'Kim J.', area: south, phone: '450-555-0188' });
  assert(s.add({ ...base(), clientId: 88 }));
  s.reset();
  assert.strictEqual(clients, s.clients);
  assert.strictEqual(visits, s.visits);
  assert.equal(JSON.stringify({ clients, days, visits }), initial);
});
