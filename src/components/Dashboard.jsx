import React from 'react';
import ChartSection from './ChartSection';
import { today, mKey, mLabel, mTotal, fmt } from '../utils/helper';
import { CM } from '../data/categories';
import '../styles/dashboard.css';

/**
 * Dashboard component renders the financial stats summary cards, category tracks, and embeds graphs.
 * @param {Object} props
 * @param {Array} props.expenses - List of all user expenses
 */
export default function Dashboard({ expenses }) {
  const todayStr = today();
  const thisMonthKey = todayStr.slice(0, 7);

  // ── STATS CALCULATION ──
  
  // 1. This Month Stats
  const thisMonthExpenses = expenses.filter(e => mKey(e.date) === thisMonthKey);
  const totalThisMonth = thisMonthExpenses.reduce((sum, e) => sum + (+e.amount), 0);
  
  // 2. Today's Stats
  const todayExpenses = expenses.filter(e => e.date === todayStr);
  const totalToday = todayExpenses.reduce((sum, e) => sum + (+e.amount), 0);

  // 3. Comparison Stats vs Last Month
  const uniqueMonths = [...new Set(expenses.map(e => mKey(e.date)))].filter(Boolean).sort();
  const prevMonthKey = uniqueMonths.filter(m => m < thisMonthKey).slice(-1)[0];
  
  let comparisonVal = '—';
  let comparisonText = 'no prev data';
  let comparisonClass = 'mc-badge b-neu';

  if (prevMonthKey) {
    const totalPrevMonth = mTotal(expenses, prevMonthKey);
    const diff = totalThisMonth - totalPrevMonth;
    const percentage = totalPrevMonth > 0 ? Math.round((diff / totalPrevMonth) * 100) : 0;
    
    comparisonVal = (diff >= 0 ? '+' : '') + fmt(diff);
    comparisonText = (diff >= 0 ? '▲ +' : '▼ ') + Math.abs(percentage) + '% vs ' + mLabel(prevMonthKey);
    // Green (success/b-dn) means less spending, Red (danger/b-up) means more spending than last month
    comparisonClass = 'mc-badge ' + (diff > 0 ? 'b-up' : 'b-dn');
  }

  // ── CATEGORY PROGRESS TRACKS ──
  const catSums = {};
  thisMonthExpenses.forEach(e => {
    catSums[e.cat] = (catSums[e.cat] || 0) + (+e.amount);
  });
  
  const sortedCategories = Object.entries(catSums).sort((a, b) => b[1] - a[1]);
  const maxCategorySpend = Math.max(...Object.values(catSums), 1);

  return (
    <div className="animate-fade-up">
      {/* ── METRIC BLOCK CARDS ── */}
      <div className="metrics">
        {/* Month Card */}
        <div className="mcard">
          <div className="mc-label">This Month</div>
          <div className="mc-val">{fmt(totalThisMonth)}</div>
          <div className="mc-badge b-neu">
            {thisMonthExpenses.length} expense{thisMonthExpenses.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Today Card */}
        <div className="mcard">
          <div className="mc-label">Today</div>
          <div className="mc-val">{fmt(totalToday)}</div>
          <div className="mc-badge b-neu">
            {todayExpenses.length} today
          </div>
        </div>

        {/* Comparison Card */}
        <div className="mcard">
          <div className="mc-label">vs Last Month</div>
          <div className="mc-val">{comparisonVal}</div>
          <div className={comparisonClass}>
            {comparisonText}
          </div>
        </div>
      </div>

      {/* ── CHARTS SECTION ── */}
      <ChartSection expenses={expenses} currentMonthKey={thisMonthKey} />

      {/* ── CATEGORY PROGRESS CARDS ── */}
      <div className="catcard">
        <div className="ccard-title" style={{ marginBottom: '.9rem' }}>
          This month by category
        </div>
        <div id="cat-bars">
          {sortedCategories.length > 0 ? (
            sortedCategories.map(([cat, val]) => {
              const c = CM[cat] || { col: '#888', l: cat, e: '📦' };
              const fillWidth = Math.round((val / maxCategorySpend) * 100);
              return (
                <div key={cat} className="brow">
                  <div className="blabel">
                    {c.e} {c.l}
                  </div>
                  <div className="btrack">
                    <div
                      className="bfill"
                      style={{
                        width: `${fillWidth}%`,
                        backgroundColor: c.col
                      }}
                    ></div>
                  </div>
                  <div className="bval">{fmt(val)}</div>
                </div>
              );
            })
          ) : (
            <div className="empty">
              <div className="empty-icon">💸</div>
              <p>No expenses logged this month</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
