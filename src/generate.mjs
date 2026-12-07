import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderCard } from './render.mjs';
import { STYLES } from './styles.mjs';
import { THEMES } from './themes.mjs';

const ROOT = process.cwd();
const OUTPUT_DIR = join(ROOT, 'assets');
const config = JSON.parse(readFileSync(join(ROOT, 'track.json'), 'utf8'));

mkdirSync(OUTPUT_DIR, { recursive: true });

for (const style of Object.keys(STYLES)) {
  for (const theme of Object.keys(THEMES)) {
    const svg = renderCard({
      title: config.title,
      artist: config.artist,
      subtitle: config.subtitle,
      progress: config.progress,
      style,
      theme,
      coverDataUri: '',
    });
    writeFileSync(join(OUTPUT_DIR, `${style}-${theme}.svg`), svg, 'utf8');
  }
}
