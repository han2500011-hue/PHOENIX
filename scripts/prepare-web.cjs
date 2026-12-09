const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const webDir = path.join(root, 'www');
const requiredFiles = ['index.html', 'manifest.webmanifest', 'phoenix-app.js', 'sw.js'];
const requiredDirs = ['assets'];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    throw new Error(`Required web file is missing: ${file}`);
  }
}
for (const dir of requiredDirs) {
  if (!fs.existsSync(path.join(root, dir))) {
    throw new Error(`Required web directory is missing: ${dir}`);
  }
}

fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });
for (const file of requiredFiles) {
  fs.copyFileSync(path.join(root, file), path.join(webDir, file));
}
for (const dir of requiredDirs) {
  fs.cpSync(path.join(root, dir), path.join(webDir, dir), { recursive: true });
}
console.log('Prepared Capacitor web bundle in ./www');
