import { formatMoney } from './format';

describe('formatMoney', () => {
  it('drops cents on whole amounts', () => {
    expect(formatMoney(25)).toBe('$25');
  });

  it('keeps cents when there are some', () => {
    expect(formatMoney(19.5)).toBe('$19.50');
  });
});
