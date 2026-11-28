import { HACKS, pickHack } from '../hacks';

describe('pickHack', () => {
  it('returns the first hack for random() = 0', () => {
    expect(pickHack(() => 0)).toBe(HACKS[0]);
  });

  it('returns the last hack for random() just below 1', () => {
    expect(pickHack(() => 0.9999)).toBe(HACKS[HACKS.length - 1]);
  });

  it('always returns a known hack', () => {
    for (let i = 0; i < 50; i += 1) {
      expect(HACKS).toContain(pickHack());
    }
  });
});
