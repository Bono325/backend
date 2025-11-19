import React from 'react';
import { Card, CardContent } from './card';
import { Button } from './button';

export default function Modal({ item, value, onCancel, onSave, inline = false }) {
  const [quantity, setQuantity] = React.useState(value || '');

  React.useEffect(() => {
    setQuantity(value || '');
  }, [value]);

  const handleSave = () => {
    onSave(quantity);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  if (!item) return null;

  // Inline modal (appears below the image)
  if (inline) {
    return (
      <div className="inline-modal">
        <Card>
          <CardContent className="p-5">
            <div className="modal-header" style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600', color: '#1f2937' }}>
                {item.name || item.english}
              </h3>
            </div>

            <div className="modal-body" style={{ marginBottom: '16px' }}>
              <div style={{ display: 'grid', gap: '12px', fontSize: '0.9rem' }}>
                <div>
                  <span style={{ fontWeight: '600', color: '#374151' }}>Part ID: </span>
                  <span style={{ color: '#111827' }}>{item.id}</span>
                </div>
                
                {item.drawingNo && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>Drawing No: </span>
                    <span style={{ color: '#111827' }}>{item.drawingNo}</span>
                  </div>
                )}

                {item.english && item.english !== item.name && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>English: </span>
                    <span style={{ color: '#111827' }}>{item.english}</span>
                  </div>
                )}

                {item.Dimensions && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>Dimensions: </span>
                    <span style={{ color: '#111827' }}>{item.Dimensions}</span>
                  </div>
                )}

                {item.details && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>Details: </span>
                    <span style={{ color: '#111827' }}>{item.details}</span>
                  </div>
                )}

                {item.locations && item.locations.length > 1 && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>Locations: </span>
                    <span style={{ color: '#111827' }}>{item.locations.length} instances on diagram</span>
                  </div>
                )}
              </div>

              <div style={{ marginTop: '20px' }}>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
                  Quantity Needed:
                </label>
                <input
                  type="number"
                  min="0"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Enter quantity"
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '0.95rem',
                    backgroundColor: '#f9fafb'
                  }}
                />
              </div>
            </div>

            <div className="modal-actions" style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                Save
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Overlay modal (centered on screen with backdrop)
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div onClick={(e) => e.stopPropagation()}>
        <Card style={{ width: '500px', maxWidth: '90vw' }}>
          <CardContent className="p-6">
            <div className="modal-header" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '600', color: '#1f2937' }}>
                {item.name || item.english}
              </h3>
              <button 
                onClick={onCancel}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '28px',
                  color: '#6b7280',
                  cursor: 'pointer',
                  padding: 0,
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                &times;
              </button>
            </div>

            <div className="modal-body" style={{ marginBottom: '24px' }}>
              <div style={{ display: 'grid', gap: '14px', fontSize: '0.95rem' }}>
                <div>
                  <span style={{ fontWeight: '600', color: '#374151' }}>Part ID: </span>
                  <span style={{ color: '#111827' }}>{item.id}</span>
                </div>
                
                {item.drawingNo && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>Drawing No: </span>
                    <span style={{ color: '#111827' }}>{item.drawingNo}</span>
                  </div>
                )}

                {item.english && item.english !== item.name && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>English: </span>
                    <span style={{ color: '#111827' }}>{item.english}</span>
                  </div>
                )}

                {item.Dimensions && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>Dimensions: </span>
                    <span style={{ color: '#111827', fontFamily: 'monospace' }}>{item.Dimensions}</span>
                  </div>
                )}

                {item.details && (
                  <div>
                    <span style={{ fontWeight: '600', color: '#374151' }}>Details: </span>
                    <span style={{ color: '#111827' }}>{item.details}</span>
                  </div>
                )}

                {item.locations && item.locations.length > 1 && (
                  <div style={{ 
                    padding: '12px', 
                    backgroundColor: '#f0f9ff', 
                    borderLeft: '4px solid #007bff',
                    borderRadius: '4px'
                  }}>
                    <span style={{ fontWeight: '600', color: '#007bff' }}>
                      ℹ️ This part appears {item.locations.length} times on the diagram
                    </span>
                  </div>
                )}
              </div>

              <div style={{ marginTop: '24px' }}>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#374151', fontSize: '0.95rem' }}>
                  Quantity Needed:
                </label>
                <input
                  type="number"
                  min="0"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Enter quantity"
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '2px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    backgroundColor: '#f9fafb',
                    transition: 'border-color 0.2s, background-color 0.2s'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#007bff';
                    e.target.style.backgroundColor = '#fff';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#d1d5db';
                    e.target.style.backgroundColor = '#f9fafb';
                  }}
                />
                <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '6px' }}>
                  Press Enter to save, Esc to cancel
                </p>
              </div>
            </div>

            <div className="modal-actions" style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
              <Button variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                Save Quantity
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}