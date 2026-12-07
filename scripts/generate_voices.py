import asyncio
import json
import urllib.parse
import urllib.request
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
VOICE_DIR = ROOT / "public" / "assets" / "audio" / "voice"

ANIMALS = [
    {"id": "dog", "nameVi": "Con Chó", "nameEn": "Dog"},
    {"id": "cat", "nameVi": "Con Mèo", "nameEn": "Cat"},
    {"id": "chicken", "nameVi": "Con Gà", "nameEn": "Chicken"},
    {"id": "duck", "nameVi": "Con Vịt", "nameEn": "Duck"},
    {"id": "cow", "nameVi": "Con Bò", "nameEn": "Cow"},
    {"id": "pig", "nameVi": "Con Heo", "nameEn": "Pig"},
    {"id": "horse", "nameVi": "Con Ngựa", "nameEn": "Horse"},
    {"id": "sheep", "nameVi": "Con Cừu", "nameEn": "Sheep"},
    {"id": "rabbit", "nameVi": "Con Thỏ", "nameEn": "Rabbit"},
    {"id": "lion", "nameVi": "Sư Tử", "nameEn": "Lion"},
    {"id": "tiger", "nameVi": "Con Hổ", "nameEn": "Tiger"},
    {"id": "elephant", "nameVi": "Con Voi", "nameEn": "Elephant"},
    {"id": "monkey", "nameVi": "Con Khỉ", "nameEn": "Monkey"},
    {"id": "panda", "nameVi": "Gấu Trúc", "nameEn": "Panda"},
    {"id": "bear", "nameVi": "Con Gấu", "nameEn": "Bear"},
    {"id": "giraffe", "nameVi": "Hươu Cao Cổ", "nameEn": "Giraffe"},
    {"id": "zebra", "nameVi": "Ngựa Vằn", "nameEn": "Zebra"},
    {"id": "fox", "nameVi": "Con Cáo", "nameEn": "Fox"},
    {"id": "bird", "nameVi": "Con Chim", "nameEn": "Bird"},
    {"id": "owl", "nameVi": "Chim Cú Mèo", "nameEn": "Owl"},
    {"id": "parrot", "nameVi": "Con Vẹt", "nameEn": "Parrot"},
    {"id": "penguin", "nameVi": "Chim Cánh Cụt", "nameEn": "Penguin"},
    {"id": "fish", "nameVi": "Con Cá", "nameEn": "Fish"},
    {"id": "dolphin", "nameVi": "Cá Heo", "nameEn": "Dolphin"},
    {"id": "whale", "nameVi": "Cá Voi", "nameEn": "Whale"},
    {"id": "shark", "nameVi": "Cá Mập", "nameEn": "Shark"},
    {"id": "octopus", "nameVi": "Bạch Tuộc", "nameEn": "Octopus"},
    {"id": "crab", "nameVi": "Con Cua", "nameEn": "Crab"},
    {"id": "turtle", "nameVi": "Con Rùa", "nameEn": "Turtle"},
    {"id": "frog", "nameVi": "Con Ếch", "nameEn": "Frog"},
    {"id": "bee", "nameVi": "Con Ong", "nameEn": "Bee"},
    {"id": "butterfly", "nameVi": "Con Bướm", "nameEn": "Butterfly"},
    {"id": "ladybug", "nameVi": "Bọ Rùa", "nameEn": "Ladybug"},
    {"id": "ant", "nameVi": "Con Kiến", "nameEn": "Ant"},
    {"id": "snail", "nameVi": "Ốc Sên", "nameEn": "Snail"},
    {"id": "caterpillar", "nameVi": "Sâu Bướm", "nameEn": "Caterpillar"},
]

COLORS = [
    {"id": "red", "nameVi": "Màu Đỏ", "nameEn": "Red", "objectVi": "Quả Táo Đỏ", "objectEn": "Red Apple"},
    {"id": "yellow", "nameVi": "Màu Vàng", "nameEn": "Yellow", "objectVi": "Quả Chuối Vàng", "objectEn": "Yellow Banana"},
    {"id": "blue", "nameVi": "Màu Xanh Dương", "nameEn": "Blue", "objectVi": "Quả Việt Quất", "objectEn": "Blueberry"},
    {"id": "green", "nameVi": "Màu Xanh Lá", "nameEn": "Green", "objectVi": "Chiếc Lá Xanh", "objectEn": "Green Leaf"},
    {"id": "orange", "nameVi": "Màu Cam", "nameEn": "Orange", "objectVi": "Quả Cam", "objectEn": "Orange Fruit"},
    {"id": "purple", "nameVi": "Màu Tím", "nameEn": "Purple", "objectVi": "Chùm Nho Tím", "objectEn": "Purple Grapes"},
    {"id": "pink", "nameVi": "Màu Hồng", "nameEn": "Pink", "objectVi": "Bông Hoa Hồng", "objectEn": "Pink Flower"},
    {"id": "brown", "nameVi": "Màu Nâu", "nameEn": "Brown", "objectVi": "Gấu Bông Nâu", "objectEn": "Brown Teddy"},
]

NUMBERS = [
    {"n": 1, "vi": "Số Một", "en": "One"},
    {"n": 2, "vi": "Số Hai", "en": "Two"},
    {"n": 3, "vi": "Số Ba", "en": "Three"},
    {"n": 4, "vi": "Số Bốn", "en": "Four"},
    {"n": 5, "vi": "Số Năm", "en": "Five"},
    {"n": 6, "vi": "Số Sáu", "en": "Six"},
    {"n": 7, "vi": "Số Bảy", "en": "Seven"},
    {"n": 8, "vi": "Số Tám", "en": "Eight"},
    {"n": 9, "vi": "Số Chín", "en": "Nine"},
    {"n": 10, "vi": "Số Mười", "en": "Ten"},
]


def build_phrases():
    phrases = [
        {
            "key": "welcome",
            "vi": "Chào mừng bé đến với Đảo Nhí Phiêu Lưu!",
            "en": "Welcome to Kid Adventure Island!",
        },
        {
            "key": "victory",
            "vi": "Hoan hô! Bé giỏi quá! Bé đã hoàn thành màn chơi rồi!",
            "en": "Hooray! Awesome job! You finished the level!",
        },
        {
            "key": "prompt_sound_quiz",
            "vi": "Bé lắng nghe nhé! Tiếng kêu này là của con vật nào nhỉ?",
            "en": "Listen closely! Which animal makes this sound?",
        },
        {
            "key": "prompt_shadow",
            "vi": "Đố bé biết, chiếc bóng này là của con vật nào nhỉ?",
            "en": "Can you guess whose shadow this is?",
        },
    ]

    for a in ANIMALS:
        phrases.append({"key": f"card_animal_{a['id']}", "vi": a["nameVi"], "en": a["nameEn"]})
        phrases.append({
            "key": f"find_animal_{a['id']}",
            "vi": f"Bé ơi, {a['nameVi']} ở đâu nhỉ?",
            "en": f"Where is the {a['nameEn']}?",
        })
        phrases.append({
            "key": f"win_animal_{a['id']}",
            "vi": f"Đúng rồi! Đây là {a['nameVi']}!",
            "en": f"That is right! It is a {a['nameEn']}!",
        })

    for c in COLORS:
        phrases.append({
            "key": f"card_color_{c['id']}",
            "vi": f"{c['nameVi']}. {c['objectVi']}!",
            "en": f"{c['nameEn']}. {c['objectEn']}!",
        })
        phrases.append({
            "key": f"find_color_{c['id']}",
            "vi": f"Bé hãy chạm vào {c['nameVi']} nhé!",
            "en": f"Tap the color {c['nameEn']}!",
        })
        phrases.append({
            "key": f"balloon_color_{c['id']}",
            "vi": f"Bé chạm nổ quả bóng {c['nameVi']} nào!",
            "en": f"Pop the {c['nameEn']} balloon!",
        })
        phrases.append({
            "key": f"object_color_{c['id']}",
            "vi": f"Đố bé, hình nào có {c['nameVi']} nhỉ?",
            "en": f"Which one is {c['nameEn']}?",
        })
        phrases.append({
            "key": f"win_color_{c['id']}",
            "vi": f"Tuyệt vời! {c['nameVi']}!",
            "en": f"Wonderful! {c['nameEn']}!",
        })

    for num in NUMBERS:
        n = num["n"]
        phrases.append({"key": f"card_num_{n}", "vi": num["vi"], "en": f"Number {num['en']}"})
        phrases.append({
            "key": f"find_num_{n}",
            "vi": f"Bé ơi, đâu là {num['vi']} nhỉ?",
            "en": f"Can you find Number {num['en']}?",
        })
        phrases.append({
            "key": f"balloon_num_{n}",
            "vi": f"Bé chạm vào quả bóng {num['vi']} nào!",
            "en": f"Pop the balloon with Number {num['en']}!",
        })
        phrases.append({
            "key": f"match_num_{n}",
            "vi": f"Bé tìm chữ số giống với {num['vi']} ở trên nhé!",
            "en": f"Find the card that matches Number {num['en']}!",
        })
        phrases.append({
            "key": f"win_num_{n}",
            "vi": f"Giỏi quá! Đây là {num['vi']}!",
            "en": f"Great job! Number {num['en']}!",
        })

    return phrases


def download_gtts_sync(text: str, lang: str, out_file: Path) -> int:
    url = (
        f"https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob"
        f"&tl={lang}&q={urllib.parse.quote(text)}"
    )
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = resp.read()
    if len(data) < 400:
        raise RuntimeError("GTTS buffer too small")
    out_file.write_bytes(data)
    return len(data)


SOUTHERN_EDGE_HEADER = "fff364c4"
FRAME_BYTES = 144  # 24kHz 48kbps MPEG-2 Layer 3 = 144 bytes per 24ms frame
TICKS_PER_FRAME = 240_000  # 24ms in 100ns ticks


def normalize_match(s: str) -> str:
    return "".join(ch.lower() for ch in s if ch.isalnum())


def ensure_punct(s: str) -> str:
    s = s.strip()
    return s if s and s[-1] in ".!?" else s + "."


async def synth_vi_single(p: dict) -> int:
    out_file = VOICE_DIR / "vi" / f"{p['key']}.mp3"
    for attempt in range(8):
        try:
            comm = edge_tts.Communicate(
                text=p["vi"],
                voice="vi-VN-HoaiMyNeural",
                rate="-10%",
                pitch="+4Hz",
            )
            await asyncio.wait_for(comm.save(str(out_file)), timeout=15.0)
            if out_file.exists() and out_file.stat().st_size > 500 and out_file.read_bytes()[:4].hex() == SOUTHERN_EDGE_HEADER:
                return out_file.stat().st_size
        except Exception as err:
            print(f"      single retry {attempt + 1} ({p['key']}): {type(err).__name__}", flush=True)
        await asyncio.sleep(2.0 + attempt)
    raise RuntimeError(f"Failed Southern vi-VN-HoaiMyNeural for {p['key']}")


async def synth_vi_batch(batch: list[dict]) -> int:
    joined_text = "\n\n".join(ensure_punct(p["vi"]) for p in batch)
    audio = bytearray()
    boundaries: list[dict] = []

    for attempt in range(4):
        audio.clear()
        boundaries.clear()
        try:
            comm = edge_tts.Communicate(
                text=joined_text,
                voice="vi-VN-HoaiMyNeural",
                rate="-10%",
                pitch="+4Hz",
                boundary="SentenceBoundary",
            )

            async def _collect():
                async for ch in comm.stream():
                    if ch["type"] == "audio":
                        audio.extend(ch["data"])
                    elif ch["type"] == "SentenceBoundary":
                        boundaries.append(ch)

            await asyncio.wait_for(_collect(), timeout=22.0)
            if len(audio) > 500 and audio[:4].hex() == SOUTHERN_EDGE_HEADER and boundaries:
                break
        except Exception as err:
            print(f"   batch retry {attempt + 1}: {type(err).__name__}", flush=True)
            await asyncio.sleep(1.8 * (attempt + 1))

    if audio and boundaries:
        try:
            total_frames = len(audio) // FRAME_BYTES
            b_idx = 0
            phrase_spans: list[tuple[dict, int, int]] = []
            for p in batch:
                target_norm = normalize_match(p["vi"])
                acc = ""
                start_off = None
                end_off = None
                while b_idx < len(boundaries):
                    b = boundaries[b_idx]
                    if start_off is None:
                        start_off = b["offset"]
                    end_off = b["offset"] + b["duration"]
                    acc += normalize_match(b["text"])
                    b_idx += 1
                    if len(acc) >= len(target_norm):
                        break
                if start_off is None or end_off is None:
                    raise RuntimeError(f"Could not align boundary for {p['key']}")
                phrase_spans.append((p, start_off, end_off))

            total_written = 0
            for idx, (p, start_off, end_off) in enumerate(phrase_spans):
                prev_end = phrase_spans[idx - 1][2] if idx > 0 else 0
                next_start = (
                    phrase_spans[idx + 1][1]
                    if idx + 1 < len(phrase_spans)
                    else (total_frames * TICKS_PER_FRAME)
                )

                pad_start = max(prev_end, start_off - 400_000)
                pad_end = min(next_start, end_off + 1_400_000)

                f_start = max(0, min(total_frames - 1, int(pad_start // TICKS_PER_FRAME)))
                f_end = max(
                    f_start + 1,
                    min(total_frames, int((pad_end + TICKS_PER_FRAME - 1) // TICKS_PER_FRAME)),
                )

                clip = bytes(audio[f_start * FRAME_BYTES : f_end * FRAME_BYTES])
                out_file = VOICE_DIR / "vi" / f"{p['key']}.mp3"
                out_file.write_bytes(clip)
                total_written += len(clip)
            return total_written
        except Exception as err:
            print(f"   batch align fallback -> single ({err})", flush=True)

    # Fallback: synthesize each item in this small chunk individually via vi-VN-HoaiMyNeural
    total_written = 0
    for p in batch:
        total_written += await synth_vi_single(p)
        await asyncio.sleep(0.6)
    return total_written


async def main():
    (VOICE_DIR / "vi").mkdir(parents=True, exist_ok=True)
    (VOICE_DIR / "en").mkdir(parents=True, exist_ok=True)

    phrases = build_phrases()

    # Clean out any non-Southern VI clips and find missing VI phrases
    missing_vi = []
    cached_vi = 0
    for p in phrases:
        f = VOICE_DIR / "vi" / f"{p['key']}.mp3"
        if f.exists() and f.stat().st_size > 500 and f.read_bytes()[:4].hex() == SOUTHERN_EDGE_HEADER:
            cached_vi += 1
        else:
            f.unlink(missing_ok=True)
            missing_vi.append(p)

    print(
        f"VI Southern cached={cached_vi}/{len(phrases)}, generating {len(missing_vi)} missing clips in batches...",
        flush=True,
    )

    batch_size = 4
    for i in range(0, len(missing_vi), batch_size):
        chunk = missing_vi[i : i + batch_size]
        written = await synth_vi_batch(chunk)
        print(
            f"   Batch {i // batch_size + 1}/{(len(missing_vi) + batch_size - 1) // batch_size}: "
            f"{len(chunk)} clips ({written / 1024:.1f} KB)",
            flush=True,
        )
        await asyncio.sleep(1.2)

    # Ensure EN clips exist
    for p in phrases:
        f = VOICE_DIR / "en" / f"{p['key']}.mp3"
        if not (f.exists() and f.stat().st_size > 500):
            await asyncio.to_thread(download_gtts_sync, p["en"], "en", f)

    # Strict audit: verify 100% of VI files are Southern vi-VN-HoaiMyNeural (fff364c4)
    vi_files = list((VOICE_DIR / "vi").glob("*.mp3"))
    non_southern = [
        f.name
        for f in vi_files
        if f.stat().st_size <= 500 or f.read_bytes()[:4].hex() != SOUTHERN_EDGE_HEADER
    ]
    if non_southern or len(vi_files) != len(phrases):
        raise RuntimeError(
            f"Audit failed: count={len(vi_files)}/{len(phrases)}, non_southern={non_southern[:10]}"
        )

    total_kb = sum(f.stat().st_size for f in vi_files) / 1024
    total_en_kb = sum(f.stat().st_size for f in (VOICE_DIR / "en").glob("*.mp3")) / 1024

    manifest = {
        "version": 2,
        "voices": {"vi": "vi-VN-HoaiMyNeural (Southern)", "en": "en-US-AnaNeural"},
        "keys": [p["key"] for p in phrases],
    }
    (VOICE_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(
        f"Done! Verified {len(vi_files)}/{len(phrases)} VI clips are 100% Southern vi-VN-HoaiMyNeural "
        f"({total_kb:.1f} KB VI + {total_en_kb:.1f} KB EN).",
        flush=True,
    )


if __name__ == "__main__":
    asyncio.run(main())
