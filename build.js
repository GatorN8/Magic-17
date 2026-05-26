const fs = require('fs');
const path = require('path');

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

const root = __dirname;
const publicDir = path.join(root, 'public');
const apiDir = path.join(root, 'api');

fs.mkdirSync(publicDir, { recursive: true });
fs.mkdirSync(apiDir, { recursive: true });

copyFile(path.join(root, 'index.html'), path.join(publicDir, 'index.html'));
copyFile(path.join(root, 'README.md'), path.join(publicDir, 'README.md'));
copyFile(path.join(root, 'supabase-setup.sql'), path.join(publicDir, 'supabase-setup.sql'));
copyFile(path.join(root, 'product-info.js'), path.join(apiDir, 'product-info.js'));

console.log('Magic HQ build complete. Created public/index.html and api/product-info.js.');
