import array
import json
import math
import urllib.request
import wave
from pathlib import Path
import miniaudio

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "assets" / "audio" / "animals"
MANIFEST_PATH = AUDIO_DIR / "manifest.json"
HEADERS = {"User-Agent": "EduAppSoundUpdater/1.0 (https://localhost)"}

TARGETS = {
    "dog": {
        "urls": [
            "https://cdn.jsdelivr.net/gh/BradleyMatera/AnimalSounds@main/public/audio/DogBark.mp3",
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a2/Barking_of_a_dog.ogg/Barking_of_a_dog.ogg.mp3",
        ],
        "keep_raw_mp3": True,
        "dur": 2.2,
    },
    "lion": {
        "urls": [
            "https://cdn.jsdelivr.net/gh/BradleyMatera/AnimalSounds@main/public/audio/LionRoar.mp3",
            "https://cdn.jsdelivr.net/gh/KaisPeerzade/Animals-Sounds-Web-Page@main/sounds/lion-sound.mp3",
        ],
        "keep_raw_mp3": True,
        "dur": 2.4,
    },
    "bear": {
        "urls": [
            "https://cdn.jsdelivr.net/gh/KaisPeerzade/Animals-Sounds-Web-Page@main/sounds/bear.mp3",
        ],
        "keep_raw_mp3": True,
        "dur": 2.3,
    },
    "tiger": {
        "urls": [
            "https://cdn.jsdelivr.net/gh/KaisPeerzade/Animals-Sounds-Web-Page@main/sounds/tiger.mp3",
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/29/439280_schots_angry-tiger.wav/439280_schots_angry-tiger.wav.mp3",
        ],
        "keep_raw_mp3": False,
        "dur": 2.3,
    },
    "panda": {
        "urls": [
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b8/Giant_panda_twittering.ogg/Giant_panda_twittering.ogg.mp3",
        ],
        "keep_raw_mp3": True,
        "dur": 2.4,
    },
    "giraffe": {
        "urls": [
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3b/Giraffe_grunt.oga/Giraffe_grunt.oga.mp3",
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/10/Giraffe_snort.oga/Giraffe_snort.oga.mp3",
        ],
        "keep_raw_mp3": False,
        "dur": 2.0,
    },
    "zebra": {
        "urls": [
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8a/Gr%C3%A9vys_zebra_%28Sound_Effects%29.ogg/Gr%C3%A9vys_zebra_%28Sound_Effects%29.ogg.mp3",
        ],
        "keep_raw_mp3": False,
        "dur": 2.3,
    },
    "rabbit": {
        "urls": [
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/Rabbit_oinks_and_squeaks.wav/Rabbit_oinks_and_squeaks.wav.mp3",
        ],
        "keep_raw_mp3": False,
        "dur": 2.1,
    },
    "monkey": {
        "urls": [
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fa/Gibbon_Rehabilitation_Project_-_Phuket_-_20131029_-_Cris_de_singes_1.ogg/Gibbon_Rehabilitation_Project_-_Phuket_-_20131029_-_Cris_de_singes_1.ogg.mp3",
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/af/Chimpanzee-Alarm-Call-Production-Meets-Key-Criteria-for-Intentionality-pone.0076674.s005.oga/Chimpanzee-Alarm-Call-Production-Meets-Key-Criteria-for-Intentionality-pone.0076674.s005.oga.mp3",
        ],
        "keep_raw_mp3": False,
        "dur": 2.3,
    },
    "dolphin": {
        "urls": [
            "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5a/161691_felixblume_dolphin-screaming-underwater-in-caribbean-sea-mexico.wav/161691_felixblume_dolphin-screaming-underwater-in-caribbean-sea-mexico.wav.mp3",
        ],
        "keep_raw_mp3": False,
        "dur": 2.2,
    },
}


def fetch_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.read()


def trim_peak_to_wav(raw_bytes: bytes, out_path: Path, target_dur: float = 2.2, sr: int = 22050) -> int:
    decoded = miniaudio.decode(
        raw_bytes,
        output_format=miniaudio.SampleFormat.SIGNED16,
        nchannels=1,
        sample_rate=sr,
    )
    samples = decoded.samples  # array('h')
    total = len(samples)
    win = min(total, int(sr * target_dur))
    step = max(1, int(sr * 0.1))

    # Find highest-energy window using block energy sums
    best_start = 0
    if total > win:
        block = int(sr * 0.05)
        energies = []
        for pos in range(0, total, block):
            chunk = samples[pos : pos + block]
            if not chunk:
                break
            e = sum(s * s for s in chunk) / len(chunk)
            energies.append(e)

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
    peak = max((abs(s) for s in seg), default=1)
    scale = (0.88 * 32767) / max(peak, 1)
    # Limit extreme noise amplification
    scale = min(scale, 8.0)

    fade_in = min(len(seg) // 6, int(sr * 0.04))
    fade_out = min(len(seg) // 4, int(sr * 0.16))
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

    return out_path.stat().st_size


def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8")) if MANIFEST_PATH.exists() else {}

    for animal_id, cfg in TARGETS.items():
        data = None
        used_url = None
        for url in cfg["urls"]:
            try:
                data = fetch_bytes(url)
                if len(data) > 1500:
                    used_url = url
                    break
            except Exception as err:
                print(f"  [{animal_id}] source failed ({err}): {url}", flush=True)

        if not data:
            raise RuntimeError(f"All sources failed for {animal_id}")

        mp3_path = AUDIO_DIR / f"{animal_id}.mp3"
        wav_path = AUDIO_DIR / f"{animal_id}.wav"

        if cfg["keep_raw_mp3"] and len(data) <= 95 * 1024:
            mp3_path.write_bytes(data)
            wav_path.unlink(missing_ok=True)
            manifest[animal_id] = f"/assets/audio/animals/{animal_id}.mp3"
            print(
                f"  OK {animal_id}.mp3 ({len(data)/1024:.1f} KB raw MP3) <- {used_url}",
                flush=True,
            )
        else:
            size = trim_peak_to_wav(data, wav_path, target_dur=cfg["dur"])
            mp3_path.unlink(missing_ok=True)
            manifest[animal_id] = f"/assets/audio/animals/{animal_id}.wav"
            print(
                f"  OK {animal_id}.wav ({size/1024:.1f} KB peak-trimmed {cfg['dur']}s) <- {used_url}",
                flush=True,
            )

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print("Updated all 10 animal sounds and manifest.json!", flush=True)


if __name__ == "__main__":
    main()
