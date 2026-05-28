import React from 'react';
import { fmt } from '../utils/helper';
import { CM } from '../data/categories';

/**
 * ExpenseCard displays a single expense row with actions to edit and delete.
 * @param {Object} props
 * @param {Object} props.expense - Expense object
 * @param {Function} props.onDelete - Callback when deleting the expense
 * @param {Function} props.onEdit - Callback when editing the expense
 */
export default function ExpenseCard({ expense, onDelete, onEdit }) {
  const c = CM[expense.cat] || {
    col: '#888',
    bg: 'rgba(136, 135, 128, .13)',
    e: '📦',
    l: expense.cat
  };

  return (
    <div className="exp-item animate-fade-up">
      <div className="exp-left">
        {/* Category Avatar Badge */}
        <div className="catbadge" style={{ backgroundColor: c.bg, color: c.col }}>
          {c.e}
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="exp-name" title={expense.name}>
            {expense.name}
          </div>
          <div className="exp-meta">
            {c.l} · {expense.date}
            {expense.note && ` · ${expense.note}`}
          </div>
        </div>
      </div>
      <div className="exp-right">
        {/* Expense Amount */}
        <span className="exp-amt">{fmt(expense.amount)}</span>
        
        {/* Action Buttons */}
        <button
          className="editbtn"
          title="Edit expense"
          onClick={() => onEdit(expense)}
        >
          ✎
        </button>
        <button
          className="delbtn"
          title="Delete expense"
          onClick={() => onDelete(expense.id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
