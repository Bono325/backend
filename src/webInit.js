// import 'jeep-sqlite';

// export async function initWebSQLite() {
//   try {
//     // Only append once
//     if (!document.querySelector('jeep-sqlite')) {
//       const jeep = document.createElement('jeep-sqlite');
//       document.body.appendChild(jeep);
//     }
//     await customElements.whenDefined('jeep-sqlite');
//     console.log('Jeep SQLite web component ready');
//   } catch (err) {
//     console.error('Error initializing Jeep SQLite:', err);
//   }
// }
// import 'jeep-sqlite';

// export async function initWebSQLite() {
//   try {
//     // Check if already exists
//     let jeep = document.querySelector('jeep-sqlite');
//     if (!jeep) {
//       jeep = document.createElement('jeep-sqlite');
//       document.body.appendChild(jeep);
//       console.log('Jeep element appended to DOM');
//     }
//     // Wait until custom element is defined
//     await customElements.whenDefined('jeep-sqlite');
//     console.log('Jeep SQLite web component ready');
//   } catch (err) {
//     console.error('Error initializing Jeep SQLite:', err);
//   }
// }
import 'jeep-sqlite';

export async function initWebSQLite() {
  try {
    let jeep = document.querySelector('jeep-sqlite');
    if (!jeep) {
      jeep = document.createElement('jeep-sqlite');
      document.body.appendChild(jeep);
      console.log('Jeep element appended to DOM');
    }
    // This must finish before any DB connection
    await customElements.whenDefined('jeep-sqlite');
    console.log('Jeep SQLite web component fully ready');
  } catch (err) {
    console.error('Error initializing Jeep SQLite:', err);
  }
}
