import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, 'public', 'assets');
const SOUTHERN_MP3_HEADER = 'fff364c4';

async function assertNonEmptyFiles(dir, expectedCount, ext) {
  const entries = (await readdir(dir)).filter((f) => f.endsWith(ext));
  if (entries.length < expectedCount) {
    throw new Error(`${dir}: expected >= ${expectedCount} ${ext} files, found ${entries.length}`);
  }
  for (const name of entries) {
    const info = await stat(path.join(dir, name));
    if (info.size < 150) {
      throw new Error(`${dir}/${name}: file unexpectedly small (${info.size} B)`);
    }
  }
  return entries;
}

async function main() {
  const cartoons = await assertNonEmptyFiles(path.join(ASSETS, 'animals', 'cartoon'), 100, '.svg');
  const reals = await assertNonEmptyFiles(path.join(ASSETS, 'animals', 'real'), 100, '.jpg');
  const shapes = await assertNonEmptyFiles(path.join(ASSETS, 'shapes'), 8, '.svg');

  const animalManifest = JSON.parse(
    await readFile(path.join(ASSETS, 'audio', 'animals', 'manifest.json'), 'utf8'),
  );
  const animalIds = Object.keys(animalManifest);
  if (animalIds.length < 100) {
    throw new Error(`Expected >= 100 animal sound entries in manifest.json, got ${animalIds.length}`);
  }
  for (const id of animalIds) {
    const rel = animalManifest[id].replace(/^\//, '');
    const info = await stat(path.join(ROOT, 'public', rel));
    if (info.size < 1000) {
      throw new Error(`Animal audio ${rel} is too small (${info.size} B)`);
    }
  }

  const voiceManifest = JSON.parse(
    await readFile(path.join(ASSETS, 'audio', 'voice', 'manifest.json'), 'utf8'),
  );
  const expectedVoiceCount = Array.isArray(voiceManifest.keys) ? Math.max(470, voiceManifest.keys.length) : 470;

  const viVoices = await assertNonEmptyFiles(path.join(ASSETS, 'audio', 'voice', 'vi'), expectedVoiceCount, '.mp3');
  const enVoices = await assertNonEmptyFiles(path.join(ASSETS, 'audio', 'voice', 'en'), expectedVoiceCount, '.mp3');

  const nonSouthern = [];
  for (const name of viVoices) {
    const buf = await readFile(path.join(ASSETS, 'audio', 'voice', 'vi', name));
    if (buf.subarray(0, 4).toString('hex') !== SOUTHERN_MP3_HEADER) {
      nonSouthern.push(name);
    }
  }
  if (nonSouthern.length > 0) {
    throw new Error(`Non-Southern VI voice files detected: ${nonSouthern.slice(0, 5).join(', ')}`);
  }

  console.log(
    `Asset audit PASS: ${cartoons.length} cartoon SVGs, ${reals.length} real photos, ${shapes.length} shape SVGs, ` +
      `${animalIds.length} animal sounds, ${viVoices.length} Southern VI MP3s (100% fff364c4), ${enVoices.length} EN MP3s.`,
  );
}

main().catch((err) => {
  console.error('Asset audit FAILED:', err.message);
  process.exit(1);
});
