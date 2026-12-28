import { it, expect } from 'vitest';
import checks from '../../scripts/example-checks.json';
import { TOOLS } from './tools-data';
import { TOOL_QUALITY } from './tool-quality';
import { getDistinctQualityExamples } from '../components/ui/calculator-layout-content';
it('브라우저 검산 대상과 사용자에게 표시하는 예시가 일치한다', () => {
  expect(checks.map((x) => x.route).sort()).toEqual(TOOLS.map((t) => t.route).sort());
  for (const t of TOOLS) {
    const entry = checks.find((e) => e.slug === t.id);
    const shown = getDistinctQualityExamples(t, TOOL_QUALITY[t.id]);
    expect(entry?.route).toBe(t.route);
    expect(shown, t.id).toHaveLength(2);
    expect(entry?.expected, t.id).toHaveLength(shown.length);
    expect(entry?.expected.every((value) => !!value.trim())).toBe(true);
  }
});
