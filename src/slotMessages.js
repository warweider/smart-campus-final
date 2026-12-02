// Assignment #06 - user-facing texts for every reason code.
// The texts match the Appsmith (low-code) version, except DURATION_TOO_LONG, which was reworded in Issue #1.

export const SLOT_MESSAGES = {
  OK: 'Available: the room is free for this time slot.',
  OVERLAP: 'Unavailable: this time overlaps with an existing booking.',
  ROOM_BLOCKED: 'Unavailable: this room is blocked and cannot be booked right now.',
  INVALID_START_TIME: 'Enter a valid start time (HH:MM).',
  INVALID_DURATION: 'Enter the duration as a whole number of minutes.',
  DURATION_TOO_SHORT: 'Duration must be greater than 0 minutes.',
  DURATION_TOO_LONG: 'Booking is too long: the maximum is 120 minutes. Shorten it to 120 minutes or less.',
  IN_THE_PAST: 'This start time is not in the future. Choose a later start time.',
  INVALID_BOOKING_DATA: 'Unavailable: booking data is invalid, so availability cannot be confirmed.',
};

export function messageFor(reasonCode) {
  return SLOT_MESSAGES[reasonCode] ?? 'Unavailable: the slot could not be checked.';
}
