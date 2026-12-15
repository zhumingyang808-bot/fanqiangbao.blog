import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let playwright;
try {
  playwright = require('playwright');
} catch {
  console.log('Playwright not installed locally; skipping headless browser script.');
  process.exit(0);
}
console.log('Playwright loaded:', Boolean(playwright));
