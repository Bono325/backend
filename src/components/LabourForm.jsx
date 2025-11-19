import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import '../styles/LabourForm.css';

export default function LabourForm({ initial = {}, onClose, onSave }) {
  const [form, setForm] = useState({
    hours: initial.hours || '',
    rate: initial.rate || '',
    description: initial.description || ''
  });

  useEffect(() => {
    setForm({ hours: initial.hours || '', rate: initial.rate || '', description: initial.description || '' });
  }, [initial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const hours = parseFloat(form.hours) || 0;
    const rate = parseFloat(form.rate) || 0;
    const cost = +(hours * rate).toFixed(2);
    const payload = { hours, rate, cost, description: form.description };
    if (typeof onSave === 'function') onSave(payload);
  };

  return (
    <div className="labour-overlay">
      <div className="labour-wrapper">
        <Card>
          <CardContent className="labour-content">
            <div className="labour-header">
              <h2>Labour Details</h2>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="labour-form">
              <div className="labour-row">
                <div className="labour-group">
                  <label>Hours</label>
                  <input name="hours" type="number" min="0" step="0.1" value={form.hours} onChange={handleChange} required />
                </div>
                <div className="labour-group">
                  <label>Rate (per hour)</label>
                  <input name="rate" type="number" min="0" step="0.01" value={form.rate} onChange={handleChange} required />
                </div>
              </div>

              <div className="labour-row full">
                <div className="labour-group">
                  <label>Description / Notes</label>
                  <textarea name="description" rows="4" value={form.description} onChange={handleChange} />
                </div>
              </div>

              <div className="labour-actions">
                <Button variant="secondary" onClick={onClose}>Cancel</Button>
                <Button type="submit">Save & View Summary</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
