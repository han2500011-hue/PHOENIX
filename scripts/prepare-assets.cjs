const sharp = require('sharp');
const path = require('node:path');
const fs = require('node:fs/promises');

async function main() {
  const root = path.resolve(__dirname, '..');
  const source = path.join(root, 'assets', 'phoenix.svg');
  const svg = await fs.readFile(source);
  const icon = await sharp(svg).resize(1024, 1024).png().toBuffer();
  await fs.writeFile(path.join(root, 'assets', 'icon-only.png'), icon);
  const splashSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732"><rect width="100%" height="100%" fill="#101115"/><image href="data:image/svg+xml;base64,${svg.toString('base64')}" x="866" y="866" width="1000" height="1000"/></svg>`);
  await sharp(splashSvg).png().toFile(path.join(root, 'assets', 'splash.png'));
}
main().catch(error => { console.error(error); process.exit(1); });
