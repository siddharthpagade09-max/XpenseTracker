import React from 'react';
import '../styles/navbar.css';

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'add', label: 'Add Expense', icon: '➕' },
  { key: 'history', label: 'History', icon: '🧾' },
  { key: 'compare', label: 'Compare', icon: '📅' }
];

/**
 * Navbar component renders topbar (desktop) and bottom-nav (mobile) navigation.
 * @param {Object} props
 * @param {Object} props.user - Current user object
 * @param {string} props.activeTab - Currently active tab key ('dashboard', 'add', 'history', 'compare')
 * @param {Function} props.setActiveTab - State setter to switch active tab
 * @param {Function} props.onLogout - Callback to logout the user
 */
export default function Navbar({ user, activeTab, setActiveTab, onLogout }) {
  // Get initials for profile avatar (max 2 characters)
  const getInitials = () => {
    if (!user || !user.name) return 'U';
    return user.name
      .split(' ')
      .map(w => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Get first name for display chip
  const getFirstName = () => {
    if (!user || !user.name) return 'User';
    return user.name.split(' ')[0];
  };

  return (
    <>
      {/* ── DESKTOP TOP BAR ── */}
      <header className="topbar">
        <div className="tb-brand">Xpense</div>
        <nav className="tb-nav">
          {navItems.map(item => (
            <button
              key={item.key}
              className={`tb-btn ${activeTab === item.key ? 'active' : ''}`}
              onClick={() => setActiveTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="tb-right">
          <div className="uchip" onClick={() => setActiveTab('dashboard')}>
            <div className="uavatar">{getInitials()}</div>
            <span className="uname">{getFirstName()}</span>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* ── MOBILE BOTTOM NAVIGATION ── */}
      <nav className="bottom-nav">
        <div className="bnav-inner">
          {/* Dashboard Button */}
          <button
            className={`bnav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <span className="bnav-icon">📊</span>
            Dashboard
          </button>

          {/* History Button */}
          <button
            className={`bnav-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <span className="bnav-icon">🧾</span>
            History
          </button>

          {/* Center Floating Add Button */}
          <button
            className={`bnav-btn add-fab ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            <div className="fab-circle">＋</div>
            <span style={{ fontSize: '.6rem', color: 'var(--text3)' }}>Add</span>
          </button>

          {/* Compare Button */}
          <button
            className={`bnav-btn ${activeTab === 'compare' ? 'active' : ''}`}
            onClick={() => setActiveTab('compare')}
          >
            <span className="bnav-icon">📅</span>
            Compare
          </button>

          {/* Mobile Profile & Quick Logout Button */}
          <button className="bnav-btn" onClick={onLogout} style={{ flex: 1 }}>
            <span className="bnav-icon">👤</span>
            <span
              style={{
                fontSize: '.6rem',
                maxWidth: '56px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              Logout
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}

/**
 * Sidebar component renders the vertical desktop sidebar.
 * @param {Object} props
 * @param {string} props.activeTab - Currently active tab key
 * @param {Function} props.setActiveTab - State setter to switch active tab
 */
export function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      {navItems.map(item => (
        <button
          key={item.key}
          className={`sb-btn ${activeTab === item.key ? 'active' : ''}`}
          onClick={() => setActiveTab(item.key)}
        >
          <span className="sb-icon">{item.icon}</span>
          {item.label}
        </button>
      ))}
    </aside>
  );
}
