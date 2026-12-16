import { describe, expect, it } from 'vitest';
import { nextScanText } from '../src/lib/client/modules/source-detail/helpers';

const now = Date.parse('2026-12-15T10:00:00Z');

describe('nextScanText', () => {
  it('reads like A5', () => {
    expect(nextScanText(null, now)).toBe('Not scheduled');
    expect(nextScanText('2026-12-15T09:59:00Z', now)).toBe('Due now');
    expect(nextScanText('2026-12-15T10:58:00Z', now)).toBe('In 58 min');
    expect(nextScanText('2026-12-15T13:00:00Z', now)).toBe('In 3 h');
    expect(nextScanText('2026-12-16T10:00:00Z', now)).toBe('In 1 day');
  });
});
