/**
 * Expense categories metadata.
 * Contains emojis, colors, labels, and opacity styling mappings.
 */
export const CATS = [
  { id: 'Food', l: 'Food', e: '🍜', col: '#1D9E75', bg: 'rgba(29,158,117,.13)' },
  { id: 'Transport', l: 'Travel', e: '🚗', col: '#378ADD', bg: 'rgba(55,138,221,.13)' },
  { id: 'Shopping', l: 'Shop', e: '🛍️', col: '#D4537E', bg: 'rgba(212,83,126,.13)' },
  { id: 'Bills', l: 'Bills', e: '⚡', col: '#BA7517', bg: 'rgba(186,117,23,.13)' },
  { id: 'Health', l: 'Health', e: '❤️', col: '#E24B4A', bg: 'rgba(226,75,74,.13)' },
  { id: 'Fun', l: 'Fun', e: '🎮', col: '#7F77DD', bg: 'rgba(127,119,221,.13)' },
  { id: 'Education', l: 'Study', e: '📚', col: '#0F6E56', bg: 'rgba(15,110,86,.13)' },
  { id: 'Other', l: 'Other', e: '📦', col: '#888780', bg: 'rgba(136,135,128,.13)' }
];

export const CM = Object.fromEntries(CATS.map(c => [c.id, c]));
export default CATS;
