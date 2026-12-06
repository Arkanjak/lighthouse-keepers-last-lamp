// The Lighthouse Keeper's Last Lamp — hand-in program.
// Copies game/ and screenshots/ from this repository to the output directory
// and writes dossier.json with the kit library, byte for byte as the scorer does.
// The copy is plain and deterministic: two runs write identical bytes.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.cwd(), process.env.MAKEFUN_OUTPUT_DIR)
  : '/output';

// Preflight: fail loudly here rather than hand the scorer a broken entry.
if (!existsSync(join(repoDir, 'game', 'index.html'))) {
  console.error('main.ts: game/index.html is missing beside main.ts');
  process.exit(1);
}
const shotCount = readdirSync(join(repoDir, 'screenshots')).filter((n) => !n.startsWith('.')).length;
if (shotCount < 3 || shotCount > 4) {
  console.error(`main.ts: screenshots/ holds ${shotCount} images, want 3 or 4`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(repoDir, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
