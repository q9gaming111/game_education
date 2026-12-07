import { mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, 'public', 'assets');
const HEADERS = { 'User-Agent': 'EduAppAssetFetcher/1.0 (https://localhost)' };

const TWEMOJI_ANIMALS = {
  dog: '1f436',
  cat: '1f431',
  chicken: '1f414',
  duck: '1f986',
  cow: '1f42e',
  pig: '1f437',
  horse: '1f434',
  sheep: '1f411',
  rabbit: '1f430',
  lion: '1f981',
  tiger: '1f42f',
  elephant: '1f418',
  monkey: '1f435',
  panda: '1f43c',
  bear: '1f43b',
  giraffe: '1f992',
  zebra: '1f993',
  fox: '1f98a',
  bird: '1f426',
  owl: '1f989',
  parrot: '1f99c',
  penguin: '1f427',
  fish: '1f420',
  dolphin: '1f42c',
  whale: '1f433',
  shark: '1f988',
  octopus: '1f419',
  crab: '1f980',
  turtle: '1f422',
  frog: '1f438',
  bee: '1f41d',
  butterfly: '1f98b',
  ladybug: '1f41e',
  ant: '1f41c',
  snail: '1f40c',
  caterpillar: '1f41b',
};

const TWEMOJI_OBJECTS = {
  apple: '1f34e',
  banana: '1f34c',
  blueberry: '1fad0',
  leaf: '1f340',
  orange: '1f34a',
  grape: '1f347',
  flower: '1f338',
  bear: '1f9f8',
  star: '2b50',
  train: '1f682',
};

const REAL_ANIMAL_QUERIES = {
  dog: ['Golden Retriever portrait', 'Dog portrait'],
  cat: ['Cat03.jpg', 'Domestic cat portrait'],
  chicken: ['Rooster portrait', 'Chicken'],
  duck: ['Mallard drake', 'Duck'],
  cow: ['Dairy cow', 'Cow'],
  pig: ['Sus scrofa domesticus piglet', 'Domestic pig'],
  horse: ['Equus ferus caballus portrait', 'Horse'],
  sheep: ['Ovis aries sheep', 'Sheep'],
  rabbit: ['Oryctolagus cuniculus rabbit', 'Rabbit'],
  lion: ['Lion waiting in Namibia', 'Panthera leo'],
  tiger: ['Panthera tigris portrait', 'Bengal tiger'],
  elephant: ['African Bush Elephant', 'Elephant'],
  monkey: ['Rhesus macaque', 'Monkey'],
  panda: ['Ailuropoda melanoleuca Giant Panda', 'Giant Panda'],
  bear: ['Ursus arctos brown bear', 'Brown bear'],
  giraffe: ['Giraffa camelopardalis', 'Giraffe'],
  zebra: ['Equus quagga zebra', 'Zebra'],
  fox: ['Vulpes vulpes red fox', 'Red fox'],
  bird: ['Erithacus rubecula', 'Songbird'],
  owl: ['Bubo bubo owl portrait', 'Owl'],
  parrot: ['Ara macao scarlet macaw', 'Parrot'],
  penguin: ['Aptenodytes forsteri penguin', 'Penguin'],
  fish: ['Amphiprion ocellaris clownfish', 'Clown fish'],
  dolphin: ['Tursiops truncatus dolphin', 'Bottlenose dolphin'],
  whale: ['Megaptera novaeangliae humpback whale', 'Humpback whale'],
  shark: ['Carcharodon carcharias shark', 'Shark underwater'],
  octopus: ['Octopus vulgaris', 'Octopus underwater'],
  crab: ['Cancer pagurus crab', 'Crab beach'],
  turtle: ['Chelonia mydas sea turtle', 'Sea turtle'],
  frog: ['Red eyed tree frog', 'Tree frog'],
  bee: ['Apis mellifera honey bee', 'Honey bee flower'],
  butterfly: ['Danaus plexippus monarch butterfly', 'Butterfly wings'],
  ladybug: ['Coccinella septempunctata ladybug', 'Ladybug'],
  ant: ['Formica rufa ant', 'Ant macro'],
  snail: ['Helix pomatia snail', 'Garden snail'],
  caterpillar: ['Papilio machaon caterpillar', 'Green caterpillar'],
};

const AUDIO_SEARCH_QUERIES = {
  horse: 'horse whinny',
  sheep: 'sheep bleat',
  owl: 'owl hoot',
  bee: 'bee buzz',
  dolphin: 'dolphin whistle',
  whale: 'humpback whale song',
};

const MAX_AUDIO_BYTES = 220 * 1024;

async function fileExistsNonEmpty(filePath, minBytes = 300) {
  try {
    const info = await stat(filePath);
    return info.size >= minBytes;
  } catch {
    return false;
  }
}

async function fetchBuffer(url, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers: HEADERS, signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  } finally {
    clearTimeout(timer);
  }
}

async function searchWikimediaThumb(query) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query + ' filetype:bitmap')}&gsrlimit=3&prop=imageinfo&iiprop=url|mime&iiurlwidth=330&format=json`;
  const res = await fetch(api, { headers: HEADERS });
  if (!res.ok) return null;
  const json = await res.json();
  const pages = json?.query?.pages ? Object.values(json.query.pages) : [];
  for (const p of pages) {
    const info = p?.imageinfo?.[0];
    if (info?.thumburl && (info.mime === 'image/jpeg' || info.mime === 'image/png' || info.mime === 'image/webp')) {
      return info.thumburl;
    }
  }
  return pages[0]?.imageinfo?.[0]?.thumburl ?? null;
}

async function searchWikimediaAudioMp3(query) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query + ' filetype:audio')}&gsrlimit=4&prop=videoinfo&viprop=url|derivatives|size&format=json`;
  const res = await fetch(api, { headers: HEADERS });
  if (!res.ok) return null;
  const json = await res.json();
  const pages = json?.query?.pages ? Object.values(json.query.pages) : [];
  for (const p of pages) {
    if (/^(File:)?(LL-Q|De-|Nl-|Fr-|En-|Ru-)/i.test(p.title ?? '')) continue;
    const vi = p?.videoinfo?.[0];
    if (!vi) continue;
    if (typeof vi.url === 'string' && vi.url.toLowerCase().includes('.mp3') && vi.size <= MAX_AUDIO_BYTES) {
      return vi.url;
    }
    const mp3 = (vi.derivatives ?? []).find((d) => d.transcodekey === 'mp3');
    if (mp3?.src) return mp3.src;
  }
  return null;
}

function encodeWav16kMono(samples, sampleRate = 16000) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  return buffer;
}

function synthesizeAnimalWav(id) {
  const sr = 16000;
  const dur = ['lion', 'tiger', 'bear', 'whale'].includes(id) ? 1.3 : 1.0;
  const n = Math.floor(sr * dur);
  const out = new Float32Array(n);
  let p1 = 0;
  let p2 = 0;
  let noiseLP = 0;

  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const u = t / dur;
    const raw = Math.random() * 2 - 1;
    noiseLP = noiseLP * 0.85 + raw * 0.15;
    let s = 0;

    if (id === 'lion' || id === 'tiger' || id === 'bear') {
      const env = Math.sin(Math.PI * Math.min(1, u * 1.15)) * Math.exp(-u * 1.0);
      const base = id === 'bear' ? 105 : id === 'tiger' ? 145 : 128;
      const f = base - 40 * u + 16 * Math.sin(2 * Math.PI * 20 * t);
      p1 += (2 * Math.PI * f) / sr;
      p2 += (2 * Math.PI * f * 1.97) / sr;
      s = (Math.tanh(2.4 * (Math.sin(p1) * 0.7 + Math.sin(p2) * 0.4)) * 0.65 + noiseLP * 0.5) * env * 0.85;
    } else if (id === 'bee' || id === 'ladybug') {
      const env = Math.sin(Math.PI * u);
      const f = (id === 'bee' ? 215 : 275) + 18 * Math.sin(2 * Math.PI * 11 * t);
      p1 += (2 * Math.PI * f) / sr;
      p2 += (2 * Math.PI * f * 2.02) / sr;
      s = (Math.tanh(Math.sin(p1) * 2.8) * 0.45 + Math.sin(p2) * 0.25) * env * 0.65;
    } else if (id === 'owl') {
      const b1 = t < 0.32 ? Math.sin(Math.PI * (t / 0.32)) : 0;
      const b2 = t > 0.45 && t < 0.92 ? Math.sin(Math.PI * ((t - 0.45) / 0.47)) : 0;
      const f = 390 - 45 * (t > 0.45 ? (t - 0.45) / 0.47 : 0);
      p1 += (2 * Math.PI * f) / sr;
      s = Math.sin(p1) * (b1 * 0.65 + b2 * 0.85) * 0.75;
    } else if (id === 'horse' || id === 'zebra' || id === 'sheep' || id === 'giraffe') {
      const env = Math.sin(Math.PI * u);
      const vib = 35 * Math.sin(2 * Math.PI * 14 * t);
      const f = (id === 'sheep' ? 290 : id === 'giraffe' ? 200 : 480 - 170 * u) + vib;
      p1 += (2 * Math.PI * f) / sr;
      p2 += (2 * Math.PI * f * 2) / sr;
      s = Math.tanh((Math.sin(p1) + 0.45 * Math.sin(p2)) * 1.8) * env * 0.6;
    } else if (id === 'dolphin' || id === 'parrot' || id === 'penguin' || id === 'fox') {
      const pulse = (t % 0.24) / 0.24;
      const env = pulse < 0.75 ? Math.sin(Math.PI * (pulse / 0.75)) : 0;
      const base = id === 'dolphin' ? 1600 : id === 'parrot' ? 1100 : id === 'penguin' ? 1350 : 760;
      const f = base + 550 * Math.sin(Math.PI * pulse);
      p1 += (2 * Math.PI * f) / sr;
      s = Math.sin(p1) * env * 0.62;
    } else if (id === 'whale' || id === 'shark' || id === 'octopus' || id === 'turtle' || id === 'fish') {
      const env = Math.sin(Math.PI * u);
      const f = id === 'whale' ? 190 + 130 * Math.sin(Math.PI * u * 1.4) : 320 + 260 * Math.sin(2 * Math.PI * 7 * t);
      p1 += (2 * Math.PI * f) / sr;
      s = (Math.sin(p1) * 0.55 + noiseLP * (id === 'shark' ? 0.45 : 0.2)) * env * 0.72;
    } else if (id === 'crab' || id === 'ant' || id === 'caterpillar' || id === 'panda') {
      const step = (t % 0.16) / 0.16;
      const env = step < 0.35 ? Math.exp(-step * 14) : 0;
      const f = id === 'crab' ? 880 : id === 'ant' ? 660 : 420;
      p1 += (2 * Math.PI * f) / sr;
      s = (Math.sin(p1) * 0.6 + raw * 0.25) * env * 0.75;
    } else {
      // butterfly, rabbit, snail — gentle playful rising chime/hop
      const step = (t % 0.25) / 0.25;
      const env = Math.sin(Math.PI * step);
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const f = notes[Math.floor(t / 0.25) % notes.length];
      p1 += (2 * Math.PI * f) / sr;
      s = Math.sin(p1) * env * 0.52;
    }
    out[i] = s;
  }
  return encodeWav16kMono(out, sr);
}

async function runPool(tasks, concurrency = 6) {
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const cur = idx++;
      await tasks[cur]();
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
}

async function main() {
  const dirs = [
    path.join(ASSETS_DIR, 'animals', 'cartoon'),
    path.join(ASSETS_DIR, 'animals', 'real'),
    path.join(ASSETS_DIR, 'objects'),
    path.join(ASSETS_DIR, 'audio', 'animals'),
  ];
  for (const d of dirs) await mkdir(d, { recursive: true });

  console.log('1) Ensuring 36 Cartoon Animal SVGs + 10 Object SVGs...');
  const svgTasks = [
    ...Object.entries(TWEMOJI_ANIMALS).map(([id, code]) => async () => {
      const target = path.join(ASSETS_DIR, 'animals', 'cartoon', `${id}.svg`);
      if (await fileExistsNonEmpty(target, 150)) return;
      const buf = await fetchBuffer(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${code}.svg`);
      await writeFile(target, buf);
      console.log(`   + cartoon/${id}.svg (${(buf.length / 1024).toFixed(1)} KB)`);
    }),
    ...Object.entries(TWEMOJI_OBJECTS).map(([id, code]) => async () => {
      const target = path.join(ASSETS_DIR, 'objects', `${id}.svg`);
      if (await fileExistsNonEmpty(target, 150)) return;
      const buf = await fetchBuffer(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${code}.svg`);
      await writeFile(target, buf);
      console.log(`   + objects/${id}.svg (${(buf.length / 1024).toFixed(1)} KB)`);
    }),
  ];
  await runPool(svgTasks, 8);

  console.log('2) Ensuring 36 Real Animal Photos (330px Wikimedia Commons)...');
  const photoTasks = Object.entries(REAL_ANIMAL_QUERIES).map(([id, queries]) => async () => {
    const target = path.join(ASSETS_DIR, 'animals', 'real', `${id}.jpg`);
    if (await fileExistsNonEmpty(target, 800)) return;
    for (const q of queries) {
      try {
        const thumbUrl = await searchWikimediaThumb(q);
        if (!thumbUrl) continue;
        const buf = await fetchBuffer(thumbUrl);
        if (buf.length > 800) {
          await writeFile(target, buf);
          console.log(`   + real/${id}.jpg (${(buf.length / 1024).toFixed(1)} KB)`);
          return;
        }
      } catch {
        // try next query
      }
    }
    console.warn(`   WARN: real/${id}.jpg unavailable (will fallback to cartoon SVG).`);
  });
  await runPool(photoTasks, 5);

  console.log('3) Ensuring 36 Animal Sound Files...');
  const audioManifest = {};
  const audioTasks = Object.keys(TWEMOJI_ANIMALS).map((id) => async () => {
    const mp3Path = path.join(ASSETS_DIR, 'audio', 'animals', `${id}.mp3`);
    const wavPath = path.join(ASSETS_DIR, 'audio', 'animals', `${id}.wav`);

    if (await fileExistsNonEmpty(mp3Path, 800)) {
      audioManifest[id] = `/assets/audio/animals/${id}.mp3`;
      return;
    }
    if (await fileExistsNonEmpty(wavPath, 800)) {
      audioManifest[id] = `/assets/audio/animals/${id}.wav`;
      return;
    }

    const query = AUDIO_SEARCH_QUERIES[id];
    if (query) {
      try {
        const mp3Url = await searchWikimediaAudioMp3(query);
        if (mp3Url) {
          const buf = await fetchBuffer(mp3Url, 12000);
          if (buf.length > 1000 && buf.length <= MAX_AUDIO_BYTES) {
            await writeFile(mp3Path, buf);
            audioManifest[id] = `/assets/audio/animals/${id}.mp3`;
            console.log(`   + audio/animals/${id}.mp3 (${(buf.length / 1024).toFixed(1)} KB) [Wikimedia]`);
            return;
          }
        }
      } catch {
        // fall through to synthesized WAV
      }
    }

    const wav = synthesizeAnimalWav(id);
    await writeFile(wavPath, wav);
    audioManifest[id] = `/assets/audio/animals/${id}.wav`;
    console.log(`   + audio/animals/${id}.wav (${(wav.length / 1024).toFixed(1)} KB) [Synthesized]`);
  });
  await runPool(audioTasks, 6);

  await writeFile(
    path.join(ASSETS_DIR, 'audio', 'animals', 'manifest.json'),
    JSON.stringify(audioManifest, null, 2) + '\n',
  );

  console.log(`Done! ${Object.keys(audioManifest).length}/36 animals ready.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
