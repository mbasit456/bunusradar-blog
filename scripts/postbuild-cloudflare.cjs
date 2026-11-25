const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const outDir = path.join(ROOT, 'out');
const vercelStaticDir = path.join(ROOT, '.vercel', 'output', 'static');

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

if (fs.existsSync(outDir)) {
  console.log('📦 Syncing static export to .vercel/output/static for Cloudflare Pages compatibility...');
  copyRecursive(outDir, vercelStaticDir);
  console.log('✅ Synchronized static files to .vercel/output/static');
}
