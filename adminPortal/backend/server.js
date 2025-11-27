
// server.js - Simple Sync Backend API (Node.js + Express)
// This backend stores data in a SQLite DB (server-side) and exposes endpoints
// that your mobile apps can call to pull the latest data.

import express from 'express';
import cors from 'cors';
import multer from 'multer';
import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
// --- REQUEST LOGGING MIDDLEWARE ---
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// --- DB SETUP ---
const DB_PATH = './sync.db';
const db = new sqlite3.Database(DB_PATH);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    updated_at TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS machines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id INTEGER,
    name TEXT,
    description TEXT,
    updated_at TEXT,
    FOREIGN KEY(company_id) REFERENCES companies(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS components (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    machine_id INTEGER,
    name TEXT,
    part_number TEXT,
    image TEXT,
    image_base64 TEXT,
    updated_at TEXT,
    FOREIGN KEY(machine_id) REFERENCES machines(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS parts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    component_id INTEGER,
    name TEXT,
    part_number TEXT,
    drawing_no TEXT,
    locations TEXT,
    description TEXT,
    updated_at TEXT,
    FOREIGN KEY(component_id) REFERENCES components(id)
    )`);

  db.run(`CREATE TABLE IF NOT EXISTS images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    related_type TEXT,
    related_id INTEGER,
    filename TEXT,
    updated_at TEXT
  )`);
});

// --- IMAGE UPLOAD ---
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

// Upload image for company/machine/component
app.post('/upload-image', upload.single('image'), (req, res) => {
  const { relatedType, relatedId } = req.body;

  db.run(`INSERT INTO images (related_type, related_id, filename, updated_at)
          VALUES (?, ?, ?, datetime('now'))`,
    [relatedType, relatedId, req.file.filename],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, filename: req.file.filename });
    }
  );
});

// --- SYNC ENDPOINT ---
// Mobile devices call this to download the entire dataset
app.get('/sync', (req, res) => {
  const data = {};

  db.all(`SELECT * FROM companies`, [], (err, companies) => {
    if (err) return res.status(500).json({ error: err.message });
    data.companies = companies;

    db.all(`SELECT * FROM machines`, [], (err2, machines) => {
      if (err2) return res.status(500).json({ error: err2.message });
      data.machines = machines;

      db.all(`SELECT * FROM components`, [], (err3, components) => {
        if (err3) return res.status(500).json({ error: err3.message });
        data.components = components;
 
        db.all(`SELECT * FROM parts`, [], (err5, parts) => {
          if (err5) return res.status(500).json({ error: err5.message });
          data.parts = parts;

          db.all(`SELECT * FROM images`, [], (err4, images) => {
            if (err4) return res.status(500).json({ error: err4.message });
            data.images = images;
            res.json(data);
          });
        });
      });
    });
  });
});

// --- IMPORT JSON DATA (for admin web panel) ---
app.post('/import-json', (req, res) => {
  // Accepts: [ { company: string, machines: [...] }, ... ] or { company: string, machines: [...] }
  let companiesArr = [];
  if (Array.isArray(req.body)) {
    companiesArr = req.body;
  } else if (req.body && req.body.company && Array.isArray(req.body.machines)) {
    companiesArr = [req.body];
  } else {
    return res.status(400).json({ error: 'Invalid JSON structure' });
  }

  let completed = 0;
  let hadError = false;
  if (companiesArr.length === 0) return res.json({ success: true });

  companiesArr.forEach(({ company, machines }) => {
    if (!company || !Array.isArray(machines)) {
      completed++;
      if (completed === companiesArr.length && !hadError) res.json({ success: true });
      return;
    }
    db.serialize(() => {
      db.run(
        `INSERT OR IGNORE INTO companies (name, updated_at) VALUES (?, datetime('now'))`,
        [company],
        function (err) {
          if (err) {
            hadError = true;
            return res.status(500).json({ error: err.message });
          }
          // Get companyId (if already exists, fetch it)
          const getCompanyId = (cb) => {
            if (this.lastID) return cb(this.lastID);
            db.get(`SELECT id FROM companies WHERE name = ?`, [company], (err2, row) => {
              if (err2 || !row) {
                hadError = true;
                return res.status(500).json({ error: 'Company insert/fetch failed' });
              }
              cb(row.id);
            });
          };
          getCompanyId((companyId) => {
            let machineInsertions = 0;
            if (machines.length === 0) {
              completed++;
              if (completed === companiesArr.length && !hadError) res.json({ success: true });
              return;
            }
            machines.forEach((machine) => {
              db.run(
                `INSERT INTO machines (company_id, name, description, updated_at) VALUES (?, ?, ?, datetime('now'))`,
                [companyId, machine.name, machine.model || ''],
                function (err3) {
                  if (err3) {
                    hadError = true;
                    return res.status(500).json({ error: err3.message });
                  }
                  const machineId = this.lastID;
                  // Insert all component_pages as components
                  if (Array.isArray(machine.component_pages)) {
                    let compPageInsertions = 0;
                    machine.component_pages.forEach((compPage) => {
                      db.run(
                        `INSERT INTO components (machine_id, name, part_number, image, image_base64, updated_at) VALUES (?, ?, ?, ?, ?, datetime('now'))`,
                        [
                          machineId,
                          compPage.componentNo || '',
                          compPage.componentNo || '',
                          compPage.image || '',
                          compPage.image_base64 || ''
                        ],
                        function (errC) {
                          if (errC) {
                            hadError = true;
                            return res.status(500).json({ error: errC.message });
                          }
                          const componentId = this.lastID;
                          // Insert all parts for this component_page into parts table
                          if (Array.isArray(compPage.parts)) {
                            compPage.parts.forEach((part) => {
                              db.run(
                                `INSERT INTO parts (component_id, name, part_number, drawing_no, locations, description, updated_at) VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`,
                                [
                                  componentId,
                                  part.name || '',
                                  part.id || '',
                                  part.drawingNo || '',
                                  part.locations ? JSON.stringify(part.locations) : '',
                                  part.details || ''
                                ],
                                function (errP) {
                                  // Optionally handle error
                                }
                              );
                            });
                          }
                          compPageInsertions++;
                          if (compPageInsertions === machine.component_pages.length) {
                            machineInsertions++;
                            if (machineInsertions === machines.length) {
                              completed++;
                              if (completed === companiesArr.length && !hadError) res.json({ success: true });
                            }
                          }
                        }
                      );
                    });
                  } else {
                    machineInsertions++;
                    if (machineInsertions === machines.length) {
                      completed++;
                      if (completed === companiesArr.length && !hadError) res.json({ success: true });
                    }
                  }
                }
              );
            });
          });
        }
      );
    });
    //             `INSERT INTO machines (company_id, name, description, updated_at) VALUES (?, ?, ?, datetime('now'))`,
    //             [companyId, machine.name, machine.model || ''],
    //             function (err3) {
    //               if (err3) {
    //                 hadError = true;
    //                 return res.status(500).json({ error: err3.message });
    //               }
    //               const machineId = this.lastID;
    //               // Insert all parts from each component_page as components
    //               if (Array.isArray(machine.component_pages)) {
    //                 machine.component_pages.forEach((compPage) => {
    //                   if (Array.isArray(compPage.parts)) {
    //                     compPage.parts.forEach((part) => {
    //                       db.run(
    //                         `INSERT INTO components (machine_id, name, part_number, drawing_no, locations, description, updated_at) VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`,
    //                         [
    //                           machineId,
    //                           part.name || '',
    //                           part.id || '',
    //                           part.drawingNo || '',
    //                           part.locations ? JSON.stringify(part.locations) : '',
    //                           part.details || ''
    //                         ],
    //                         function (err4) {
    //                           // Optionally handle error
    //                         }
    //                       );
    //                     });
    //                   }
    //                 });
    //               }
    //               machineInsertions++;
    //               if (machineInsertions === machines.length) {
    //                 completed++;
    //                 if (completed === companiesArr.length && !hadError) res.json({ success: true });
    //               }
    //             }
    //           );
    //         });
    //       });
    //     }
    //   );
    // });
  });
});

// Serve uploaded images
app.use('/images', express.static(path.join(process.cwd(), 'uploads')));

// Start server
app.listen(4000, '0.0.0.0', () => console.log('Sync backend API running on port 4000'));