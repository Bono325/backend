import React, { useEffect, useState } from 'react';

// AdminDashboard - single-file React component suitable for Create React App
// Features:
// - Import JSON (calls /import-json)
// - Upload images (calls /upload-image)
// - Trigger /sync for testing
// - List companies / machines / components (via /sync or dedicated endpoints)

export default function AdminDashboard() {
  const [syncData, setSyncData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [jsonFile, setJsonFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [machines, setMachines] = useState([]);
  const [components, setComponents] = useState([]);
  const [parts, setParts] = useState([]);

  const API_BASE = process.env.REACT_APP_API_BASE || 'https://backend-1-2fi6.onrender.com';

  useEffect(() => {
    // Optionally fetch current data on mount
    fetch(`${API_BASE}/sync`)
      .then(r => r.json())
      .then(data => {
        setSyncData(data);
        setCompanies(data.companies || []);
        setMachines(data.machines || []);
        setComponents(data.components || []);
        setParts(data.parts || []);
      })
      .catch(() => {});
  }, []);

  // Import JSON file - POST /import-json
  async function handleImportJson(e) {
    e.preventDefault();
    if (!jsonFile) return setMessage('Please choose a JSON file first');
    try {
      setLoading(true);
      const text = await jsonFile.text();
      const payload = JSON.parse(text);
      const res = await fetch(`${API_BASE}/import-json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const j = await res.json();
      setMessage('Import complete');
      // refresh view
      const newSync = await (await fetch(`${API_BASE}/sync`)).json();
      setSyncData(newSync);
      setCompanies(newSync.companies || []);
      setMachines(newSync.machines || []);
      setComponents(newSync.components || []);
      setParts(newSync.parts || []);
    } catch (err) {
      console.error(err);
      setMessage('Import failed');
    } finally {
      setLoading(false);
    }
  }

  // Upload image - POST /upload-image (multipart)
  async function handleUploadImage(e) {
    e.preventDefault();
    if (!imageFile) return setMessage('Please choose an image file');

    // Ask admin which type and id the image belongs to
    const relatedType = prompt('Enter related type (company|machine|component):');
    const relatedId = prompt('Enter related id (numeric id from database):');
    if (!relatedType || !relatedId) return setMessage('Cancelled');

    const form = new FormData();
    form.append('image', imageFile, imageFile.name);
    form.append('relatedType', relatedType);
    form.append('relatedId', relatedId);

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/upload-image`, { method: 'POST', body: form });
      const j = await res.json();
      if (res.ok) {
        setMessage('Image uploaded');
        // refresh
        const newSync = await (await fetch(`${API_BASE}/sync`)).json();
        setSyncData(newSync);
        setCompanies(newSync.companies || []);
      } else {
        setMessage(j.error || 'Upload failed');
      }
    } catch (err) {
      console.error(err);
      setMessage('Upload failed');
    } finally {
      setLoading(false);
    }
  }

  async function triggerSync() {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/sync`);
      const data = await res.json();
      setSyncData(data);
      setCompanies(data.companies || []);
      setMachines(data.machines || []);
      setComponents(data.components || []);
      setParts(data.parts || []);
      setMessage('Sync fetched');
    } catch (err) {
      console.error(err);
      setMessage('Sync failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Admin Dashboard</h1>

      <section style={{ marginBottom: 20 }}>
        <h3>Import JSON</h3>
        <input type="file" accept="application/json" onChange={e => setJsonFile(e.target.files[0])} />
        <button onClick={handleImportJson} disabled={loading} style={{ marginLeft: 8 }}>Import JSON</button>
      </section>

      <section style={{ marginBottom: 20 }}>
        <h3>Upload Image</h3>
        <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} />
        <button onClick={handleUploadImage} disabled={loading} style={{ marginLeft: 8 }}>Upload Image</button>
      </section>

      <section style={{ marginBottom: 20 }}>
        <h3>Sync Preview</h3>
        <button onClick={triggerSync} disabled={loading}>Fetch Sync Data</button>
        <p style={{ color: '#666' }}>{message}</p>
      </section>

      <section>
        <h3>Companies ({companies.length})</h3>
        <ul>
          {companies.map(c => (
            <li key={c.id}>
              {c.id} — {c.name}
              {c.image_base64 && (
                <div><img src={`data:image/png;base64,${c.image_base64}`} alt={c.name} style={{maxWidth:200, maxHeight:120, display:'block', marginTop:4}} /></div>
              )}
            </li>
          ))}
             
       
        </ul>
      </section>

      <section>
        <h3>Machines ({machines.length})</h3>
        <ul>
          {machines.map(m => (
            <li key={m.id}>
              {m.id} — {m.name} (company {m.company_id})
              {m.image_base64 && (
                <div><img src={`data:image/png;base64,${m.image_base64}`} alt={m.name} style={{maxWidth:200, maxHeight:120, display:'block', marginTop:4}} /></div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Components ({components.length})</h3>
        <ul>
          {components.map(p => (
            <li key={p.id}>
              {p.id} — {p.name} (machine {p.machine_id})
              {p.image_base64 && (
                <div><img src={`data:image/png;base64,${p.image_base64}`} alt={p.name} style={{maxWidth:200, maxHeight:120, display:'block', marginTop:4}} /></div>
              )}
            </li>
          ))}
          {console.log(components)}
        </ul>
      </section>

      <section>
        <h3>Parts ({parts.length})</h3>
        <ul>
          {parts.map(part => (
            <li key={part.id}>
              {part.id} — {part.name} (component {part.component_id})<br/>
              <small>
                Part #: {part.part_number} | Drawing No: {part.drawing_no} <br/>
                Locations: {part.locations}<br/>
                Description: {part.description}
              </small>
              {part.image_base64 && (
                <div><img src={`data:image/png;base64,${part.image_base64}`} alt={part.name} style={{maxWidth:200, maxHeight:120, display:'block', marginTop:4}} /></div>
              )}
            </li>
          ))}
        </ul>
      </section>
      <footer style={{ marginTop: 40, color: '#888' }}>
        <small>Server: {API_BASE}</small>
      </footer>
    </div>
  );
}
