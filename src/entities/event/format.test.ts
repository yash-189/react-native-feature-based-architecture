import { formatEventPrice, formatEventWhere } from './format';

describe('event format', () => {
  it('calls a missing or zero price free', () => {
    expect(formatEventPrice({ price: null })).toBe('Free');
    expect(formatEventPrice({ price: 0 })).toBe('Free');
  });

  it('shows the lowest price', () => {
    expect(formatEventPrice({ price: 35 })).toBe('From $35');
  });

  it('joins venue and city', () => {
    expect(formatEventWhere({ venue: 'The Hall', city: 'Lisbon' })).toBe(
      'The Hall, Lisbon',
    );
  });
});
