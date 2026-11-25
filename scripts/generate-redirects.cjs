const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '..', 'next.config.mjs');
const content = fs.readFileSync(configPath, 'utf8');

const regex = /source:\s*'([^']+)',\s*destination:\s*'([^']+)'/g;
let match;
const lines = [];

while ((match = regex.exec(content)) !== null) {
  const source = match[1];
  const destination = match[2];
  lines.push(`${source} ${destination} 301`);
}

const redirectsPath = path.join(__dirname, '..', 'public', '_redirects');
fs.writeFileSync(redirectsPath, lines.join('\n') + '\n', 'utf8');
console.log(`Generated ${lines.length} redirects in public/_redirects`);
