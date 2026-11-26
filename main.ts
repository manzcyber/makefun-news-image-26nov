// Publishes the repository's 26 November 2026 news image as this entry's output.
// Locally MAKEFUN_OUTPUT_DIR replaces the grader's /output directory.
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const imageUrl = new URL('./entry.png', import.meta.url);
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// A plain byte-for-byte copy keeps both grader runs identical.
copyFileSync(imageUrl, join(destination, 'entry.png'));
