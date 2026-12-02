import fs from 'node:fs';
import path from 'node:path';

/**
 * Showcase and hero photos are used at native resolution only.
 * Width-suffixed copies (320–960) were upscaled in the layout and looked soft.
 */
const root = process.cwd();
const dirs = ['public/images/showcase', 'public/images/hero'];

for (const relativeDir of dirs) {
  const dir = path.join(root, relativeDir);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    if (!/-\d+\.webp$/i.test(file)) continue;
    fs.unlinkSync(path.join(dir, file));
    console.log(`Removed ${path.join(relativeDir, file)}`);
  }
}

console.log('Image optimization complete (masters only).');
