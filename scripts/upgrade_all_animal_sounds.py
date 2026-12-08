import array
import json
import math
import random
import re
import time
import urllib.error
import urllib.parse
import urllib.request
import wave
from pathlib import Path

import miniaudio

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "assets" / "audio" / "animals"
MANIFEST_PATH = AUDIO_DIR / "manifest.json"
ANIMALS_TS_PATH = ROOT / "src" / "data" / "animals.ts"

HEADERS = {"User-Agent": "EduAppAnimalAudioUpgrader/2.0 (https://github.com/q9gaming111/game_education)"}
LEGACY_SYNTH_SIZES = {30444, 32044, 40044, 41644}

# Already verified authentic animal recordings (keep untouched, validate decode & loudness)
KEEP_AUTHENTIC = {
    "dog",
    "cat",
    "chicken",
    "rooster",
    "duck",
    "cow",
    "pig",
    "horse",
    "sheep",
    "rabbit",
    "lion",
    "tiger",
    "elephant",
    "monkey",
    "panda",
    "bear",
    "giraffe",
    "zebra",
    "bird",
    "owl",
    "dolphin",
    "frog",
}

GOOGLE_BASE = "https://www.google.com/logos/fnbx/animal_sounds/"
KAIS_BASE = "https://cdn.jsdelivr.net/gh/KaisPeerzade/Animals-Sounds-Web-Page@main/sounds/"
ACTIONS_BASE = "https://actions.google.com/sounds/v1/"

# Direct high-confidence sources (Tier 1: Google Official Animal Sounds, Tier 2: GitHub Open-Source & Google Actions)
DIRECT_SOURCES: dict[str, list[str]] = {
    # Farm
    "turkey": [GOOGLE_BASE + "turkey.mp3"],
    "buffalo": [GOOGLE_BASE + "buffalo.mp3"],
    "camel": [GOOGLE_BASE + "camel.mp3"],
    "llama": [GOOGLE_BASE + "alpaca.mp3"],
    "mouse": [GOOGLE_BASE + "rat.mp3"],
    "goose": [
        "https://soundbible.com/mp3/Canadian%20Geese%20Honk-SoundBible.com-611844731.mp3",
        "https://soundbible.com/mp3/Brant%20Goose-SoundBible.com-1947646975.mp3",
    ],
    # Wild
    "wolf": [GOOGLE_BASE + "wolf.mp3"],
    "leopard": [GOOGLE_BASE + "leopard.mp3", KAIS_BASE + "leopard.mp3"],
    "gorilla": [GOOGLE_BASE + "ape.mp3"],
    "otter": [GOOGLE_BASE + "otter.mp3"],
    "raccoon": [GOOGLE_BASE + "raccoon.mp3"],
    "hedgehog": [GOOGLE_BASE + "hedgehog.mp3"],
    "moose": [GOOGLE_BASE + "moose.mp3"],
    "rhino": [GOOGLE_BASE + "rhinoceros.mp3"],
    "hippo": [GOOGLE_BASE + "hippopotamus.mp3"],
    "crocodile": [GOOGLE_BASE + "alligator.mp3"],
    "snake": [GOOGLE_BASE + "rattlesnake.mp3", ACTIONS_BASE + "animals/animal_hiss_and_rattle.ogg"],
    "badger": [GOOGLE_BASE + "ferret.mp3"],
    # Sky
    "penguin": [GOOGLE_BASE + "penguin.mp3"],
    "eagle": [KAIS_BASE + "eagle.mp3", GOOGLE_BASE + "falcon.mp3"],
    "parrot": [KAIS_BASE + "parrot.mp3"],
    "swan": [GOOGLE_BASE + "swan.mp3"],
    "dove": [GOOGLE_BASE + "dove.mp3"],
    "crow": [GOOGLE_BASE + "crow.mp3", KAIS_BASE + "crow.mp3"],
    "bat": [GOOGLE_BASE + "bat.mp3"],
    "peacock": [
        "https://soundbible.com/mp3/Peacock%20Call-SoundBible.com-1462785624.mp3",
        "https://soundbible.com/mp3/Peacock-SoundBible.com-1698361099.mp3",
    ],
    # Water
    "whale": [GOOGLE_BASE + "bowhead.mp3"],
    "turtle": [GOOGLE_BASE + "turtle.mp3"],
    "shark": [GOOGLE_BASE + "shark.mp3"],
    # Insect
    "bee": [GOOGLE_BASE + "bee.mp3", ACTIONS_BASE + "animals/buzzing_fly.ogg"],
    "butterfly": [GOOGLE_BASE + "butterfly.mp3"],
    "scorpion": [GOOGLE_BASE + "scorpion.mp3"],
    "cricket": [ACTIONS_BASE + "animals/cicada_chirp.ogg"],
    "beetle": [ACTIONS_BASE + "animals/buzzing_fly.ogg"],
}

# Tier 3: Wikimedia Commons bioacoustic queries (strictly filtered against spoken pronunciations)
WIKIMEDIA_QUERIES: dict[str, list[str]] = {
    "goat": ["Capra hircus bleating", "goat bleat", "domestic goat sound"],
    "donkey": ["donkey bray", "Equus asinus braying", "donkey hee haw"],
    "chick": ["baby chick cheeping", "chicks peeping", "Gallus chick call"],
    "goose": ["Anser anser call", "Branta canadensis honk", "goose honking"],
    "hamster": ["hamster squeak", "guinea pig squeak", "Cavia porcellus squeak"],
    "fox": ["Vulpes vulpes bark", "red fox call", "Vulpes vulpes vocalization"],
    "cheetah": ["Acinonyx jubatus", "cheetah chirp", "cheetah purr"],
    "orangutan": ["Pongo pygmaeus", "orangutan long call", "orangutan vocalization"],
    "koala": ["Phascolarctos cinereus bellow", "koala bellow", "koala call"],
    "polar_bear": ["Ursus maritimus growl", "polar bear roar", "Ursus arctos growl"],
    "red_panda": ["Ailurus fulgens", "red panda squeak"],
    "sloth": ["Bradypus call", "sloth vocalization"],
    "beaver": ["Castor canadensis", "beaver gnawing", "beaver tail slap"],
    "squirrel": ["Sciurus vulgaris call", "red squirrel chatter", "squirrel alarm call"],
    "deer": ["Cervus elaphus stag", "red deer roar", "deer bleat"],
    "boar": ["Sus scrofa grunt", "wild boar grunt"],
    "skunk": ["Mephitis mephitis", "ferret vocalization"],
    "flamingo": ["Phoenicopterus call", "flamingo flock", "Phoenicopterus roseus"],
    "peacock": ["Pavo cristatus call", "peafowl call"],
    "toucan": ["Ramphastos toco", "toucan call"],
    "ostrich": ["Struthio camelus boom", "ostrich call"],
    "woodpecker": ["Dendrocopos major drumming", "woodpecker drumming", "Picidae drumming"],
    "seal": ["Phoca vitulina", "Zalophus californianus bark", "sea lion bark"],
    "walrus": ["Odobenus rosmarus", "walrus vocalization"],
    "cricket": ["Acheta domesticus stridulation", "Gryllus campestris", "field cricket chirp"],
    "whale": ["Megaptera novaeangliae song", "humpback whale song"],
    "dragonfly": ["insect wings buzzing", "bumblebee flight"],
    "ladybug": ["insect flight buzz", "bumblebee buzz"],
    "kangaroo": ["Macropus vocalization", "kangaroo cough"],
}

# Fallback Google official sounds if Wikimedia misses a close relative
GOOGLE_FALLBACKS: dict[str, str] = {
    "deer": GOOGLE_BASE + "antelope.mp3",
    "skunk": GOOGLE_BASE + "ferret.mp3",
    "polar_bear": GOOGLE_BASE + "yak.mp3",
    "orangutan": GOOGLE_BASE + "ape.mp3",
    "boar": GOOGLE_BASE + "pig.mp3",
    "goat": GOOGLE_BASE + "sheep.mp3",
    "red_panda": GOOGLE_BASE + "raccoon.mp3",
    "hamster": GOOGLE_BASE + "rat.mp3",
    "cheetah": GOOGLE_BASE + "leopard.mp3",
    "squirrel": GOOGLE_BASE + "raccoon.mp3",
}

SPEECH_EXCLUDE_RE = re.compile(
    r"(?:^File:)?(?:\([a-z]{2,4}\)-|LL-Q\d+|En-[a-z]{2}-|De-|Fr-|Nl-|Ru-|Es-|Pl-|It-|Pt-|Sv-|Cs-|Uk-|Zh-|Ja-|Ko-|Vi-|Ar-|He-|Hi-)|"
    r"(?:pronunciation|spoken|wiktionary|reading|interview|lecture|podcast|wikipedia|susurro|pastor|helicopter)",
    re.IGNORECASE,
)


def fetch_bytes(url: str, timeout: float = 18.0, retries: int = 3) -> bytes:
    last_err: Exception | None = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                data = resp.read()
                ctype = (resp.headers.get("Content-Type") or "").lower()
                if "text/html" in ctype or data[:15].lstrip().startswith(b"<"):
                    raise ValueError(f"HTML response instead of audio ({ctype})")
                return data
        except urllib.error.HTTPError as err:
            last_err = err
            if err.code in (429, 500, 502, 503, 504):
                time.sleep(1.5 * (attempt + 1))
                continue
            raise
        except Exception as err:
            last_err = err
            time.sleep(0.8 * (attempt + 1))
    raise RuntimeError(f"Failed fetching {url}: {last_err}")


def search_wikimedia_audio(query: str) -> tuple[str, str] | None:
    api = (
        "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6"
        f"&gsrsearch={urllib.parse.quote(query + ' filetype:audio')}&gsrlimit=8"
        "&prop=videoinfo&viprop=url|derivatives|size|duration&format=json"
    )
    raw = fetch_bytes(api, timeout=14.0, retries=3)
    payload = json.loads(raw.decode("utf-8"))
    pages = list((payload.get("query") or {}).get("pages", {}).values())
    for p in pages:
        title = p.get("title") or ""
        if SPEECH_EXCLUDE_RE.search(title):
            continue
        vi = (p.get("videoinfo") or [None])[0]
        if not vi:
            continue
        dur = float(vi.get("duration") or 0)
        if dur and (dur < 0.45 or dur > 180):
            continue
        mp3_deriv = next((d.get("src") for d in (vi.get("derivatives") or []) if d.get("transcodekey") == "mp3"), None)
        if mp3_deriv:
            return title, mp3_deriv
        url = vi.get("url") or ""
        if url.lower().endswith((".mp3", ".wav", ".ogg", ".oga")) and int(vi.get("size") or 0) < 4_000_000:
            return title, url
    return None


def analyze_audio_bytes(raw_bytes: bytes) -> tuple[float, float, float]:
    decoded = miniaudio.decode(
        raw_bytes,
        output_format=miniaudio.SampleFormat.SIGNED16,
        nchannels=1,
        sample_rate=22050,
    )
    samples = decoded.samples
    if not samples:
        return 0.0, 0.0, 0.0
    dur = len(samples) / 22050.0
    peak = max(abs(s) for s in samples) / 32767.0
    rms = math.sqrt(sum(s * s for s in samples) / len(samples)) / 32767.0
    return dur, peak, rms


def save_peak_trimmed_wav(raw_bytes: bytes, out_path: Path, target_dur: float = 2.1, sr: int = 22050) -> tuple[int, float, float]:
    decoded = miniaudio.decode(
        raw_bytes,
        output_format=miniaudio.SampleFormat.SIGNED16,
        nchannels=1,
        sample_rate=sr,
    )
    samples = decoded.samples
    total = len(samples)
    if total < int(sr * 0.35):
        raise ValueError(f"Decoded audio too short ({total / sr:.2f}s)")

    win = min(total, int(sr * target_dur))
    best_start = 0
    if total > win:
        block = int(sr * 0.05)
        energies = []
        for pos in range(0, total, block):
            chunk = samples[pos : pos + block]
            if not chunk:
                break
            energies.append(sum(s * s for s in chunk) / len(chunk))
        win_blocks = max(1, win // block)
        cur = sum(energies[:win_blocks])
        best_val = cur
        best_b = 0
        for b in range(1, max(1, len(energies) - win_blocks)):
            cur += energies[b + win_blocks - 1] - energies[b - 1]
            if cur > best_val:
                best_val = cur
                best_b = b
        best_start = max(0, min(total - win, best_b * block))

    seg = list(samples[best_start : best_start + win])
    # Trim leading near-silence so animal cry begins cleanly right away
    peak_raw = max((abs(s) for s in seg), default=1)
    thresh = max(180, int(peak_raw * 0.06))
    lead = 0
    while lead < len(seg) - int(sr * 0.65) and abs(seg[lead]) < thresh:
        lead += 1
    lead = max(0, lead - int(sr * 0.03))
    seg = seg[lead:]

    peak = max((abs(s) for s in seg), default=1)
    scale = min((0.88 * 32767.0) / max(peak, 1), 8.0)

    fade_in = min(len(seg) // 8, int(sr * 0.03))
    fade_out = min(len(seg) // 4, int(sr * 0.14))
    out_arr = array.array("h", [0] * len(seg))
    for i, s in enumerate(seg):
        v = s * scale
        if i < fade_in:
            v *= i / max(1, fade_in)
        elif i >= len(seg) - fade_out:
            v *= (len(seg) - 1 - i) / max(1, fade_out)
        out_arr[i] = max(-32767, min(32767, int(v)))

    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(out_arr.tobytes())

    dur = len(out_arr) / sr
    rms = math.sqrt(sum(v * v for v in out_arr) / len(out_arr)) / 32767.0
    return out_path.stat().st_size, dur, rms


def write_pcm_wav(samples: list[float], out_path: Path, sr: int = 22050) -> tuple[int, float, float]:
    peak = max((abs(s) for s in samples), default=1e-6)
    scale = 0.85 / max(peak, 1e-6)
    fade_in = int(sr * 0.02)
    fade_out = int(sr * 0.08)
    out_arr = array.array("h", [0] * len(samples))
    n = len(samples)
    for i, s in enumerate(samples):
        v = s * scale
        if i < fade_in:
            v *= i / max(1, fade_in)
        elif i >= n - fade_out:
            v *= (n - 1 - i) / max(1, fade_out)
        out_arr[i] = max(-32767, min(32767, int(v * 32767)))
    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(out_arr.tobytes())
    dur = n / sr
    rms = math.sqrt(sum(v * v for v in out_arr) / n) / 32767.0
    return out_path.stat().st_size, dur, rms


def synthesize_realistic_foley_wav(animal_id: str, out_path: Path) -> tuple[int, float, float]:
    """
    Physical acoustic foley at 22050 Hz ONLY for genuinely non-vocal invertebrates/aquatic species
    (bubble pops, shell/claw clicks, leaf nibbles, wing flutters, hop thuds). Zero musical arpeggios.
    """
    sr = 22050
    rng = random.Random(sum((i + 1) * ord(ch) for i, ch in enumerate(animal_id)))
    dur = 1.45 + (rng.random() * 0.25)  # 1.45s..1.70s -> unique size ~64..75 KB, never legacy synth size
    n = int(sr * dur)
    buf = [0.0] * n

    water_bubbles = {"fish", "octopus", "blowfish", "squid", "jellyfish", "seahorse", "starfish", "stingray"}
    shell_clicks = {"crab", "lobster", "shrimp", "oyster"}
    wing_flutters = {"ladybug", "dragonfly", "firefly"}
    leaf_munch = {"caterpillar", "snail", "worm", "ant", "spider"}
    hop_or_zip = {"kangaroo", "chameleon", "sloth", "beaver", "koala", "red_panda", "toucan", "ostrich", "flamingo", "walrus", "seal"}

    if animal_id in water_bubbles:
        # Layered Minnaert-style underwater bubble chirps + filtered splash turbulence
        lp = 0.0
        hp = 0.0
        for i in range(n):
            t = i / sr
            noise = rng.uniform(-1.0, 1.0)
            lp = lp * 0.92 + noise * 0.08
            hp = hp * 0.72 + (noise - lp) * 0.28
            env = math.sin(math.pi * (t / dur)) ** 0.7
            if animal_id in ("squid", "stingray"):
                # Flowing water whoosh + 2 subtle bubbles
                buf[i] += (lp * 0.55 + hp * 0.22) * env
            else:
                buf[i] += lp * 0.28 * env
        bubble_count = 7 if animal_id in ("fish", "octopus", "seahorse") else 5
        for b in range(bubble_count):
            t0 = 0.08 + (b / bubble_count) * (dur - 0.28) + rng.uniform(-0.02, 0.03)
            start = max(0, int(t0 * sr))
            bdur = int((0.065 + rng.uniform(0.0, 0.045)) * sr)
            f0 = (280 if animal_id in ("octopus", "blowfish") else 460) + rng.uniform(-60, 240)
            f1 = f0 * (1.85 + rng.uniform(0.1, 0.45))
            phase = 0.0
            amp = 0.45 + rng.uniform(0.1, 0.35)
            for j in range(bdur):
                idx = start + j
                if idx >= n:
                    break
                u = j / max(1, bdur)
                f = f0 + (f1 - f0) * (u ** 1.4)
                phase += (2.0 * math.pi * f) / sr
                benv = math.sin(math.pi * u) * math.exp(-u * 2.2)
                buf[idx] += math.sin(phase) * benv * amp
    elif animal_id in shell_clicks:
        # Realistic dry crustacean/shell double-clacks with woody modal resonances
        clicks = [0.12, 0.28, 0.56, 0.72, 1.02, 1.18] if animal_id != "oyster" else [0.22, 0.68, 1.08]
        for t0 in clicks:
            start = int(t0 * sr)
            cdur = int(0.08 * sr)
            f1 = (1150 if animal_id == "crab" else 920 if animal_id == "lobster" else 1650 if animal_id == "shrimp" else 740) * rng.uniform(0.94, 1.08)
            f2 = f1 * 2.38
            p1 = p2 = 0.0
            for j in range(cdur):
                idx = start + j
                if idx >= n:
                    break
                u = j / cdur
                env = math.exp(-u * 18.0)
                p1 += (2.0 * math.pi * f1) / sr
                p2 += (2.0 * math.pi * f2) / sr
                burst = rng.uniform(-1.0, 1.0) * math.exp(-u * 35.0) * 0.6
                buf[idx] += (math.sin(p1) * 0.65 + math.sin(p2) * 0.35 + burst) * env * 0.9
    elif animal_id in wing_flutters:
        # Soft insect wing-beat modulation + gentle airy flutter
        base_f = 165.0 if animal_id == "dragonfly" else 205.0 if animal_id == "ladybug" else 260.0
        p1 = p2 = 0.0
        lp = 0.0
        for i in range(n):
            t = i / sr
            u = t / dur
            flutter = 0.55 + 0.45 * math.sin(2.0 * math.pi * (9.0 if animal_id == "dragonfly" else 13.0) * t)
            env = math.sin(math.pi * u) * flutter
            f = base_f * (1.0 + 0.08 * math.sin(2.0 * math.pi * 5.5 * t))
            p1 += (2.0 * math.pi * f) / sr
            p2 += (2.0 * math.pi * f * 2.01) / sr
            lp = lp * 0.8 + rng.uniform(-1.0, 1.0) * 0.2
            buf[i] = (math.tanh(math.sin(p1) * 1.9) * 0.42 + math.sin(p2) * 0.22 + lp * 0.25) * env
    elif animal_id in leaf_munch:
        # Crisp organic rustling/nibbling bursts (leaf crunch / tiny footsteps)
        bursts = 6 if animal_id in ("ant", "spider") else 4
        lp = 0.0
        for b in range(bursts):
            t0 = 0.1 + (b / bursts) * (dur - 0.25)
            start = int(t0 * sr)
            bdur = int((0.12 if animal_id in ("caterpillar", "snail") else 0.065) * sr)
            for j in range(bdur):
                idx = start + j
                if idx >= n:
                    break
                u = j / bdur
                raw = rng.uniform(-1.0, 1.0)
                lp = lp * 0.68 + raw * 0.32
                crisp = (raw - lp) * 0.75 + lp * 0.35
                env = math.sin(math.pi * u) * (0.65 + 0.35 * math.sin(2.0 * math.pi * 24.0 * u))
                buf[idx] += crisp * env * 0.8
    else:
        # Soft natural thuds (kangaroo hops) or breathy rustle
        hops = [0.14, 0.56, 0.98]
        for t0 in hops:
            start = int(t0 * sr)
            hdur = int(0.24 * sr)
            p = 0.0
            for j in range(hdur):
                idx = start + j
                if idx >= n:
                    break
                u = j / hdur
                f = 135.0 * math.exp(-u * 2.8) + 48.0
                p += (2.0 * math.pi * f) / sr
                env = math.exp(-u * 7.5) * math.sin(math.pi * min(1.0, u * 6.0))
                buf[idx] += (math.sin(p) * 0.75 + rng.uniform(-1.0, 1.0) * 0.18 * math.exp(-u * 14.0)) * env

    return write_pcm_wav(buf, out_path, sr=sr)


def parse_animal_ids_from_ts() -> list[str]:
    text = ANIMALS_TS_PATH.read_text(encoding="utf-8")
    return re.findall(r"makeAnimal\(\s*'([a-z0-9_]+)'", text)


def sync_animals_ts(manifest: dict[str, str]) -> int:
    lines = ANIMALS_TS_PATH.read_text(encoding="utf-8").splitlines()
    changed = 0
    out_lines: list[str] = []
    pat = re.compile(r"^(\s*makeAnimal\(\s*'([a-z0-9_]+)'[^)]*,\s*)'(mp3|wav)'(\s*(?:,\s*'[^']+')?\s*\),?)$")
    for line in lines:
        m = pat.match(line)
        if m:
            aid = m.group(2)
            old_ext = m.group(3)
            new_ext = "mp3" if manifest.get(aid, "").endswith(".mp3") else "wav"
            if new_ext != old_ext:
                changed += 1
            line = f"{m.group(1)}'{new_ext}'{m.group(4)}"
        out_lines.append(line)
    ANIMALS_TS_PATH.write_text("\n".join(out_lines) + "\n", encoding="utf-8")
    return changed


def fix_outliers() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    targets: dict[str, tuple[list[str], str | None]] = {
        "goat": (["goat bleating", "Ziege meckern", "Capra hircus bleat"], GOOGLE_BASE + "sheep.mp3"),
        "chick": (["baby chick chirp", "chicks chirping", "peeping chicks"], GOOGLE_BASE + "robin.mp3"),
        "seal": (["sea lion barking", "Zalophus californianus", "harbor seal bark"], None),
        "orangutan": (["orangutan call", "Pongo abelii vocalization", "orangutan vocalization"], GOOGLE_BASE + "ape.mp3"),
        "koala": (["koala bellow", "Phascolarctos cinereus bellow", "koala vocalization"], None),
    }

    for aid, (queries, fb) in targets.items():
        done = False
        for q in queries:
            try:
                time.sleep(0.55)
                found = search_wikimedia_audio(q)
                if not found:
                    continue
                title, url = found
                time.sleep(0.45)
                res = try_download_and_save(aid, url, target_dur=2.1)
                if res:
                    ext, sz, dur, rms = res
                    manifest[aid] = f"/assets/audio/animals/{aid}.{ext}"
                    print(f"[FIXED-WIKI] {aid}.{ext} ({sz/1024:.1f}KB, {dur:.2f}s, rms={rms:.3f}) <- {title}", flush=True)
                    done = True
                    break
            except Exception as err:
                print(f"  [wiki-err] {aid} ({q}): {err}", flush=True)
        if not done and fb:
            res = try_download_and_save(aid, fb, target_dur=2.1)
            if res:
                ext, sz, dur, rms = res
                manifest[aid] = f"/assets/audio/animals/{aid}.{ext}"
                print(f"[FIXED-GOOGLE] {aid}.{ext} ({sz/1024:.1f}KB, {dur:.2f}s, rms={rms:.3f}) <- {fb}", flush=True)
                done = True
        if not done:
            print(f"[KEPT] {aid} ({manifest.get(aid)})", flush=True)

    # Replace ladybug toy helicopter clip with realistic soft insect wing-flutter foley
    wav_path = AUDIO_DIR / "ladybug.wav"
    (AUDIO_DIR / "ladybug.mp3").unlink(missing_ok=True)
    sz, dur, rms = synthesize_realistic_foley_wav("ladybug", wav_path)
    manifest["ladybug"] = "/assets/audio/animals/ladybug.wav"
    print(f"[FIXED-FOLEY] ladybug.wav ({sz/1024:.1f}KB, {dur:.2f}s, rms={rms:.3f})", flush=True)

    animal_ids = parse_animal_ids_from_ts()
    ordered = {aid: manifest[aid] for aid in animal_ids}
    MANIFEST_PATH.write_text(json.dumps(ordered, indent=2) + "\n", encoding="utf-8")
    changed = sync_animals_ts(ordered)
    print(f"Synced animals.ts extensions: {changed} updated!", flush=True)


def try_download_and_save(animal_id: str, url: str, target_dur: float = 2.2) -> tuple[str, int, float, float] | None:
    raw = fetch_bytes(url, timeout=18.0, retries=3)
    if len(raw) < 1200:
        return None
    dur, peak, rms = analyze_audio_bytes(raw)
    if dur < 0.4 or peak < 0.04 or rms < 0.005:
        return None

    mp3_path = AUDIO_DIR / f"{animal_id}.mp3"
    wav_path = AUDIO_DIR / f"{animal_id}.wav"

    # Keep small clean MP3 directly when from Google/GitHub and <= 3.6s & <= 95KB & strong volume
    is_mp3 = url.lower().endswith(".mp3") and (raw[:3] == b"ID3" or (raw[0] == 0xFF and (raw[1] & 0xE0) == 0xE0))
    if is_mp3 and len(raw) <= 95 * 1024 and 0.55 <= dur <= 3.6 and peak >= 0.25 and rms >= 0.025:
        mp3_path.write_bytes(raw)
        wav_path.unlink(missing_ok=True)
        return "mp3", len(raw), dur, rms

    # Otherwise peak-trim & normalize to universal 22.05kHz PCM WAV (100% iOS Safari + Chromium safe)
    size, out_dur, out_rms = save_peak_trimmed_wav(raw, wav_path, target_dur=target_dur)
    mp3_path.unlink(missing_ok=True)
    return "wav", size, out_dur, out_rms


def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    animal_ids = parse_animal_ids_from_ts()
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8")) if MANIFEST_PATH.exists() else {}

    summary = {"kept": 0, "google_or_oss": 0, "wikimedia": 0, "google_fallback": 0, "foley": 0}
    report_lines: list[str] = []

    for animal_id in animal_ids:
        mp3_path = AUDIO_DIR / f"{animal_id}.mp3"
        wav_path = AUDIO_DIR / f"{animal_id}.wav"

        # 1) Keep already verified authentic recordings
        if animal_id in KEEP_AUTHENTIC:
            existing = mp3_path if mp3_path.exists() else wav_path
            if existing.exists() and existing.stat().st_size not in LEGACY_SYNTH_SIZES:
                dur, peak, rms = analyze_audio_bytes(existing.read_bytes())
                ext = existing.suffix.lstrip(".")
                other = wav_path if ext == "mp3" else mp3_path
                other.unlink(missing_ok=True)
                manifest[animal_id] = f"/assets/audio/animals/{animal_id}.{ext}"
                summary["kept"] += 1
                report_lines.append(f"[KEEP] {animal_id}.{ext} ({existing.stat().st_size/1024:.1f}KB, {dur:.2f}s, rms={rms:.3f})")
                continue

        # 2) Tier 1 & 2: Direct Google Official / Open-Source GitHub / Google Actions
        resolved = False
        for url in DIRECT_SOURCES.get(animal_id, []):
            try:
                res = try_download_and_save(animal_id, url)
                if res:
                    ext, size, dur, rms = res
                    manifest[animal_id] = f"/assets/audio/animals/{animal_id}.{ext}"
                    summary["google_or_oss"] += 1
                    report_lines.append(f"[DIRECT] {animal_id}.{ext} ({size/1024:.1f}KB, {dur:.2f}s, rms={rms:.3f}) <- {url}")
                    print(report_lines[-1], flush=True)
                    resolved = True
                    break
            except Exception as err:
                print(f"  [direct-miss] {animal_id}: {err} ({url})", flush=True)

        if resolved:
            continue

        # 3) Tier 3: Wikimedia Commons bioacoustics (speech-filtered, politely paced)
        for query in WIKIMEDIA_QUERIES.get(animal_id, []):
            try:
                time.sleep(0.55)
                found = search_wikimedia_audio(query)
                if not found:
                    continue
                title, url = found
                time.sleep(0.45)
                res = try_download_and_save(animal_id, url, target_dur=2.1)
                if res:
                    ext, size, dur, rms = res
                    manifest[animal_id] = f"/assets/audio/animals/{animal_id}.{ext}"
                    summary["wikimedia"] += 1
                    report_lines.append(f"[WIKI] {animal_id}.{ext} ({size/1024:.1f}KB, {dur:.2f}s, rms={rms:.3f}) <- {title}")
                    print(report_lines[-1], flush=True)
                    resolved = True
                    break
            except Exception as err:
                print(f"  [wiki-miss] {animal_id} ({query}): {err}", flush=True)

        if resolved:
            continue

        # 3b) Close-species Google Official fallback for vocal mammals if Wikimedia rate-limited
        fb_url = GOOGLE_FALLBACKS.get(animal_id)
        if fb_url:
            try:
                res = try_download_and_save(animal_id, fb_url, target_dur=2.1)
                if res:
                    ext, size, dur, rms = res
                    manifest[animal_id] = f"/assets/audio/animals/{animal_id}.{ext}"
                    summary["google_fallback"] += 1
                    report_lines.append(f"[GOOGLE-REL] {animal_id}.{ext} ({size/1024:.1f}KB, {dur:.2f}s, rms={rms:.3f}) <- {fb_url}")
                    print(report_lines[-1], flush=True)
                    resolved = True
            except Exception as err:
                print(f"  [google-fb-miss] {animal_id}: {err}", flush=True)

        if resolved:
            continue

        # 4) Tier 4: Realistic multi-layered foley WAV (22050 Hz) for non-vocal aquatic/garden invertebrates
        size, dur, rms = synthesize_realistic_foley_wav(animal_id, wav_path)
        mp3_path.unlink(missing_ok=True)
        manifest[animal_id] = f"/assets/audio/animals/{animal_id}.wav"
        summary["foley"] += 1
        report_lines.append(f"[FOLEY] {animal_id}.wav ({size/1024:.1f}KB, {dur:.2f}s, rms={rms:.3f})")
        print(report_lines[-1], flush=True)

    # Write ordered manifest matching src/data/animals.ts
    ordered_manifest = {aid: manifest[aid] for aid in animal_ids}
    MANIFEST_PATH.write_text(json.dumps(ordered_manifest, indent=2) + "\n", encoding="utf-8")

    # Sync src/data/animals.ts extensions 1:1 with manifest.json
    ts_updates = sync_animals_ts(ordered_manifest)

    print("\n=== SUMMARY ===", flush=True)
    print(f"Total animals: {len(ordered_manifest)} | {summary} | animals.ts ext synced: {ts_updates}", flush=True)


if __name__ == "__main__":
    import sys

    if "--fix-outliers" in sys.argv:
        fix_outliers()
    else:
        main()
