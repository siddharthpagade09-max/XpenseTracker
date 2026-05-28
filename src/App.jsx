import React, { useState, useEffect } from 'react';
import Navbar, { Sidebar } from './components/Navbar';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Compare from './components/Compare';

// Helper utilities and mock database
import { ls } from './utils/helper';
import { sampleExpenses } from './data/sampleData';

/**
 * Main App component. Handles page states, login panels, CRUD expenses databases, and toasts.
 */
export default function App() {
  // ── AUTH STATES ──
  const [user, setUser] = useState(ls.getUser());
  const [users, setUsers] = useState(ls.getUsers());
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [inputMode, setInputMode] = useState('email'); // 'email' | 'phone'

  // Auth form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // UI status states
  const [isLoading, setIsLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // ── APP BUSINESS STATES ──
  const [expenses, setExpenses] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'add' | 'history' | 'compare'
  const [editingExpense, setEditingExpense] = useState(null);

  // Toast states
  const [toastMessage, setToastMessage] = useState('');
  const [toastShow, setToastShow] = useState(false);

  // Initialize expenses (load local or load sample data if empty)
  useEffect(() => {
    const stored = ls.getExpenses();
    if (stored && stored.length > 0) {
      setExpenses(stored);
    } else {
      ls.saveExpenses(sampleExpenses);
      setExpenses(sampleExpenses);
    }
  }, []);

  // Sync expenses state with localstorage
  const updateExpenses = (newExpenses) => {
    setExpenses(newExpenses);
    ls.saveExpenses(newExpenses);
  };

  // Helper trigger to show custom toast notifications
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setToastShow(true);
    setTimeout(() => {
      setToastShow(false);
    }, 2600);
  };

  // Reset errors and visibility when tab changes
  useEffect(() => {
    setFormErrors({});
    setShowPassword(false);
    setShowConfirmPassword(false);
  }, [authMode, inputMode]);

  // ── FORM AUTHENTICATION VALIDATION ──
  const validateForm = () => {
    const errors = {};
    
    if (authMode === 'register') {
      if (!fullName.trim()) {
        errors.fullName = 'Full name is required';
      }
    }

    if (inputMode === 'email') {
      const emailTrimmed = email.trim();
      if (!emailTrimmed) {
        errors.email = 'Email address is required';
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailTrimmed)) {
          errors.email = 'Please enter a valid email address';
        }
      }
    } else {
      const phoneTrimmed = phone.trim();
      if (!phoneTrimmed) {
        errors.phone = 'Phone number is required';
      } else if (phoneTrimmed.length !== 10 || isNaN(Number(phoneTrimmed))) {
        errors.phone = 'Phone number must be exactly 10 digits';
      }
    }

    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (authMode === 'register' && inputMode === 'email') {
      if (!confirmPassword) {
        errors.confirmPassword = 'Please confirm your password';
      } else if (password !== confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ── MOCK AUTH LOGIC ──
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate database network query check delay (1.2 seconds)
    setTimeout(() => {
      let id = '';
      let name = fullName.trim();
      const pw = password;

      if (inputMode === 'email') {
        id = email.trim().toLowerCase();
      } else {
        id = '+91' + phone.trim();
      }

      const currentUsersList = ls.getUsers();

      if (authMode === 'register') {
        const exists = currentUsersList.find(u => u.id === id);
        if (exists) {
          setIsLoading(false);
          setFormErrors(prev => ({
            ...prev,
            [inputMode === 'email' ? 'email' : 'phone']: 'Account already exists — sign in instead'
          }));
          triggerToast('Registration failed');
          return;
        }

        const newUser = {
          id,
          name: name || id,
          pw,
          created: new Date().toISOString()
        };

        const updatedUsers = [...currentUsersList, newUser];
        ls.saveUsers(updatedUsers);
        setUsers(updatedUsers);

        ls.saveUser(newUser);
        setUser(newUser);
        triggerToast(`Account created! Welcome, ${newUser.name.split(' ')[0]}`);
      } else {
        // Sign in verification
        const matched = currentUsersList.find(u => u.id === id && u.pw === pw);
        if (!matched) {
          setIsLoading(false);
          setFormErrors(prev => ({
            ...prev,
            password: 'Incorrect credentials — check details and try again'
          }));
          triggerToast('Authentication failed');
          return;
        }

        ls.saveUser(matched);
        setUser(matched);
        triggerToast(`Welcome back, ${matched.name.split(' ')[0]}!`);
      }

      // Reset states
      setIsLoading(false);
      setFullName('');
      setEmail('');
      setPhone('');
      setPassword('');
      setConfirmPassword('');
    }, 1200);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    
    // Simulate google credentials lookup delay
    setTimeout(() => {
      const dummyGoogleUser = {
        id: 'g@gmail.com',
        name: 'Google Portfolio Guest',
        pw: '',
        created: new Date().toISOString()
      };
      ls.saveUser(dummyGoogleUser);
      setUser(dummyGoogleUser);
      setIsLoading(false);
      triggerToast('Signed in with Google!');
    }, 1000);
  };

  const handleLogout = () => {
    ls.removeUser();
    setUser(null);
    setActiveTab('dashboard');
    triggerToast('Logged out successfully');
  };

  // ── EXPENSE CRUD ACTIONS ──
  const handleExpenseSubmit = (expenseData) => {
    if (editingExpense) {
      const updated = expenses.map(e => (e.id === expenseData.id ? expenseData : e));
      updateExpenses(updated);
      setEditingExpense(null);
      triggerToast('Expense updated!');
    } else {
      const updated = [...expenses, expenseData];
      updateExpenses(updated);
      triggerToast('Expense added!');
    }
    setActiveTab('history');
  };

  const handleExpenseDelete = (id) => {
    const filtered = expenses.filter(e => e.id !== id);
    updateExpenses(filtered);
    triggerToast('Expense deleted');
  };

  const handleExpenseEdit = (expense) => {
    setEditingExpense(expense);
    setActiveTab('add');
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
    setActiveTab('history');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard expenses={expenses} />;
      case 'add':
        return (
          <ExpenseForm
            editingExpense={editingExpense}
            onSubmit={handleExpenseSubmit}
            onCancelEdit={handleCancelEdit}
          />
        );
      case 'history':
        return (
          <ExpenseList
            expenses={expenses}
            onDelete={handleExpenseDelete}
            onEdit={handleExpenseEdit}
          />
        );
      case 'compare':
        return <Compare expenses={expenses} />;
      default:
        return <Dashboard expenses={expenses} />;
    }
  };

  // ── INLINE SVG GLYPH ICONS ──
  const Icons = {
    user: (
      <svg className="input-icon-prefix" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    mail: (
      <svg className="input-icon-prefix" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    lock: (
      <svg className="input-icon-prefix" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    phone: (
      <svg className="input-icon-prefix" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    eyeShow: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    eyeHide: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    )
  };

  return (
    <div className="app-root">
      
      {/* ── NOT AUTHENTICATED PANEL ── */}
      {!user ? (
        <div id="pg-login" className="page">
          {/* Animated Background Orbs */}
          <div className="auth-bg-container">
            <div className="auth-blob blob-yellow"></div>
            <div className="auth-blob blob-purple"></div>
            <div className="auth-blob blob-red"></div>
          </div>

          <div className="auth-wrapper">
            <div className="auth-container animate-fade-up">
              {/* Left Side: Form Credentials */}
              <div className="auth-form-side">
                <div className="brand-group">
                  <div className="brand">Xpense</div>
                  <div className="brand-tag">your pocket money tracker</div>
                </div>

                <form onSubmit={handleAuthSubmit}>
                  <div className="lh1">
                    {authMode === 'login' ? 'Welcome back' : 'Create account'}
                  </div>
                  <div className="lh2">
                    {authMode === 'login'
                      ? 'Sign in to start tracking your expenses'
                      : 'Start tracking your money today'}
                  </div>

                  {/* Auth Switcher Tab Panel */}
                  <div className="auth-tabs">
                    <button
                      type="button"
                      disabled={isLoading}
                      className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
                      onClick={() => setAuthMode('login')}
                    >
                      Sign in
                    </button>
                    <button
                      type="button"
                      disabled={isLoading}
                      className={`auth-tab ${authMode === 'register' ? 'active' : ''}`}
                      onClick={() => setAuthMode('register')}
                    >
                      Sign up
                    </button>
                  </div>

                  {/* Mode email / phone tabs */}
                  <div className="mode-tabs">
                    <button
                      type="button"
                      disabled={isLoading}
                      className={`mode-tab ${inputMode === 'email' ? 'active' : ''}`}
                      onClick={() => setInputMode('email')}
                    >
                      Email
                    </button>
                    <button
                      type="button"
                      disabled={isLoading}
                      className={`mode-tab ${inputMode === 'phone' ? 'active' : ''}`}
                      onClick={() => setInputMode('phone')}
                    >
                      Phone
                    </button>
                  </div>

                  {/* EMAIL INPUTS PANEL */}
                  {inputMode === 'email' && (
                    <div id="email-fields">
                      {authMode === 'register' && (
                        <div className={`field ${formErrors.fullName ? 'has-error' : ''}`}>
                          <label>Full name</label>
                          <div className="input-wrapper">
                            {Icons.user}
                            <input
                              type="text"
                              disabled={isLoading}
                              placeholder="Your full name"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              autoComplete="name"
                            />
                          </div>
                          {formErrors.fullName && (
                            <span className="field-error">{formErrors.fullName}</span>
                          )}
                        </div>
                      )}

                      <div className={`field ${formErrors.email ? 'has-error' : ''}`}>
                        <label>Email address</label>
                        <div className="input-wrapper">
                          {Icons.mail}
                          <input
                            type="email"
                            disabled={isLoading}
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            inputMode="email"
                          />
                        </div>
                        {formErrors.email && (
                          <span className="field-error">{formErrors.email}</span>
                        )}
                      </div>

                      <div className={`field ${formErrors.password ? 'has-error' : ''}`}>
                        <label>Password</label>
                        <div className="input-wrapper">
                          {Icons.lock}
                          <input
                            type={showPassword ? 'text' : 'password'}
                            disabled={isLoading}
                            placeholder="Min. 6 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                          />
                          <button
                            type="button"
                            className="password-toggle-btn"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? Icons.eyeHide : Icons.eyeShow}
                          </button>
                        </div>
                        {formErrors.password && (
                          <span className="field-error">{formErrors.password}</span>
                        )}
                      </div>

                      {authMode === 'register' && (
                        <div className={`field ${formErrors.confirmPassword ? 'has-error' : ''}`}>
                          <label>Confirm password</label>
                          <div className="input-wrapper">
                            {Icons.lock}
                            <input
                              type={showConfirmPassword ? 'text' : 'password'}
                              disabled={isLoading}
                              placeholder="Repeat password"
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              autoComplete="new-password"
                            />
                            <button
                              type="button"
                              className="password-toggle-btn"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                              {showConfirmPassword ? Icons.eyeHide : Icons.eyeShow}
                            </button>
                          </div>
                          {formErrors.confirmPassword && (
                            <span className="field-error">{formErrors.confirmPassword}</span>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* PHONE INPUTS PANEL */}
                  {inputMode === 'phone' && (
                    <div id="phone-fields">
                      {authMode === 'register' && (
                        <div className={`field ${formErrors.fullName ? 'has-error' : ''}`}>
                          <label>Full name</label>
                          <div className="input-wrapper">
                            {Icons.user}
                            <input
                              type="text"
                              disabled={isLoading}
                              placeholder="Your full name"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              autoComplete="name"
                            />
                          </div>
                          {formErrors.fullName && (
                            <span className="field-error">{formErrors.fullName}</span>
                          )}
                        </div>
                      )}

                      <div className={`field ${formErrors.phone ? 'has-error' : ''}`}>
                        <label>Phone number</label>
                        <div className="ph-row">
                          <div className="ph-code">+91</div>
                          <div className="input-wrapper" style={{ flex: 1 }}>
                            {Icons.phone}
                            <input
                              type="tel"
                              disabled={isLoading}
                              placeholder="10-digit number"
                              maxLength={10}
                              inputMode="numeric"
                              pattern="[0-9]*"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                            />
                          </div>
                        </div>
                        {formErrors.phone && (
                          <span className="field-error">{formErrors.phone}</span>
                        )}
                      </div>

                      <div className={`field ${formErrors.password ? 'has-error' : ''}`}>
                        <label>Password</label>
                        <div className="input-wrapper">
                          {Icons.lock}
                          <input
                            type={showPassword ? 'text' : 'password'}
                            disabled={isLoading}
                            placeholder="Min. 6 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                          />
                          <button
                            type="button"
                            className="password-toggle-btn"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? Icons.eyeHide : Icons.eyeShow}
                          </button>
                        </div>
                        {formErrors.password && (
                          <span className="field-error">{formErrors.password}</span>
                        )}
                      </div>
                    </div>
                  )}

                  <button type="submit" className="btn-main" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="btn-spinner"></div>
                        Authenticating...
                      </>
                    ) : (
                      authMode === 'login' ? 'Sign in' : 'Create account'
                    )}
                  </button>
                </form>

                <div className="or-div">or</div>

                <button
                  type="button"
                  className="btn-google"
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Continue with Google
                </button>

                <div className="l-footer">
                  {authMode === 'login' ? "Don't have an account? " : 'Already have one? '}
                  <a
                    onClick={() => {
                      if (!isLoading) {
                        setAuthMode(authMode === 'login' ? 'register' : 'login');
                      }
                    }}
                    style={{ pointerEvents: isLoading ? 'none' : 'auto' }}
                  >
                    {authMode === 'login' ? 'Create one free' : 'Sign in'}
                  </a>
                </div>
              </div>

              {/* Right Side: SaaS Info Teaser */}
              <div className="auth-info-side">
                <div className="lr-grid"></div>
                <div className="lr-orb"></div>
                <div className="auth-info-inner">
                  <div className="rp-title">
                    Track every<br /><span>rupee.</span>
                  </div>
                  <div className="rp-desc">
                    Log daily expenses, compare months,<br />and see where your money goes.
                  </div>
                  <div className="rp-cards">
                    <div className="rp-card">
                      <div className="rp-val">8</div>
                      <div className="rp-lbl">Categories</div>
                    </div>
                    <div className="rp-card">
                      <div className="rp-val">6mo</div>
                      <div className="rp-lbl">History</div>
                    </div>
                    <div className="rp-card">
                      <div className="rp-val">∞</div>
                      <div className="rp-lbl">Expenses</div>
                    </div>
                    <div className="rp-card">
                      <div className="rp-val">Free</div>
                      <div className="rp-lbl">Always</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ── AUTHENTICATED PANEL ── */
        <div id="pg-app" className="page">
          <Navbar
            user={user}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onLogout={handleLogout}
          />
          <div className="app-body">
            <Sidebar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
            <main className="main-content">
              {renderContent()}
            </main>
          </div>
        </div>
      )}

      {/* Global Alert Notification Toast Banner */}
      <div className={`toast ${toastShow ? 'show' : ''}`}>
        {toastMessage}
      </div>
    </div>
  );
}
