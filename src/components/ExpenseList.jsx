import React, { useState } from 'react';
import ExpenseCard from './ExpenseCard';
import { getMonths, mLabel, mKey, fmt } from '../utils/helper';
import '../styles/form.css';

/**
 * ExpenseList component renders the history listing tab, search boxes, and month pill tabs.
 * @param {Object} props
 * @param {Array} props.expenses - List of all user expenses
 * @param {Function} props.onDelete - Callback to delete an expense by ID
 * @param {Function} props.onEdit - Callback to edit an expense
 */
export default function ExpenseList({ expenses, onDelete, onEdit }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [monthFilter, setMonthFilter] = useState(null);

  // Obtain sorted list of active months for tabs (newest first)
  const activeMonths = getMonths(expenses).slice().reverse();

  // Filter logic
  let filtered = [...expenses];
  
  if (monthFilter) {
    filtered = filtered.filter(e => mKey(e.date) === monthFilter);
  }
  
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      e =>
        e.name.toLowerCase().includes(q) ||
        (e.note && e.note.toLowerCase().includes(q)) ||
        e.cat.toLowerCase().includes(q)
    );
  }

  // Sort descending by date (newest first)
  const sortedExpenses = filtered.sort((a, b) => b.date.localeCompare(a.date));
  
  // Calculate total for matching records
  const totalAmount = filtered.reduce((sum, e) => sum + (+e.amount), 0);

  return (
    <div className="animate-fade-up">
      {/* Search Header */}
      <div className="hist-top">
        <div className="hist-title">
          {monthFilter ? mLabel(monthFilter) : 'All Expenses'} — {fmt(totalAmount)}
        </div>
        <input
          className="search-box"
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          autoComplete="off"
        />
      </div>

      {/* Month Filter Tab Pills */}
      <div className="filt-row">
        <button
          className={`fbtn ${monthFilter === null ? 'active' : ''}`}
          onClick={() => setMonthFilter(null)}
        >
          All
        </button>
        {activeMonths.map(month => (
          <button
            key={month}
            className={`fbtn ${monthFilter === month ? 'active' : ''}`}
            onClick={() => setMonthFilter(month)}
          >
            {mLabel(month)}
          </button>
        ))}
      </div>

      {/* Expense Listing cards */}
      <div className="exp-list">
        {sortedExpenses.length > 0 ? (
          sortedExpenses.map(expense => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        ) : (
          <div className="empty">
            <div className="empty-icon">🧾</div>
            <p>No matching expenses found</p>
          </div>
        )}
      </div>
    </div>
  );
}
