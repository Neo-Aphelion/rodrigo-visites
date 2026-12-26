// Fictional, in-memory home visits shared by both views of the demo.
(() => {
  'use strict';

  const areas = ['Brossard', 'Longueuil', 'Saint-Lambert', 'Montréal'];
  const clients = [];
  const visits = [];
  const days = [];
  const pad = n => String(n).padStart(2, '0');
  const duration = 60;
  const starts = [];
  for (let m = 9 * 60; m + duration <= 18 * 60; m += 30) {
    starts.push(pad(Math.floor(m / 60)) + ':' + pad(m % 60));
  }
  let nextId;

  function price(service, area) {
    if (!areas.includes(area) || !['first', 'follow'].includes(service)) return null;
    return (service === 'first' ? 130 : 105) + (area === 'Montréal' ? 20 : 0);
  }

  function minutes(time) {
    return Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  }

  function slots(day, area, ignoreId) {
    if (!days.includes(day) || !areas.includes(area)) return [];
    const busy = visits.filter(v => v.day === day && v.status !== 'cancelled' && v.id !== ignoreId);
    return starts.filter(time => busy.every(v => {
      // Symmetric separation checks the journey on either side of a new stop.
      const crossRiver = (area === 'Montréal') !== (v.area === 'Montréal');
      const gap = crossRiver ? 60 : 30;
      return Math.abs(minutes(time) - minutes(v.time)) >= duration + gap;
    }));
  }

  function add(input) {
    if (!input || typeof input !== 'object') return null;
    const { day, time, status, clientId } = input;
    const block = status === 'blocked';
    if (!['blocked', 'confirmed', 'pending'].includes(status)) return null;
    if (!Number.isSafeInteger(clientId)) return null;
    if (block ? clientId !== 0 : clientId <= 0 || !clients.some(c => c.id === clientId)) return null;

    const area = block ? input.area ?? areas[0] : input.area;
    const service = block ? input.service ?? 'first' : input.service;
    const method = block ? input.method ?? 'phone' : input.method;
    if (price(service, area) === null || !['phone', 'sms'].includes(method)) return null;
    if (!slots(day, area).includes(time)) return null;

    const visit = { id: nextId++, day, time, area, service, clientId, status, method };
    visits.push(visit);
    return visit;
  }

  const transitions = {
    pending: ['confirmed', 'cancelled'],
    confirmed: ['done', 'cancelled'],
    blocked: ['cancelled'],
    done: ['paid']
  };

  function set(id, status) {
    const visit = visits.find(v => v.id === id);
    if (!visit || !transitions[visit.status]?.includes(status)) return false;
    visit.status = status;
    return true;
  }

  function move(id, day, time) {
    const visit = visits.find(v => v.id === id);
    if (!visit || !['pending', 'confirmed'].includes(visit.status)) return false;
    if (!slots(day, visit.area, id).includes(time)) return false;
    visit.day = day;
    visit.time = time;
    return true;
  }

  function reset() {
    visits.length = clients.length = days.length = 0;
    nextId = 1;
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    while (days.length < 10) {
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        days.push([date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-'));
      }
      date.setDate(date.getDate() + 1);
    }
    clients.push(
      { id: 1, name: 'Camille L.', area: 'Brossard', phone: '450-555-0101' },
      { id: 2, name: 'Alex P.', area: 'Longueuil', phone: '450-555-0102' },
      { id: 3, name: 'Jeanne R.', area: 'Saint-Lambert', phone: '450-555-0103' },
      { id: 4, name: 'Samuel B.', area: 'Montréal', phone: '514-555-0104' },
      { id: 5, name: 'Élodie T.', area: 'Brossard', phone: '450-555-0105' },
      { id: 6, name: 'James W.', area: 'Montréal', phone: '514-555-0106' }
    );
    add({ day: days[0], time: '09:00', area: 'Longueuil', service: 'follow', clientId: 2, status: 'confirmed', method: 'sms' });
    add({ day: days[0], time: '13:00', area: 'Brossard', clientId: 0, status: 'blocked' });
    add({ day: days[0], time: '15:00', area: 'Saint-Lambert', service: 'first', clientId: 3, status: 'pending', method: 'phone' });
    add({ day: days[1], time: '11:00', area: 'Montréal', service: 'follow', clientId: 4, status: 'confirmed', method: 'sms' });
    add({ day: days[1], time: '14:00', area: 'Montréal', service: 'first', clientId: 6, status: 'confirmed', method: 'phone' });
    add({ day: days[2], time: '10:30', area: 'Brossard', service: 'follow', clientId: 5, status: 'confirmed', method: 'phone' });
  }

  reset();
  globalThis.Schedule = { days, clients, visits, price, slots, add, set, move, reset };
})();
