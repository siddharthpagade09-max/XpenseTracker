/**
 * Formats a numeric value into Indian currency format (e.g., ₹12,345)
 * @param {number|string} n - Number to format
 * @returns {string} Formatted currency string
 */
export function fmt(n) {
  return '₹' + Math.round(+n).toLocaleString('en-IN');
}

/**
 * Returns today's date in YYYY-MM-DD format based on local timezone
 * @returns {string}
 */
export function today() {
  const localDate = new Date();
  const year = localDate.getFullYear();
  const month = String(localDate.getMonth() + 1).padStart(2, '0');
  const day = String(localDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Extracts the YYYY-MM key from a YYYY-MM-DD date string
 * @param {string} d - Date string
 * @returns {string} Year-month string
 */
export function mKey(d) {
  return d ? d.slice(0, 7) : '';
}

/**
 * Formats a YYYY-MM key into a readable short date (e.g., May '26)
 * @param {string} k - Year-month string
 * @returns {string} Short formatted label
 */
export function mLabel(k) {
  if (!k) return '';
  const [y, m] = k.split('-');
  const dateObj = new Date(+y, +m - 1);
  const monthName = dateObj.toLocaleString('default', { month: 'short' });
  const shortYear = dateObj.toLocaleString('default', { year: '2-digit' });
  return `${monthName} '${shortYear}`;
}

/**
 * Obtains a sorted list of unique YYYY-MM keys present in the expenses list
 * @param {Array} exps - Array of expenses
 * @returns {Array<string>} Unique sorted month keys
 */
export function getMonths(exps) {
  return [...new Set(exps.map(e => mKey(e.date)))].filter(Boolean).sort();
}

/**
 * Calculates the total expense amount for a given month key
 * @param {Array} exps - Array of expenses
 * @param {string} k - Month key (YYYY-MM)
 * @returns {number} Sum of expenses in the month
 */
export function mTotal(exps, k) {
  return exps
    .filter(e => mKey(e.date) === k)
    .reduce((s, e) => s + (+e.amount), 0);
}

/**
 * LocalStorage management wrappers
 */
export const ls = {
  getExpenses: () => JSON.parse(localStorage.getItem('xp_e') || '[]'),
  saveExpenses: (exps) => localStorage.setItem('xp_e', JSON.stringify(exps)),
  getUser: () => JSON.parse(localStorage.getItem('xp_u') || 'null'),
  saveUser: (user) => localStorage.setItem('xp_u', JSON.stringify(user)),
  removeUser: () => localStorage.removeItem('xp_u'),
  getUsers: () => JSON.parse(localStorage.getItem('xp_users') || '[]'),
  saveUsers: (users) => localStorage.setItem('xp_users', JSON.stringify(users)),
};
