import { hoyEnChile } from './fecha-chile';

describe('hoyEnChile', () => {
  it.each([
    // 23:00 en verano (UTC-3) y 21:00 en invierno (UTC-4)
    ['2026-12-29T02:00:00Z', '2026-12-28'],
    ['2026-07-06T01:00:00Z', '2026-07-05'],
    ['2026-12-28T15:00:00Z', '2026-12-28'],
  ])('%s es el dia %s', (instante, dia) => {
    expect(hoyEnChile(new Date(instante)).toISOString().slice(0, 10)).toBe(dia);
  });
});
