import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import '../styles/NewAssessmentForm.css';

export default function NewAssessmentForm({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    technicianName: '',
    date: new Date().toISOString().split('T')[0], // default to today
    customer: '',
    contactPerson: '',
    machine: '',
    model: '',
    serialNumber: '',
    workDescription: '',
    noteForService: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      technicianName: '',
      date: new Date().toISOString().split('T')[0],
      customer: '',
      contactPerson: '',
      machine: '',
      model: '',
      serialNumber: '',
      workDescription: '',
      noteForService: 'AN ASSESSMENT WILL BE DONE DURING THIS JOB AND ADDITIONAL REPAIRS NEEDED WILL BE QUOTED SEPARATELY'
    });
  };

  return (
    <div className="new-assessment-overlay">
      <div className="new-assessment-form-wrapper">
        <Card>
          <CardContent className="form-content">
            <div className="form-header">
              <h2>New Assessment</h2>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>

            <form onSubmit={handleSubmit} className="assessment-form">
              {/* Row 1: Technician Name & Date */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="technicianName">Technician Name</label>
                  <input
                    type="text"
                    id="technicianName"
                    name="technicianName"
                    value={formData.technicianName}
                    onChange={handleChange}
                    placeholder="Enter technician name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="date">Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Row 2: Customer & Contact Person */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="customer">Customer</label>
                  <input
                    type="text"
                    id="customer"
                    name="customer"
                    value={formData.customer}
                    onChange={handleChange}
                    placeholder="Enter customer name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contactPerson">Contact Person</label>
                  <input
                    type="text"
                    id="contactPerson"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="Enter contact person"
                    required
                  />
                </div>
              </div>

              {/* Row 3: Machine & Model */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="machine">Machine</label>
                  <input
                    type="text"
                    id="machine"
                    name="machine"
                    value={formData.machine}
                    onChange={handleChange}
                    placeholder="Enter machine name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="model">Model</label>
                  <input
                    type="text"
                    id="model"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    placeholder="Enter model"
                    required
                  />
                </div>
              </div>

              {/* Row 4: Serial Number */}
              <div className="form-row full-width">
                <div className="form-group">
                  <label htmlFor="serialNumber">Serial Number</label>
                  <input
                    type="text"
                    id="serialNumber"
                    name="serialNumber"
                    value={formData.serialNumber}
                    onChange={handleChange}
                    placeholder="Enter serial number"
                    required
                  />
                </div>
              </div>

              {/* Row 5: Work Description */}
              <div className="form-row full-width">
                <div className="form-group">
                  <label htmlFor="workDescription">Work Description / Details / Notes</label>
                  <textarea
                    id="workDescription"
                    name="workDescription"
                    value={formData.workDescription}
                    onChange={handleChange}
                    placeholder="Enter work description, details, and notes"
                    rows="4"
                  />
                </div>
              </div>

              {/* Row 6: Note for Service */}
              <div className="form-row full-width">
                <div className="form-group">
                  <label htmlFor="noteForService">Note for Service</label>
                  <textarea
                    id="noteForService"
                    name="noteForService"
                    value={formData.noteForService}
                    onChange={handleChange}
                    placeholder="Enter any notes for service"
                    rows="3"
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="form-actions">
                <Button variant="secondary" onClick={onClose}>Cancel</Button>
                <Button type="submit">Create Assessment</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
