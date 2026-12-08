import { mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { CUSTOM_ANIMAL_SVGS, SHAPE_SVGS } from './custom-svgs.mjs';

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, 'public', 'assets');
const HEADERS = { 'User-Agent': 'EduAppAssetFetcher/2.0 (https://localhost)' };

const TWEMOJI_ANIMALS = {
  // Farm (20)
  dog: '1f436',
  cat: '1f431',
  chicken: '1f414',
  duck: '1f986',
  cow: '1f42e',
  pig: '1f437',
  horse: '1f434',
  sheep: '1f411',
  rabbit: '1f430',
  goat: '1f410',
  rooster: '1f413',
  chick: '1f425',
  turkey: '1f983',
  goose: '1fabf',
  donkey: '1facf',
  buffalo: '1f403',
  camel: '1f42a',
  llama: '1f999',
  hamster: '1f439',
  mouse: '1f42d',
  // Wild (31 Twemoji + 3 custom = 34)
  lion: '1f981',
  tiger: '1f42f',
  elephant: '1f418',
  monkey: '1f435',
  panda: '1f43c',
  bear: '1f43b',
  giraffe: '1f992',
  zebra: '1f993',
  fox: '1f98a',
  wolf: '1f43a',
  leopard: '1f406',
  gorilla: '1f98d',
  orangutan: '1f9a7',
  koala: '1f428',
  polar_bear: '1f43b-200d-2744-fe0f',
  kangaroo: '1f998',
  sloth: '1f9a5',
  otter: '1f9a6',
  beaver: '1f9ab',
  raccoon: '1f99d',
  skunk: '1f9a8',
  badger: '1f9a1',
  squirrel: '1f43f',
  hedgehog: '1f994',
  deer: '1f98c',
  moose: '1face',
  rhino: '1f98f',
  hippo: '1f99b',
  boar: '1f417',
  crocodile: '1f40a',
  snake: '1f40d',
  // Sky (11 Twemoji + 3 custom = 14)
  bird: '1f426',
  owl: '1f989',
  parrot: '1f99c',
  penguin: '1f427',
  eagle: '1f985',
  swan: '1f9a2',
  flamingo: '1f9a9',
  peacock: '1f99a',
  dove: '1f54a',
  crow: '1f426-200d-2b1b',
  bat: '1f987',
  // Water (15 Twemoji + 4 custom = 19)
  fish: '1f420',
  dolphin: '1f42c',
  whale: '1f433',
  shark: '1f988',
  octopus: '1f419',
  crab: '1f980',
  turtle: '1f422',
  frog: '1f438',
  blowfish: '1f421',
  squid: '1f991',
  shrimp: '1f990',
  lobster: '1f99e',
  seal: '1f9ad',
  jellyfish: '1fabc',
  oyster: '1f9aa',
  // Insect (11 Twemoji + 2 custom = 13)
  bee: '1f41d',
  butterfly: '1f98b',
  ladybug: '1f41e',
  ant: '1f41c',
  snail: '1f40c',
  caterpillar: '1f41b',
  cricket: '1f997',
  beetle: '1fab2',
  spider: '1f577',
  scorpion: '1f982',
  worm: '1fab1',
};

const ALL_ANIMAL_IDS = [...Object.keys(TWEMOJI_ANIMALS), ...Object.keys(CUSTOM_ANIMAL_SVGS)];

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
  // Farm (20)
  dog: ['Golden Retriever portrait', 'Dog portrait'],
  cat: ['Cat03.jpg', 'Domestic cat portrait'],
  chicken: ['Rooster portrait', 'Chicken'],
  duck: ['Mallard drake', 'Duck'],
  cow: ['Dairy cow', 'Cow'],
  pig: ['Sus scrofa domesticus piglet', 'Domestic pig'],
  horse: ['Equus ferus caballus portrait', 'Horse'],
  sheep: ['Ovis aries sheep', 'Sheep'],
  rabbit: ['Oryctolagus cuniculus rabbit', 'Rabbit'],
  goat: ['Capra hircus goat', 'Domestic goat portrait', 'Goat'],
  rooster: ['Gallus gallus domesticus rooster', 'Rooster farm', 'Cockerel'],
  chick: ['Baby chick yellow', 'Chicken chick', 'Gallus gallus chick'],
  turkey: ['Meleagris gallopavo turkey', 'Wild turkey', 'Turkey bird'],
  goose: ['Anser anser goose', 'Domestic goose', 'White goose'],
  donkey: ['Equus africanus asinus donkey', 'Donkey portrait', 'Donkey'],
  buffalo: ['Bubalus bubalis water buffalo', 'Water buffalo', 'Asian buffalo'],
  camel: ['Camelus dromedarius camel', 'Dromedary camel', 'Camel desert'],
  llama: ['Lama glama llama', 'Alpaca llama portrait', 'Llama'],
  hamster: ['Mesocricetus auratus hamster', 'Golden hamster', 'Hamster'],
  mouse: ['Mus musculus house mouse', 'Wood mouse', 'Mouse rodent'],
  // Wild (34)
  lion: ['Lion waiting in Namibia', 'Panthera leo'],
  tiger: ['Panthera tigris portrait', 'Bengal tiger'],
  elephant: ['African Bush Elephant', 'Elephant'],
  monkey: ['Rhesus macaque', 'Monkey'],
  panda: ['Ailuropoda melanoleuca Giant Panda', 'Giant Panda'],
  bear: ['Ursus arctos brown bear', 'Brown bear'],
  giraffe: ['Giraffa camelopardalis', 'Giraffe'],
  zebra: ['Equus quagga zebra', 'Zebra'],
  fox: ['Vulpes vulpes red fox', 'Red fox'],
  wolf: ['Canis lupus grey wolf', 'Gray wolf portrait', 'Wolf'],
  leopard: ['Panthera pardus leopard', 'African leopard', 'Leopard'],
  cheetah: ['Acinonyx jubatus cheetah', 'Cheetah portrait', 'Cheetah'],
  gorilla: ['Gorilla beringei gorilla', 'Silverback gorilla', 'Gorilla'],
  orangutan: ['Pongo pygmaeus orangutan', 'Bornean orangutan', 'Orangutan'],
  koala: ['Phascolarctos cinereus koala', 'Koala climbing tree', 'Koala'],
  polar_bear: ['Ursus maritimus polar bear', 'Polar bear snow', 'Polar bear'],
  red_panda: ['Ailurus fulgens red panda', 'Red panda portrait', 'Red panda'],
  kangaroo: ['Macropus rufus kangaroo', 'Red kangaroo', 'Kangaroo'],
  sloth: ['Bradypus tridactylus sloth', 'Three-toed sloth', 'Sloth tree'],
  otter: ['Lutra lutra river otter', 'Sea otter', 'Otter'],
  beaver: ['Castor canadensis beaver', 'Eurasian beaver', 'Beaver'],
  raccoon: ['Procyon lotor raccoon', 'Raccoon portrait', 'Raccoon'],
  skunk: ['Mephitis mephitis striped skunk', 'Striped skunk', 'Skunk'],
  badger: ['Meles meles European badger', 'European badger', 'Badger'],
  squirrel: ['Sciurus vulgaris red squirrel', 'Eastern gray squirrel', 'Squirrel'],
  hedgehog: ['Erinaceus europaeus hedgehog', 'European hedgehog', 'Hedgehog'],
  deer: ['Cervus elaphus red deer', 'White-tailed deer', 'Deer forest'],
  moose: ['Alces alces moose', 'Bull moose', 'Moose'],
  rhino: ['Ceratotherium simum rhinoceros', 'White rhinoceros', 'Rhinoceros'],
  hippo: ['Hippopotamus amphibius', 'Hippopotamus water', 'Hippo'],
  boar: ['Sus scrofa wild boar', 'Wild boar forest', 'Wild boar'],
  crocodile: ['Crocodylus niloticus crocodile', 'Nile crocodile', 'Crocodile'],
  snake: ['Morelia viridis green tree python', 'Grass snake', 'Green snake'],
  chameleon: ['Chamaeleo calyptratus chameleon', 'Veiled chameleon', 'Chameleon'],
  // Sky (14)
  bird: ['Erithacus rubecula', 'Songbird'],
  owl: ['Bubo bubo owl portrait', 'Owl'],
  parrot: ['Ara macao scarlet macaw', 'Parrot'],
  penguin: ['Aptenodytes forsteri penguin', 'Penguin'],
  eagle: ['Haliaeetus leucocephalus bald eagle', 'Golden eagle', 'Eagle bird'],
  swan: ['Cygnus olor mute swan', 'White swan water', 'Swan'],
  flamingo: ['Phoenicopterus roseus flamingo', 'Greater flamingo', 'Flamingo'],
  peacock: ['Pavo cristatus Indian peafowl', 'Peacock feathers', 'Peacock'],
  dove: ['Columba livia white dove', 'Mourning dove', 'White dove bird'],
  crow: ['Corvus corone carrion crow', 'American crow', 'Crow bird'],
  bat: ['Pteropus flying fox bat', 'Fruit bat hanging', 'Bat mammal'],
  toucan: ['Ramphastos toco toucan', 'Toco toucan', 'Toucan bird'],
  ostrich: ['Struthio camelus ostrich', 'Common ostrich', 'Ostrich'],
  woodpecker: ['Dendrocopos major woodpecker', 'Great spotted woodpecker', 'Woodpecker'],
  // Water (19)
  fish: ['Amphiprion ocellaris clownfish', 'Clown fish'],
  dolphin: ['Tursiops truncatus dolphin', 'Bottlenose dolphin'],
  whale: ['Megaptera novaeangliae humpback whale', 'Humpback whale'],
  shark: ['Carcharodon carcharias shark', 'Shark underwater'],
  octopus: ['Octopus vulgaris', 'Octopus underwater'],
  crab: ['Cancer pagurus crab', 'Crab beach'],
  turtle: ['Chelonia mydas sea turtle', 'Sea turtle'],
  frog: ['Red eyed tree frog', 'Tree frog'],
  blowfish: ['Diodon holocanthus pufferfish', 'Puffer fish underwater', 'Blowfish'],
  squid: ['Loligo vulgaris squid', 'Reef squid underwater', 'Squid'],
  shrimp: ['Lysmata amboinensis cleaner shrimp', 'Shrimp underwater', 'Prawn shrimp'],
  lobster: ['Homarus americanus lobster', 'American lobster', 'Lobster'],
  seal: ['Phoca vitulina harbor seal', 'Harbor seal', 'Seal marine'],
  jellyfish: ['Aurelia aurita moon jellyfish', 'Jellyfish underwater', 'Jellyfish'],
  oyster: ['Crassostrea gigas oyster', 'Pearl oyster shell', 'Oyster'],
  seahorse: ['Hippocampus kuda seahorse', 'Seahorse underwater', 'Seahorse'],
  starfish: ['Asterias rubens starfish', 'Sea star underwater', 'Starfish'],
  stingray: ['Dasyatis pastinaca stingray', 'Southern stingray', 'Manta ray'],
  walrus: ['Odobenus rosmarus walrus', 'Pacific walrus', 'Walrus'],
  // Insect (13)
  bee: ['Apis mellifera honey bee', 'Honey bee flower'],
  butterfly: ['Danaus plexippus monarch butterfly', 'Butterfly wings'],
  ladybug: ['Coccinella septempunctata ladybug', 'Ladybug'],
  ant: ['Formica rufa ant', 'Ant macro'],
  snail: ['Helix pomatia snail', 'Garden snail'],
  caterpillar: ['Papilio machaon caterpillar', 'Green caterpillar'],
  cricket: ['Gryllus campestris field cricket', 'Cricket insect', 'Field cricket'],
  beetle: ['Lucanus cervus stag beetle', 'Rhinoceros beetle', 'Beetle insect'],
  spider: ['Araneus diadematus garden spider', 'Garden spider web', 'Spider macro'],
  scorpion: ['Pandinus imperator emperor scorpion', 'Scorpion desert', 'Scorpion'],
  worm: ['Lumbricus terrestris earthworm', 'Earthworm soil', 'Earthworm'],
  dragonfly: ['Anax imperator dragonfly', 'Blue dragonfly', 'Dragonfly macro'],
  firefly: ['Photinus pyralis firefly', 'Lampyris noctiluca firefly', 'Firefly beetle'],
};

const AUDIO_SEARCH_QUERIES = {
  horse: 'horse whinny',
  sheep: 'sheep bleat',
  owl: 'owl hoot',
  bee: 'bee buzz',
  dolphin: 'dolphin whistle',
  whale: 'humpback whale song',
  goat: 'goat bleat',
  rooster: 'rooster crow',
  donkey: 'donkey bray',
  wolf: 'wolf howl',
  eagle: 'bald eagle call',
  crow: 'crow caw',
  cricket: 'cricket chirp',
  seal: 'seal bark',
};

const MAX_AUDIO_BYTES = 220 * 1024;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fileExistsNonEmpty(filePath, minBytes = 300) {
  try {
    const info = await stat(filePath);
    return info.size >= minBytes;
  } catch {
    return false;
  }
}

async function fetchBuffer(url, timeoutMs = 15000, retries = 3) {
  for (let attempt = 0; attempt < retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { headers: HEADERS, signal: controller.signal });
      if (res.status === 429 || res.status >= 500) {
        clearTimeout(timer);
        await sleep(1200 * (attempt + 1));
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      clearTimeout(timer);
      if (attempt === retries - 1) throw err;
      await sleep(800 * (attempt + 1));
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error('Failed to fetch buffer');
}

async function searchWikimediaThumb(query) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query + ' filetype:bitmap')}&gsrlimit=5&prop=imageinfo&iiprop=url|mime&iiurlwidth=330&format=json`;
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(api, { headers: HEADERS });
    if (res.status === 429 || res.status >= 500) {
      await sleep(1500 * (attempt + 1));
      continue;
    }
    if (!res.ok) return null;
    const json = await res.json();
    const pages = json?.query?.pages ? Object.values(json.query.pages) : [];
    for (const p of pages) {
      const title = (p.title ?? '').toLowerCase();
      if (title.includes('map') || title.includes('range') || title.includes('distribution') || title.includes('skeleton') || title.includes('skull') || title.includes('stamp')) {
        continue;
      }
      const info = p?.imageinfo?.[0];
      if (info?.thumburl && (info.mime === 'image/jpeg' || info.mime === 'image/png' || info.mime === 'image/webp')) {
        return info.thumburl;
      }
    }
    return pages[0]?.imageinfo?.[0]?.thumburl ?? null;
  }
  return null;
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
  const roars = new Set(['lion', 'tiger', 'bear', 'polar_bear', 'leopard', 'cheetah', 'gorilla', 'hippo', 'rhino', 'crocodile', 'boar', 'buffalo', 'walrus', 'moose']);
  const buzzers = new Set(['bee', 'ladybug', 'beetle', 'dragonfly', 'cricket']);
  const howls = new Set(['wolf', 'whale', 'owl', 'dove', 'swan']);
  const hooves = new Set(['horse', 'zebra', 'sheep', 'goat', 'donkey', 'camel', 'llama', 'giraffe', 'deer']);
  const chirpers = new Set(['dolphin', 'parrot', 'penguin', 'fox', 'chick', 'rooster', 'turkey', 'goose', 'eagle', 'flamingo', 'peacock', 'crow', 'toucan', 'ostrich', 'bat', 'otter', 'seal', 'hamster', 'mouse', 'squirrel', 'raccoon', 'red_panda']);
  const waterSplash = new Set(['shark', 'octopus', 'turtle', 'fish', 'blowfish', 'squid', 'jellyfish', 'stingray', 'seahorse', 'starfish', 'oyster']);
  const clickers = new Set(['crab', 'lobster', 'shrimp', 'ant', 'caterpillar', 'panda', 'woodpecker', 'beaver', 'spider', 'scorpion']);
  const hissers = new Set(['snake', 'skunk', 'chameleon', 'badger', 'hedgehog']);

  const dur = roars.has(id) || howls.has(id) ? 1.25 : 0.95;
  const n = Math.floor(sr * dur);
  const out = new Float32Array(n);
  let p1 = 0;
  let p2 = 0;
  let noiseLP = 0;
  // Deterministic slight pitch offset per id so every species has its own timbre
  let hash = 0;
  for (let c = 0; c < id.length; c++) hash = (hash * 31 + id.charCodeAt(c)) % 97;
  const pitchMul = 0.88 + (hash / 97) * 0.28;

  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const u = t / dur;
    const raw = Math.random() * 2 - 1;
    noiseLP = noiseLP * 0.85 + raw * 0.15;
    let s = 0;

    if (roars.has(id)) {
      const env = Math.sin(Math.PI * Math.min(1, u * 1.15)) * Math.exp(-u * 0.95);
      const base = 125 * pitchMul;
      const f = base - 38 * u + 16 * Math.sin(2 * Math.PI * 20 * t);
      p1 += (2 * Math.PI * f) / sr;
      p2 += (2 * Math.PI * f * 1.97) / sr;
      s = (Math.tanh(2.4 * (Math.sin(p1) * 0.7 + Math.sin(p2) * 0.4)) * 0.65 + noiseLP * 0.48) * env * 0.85;
    } else if (buzzers.has(id)) {
      const env = id === 'cricket' ? (Math.sin(2 * Math.PI * 6 * t) > 0 ? 1 : 0.08) * Math.sin(Math.PI * u) : Math.sin(Math.PI * u);
      const f = (id === 'cricket' ? 2400 : 230 * pitchMul) + 18 * Math.sin(2 * Math.PI * 13 * t);
      p1 += (2 * Math.PI * f) / sr;
      p2 += (2 * Math.PI * f * 2.02) / sr;
      s = (Math.tanh(Math.sin(p1) * 2.6) * 0.45 + Math.sin(p2) * 0.22) * env * 0.62;
    } else if (howls.has(id)) {
      const b1 = t < 0.35 ? Math.sin(Math.PI * (t / 0.35)) : 0;
      const b2 = t > 0.44 ? Math.sin(Math.PI * ((t - 0.44) / Math.max(0.1, dur - 0.44))) : 0;
      const f = (id === 'wolf' ? 360 + 180 * Math.sin(Math.PI * u) : 340 * pitchMul) - 40 * u;
      p1 += (2 * Math.PI * f) / sr;
      s = Math.sin(p1) * (id === 'wolf' ? Math.sin(Math.PI * u) * 0.8 : (b1 * 0.65 + b2 * 0.85) * 0.75);
    } else if (hooves.has(id)) {
      const env = Math.sin(Math.PI * u);
      const vib = 32 * Math.sin(2 * Math.PI * 14 * t);
      const f = (340 * pitchMul - 110 * u) + vib;
      p1 += (2 * Math.PI * f) / sr;
      p2 += (2 * Math.PI * f * 2) / sr;
      s = Math.tanh((Math.sin(p1) + 0.45 * Math.sin(p2)) * 1.8) * env * 0.6;
    } else if (chirpers.has(id)) {
      const pulse = (t % 0.22) / 0.22;
      const env = pulse < 0.75 ? Math.sin(Math.PI * (pulse / 0.75)) : 0;
      const base = (id === 'chick' || id === 'mouse' || id === 'bat' ? 1700 : 1050) * pitchMul;
      const f = base + 480 * Math.sin(Math.PI * pulse);
      p1 += (2 * Math.PI * f) / sr;
      s = Math.sin(p1) * env * 0.58;
    } else if (waterSplash.has(id)) {
      const env = Math.sin(Math.PI * u);
      const f = 300 * pitchMul + 240 * Math.sin(2 * Math.PI * 7 * t);
      p1 += (2 * Math.PI * f) / sr;
      s = (Math.sin(p1) * 0.55 + noiseLP * 0.28) * env * 0.7;
    } else if (clickers.has(id)) {
      const step = (t % 0.15) / 0.15;
      const env = step < 0.35 ? Math.exp(-step * 14) : 0;
      const f = (id === 'woodpecker' ? 520 : 780) * pitchMul;
      p1 += (2 * Math.PI * f) / sr;
      s = (Math.sin(p1) * 0.6 + raw * 0.25) * env * 0.75;
    } else if (hissers.has(id)) {
      const env = Math.sin(Math.PI * u);
      const highNoise = raw - noiseLP;
      s = highNoise * env * 0.55;
    } else {
      const step = (t % 0.24) / 0.24;
      const env = Math.sin(Math.PI * step);
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const f = notes[Math.floor(t / 0.24) % notes.length] * pitchMul;
      p1 += (2 * Math.PI * f) / sr;
      s = Math.sin(p1) * env * 0.52;
    }
    out[i] = s;
  }
  return encodeWav16kMono(out, sr);
}

async function runPool(tasks, concurrency = 4) {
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
    path.join(ASSETS_DIR, 'shapes'),
    path.join(ASSETS_DIR, 'audio', 'animals'),
  ];
  for (const d of dirs) await mkdir(d, { recursive: true });

  console.log(`1) Ensuring ${ALL_ANIMAL_IDS.length} Cartoon Animal SVGs + 10 Object SVGs + 8 Shape SVGs...`);

  // Write 12 bespoke transparent-background animal SVGs + 8 shape SVGs
  for (const [id, svg] of Object.entries(CUSTOM_ANIMAL_SVGS)) {
    const target = path.join(ASSETS_DIR, 'animals', 'cartoon', `${id}.svg`);
    if (!(await fileExistsNonEmpty(target, 150))) {
      await writeFile(target, svg, 'utf8');
      console.log(`   + cartoon/${id}.svg [custom]`);
    }
  }
  for (const [id, svg] of Object.entries(SHAPE_SVGS)) {
    const target = path.join(ASSETS_DIR, 'shapes', `${id}.svg`);
    await writeFile(target, svg, 'utf8');
  }

  const svgTasks = [
    ...Object.entries(TWEMOJI_ANIMALS).map(([id, code]) => async () => {
      const target = path.join(ASSETS_DIR, 'animals', 'cartoon', `${id}.svg`);
      if (await fileExistsNonEmpty(target, 150)) return;
      const urls = [
        `https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${code}.svg`,
        `https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${code.replace(/-fe0f/g, '')}.svg`,
        `https://cdn.jsdelivr.net/npm/openmoji@15.0.0/color/svg/${code.toUpperCase()}.svg`,
        `https://cdn.jsdelivr.net/npm/openmoji@15.0.0/color/svg/${code.replace(/-fe0f/g, '').toUpperCase()}.svg`,
      ];
      for (const u of urls) {
        try {
          const buf = await fetchBuffer(u, 12000, 2);
          if (buf.length > 150 && buf.toString('utf8').includes('<svg')) {
            await writeFile(target, buf);
            console.log(`   + cartoon/${id}.svg (${(buf.length / 1024).toFixed(1)} KB)`);
            return;
          }
        } catch {
          // try next CDN URL
        }
      }
      throw new Error(`Failed to fetch cartoon SVG for ${id} (${code})`);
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

  console.log(`2) Ensuring ${ALL_ANIMAL_IDS.length} Real Animal Photos (330px Wikimedia Commons)...`);
  const missingReal = [];
  const photoTasks = Object.entries(REAL_ANIMAL_QUERIES).map(([id, queries]) => async () => {
    const target = path.join(ASSETS_DIR, 'animals', 'real', `${id}.jpg`);
    if (await fileExistsNonEmpty(target, 800)) return;
    for (const q of queries) {
      try {
        const thumbUrl = await searchWikimediaThumb(q);
        if (!thumbUrl) continue;
        const buf = await fetchBuffer(thumbUrl, 15000, 3);
        if (buf.length > 800) {
          await writeFile(target, buf);
          console.log(`   + real/${id}.jpg (${(buf.length / 1024).toFixed(1)} KB)`);
          await sleep(180);
          return;
        }
      } catch {
        // try next query
      }
    }
    missingReal.push(id);
    console.warn(`   WARN: real/${id}.jpg unavailable!`);
  });
  await runPool(photoTasks, 3);

  if (missingReal.length > 0) {
    throw new Error(`Missing ${missingReal.length} real animal photos: ${missingReal.join(', ')}`);
  }

  console.log(`3) Ensuring ${ALL_ANIMAL_IDS.length} Animal Sound Files...`);
  const audioManifest = {};
  const audioTasks = ALL_ANIMAL_IDS.map((id) => async () => {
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
          const buf = await fetchBuffer(mp3Url, 12000, 2);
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

  console.log(`Done! ${Object.keys(audioManifest).length}/${ALL_ANIMAL_IDS.length} animals + 8 shapes ready.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
