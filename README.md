# Smart Campus - Room Availability Checker (team workflow practice)

Practice work #13 - Software Engineering (KBTU): Git, issue tracking and code review.
Authors: Aitkhozha Ilyas (24B031612), Akshabayev Emil (24B031615).

Fictional data only: room R-101, bookings B1 10:00-11:00 and B2 14:00-15:00 on 2026-10-28,
fixed "current time" 09:00. No backend, login, database, real personal data or API keys.

## Setup and run

    npm ci
    npm test          # vitest run
    npm run dev       # open the printed localhost URL
    npm run build     # static files in dist/

## Acceptance criteria

- AC1: start time is in the future.
- AC2: duration is > 0 and <= 120 minutes.
- AC3: overlapping bookings are unavailable.
- AC4: blocked room is unavailable.
- AC5: result is clear; bookings remain unchanged.
- AC6: invalid inputs show understandable feedback.

## Layout

- `src/availability.js` - booking rule (authoritative, not changed in this practice)
- `src/slotInput.js`, `src/slotChecker.js`, `src/slotMessages.js`, `src/slotView.js` - start + duration check
- `src/main.js`, `index.html`, `src/style.css` - UI
- `tests/` - Vitest suites
- `AGENTS.md` - rules for AI assistants and agents

## Team workflow

1. Open an issue (problem, current/expected behaviour, acceptance criteria, owner).
2. Work on a branch (`fix/...`), never directly on `main`.
3. Commit with `Refs #N`, open a pull request with `Closes #N`.
4. A teammate reviews (no self-approval); tests must pass.
5. Merge only after approval. Details: `docs/` (evidence of this practice).
