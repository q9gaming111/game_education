import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const scriptPath = path.join(process.cwd(), 'scripts', 'generate_voices.py');
const candidates = ['/tmp/edu_tts_venv/bin/python', 'python3', 'python'];
const bin = candidates.find((c) => (c.startsWith('/') ? existsSync(c) : true)) ?? 'python3';

const result = spawnSync(bin, [scriptPath], { stdio: 'inherit' });
process.exit(result.status ?? 1);
