// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const line = 'My resolution was to stop eating after 10 PM. I broke it at 10:02 PM with a fistful of shredded cheese, standing in the fridge light like a raccoon.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');
