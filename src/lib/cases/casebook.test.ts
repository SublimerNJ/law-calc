import { expect, it } from 'vitest';
import { TOOLS } from '../tools-data';
import { casebook } from './casebook';
import { existsSync } from 'node:fs';

it('공개 판례마다 고유 주소와 원문 링크, 실제 연결 도구를 제공한다', () => {
  expect(casebook.length).toBeGreaterThanOrEqual(12);
  expect(new Set(casebook.map((item) => item.docket)).size).toBe(casebook.length);
  expect(new Set(casebook.map((item) => item.slug)).size).toBe(casebook.length);
  for (const note of casebook) {
    expect(note.slug).toMatch(/^[a-z0-9-]+$/);
    expect(
      TOOLS.some((tool) => tool.id === note.toolId),
      note.slug,
    ).toBe(true);
    if (note.guideId) expect(existsSync('src/app/guides/' + note.guideId + '/page.tsx')).toBe(true);
    expect(note.sources[0].label).toContain(note.docket);
    expect(note.sources[0].url).toMatch(/^https:\/\/([\w-]+\.)*(law\.go\.kr|scourt\.go\.kr)\//);
  }
});
it('각 판례의 최소·기본·최대 조건으로 검산할 수 있다', () => {
  for (const { lab, slug } of casebook) {
    expect(lab.min).toBeLessThan(lab.max);
    expect(lab.initial).toBeGreaterThanOrEqual(lab.min);
    expect(lab.initial).toBeLessThanOrEqual(lab.max);
    for (const v of [lab.min, lab.initial, lab.max]) {
      expect(
        lab.calculate(v).every((a) => Number.isSafeInteger(a) && a >= 0),
        slug,
      ).toBe(true);
    }
    expect(lab.calculate(lab.min), slug).not.toEqual(lab.calculate(lab.max));
  }
});
