import React from 'react';
import { Bar } from 'react-chartjs-2';
import { getMonths, mLabel, mTotal, mKey, fmt } from '../utils/helper';
import { CM } from '../data/categories';
import '../styles/dashboard.css';
import '../styles/chart.css';

/**
 * Compare component renders month-over-month analytics.
 * @param {Object} props
 * @param {Array} props.expenses - List of all user expenses
 */
export default function Compare({ expenses }) {
  const activeMonths = getMonths(expenses);
  const historicMonths = activeMonths.slice(-6); // Display up to 6 months

  // ── MO-M CARDS COMPUTATION ──
  const canCompare = activeMonths.length >= 2;
  let lastMonth = '';
  let prevMonth = '';
  let lastTotal = 0;
  let prevTotal = 0;
  let lastCount = 0;
  let prevCount = 0;
  let diffAmount = 0;
  let diffPercentage = 0;

  if (canCompare) {
    lastMonth = activeMonths[activeMonths.length - 1];
    prevMonth = activeMonths[activeMonths.length - 2];
    
    lastTotal = mTotal(expenses, lastMonth);
    prevTotal = mTotal(expenses, prevMonth);
    
    lastCount = expenses.filter(e => mKey(e.date) === lastMonth).length;
    prevCount = expenses.filter(e => mKey(e.date) === prevMonth).length;
    
    diffAmount = lastTotal - prevTotal;
    diffPercentage = prevTotal > 0 ? Math.round((diffAmount / prevTotal) * 100) : 0;
  }

  // ── HISTORIC CHART CONFIG ──
  const chartData = {
    labels: historicMonths.map(mLabel),
    datasets: [
      {
        label: 'Spending',
        data: historicMonths.map(m => Math.round(mTotal(expenses, m))),
        backgroundColor: historicMonths.map((m, idx) =>
          idx === historicMonths.length - 1 ? '#d4f54e' : 'rgba(212, 245, 78, 0.22)'
        ),
        borderRadius: 5,
        borderSkipped: false
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` ₹${context.raw.toLocaleString('en-IN')}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#56555c', font: { size: 10 } },
        border: { color: 'rgba(255, 255, 255, .04)' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, .04)' },
        ticks: {
          color: '#56555c',
          font: { size: 10 },
          callback: (value) => '₹' + value.toLocaleString('en-IN')
        },
        border: { display: false }
      }
    }
  };

  // ── CATEGORY SPLIT MO-M COMPUTATION ──
  let categorySplitLayout = null;
  if (canCompare) {
    const compareMonths = [prevMonth, lastMonth];
    
    // Find all categories with transactions in either of these two months
    const categoriesInCompare = [
      ...new Set(
        expenses
          .filter(e => compareMonths.includes(mKey(e.date)))
          .map(e => e.cat)
      )
    ];

    // Compute maximum spent on a single category in either month (to scale bar widths)
    const categoryTotalsMatrix = categoriesInCompare.map(cat =>
      compareMonths.map(m =>
        expenses
          .filter(e => e.cat === cat && mKey(e.date) === m)
          .reduce((sum, e) => sum + (+e.amount), 0)
      )
    );
    const maxCategorySpend = Math.max(...categoryTotalsMatrix.flat(), 1);

    categorySplitLayout = categoriesInCompare.map(cat => {
      const c = CM[cat] || { col: '#888', l: cat, e: '📦' };
      const vals = compareMonths.map(m =>
        expenses
          .filter(e => e.cat === cat && mKey(e.date) === m)
          .reduce((sum, e) => sum + (+e.amount), 0)
      );

      return (
        <div key={cat} style={{ marginBottom: '14px' }}>
          {/* Category Header */}
          <div style={{ fontSize: '.78rem', color: '#9998a0', marginBottom: '5px' }}>
            {c.e} {c.l}
          </div>
          
          {/* Previous Month Row */}
          <div className="brow" style={{ marginBottom: '4px' }}>
            <div className="blabel" style={{ fontSize: '.7rem' }}>
              {mLabel(prevMonth)}
            </div>
            <div className="btrack">
              <div
                className="bfill"
                style={{
                  width: `${Math.round((vals[0] / maxCategorySpend) * 100)}%`,
                  backgroundColor: c.col + '44' // lower opacity for previous month
                }}
              ></div>
            </div>
            <div className="bval">{fmt(vals[0])}</div>
          </div>

          {/* Last Month Row */}
          <div className="brow">
            <div className="blabel" style={{ fontSize: '.7rem' }}>
              {mLabel(lastMonth)}
            </div>
            <div className="btrack">
              <div
                className="bfill"
                style={{
                  width: `${Math.round((vals[1] / maxCategorySpend) * 100)}%`,
                  backgroundColor: c.col // solid color for current month
                }}
              ></div>
            </div>
            <div className="bval">{fmt(vals[1])}</div>
          </div>
        </div>
      );
    });
  }

  return (
    <div className="animate-fade-up">
      {/* Mo-M Metrics Cards */}
      <div className="cmp-top">
        {canCompare ? (
          <>
            {/* Previous Month Card */}
            <div className="cmp-card">
              <div className="cmp-month">{mLabel(prevMonth)}</div>
              <div className="cmp-total">{fmt(prevTotal)}</div>
              <div className="cmp-diff" style={{ color: 'var(--text3)' }}>
                {prevCount} expense{prevCount !== 1 ? 's' : ''}
              </div>
            </div>

            {/* Latest Month Card */}
            <div className="cmp-card hl">
              <div className="cmp-month">{mLabel(lastMonth)} · Current</div>
              <div className="cmp-total">{fmt(lastTotal)}</div>
              <div
                className="cmp-diff"
                style={{ color: diffAmount > 0 ? '#f0614a' : '#50d68c' }}
              >
                {diffAmount >= 0 ? '▲ +' : '▼ '}
                {Math.abs(diffPercentage)}% vs prev
              </div>
            </div>
          </>
        ) : (
          <div className="empty" style={{ gridColumn: '1 / -1' }}>
            <div className="empty-icon">📊</div>
            <p>Add expenses in 2+ separate months to enable comparative analytics.</p>
          </div>
        )}
      </div>

      {/* Historical Bar Chart */}
      <div className="ccard" style={{ marginBottom: '1.25rem' }}>
        <div className="ccard-title">Month-by-month spending</div>
        <div className="chart-wrap">
          {historicMonths.length > 0 ? (
            <Bar data={chartData} options={chartOptions} />
          ) : (
            <div className="empty">
              <div className="empty-icon">📊</div>
              <p>No historical data recorded yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Category split side-by-side */}
      {canCompare && (
        <div className="ccard animate-fade-up delay-1">
          <div className="ccard-title">Category split — last 2 months</div>
          <div id="cat-cmp" style={{ marginTop: '.5rem' }}>
            {categorySplitLayout}
          </div>
        </div>
      )}
    </div>
  );
}
