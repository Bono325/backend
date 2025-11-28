import { initDB } from '../data/db';
import { Filesystem, Directory } from '@capacitor/filesystem';
// import { getLastSync, setLastSync } from './lastSync';

const API = "https://backend-1-2fi6.onrender.com/sync";

export function getLastSync() {
  return localStorage.getItem('lastSync') || '2025-01-01T00:00:00Z';
}

export async function syncFromCloud(setProgress, setTotal) {
  // Simple test fetch to check connectivity and log details
  try {
    console.log('[SYNC] Performing test fetch to API:', API);
    const testRes = await fetch(API, { method: 'GET' });
    console.log('[SYNC] Test fetch status:', testRes.status);
    if (!testRes.ok) {
      const text = await testRes.text();
      console.error('[SYNC] Test fetch failed. Status:', testRes.status, 'Response:', text);
    }
  } catch (testErr) {
    console.error('[SYNC] Test fetch error:', testErr);
    throw new Error('Test fetch failed: ' + testErr);
  }

  let db;
  try {
    db = await initDB();
  } catch (dbErr) {
    console.error('[SYNC] Failed to init DB:', dbErr);
    throw dbErr;
  }

  const lastSync = getLastSync();
  let res, data;
  try {
    res = await fetch(`${API}?since=${lastSync}`);
    if (!res.ok) {
      const text = await res.text();
      console.error('[SYNC] Sync fetch failed. Status:', res.status, 'Response:', text);
      throw new Error('Sync fetch failed: ' + res.status);
    }
    data = await res.json();
  } catch (fetchErr) {
    console.error('[SYNC] Fetch error:', fetchErr);
    throw new Error('Sync fetch error: ' + fetchErr);
  }

  const totalItems =
    (data.companies?.length || 0) +
    (data.machines?.length || 0) +
    (data.components?.length || 0) +
    (data.parts?.length || 0) +
    (data.images?.length || 0);

  setTotal(totalItems);

  let progress = 0;

  // --- COMPANIES ---
  for (const c of data.companies || []) {
    await db.run(`
      INSERT INTO companies (id, name, updated_at)
      VALUES (?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET 
        name = excluded.name,
        updated_at = excluded.updated_at
    `, [c.id, c.name, c.updated_at]);
    setProgress(++progress);
  }

  // --- MACHINES ---
  for (const m of data.machines || []) {
    await db.run(`
      INSERT INTO machines (id, company_id, name, description, updated_at)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET 
        name = excluded.name,
        description = excluded.description,
        updated_at = excluded.updated_at
    `, [m.id, m.company_id, m.name, m.description, m.updated_at]);
    setProgress(++progress);
  }

  // --- COMPONENTS ---
  for (const comp of data.components || []) {
    await db.run(`
      INSERT INTO components (id, machine_id, name, part_number, image, image_base64, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET 
        name = excluded.name,
        part_number = excluded.part_number,
        image = excluded.image,
        image_base64 = excluded.image_base64,
        updated_at = excluded.updated_at
    `, [comp.id, comp.machine_id, comp.name, comp.part_number, comp.image, comp.image_base64, comp.updated_at]);
    setProgress(++progress);
  }

  // --- PARTS ---
  for (const part of data.parts || []) {
    await db.run(`
      INSERT INTO parts (id, component_id, name, part_number, drawing_no, locations, description, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET 
        name = excluded.name,
        part_number = excluded.part_number,
        drawing_no = excluded.drawing_no,
        locations = excluded.locations,
        description = excluded.description,
        updated_at = excluded.updated_at
    `, [
      part.id,
      part.component_id,
      part.name,
      part.part_number,
      part.drawing_no,
      part.locations,
      part.description,
      part.updated_at
    ]);
    setProgress(++progress);
  }

  // --- IMAGES ---
  for (const img of data.images || []) {
    // If you want to download and store images locally, implement here
    // For now, just update progress
    setProgress(++progress);
  }

  // Done
  setLastSync(data.updated_at);
  return true;
}

function blobToBase64(blob) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () =>
      resolve(reader.result.split(",")[1]);
    reader.readAsDataURL(blob);
  });
}


export function setLastSync(date) {
  localStorage.setItem('lastSync', date);
}
