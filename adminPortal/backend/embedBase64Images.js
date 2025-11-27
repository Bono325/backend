// This script embeds base64 image data into the JSON file wherever an image reference exists.
// Usage: node embedBase64Images.js

const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, 'data', 'uploadEagelsValley.json');
const dataDir = path.join(__dirname, 'data');

function embedImages(obj) {
  if (Array.isArray(obj)) {
    obj.forEach(embedImages);
  } else if (obj && typeof obj === 'object') {
    // If there is an image reference (e.g., image: '6012078.png'), embed the base64
    if (obj.image && typeof obj.image === 'string') {
      const b64Path = path.join(dataDir, obj.image + '.b64');
      if (fs.existsSync(b64Path)) {
        obj.image_base64 = fs.readFileSync(b64Path, 'utf8').replace(/\r?\n/g, '');
      } else {
        console.warn(`Base64 file not found for image: ${obj.image}`);
      }
    }
    // Recursively process all properties
    Object.values(obj).forEach(embedImages);
  }
}

function main() {
  const json = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  embedImages(json);
  const outPath = path.join(dataDir, 'uploadEagelsValley.withImages.json');
  fs.writeFileSync(outPath, JSON.stringify(json, null, 2), 'utf8');
  console.log('Base64 images embedded. Output:', outPath);
}

main();
