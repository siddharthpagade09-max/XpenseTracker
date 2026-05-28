import React from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { getMonths, mLabel, mTotal, mKey } from '../utils/helper';
import { CM } from '../data/categories';
import '../styles/chart.css';

// Register necessary Chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

/**
 * ChartSection component renders the spending trend bar chart and category breakdown doughnut.
 * @param {Object} props
 * @param {Array} props.expenses - List of all user expenses
 * @param {string} props.currentMonthKey - Active month key (e.g. "2026-05")
 */
export default function ChartSection({ expenses, currentMonthKey }) {
  // ── TREND CHART DATA ──
  const trendMonths = getMonths(expenses).slice(-6); // Last 6 active months
  
  const trendData = {
    labels: trendMonths.map(mLabel),
    datasets: [
      {
        label: 'Spending',
        data: trendMonths.map(m => Math.round(mTotal(expenses, m))),
        backgroundColor: trendMonths.map((m, idx) => 
          idx === trendMonths.length - 1 ? '#d4f54e' : 'rgba(212, 245, 78, 0.22)'
        ),
        borderRadius: 5,
        borderSkipped: false
      }
    ]
  };

  const trendOptions = {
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

  // ── DOUGHNUT CHART DATA ──
  const monthlyExpenses = expenses.filter(e => mKey(e.date) === currentMonthKey);
  
  // Aggregate totals by category
  const catTotals = {};
  monthlyExpenses.forEach(e => {
    catTotals[e.cat] = (catTotals[e.cat] || 0) + (+e.amount);
  });
  
  const catEntries = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const totalAmount = catEntries.reduce((sum, [, val]) => sum + val, 0);

  const doughnutData = {
    labels: catEntries.map(([k]) => k),
    datasets: [
      {
        data: catEntries.map(([, val]) => Math.round(val)),
        backgroundColor: catEntries.map(([k]) => (CM[k] || { col: '#888' }).col),
        borderWidth: 0,
        hoverOffset: 4
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    cutout: '64%'
  };

  const hasTrendData = trendMonths.length > 0;
  const hasDoughnutData = catEntries.length > 0;

  return (
    <div className="chart-row">
      {/* Monthly Trend Chart */}
      <div className="ccard">
        <div className="ccard-title">Monthly Trend</div>
        <div className="chart-wrap">
          {hasTrendData ? (
            <Bar data={trendData} options={trendOptions} />
          ) : (
            <div className="empty">
              <div className="empty-icon" style={{ fontSize: '1.5rem' }}>📊</div>
              <p style={{ fontSize: '0.8rem' }}>No trend data available yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Categories Breakdown Chart */}
      <div className="ccard">
        <div className="ccard-title">Categories</div>
        <div className="pie-wrap">
          {hasDoughnutData ? (
            <Doughnut data={doughnutData} options={doughnutOptions} />
          ) : (
            <div className="empty">
              <div className="empty-icon" style={{ fontSize: '1.5rem' }}>🍩</div>
              <p style={{ fontSize: '0.8rem' }}>No records this month</p>
            </div>
          )}
        </div>
        <div className="legend">
          {hasDoughnutData &&
            catEntries.map(([cat, val]) => {
              const c = CM[cat] || { col: '#888', l: cat };
              const percentage = totalAmount > 0 ? Math.round((val / totalAmount) * 100) : 0;
              return (
                <span key={cat} className="legend-item">
                  <span className="ldot" style={{ backgroundColor: c.col }}></span>
                  {c.l || cat} {percentage}%
                </span>
              );
            })}
        </div>
      </div>
    </div>
  );
}
