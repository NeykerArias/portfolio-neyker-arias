// Reassembles large binary assets uploaded in chunks for file-based
// deployments (upload size limit). No-op when chunks/ is absent
// (e.g. Git deployments, where the binaries are already in the repo).
const fs = require('fs');
const path = require('path');

const manifestPath = path.join(__dirname, 'chunks', 'manifest.json');
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  for (const [target, parts] of Object.entries(manifest)) {
    const buffers = parts.map((part) => fs.readFileSync(path.join(__dirname, part)));
    const dest = path.join(__dirname, target);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.concat(buffers));
    console.log('reassembled', target, Buffer.concat(buffers).length, 'bytes');
  }
}
