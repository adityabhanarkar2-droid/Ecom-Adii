const { readFileSync } = require('node:fs');

const html = readFileSync('index.html', 'utf8');
const requiredSnippets = [
  '<style>',
  '<script>',
  'class="house-3d"',
  'id="property-stack"',
  'Skyline Realty',
];

for (const snippet of requiredSnippets) {
  if (!html.includes(snippet)) {
    throw new Error(`Build check failed: index.html is missing ${snippet}`);
  }
}

console.log('Build check passed: single-file real estate page is present.');
