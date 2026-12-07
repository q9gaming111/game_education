# Kế Hoạch Triển Khai: WebApp Game Phiêu Lưu Đi Map Cho Bé (2–5 Tuổi)

## 1. Mục Tiêu & Tổng Quan Hệ Thống

Xây dựng WebApp trò chơi giáo dục tương tác dạng **đi map vượt màn (World Map Level Progression)** dành cho trẻ **2–5 tuổi**, tập trung vào 3 chủ đề: **Động vật**, **Màu sắc**, và **Số đếm (1–10)**.

Ba trụ cột kỹ thuật theo yêu cầu:
1. **UI/UX chuẩn iPad & iPhone 13 Pro Max**: Tối ưu cho viewport `428 × 926 pt` (iPhone 13 Pro Max, Notch + Home Indicator safe-area) và `768 × 1024 pt` → `1024 × 1366 pt` (iPad dọc/ngang), hỗ trợ PWA Fullscreen.
2. **Assets tải từ nguồn mở trên mạng (Hỗ trợ cả Cartoon & Ảnh thật + Âm thanh thật)**: Tải sẵn về `public/assets/` với dung lượng nén cực nhỏ, cho phép chuyển đổi qua lại giữa **Hình Cartoon** và **Ảnh Thật**, đồng thời dễ dàng chép đè thêm hình/nhạc mới vào thư mục.
3. **Siêu nhẹ & Lưu trữ 100% `localStorage`**: Không cài thư viện animation/state cồng kềnh (Core JS + CSS gzipped `< 70 KB`), lazy-load hình và âm thanh theo từng màn, lưu toàn bộ dữ liệu người chơi trong 1 khóa JSON duy nhất trên `localStorage` (`< 1 KB`).

---

## 2. Chiến Lược Assets Từ Mạng & Tối Ưu Dung Lượng Siêu Nhẹ

> [!TIP]
> **Hỗ trợ song song 2 chế độ hình ảnh (`Cartoon` ↔ `Ảnh Thật`)**: Trẻ 2–3 tuổi rất thích hình hoạt hình rực rỡ, trong khi trẻ 3–5 tuổi học nhận diện con vật ngoài đời cực tốt qua ảnh thật. Phụ huynh hoặc bé có thể bấm nút đổi kiểu hình `Cartoon / Ảnh thật` ngay trên ứng dụng.

### 2.1. Nguồn Assets Mở & Kích Thước Nén (`scripts/fetch-assets.mjs`)
Script Node sẽ tự động tải và kiểm tra toàn bộ bộ assets chuẩn vào `public/assets/` để ứng dụng chạy mượt và offline được ngay:

| Loại Asset | Nguồn tải tự động (Open License) | Định dạng & Dung lượng | Thư mục lưu cục bộ |
| :--- | :--- | :--- | :--- |
| **Hình Động vật & Đồ vật (Cartoon)** | **Microsoft Fluent Emoji Color** & **Twemoji** (jsDelivr CDN, MIT / CC-BY-4.0) | `.svg` vector sắc nét ở `@3x` (`2 KB – 22 KB`/hình) | `public/assets/animals/cartoon/{id}.svg`<br>`public/assets/objects/{id}.svg` |
| **Hình Động vật (Ảnh thật)** | **Wikimedia Commons** (`330px` thumbnail chuẩn CC0 / CC-BY) | `.jpg` nén nhẹ (`18 KB – 35 KB`/ảnh) | `public/assets/animals/real/{id}.jpg` |
| **Tiếng kêu Động vật thật** | **Wikimedia Commons Audio** (bản transcode `.mp3` ngắn 1–2.5s) + fallback Web Audio Synth | `.mp3` (`15 KB – 45 KB`/file, tương thích gốc iOS Safari) | `public/assets/audio/animals/{id}.mp3` |
| **Giọng đọc (Động vật, Số 1–10, Màu sắc)** | File `.mp3` tùy chọn trong `public/assets/audio/{vi|en}/` + **iOS Web Speech API (`vi-VN` / `en-US`)** tích hợp sẵn (`0 KB` tải thêm) | `0 KB` mặc định (hỗ trợ bỏ thêm `.mp3` bất kỳ lúc nào) | `public/assets/audio/{vi|en}/{category}/{id}.mp3` |
| **Nhạc hiệu ứng & Nốt đếm số** | Tổng hợp trực tiếp bằng **Web Audio API** (`< 5 KB` mã nguồn, 0 file rác) | `0 KB` tài nguyên ngoài, độ trễ `< 5ms` | `src/audio/AudioEngine.ts` |

> [!NOTE]
> **Cơ chế "Bỏ file vào là nhận"**: Nếu sau này bạn tải bất kỳ ảnh `.png/.jpg/.webp/.svg` hoặc file tiếng `.mp3` nào từ trên mạng và đặt đúng tên (ví dụ `public/assets/animals/real/cat.jpg` hoặc `public/assets/audio/animals/cat.mp3`), game sẽ tự ưu tiên dùng file đó; nếu một file bị thiếu hoặc mạng lỗi khi tải, game tự động fallback sang SVG/WebAudio nội bộ để **không bao giờ hiện ảnh lỗi (broken image) hay mất tiếng**.

### 2.2. Kỹ Thuật Giữ WebApp Siêu Nhẹ (Performance Budget)
- **Zero Heavy Dependencies**: Chỉ dùng `react`, `react-dom` và `@tailwindcss/vite` (build ra CSS tĩnh ~12 KB). Không dùng Framer Motion, Lottie, Howler hay Redux.
- **Lazy Loading thông minh**:
  - Màn hình Map chỉ tải icon SVG siêu nhẹ (`< 100 KB` tổng trang đầu).
  - Ảnh thật (`real/*.jpg`) gắn `loading="lazy" decoding="async"` và chỉ tải của đúng 3–4 con vật xuất hiện trong màn đang chơi.
  - File âm thanh `.mp3` của con vật chỉ `fetch` + cache vào `Map<string, AudioBuffer>` khi vào màn Động vật hoặc chạm thẻ con vật đó.

---

## 3. Cấu Trúc Lưu Trữ `localStorage` (`< 1 KB`)

Toàn bộ tiến độ và tùy chỉnh được lưu duy nhất tại key `edu_kid_adventure_v1` trong `localStorage` (có bọc `try/catch` phòng chế độ Ẩn danh trên Safari iOS):

```ts
export interface PersistedGameData {
  version: 1;
  unlockedLevel: number;               // Mặc định: 1 (tối đa 12)
  starsByLevel: Record<number, 1 | 2 | 3>; // Số sao cao nhất đạt được ở từng level
  settings: {
    language: 'vi' | 'en' | 'bilingual'; // Mặc định: 'vi'
    visualStyle: 'cartoon' | 'real';      // Chuyển đổi hình Cartoon <-> Ảnh thật
    soundEnabled: boolean;                // Tiếng kêu, giọng đọc & SFX
    bgmEnabled: boolean;                  // Nhạc nền nhẹ nhàng
  };
}
```

---

## 4. Chuẩn UI/UX Cho Trẻ 2–5 Tuổi Trên iPad & iPhone 13 Pro Max

### 4.1. Chuẩn Cảm Ứng iOS Safari & Viewport
- **Khóa cuộn & zoom nhầm**: Dùng `100dvh`, `overflow: hidden` trong màn chơi, `overscroll-behavior: none`, `touch-action: manipulation`, đệm `env(safe-area-inset-top)` & `env(safe-area-inset-bottom)`.
- **Chống menu giữ tay trên iOS**: `-webkit-touch-callout: none`, `user-select: none`, `-webkit-tap-highlight-color: transparent`.
- **Kích thước vùng chạm lớn cho bé 2–5 tuổi**:
  - **iPhone 13 Pro Max (`428 × 926`)**: Lưới thẻ 2 cột lớn (`>= 150 × 150 pt`), nút điều hướng `>= 64 × 64 pt`, đường đi Map cuộn dọc mượt mà theo ngón cái.
  - **iPad (`768 × 1024` .. `1024 × 1366`)**: Khung thẻ lớn `190 × 190 pt` – `230 × 230 pt`, tự động dàn 2×2 hoặc 3×2 theo chiều dọc/ngang, nút Level trên Map `96 × 96 pt`.
- **Thao tác 1-Chạm (Tap-First) & Không Thua Cuộc (Zero-Fail)**:
  - Mọi câu hỏi đều tự đọc bằng giọng nói + nút **Loa lớn nhấp nháy**.
  - Chạm sai chỉ rung nhẹ thẻ (`wobble`) + tiếng `"boing"` nhẹ; sai 2 lần sẽ phát sáng viền gợi ý đáp án đúng.
  - Chạm đúng nổ pháo giấy CSS/Canvas nhẹ, phát tiếng kêu thật của con vật / đọc to màu sắc / đếm nốt nhạc tăng dần và trao **1–3 Sao**.

---

## 5. Luồng Màn Hình & Bản Đồ 12 Level (3 Vùng Đất)

```mermaid
flowchart TD
    A["Splash Screen (Nút PLAY lớn mở khóa iOS AudioContext)"] --> B["Bản Đồ Phiêu Lưu SVG (3 Vùng Đất - 12 Level)"]
    B --> W1["Vùng 1: Khu Rừng Động Vật (Level 1 - 4)"]
    B --> W2["Vùng 2: Thung Lũng Màu Sắc (Level 5 - 8)"]
    B --> W3["Vùng 3: Đảo Số Đếm (Level 9 - 12)"]
    B --> EX["Thẻ Học Tự Do (Chạm nghe Động vật / Màu sắc / Số 1-10 + Đổi Cartoon/Ảnh thật)"]
    B --> PG["Parent Gate (2 + 3 = ?) -> Đổi Cartoon/Ảnh thật, VN/EN, Mở khóa Map, Reset localStorage"]
    W1 & W2 & W3 --> GS["GameStage (5 câu/level + Loa đọc + Âm thanh tương tác)"]
    GS --> VM["Victory Modal (Lưu Sao vào localStorage + Mở Level kế)"]
    VM --> B
```

| Vùng đất | Level | Tên màn | Nội dung & Âm thanh |
| :--- | :---: | :--- | :--- |
| **1. Khu Rừng Động Vật** | **1** | Nông Trại Vui Vẻ | Gọi tên tìm Chó, Mèo, Gà, Vịt, Bò, Heo → Phát tiếng kêu `.mp3` thật + giọng đọc tên. |
| *(12 loài: có đủ cả Cartoon & Ảnh thật)* | **2** | Ai Kêu Thế Nhỉ? | Nghe tiếng kêu động vật phát ra → Chạm đúng bạn thú phát ra tiếng đó. |
| | **3** | Rừng Xanh & Biển Cả | Khám phá Sư tử, Voi, Khỉ, Ếch, Chim, Cá. |
| | **4** | Tìm Bóng Bạn Thú | Nhìn bóng đen (silhouette từ SVG cartoon) + nghe tiếng kêu gợi ý để đoán đúng con vật. |
| **2. Thung Lũng Màu Sắc** | **5** | Ba Màu Cơ Bản | Nhận biết **Đỏ, Vàng, Xanh dương** kèm giọng đọc tên màu rõ ràng. |
| *(8 màu rực rỡ + đồ vật minh họa)* | **6** | Vườn Màu Rực Rỡ | Mở rộng **Xanh lá, Cam, Tím, Hồng, Nâu** qua trò chọn đồ vật/trái cây cùng màu. |
| | **7** | Bong Bóng Sắc Màu | Chạm nổ các quả bóng bay đúng màu được giọng đọc xướng tên. |
| | **8** | Sắc Màu Quanh Bé | Ghép màu sắc với con vật & đồ vật quen thuộc (*"Tìm quả Táo màu Đỏ"*, *"Chú Vịt màu Vàng"*). |
| **3. Đảo Số Đếm** | **9** | Tập Đếm 1 – 3 | Chạm từng con vật để đếm thành tiếng *"Một... Hai... Ba!"* kèm nốt nhạc cao dần, rồi chọn số đúng. |
| *(Số 1 đến Số 10)* | **10** | Giỏ Quả Số 1 – 5 | Chạm hái đủ `1–5` quả vào giỏ với giọng đếm trực tiếp từng quả. |
| | **11** | Đoàn Tàu Số 1 – 10 | Đếm số lượng `6–10` và lắp toa số còn thiếu cho đoàn tàu. |
| | **12** | Đại Tiệc Ngôi Sao | Màn tổng hợp vui nhộn kết hợp **Động vật + Màu sắc + Số đếm**. |

---

## 6. Danh Sách File Triển Khai (Proposed Changes)

#### [NEW] package.json, tsconfig.json, vite.config.ts, index.html, public/manifest.webmanifest
- Cấu hình dự án siêu nhẹ (`react`, `react-dom`, `tailwindcss`, `@tailwindcss/vite`) và PWA meta cho iPhone 13 Pro Max & iPad.

#### [NEW] scripts/fetch-assets.mjs
- Script Node tải bộ Cartoon SVG (Fluent Emoji / Twemoji), Ảnh thật `330px` nén nhẹ (Wikimedia Commons) và file `.mp3` tiếng kêu động vật thật vào `public/assets/`, kèm báo cáo dung lượng từng file.

#### [NEW] src/types/game.ts & src/storage/progressStorage.ts
- Định nghĩa dữ liệu trò chơi và lớp đọc/ghi `localStorage` (`edu_kid_adventure_v1`) an toàn, gọn nhẹ.

#### [NEW] src/data/animals.ts, src/data/colors.ts, src/data/numbers.ts, src/data/levels.ts
- Dữ liệu 12 loài vật (đường dẫn ảnh `cartoonSrc`, `realSrc`, `soundSrc`, fallback emoji/SVG, tên `vi`/`en`, tiếng kêu), 8 màu sắc, số `1–10`, và 12 Level bản đồ.

#### [NEW] src/audio/AudioEngine.ts
- Bộ phát âm thanh mở khóa iOS Safari 1 chạm: phát `.mp3` tiếng kêu thật (có cache `AudioBuffer` + fallback synthesizer), đọc giọng nói `vi-VN` / `en-US` cho động vật, màu sắc, số đếm và phát âm thanh nốt nhạc/hiệu ứng.

#### [NEW] src/components/AssetImage.tsx
- Component hiển thị hình thông minh theo chế độ `cartoon` hoặc `real` (bo góc đẹp cho ảnh thật, lazy-load, tự động fallback về Cartoon SVG nếu ảnh mạng/cục bộ chưa có).

#### [NEW] src/components/SplashScreen.tsx, WorldMap.tsx, GameStage.tsx, ExploreDeck.tsx, VictoryModal.tsx, ParentGateModal.tsx
- Trọn bộ giao diện đi map, màn chơi, góc thẻ học tự do (có nút gạt nhanh `Cartoon / Ảnh thật` để bé đối chiếu hình vẽ với con vật ngoài đời), màn hình nhận sao và cổng cài đặt phụ huynh.

---

## 7. Kế Hoạch Kiểm Thử & Nghiệm Thu (Verification Plan)

1. **Kiểm tra tải & dung lượng Assets**: Chạy `node scripts/fetch-assets.mjs` → xác nhận ảnh Cartoon SVG, Ảnh thật JPG và file tiếng kêu `.mp3` tải đầy đủ vào `public/assets/` và kiểm tra tổng dung lượng gói build `npm run build` (`dist/` JS+CSS gzipped `< 70 KB`).
2. **Kiểm tra `localStorage`**: Chơi thắng Level 1, đổi chế độ `Ảnh thật` + ngôn ngữ → F5 tải lại trang → xác nhận sao, màn mở khóa và chế độ `Ảnh thật` được khôi phục nguyên vẹn từ `localStorage`.
3. **Kiểm tra UI/UX trên khung hình chuẩn**: Mở trình duyệt kiểm thử ở kích thước **iPhone 13 Pro Max (`428 × 926`)**, **iPad Dọc (`820 × 1180`)**, và **iPad Ngang (`1180 × 820`)** cho cả 2 chế độ `Cartoon` và `Ảnh thật`.
