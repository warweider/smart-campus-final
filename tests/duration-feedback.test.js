// Issue #2 - regression tests for the 121-minute message (Issue #1).
import { describe, it, expect } from 'vitest';
import { checkSlot } from '../src/slotChecker.js';
import { SLOT_MESSAGES } from '../src/slotMessages.js';
import { DAY, NOW_ISO, ROOM, createBookings } from '../src/fixtures.js';

const ctx = (bookings = createBookings()) => ({ room: ROOM, bookings, day: DAY, nowIso: NOW_ISO });
const run = (start, duration, bookings) =>
  checkSlot({ startText: start, durationText: duration, blocked: false }, ctx(bookings));

describe('121-minute request', () => {
  it('is rejected with DURATION_TOO_LONG and the full message', () => {
    const r = run('12:00', '121');
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('DURATION_TOO_LONG');
    expect(r.message).toBe(SLOT_MESSAGES.DURATION_TOO_LONG);
  });
  it('message tells the user what to do', () => {
    expect(SLOT_MESSAGES.DURATION_TOO_LONG).toMatch(/shorten/i);
    expect(SLOT_MESSAGES.DURATION_TOO_LONG).toMatch(/120/);
  });
  it('boundaries: 0 rejected, 120 accepted', () => {
    expect(run('12:00', '0').reasonCode).toBe('DURATION_TOO_SHORT');
    expect(run('15:00', '120').reasonCode).toBe('OK');
  });
  it('overlap and adjacent intervals behave as before', () => {
    expect(run('10:30', '60').reasonCode).toBe('OVERLAP');
    expect(run('11:00', '60').reasonCode).toBe('OK');
  });
  it('a rejected request leaves bookings unchanged', () => {
    const bookings = createBookings();
    const before = JSON.stringify(bookings);
    run('12:00', '121', bookings);
    expect(JSON.stringify(bookings)).toBe(before);
  });
});
