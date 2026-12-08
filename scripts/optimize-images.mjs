// Generates web-optimised WebP images in public/ from the untouched originals in assets-src/.
// Run with: npm run images   (originals are never modified or deployed)
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = (p) => path.join(root, 'assets-src', p);
const out = (p) => path.join(root, 'public', 'assets', 'images', p);

const jobs = [
  // [original, output, width]
  ['projects/thumbnail-HR.jpg', 'projects/hr-dashboard.webp', 1100],
  ['projects/thumbnail-sales.jpg', 'projects/sales-dashboard.webp', 1100],
  ['projects/thumbnail-datawarehouse.jpg', 'projects/data-warehouse.webp', 1100],
  ['projects/Excel Coffee Dashboard.PNG', 'projects/coffee-dashboard.webp', 1100],
  ['projects/data-analytics.jpeg', 'projects/sql-analytics.webp', 1100],
  ['projects/BikeStore SQL Analytics Workspace.png', 'projects/bikestore-inventory.webp', 1100],
  ['projects/Cinematic Data Analytics Workspace.png', 'projects/advertising-analysis.webp', 1100],
  ['projects/Car Insurance Prediction Workspace.png', 'projects/car-insurance-claim.webp', 1100],
  ['projects/Image Compression with K-Means Clustering.png', 'projects/kmeans-compression.webp', 1100],
  ['about.jpg', 'portrait.webp', 1000],
];

await mkdir(out('projects'), { recursive: true });
for (const [from, to, width] of jobs) {
  const info = await sharp(src(from))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(out(to));
  console.log(`${to.padEnd(40)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
