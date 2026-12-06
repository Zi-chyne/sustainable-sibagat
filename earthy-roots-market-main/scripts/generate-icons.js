/**
 * Simple script to generate placeholder PWA icons
 * In production, replace these with actual app icons
 */

const fs = require('fs');
const path = require('path');

// Create a simple SVG icon
const createIconSVG = (size) => {
  return `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#16a34a"/>
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size * 0.3}" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">🌱</text>
</svg>`;
};

// Convert SVG to PNG placeholder (simplified - in production use sharp or similar)
const publicDir = path.join(__dirname, '..', 'public');

// Create icons directory if it doesn't exist
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// For now, we'll create SVG files that can be used
// In production, you should use actual PNG icons
console.log('📱 PWA Icon generation');
console.log('Note: For production, replace icon-192.png and icon-512.png with actual app icons');
console.log('Recommended: Use a tool like PWA Asset Generator or create 192x192 and 512x512 PNG icons');

// Create placeholder SVG files (browsers can use SVG as icons)
fs.writeFileSync(
  path.join(publicDir, 'icon-192.svg'),
  createIconSVG(192)
);

fs.writeFileSync(
  path.join(publicDir, 'icon-512.svg'),
  createIconSVG(512)
);

console.log('✅ Placeholder SVG icons created');
console.log('⚠️  Remember to replace with actual PNG icons for production!');

