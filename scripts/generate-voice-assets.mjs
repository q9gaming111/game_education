import { spawnSync } from 'node:child_process';
import path from 'node:path';

const scriptPath = path.join(process.cwd(), 'scripts', 'generate_voices.py');
const result = spawnSync('python', [scriptPath], { stdio: 'inherit' });
process.exit(result.status ?? 1);
