import React, { useState, useEffect } from 'react';
import { today } from '../utils/helper';
import { CATS } from '../data/categories';
import '../styles/form.css';

/**
 * ExpenseForm component handles adding and editing expenses.
 * @param {Object} props
 * @param {Object} props.editingExpense - The expense object if editing, otherwise null
 * @param {Function} props.onSubmit - Callback function when submitting the form
 * @param {Function} props.onCancelEdit - Callback to cancel edit mode and reset form
 */
export default function ExpenseForm({ editingExpense, onSubmit, onCancelEdit }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(today());
  const [cat, setCat] = useState('');
  const [note, setNote] = useState('');

  // Prefill the form if we are in Edit Mode
  useEffect(() => {
    if (editingExpense) {
      setName(editingExpense.name);
      setAmount(editingExpense.amount);
      setDate(editingExpense.date);
      setCat(editingExpense.cat);
      setNote(editingExpense.note || '');
    } else {
      setName('');
      setAmount('');
      setDate(today());
      setCat('');
      setNote('');
    }
  }, [editingExpense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validations
    if (!name.trim()) {
      alert('Please enter a description');
      return;
    }
    
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Please enter a valid positive amount');
      return;
    }
    
    if (!cat) {
      alert('Please pick a category');
      return;
    }
    
    if (!date) {
      alert('Please select a date');
      return;
    }

    const payload = {
      id: editingExpense ? editingExpense.id : Date.now(),
      name: name.trim(),
      amount: parsedAmount,
      cat,
      date,
      note: note.trim()
    };

    onSubmit(payload);

    // Reset form if we were adding a new expense
    if (!editingExpense) {
      setName('');
      setAmount('');
      setDate(today());
      setCat('');
      setNote('');
    }
  };

  return (
    <div className="form-wrap animate-fade-up">
      <form className="fcard" onSubmit={handleSubmit}>
        <div className="fc-title">
          {editingExpense ? 'Modify Expense' : 'New Expense'}
        </div>
        
        <div className="fgrid">
          {/* Description Input */}
          <div className="f-full">
            <label className="flabel">Description</label>
            <input
              className="finput"
              type="text"
              placeholder="What did you buy?"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
            />
          </div>

          {/* Amount Input */}
          <div>
            <label className="flabel">Amount (₹)</label>
            <input
              className="finput"
              type="number"
              placeholder="0"
              min="0"
              step="1"
              inputmode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Date Input */}
          <div>
            <label className="flabel">Date</label>
            <input
              className="finput"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Category Picker Grid */}
          <div className="f-full">
            <label className="flabel">Category</label>
            <div className="catpicker">
              {CATS.map((c) => {
                const isSelected = cat === c.id;
                return (
                  <div
                    key={c.id}
                    className={`catopt ${isSelected ? 'sel' : ''}`}
                    style={
                      isSelected
                        ? {
                            borderColor: c.col,
                            backgroundColor: c.bg,
                            color: c.col
                          }
                        : {}
                    }
                    onClick={() => setCat(c.id)}
                  >
                    <span className="cat-emoji">{c.e}</span>
                    <span
                      className="cat-lbl"
                      style={isSelected ? { color: c.col } : {}}
                    >
                      {c.l}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes Input */}
          <div className="f-full">
            <label className="flabel">Note (optional)</label>
            <input
              className="finput"
              type="text"
              placeholder="Any extra detail..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              autoComplete="off"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <button type="submit" className="submit-btn">
          {editingExpense ? 'Update Expense ✓' : 'Add Expense →'}
        </button>
        
        {editingExpense && (
          <button
            type="button"
            className="submit-btn"
            style={{
              backgroundColor: 'transparent',
              border: '1px solid var(--border3)',
              color: 'var(--text2)',
              marginTop: '8px'
            }}
            onClick={onCancelEdit}
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}
