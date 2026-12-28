import { expect, it } from 'vitest';
import { limitationDate } from './limitation-date';

it('handles the first day, a leap day, and a month without the corresponding date', () => {
  expect(limitationDate('2016-12-16', 120, false).toISOString().slice(0, 10)).toBe('2026-12-16');
  expect(limitationDate('2016-12-16', 120, true).toISOString().slice(0, 10)).toBe('2026-12-15');
  expect(limitationDate('2024-02-29', 12, false).toISOString().slice(0, 10)).toBe('2025-02-28');
  expect(limitationDate('2026-08-30', 6, false).toISOString().slice(0, 10)).toBe('2027-02-28');
});
