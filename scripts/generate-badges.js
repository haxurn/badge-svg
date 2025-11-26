#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { makeBadge, ValidationError } from 'badge-maker';

const outDir = path.resolve(process.cwd(), 'public', 'badges');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const badges = [
  {
    filename: 'build.svg',
    options: {
      label: 'build',
      message: 'passing',
      color: 'brightgreen'
    }
  },
  {
    filename: 'coverage.svg',
    options: {
      label: 'coverage',
      message: '87%',
      color: 'yellow'
    }
  },
  {
    filename: 'custom.svg',
    options: {
      label: 'example',
      message: 'hello',
      color: '#0052CC'
    }
  }
];

for (const { filename, options } of badges) {
  try {
    const svg = makeBadge(options);
    fs.writeFileSync(path.join(outDir, filename), svg, 'utf8');
    console.log(`Wrote ${filename}`);
  } catch (err) {
    if (err instanceof ValidationError) {
      console.error('Badge validation error:', err.message);
    } else {
      console.error(err);
    }
  }
}

console.log('Badges generated to', outDir);
