import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { STYLES } from './styles.mjs';

const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

export function loadCoverDataUri(coverPath, baseDir) {
  if (!coverPath) return '';
  if (coverPath.startsWith('data:')) return coverPath;
  const fullPath = resolve(baseDir, coverPath);
  if (!existsSync(fullPath)) return '';
  const mime = MIME[extname(fullPath).toLowerCase()] || 'image/jpeg';
  const b64 = readFileSync(fullPath).toString('base64');
  return `data:${mime};base64,${b64}`;
}

export function renderCard(options) {
  const styleKey = options.style || 'vinyl';
  const fn = STYLES[styleKey];
  if (!fn) throw new Error(`Unknown style: ${styleKey}`);
  return fn(options);
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--') && i + 1 < argv.length) {
      out[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  const configPath = resolve(args.config || process.env.GROOVE_CONFIG || 'track.json');
  const configDir = dirname(configPath);
  const config = existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : {};

  const style = args.style || process.env.GROOVE_STYLE || config.style || 'vinyl';
  const theme = args.theme || process.env.GROOVE_THEME || config.theme || 'emerald';
  const heading = args.heading ?? process.env.GROOVE_HEADING ?? config.heading ?? '';
  const headingColor = args['heading-color'] ?? process.env.GROOVE_HEADING_COLOR ?? config.headingColor ?? '';
  const output = resolve(args.output || process.env.GROOVE_OUTPUT || 'assets/groove-card.svg');
  const coverDataUri = loadCoverDataUri(args.cover || process.env.GROOVE_COVER || config.cover || '', configDir);

  const svg = renderCard({
    title: config.title || 'Midnight Echoes',
    artist: config.artist || 'Synth Horizon',
    subtitle: config.subtitle || '',
    progress: config.progress ?? 60,
    style,
    theme,
    coverDataUri,
    heading,
    headingColor,
  });

  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, svg, 'utf8');
}
