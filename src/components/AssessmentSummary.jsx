import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import '../styles/AssessmentSummary.css';

export default function AssessmentSummary({ assessment, onClose, onSave }) {
  const [emailCopied, setEmailCopied] = useState(false);

  // Calculate totals
  const partsTotal = assessment.parts?.reduce((sum, part) => {
    // You can add pricing logic here if you have part prices
    return sum + (part.quantity || 0);
  }, 0) || 0;

  const labourTotal = assessment.labour?.cost || 0;
  const grandTotal = labourTotal; // Add parts costs when available

  // Generate email content
  const generateEmailContent = () => {
    let email = `TECHNICAL ASSESSMENT REPORT
${'='.repeat(60)}

ASSESSMENT DETAILS
------------------
Date: ${assessment.date}
Technician: ${assessment.technicianName}

CUSTOMER INFORMATION
--------------------
Customer: ${assessment.customer}
Contact Person: ${assessment.contactPerson}

MACHINE DETAILS
---------------
Machine: ${assessment.machine}
Model: ${assessment.model}
Serial Number: ${assessment.serialNumber}

WORK DESCRIPTION
----------------
${assessment.workDescription || 'N/A'}

SERVICE NOTES
-------------
${assessment.noteForService || 'N/A'}

`;

    // Add component and parts information
    if (assessment.componentNo) {
      email += `COMPONENT
---------
Component No: ${assessment.componentNo}

`;
    }

    // Add parts list
    if (assessment.parts && assessment.parts.length > 0) {
      email += `PARTS REQUIRED
${'='.repeat(60)}

`;
      email += `${'Part ID'.padEnd(15)} ${'Drawing'.padEnd(10)} ${'Part Name'.padEnd(35)} ${'Qty'.padEnd(5)}\n`;
      email += `${'-'.repeat(15)} ${'-'.repeat(10)} ${'-'.repeat(35)} ${'-'.repeat(5)}\n`;
      
      assessment.parts.forEach(part => {
        const id = (part.id || '').padEnd(15);
        const drawing = (part.drawingNo || '').padEnd(10);
        const name = (part.name || part.english || '').substring(0, 35).padEnd(35);
        const qty = String(part.quantity || 0).padEnd(5);
        email += `${id} ${drawing} ${name} ${qty}\n`;
      });
      
      email += `\nTotal Parts: ${assessment.parts.length} items (${partsTotal} units)\n\n`;
    }

    // Add labour information
    if (assessment.labour) {
      email += `LABOUR
${'='.repeat(60)}

Hours: ${assessment.labour.hours}
Rate: R ${assessment.labour.rate.toFixed(2)} per hour
Total Labour Cost: R ${assessment.labour.cost.toFixed(2)}

`;
      if (assessment.labour.description) {
        email += `Description:\n${assessment.labour.description}\n\n`;
      }
    }

    // Add summary
    email += `COST SUMMARY
${'='.repeat(60)}

Labour: R ${labourTotal.toFixed(2)}
Grand Total: R ${grandTotal.toFixed(2)}

`;

    email += `${'='.repeat(60)}
Generated on: ${new Date().toLocaleString()}
`;

    return email;
  };

  const emailContent = generateEmailContent();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailContent);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch (err) {
      alert('Failed to copy to clipboard');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([emailContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Assessment_${assessment.customer}_${assessment.serialNumber}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(`
      <html>
        <head>
          <title>Assessment Report - ${assessment.customer}</title>
          <style>
            body { 
              font-family: 'Courier New', monospace; 
              padding: 20px;
              white-space: pre-wrap;
            }
            @media print {
              body { padding: 0; }
            }
          </style>
        </head>
        <body>${emailContent}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="assessment-summary-overlay">
      <div className="assessment-summary-wrapper">
        <Card>
          <CardContent className="summary-content">
            {/* Header */}
            <div className="summary-header">
              <h2>Assessment Summary</h2>
              <button className="close-btn" onClick={onClose}>&times;</button>
            </div>

            {/* Assessment Details */}
            <div className="summary-details">
              {/* Basic Info */}
              <div className="detail-section">
                <h3>Assessment Information</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Date</span>
                    <span className="detail-value">{assessment.date}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Technician</span>
                    <span className="detail-value">{assessment.technicianName}</span>
                  </div>
                </div>
              </div>

              {/* Customer Info */}
              <div className="detail-section">
                <h3>Customer Details</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Customer</span>
                    <span className="detail-value">{assessment.customer}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Contact Person</span>
                    <span className="detail-value">{assessment.contactPerson}</span>
                  </div>
                </div>
              </div>

              {/* Machine Info */}
              <div className="detail-section">
                <h3>Machine Details</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Machine</span>
                    <span className="detail-value">{assessment.machine}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Model</span>
                    <span className="detail-value">{assessment.model}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Serial Number</span>
                    <span className="detail-value">{assessment.serialNumber}</span>
                  </div>
                  {assessment.componentNo && (
                    <div className="detail-item">
                      <span className="detail-label">Component No</span>
                      <span className="detail-value">{assessment.componentNo}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Work Description */}
              {assessment.workDescription && (
                <div className="detail-section">
                  <h3>Work Description</h3>
                  <p className="detail-text">{assessment.workDescription}</p>
                </div>
              )}

              {/* Service Notes */}
              {assessment.noteForService && (
                <div className="detail-section">
                  <h3>Service Notes</h3>
                  <p className="detail-text">{assessment.noteForService}</p>
                </div>
              )}

              {/* Parts List */}
              {assessment.parts && assessment.parts.length > 0 && (
                <div className="detail-section">
                  <h3>Parts Required ({assessment.parts.length} items, {partsTotal} units)</h3>
                  <div className="parts-table">
                    <div className="table-header">
                      <div className="col-id">Part ID</div>
                      <div className="col-drawing">Drawing</div>
                      <div className="col-name">Part Name</div>
                      <div className="col-qty">Qty</div>
                    </div>
                    {assessment.parts.map((part, index) => (
                      <div key={index} className="table-row">
                        <div className="col-id">{part.id}</div>
                        <div className="col-drawing">{part.drawingNo}</div>
                        <div className="col-name">{part.name || part.english}</div>
                        <div className="col-qty">{part.quantity}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Labour */}
              {assessment.labour && (
                <div className="detail-section">
                  <h3>Labour</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <span className="detail-label">Hours</span>
                      <span className="detail-value">{assessment.labour.hours}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Rate</span>
                      <span className="detail-value">R {assessment.labour.rate.toFixed(2)}/hr</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Total Cost</span>
                      <span className="detail-value">R {assessment.labour.cost.toFixed(2)}</span>
                    </div>
                  </div>
                  {assessment.labour.description && (
                    <div style={{ marginTop: '12px' }}>
                      <span className="detail-label">Description</span>
                      <p className="detail-text">{assessment.labour.description}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Cost Summary */}
              <div className="detail-section" style={{ backgroundColor: '#f0f9ff', borderColor: '#007bff' }}>
                <h3>Cost Summary</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Labour Total</span>
                    <span className="detail-value" style={{ fontSize: '1.1rem', fontWeight: '700', color: '#007bff' }}>
                      R {labourTotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Grand Total</span>
                    <span className="detail-value" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#007bff' }}>
                      R {grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Email Preview */}
              <div className="detail-section">
                <h3>Email/Report Preview</h3>
                <div className="email-preview">
                  <pre>{emailContent}</pre>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="summary-actions">
              <div className="actions-row">
                <Button variant="secondary" onClick={handleCopyEmail}>
                  {emailCopied ? '✓ Copied!' : 'Copy to Clipboard'}
                </Button>
                <Button variant="secondary" onClick={handleDownload}>
                  Download Report
                </Button>
              </div>
              <div className="actions-row">
                <Button variant="secondary" onClick={handlePrint}>
                  Print Report
                </Button>
                <Button onClick={onSave}>
                  Save Assessment
                </Button>
              </div>
              <div className="close-action">
                <Button variant="secondary" onClick={onClose}>
                  Back to Editing
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}