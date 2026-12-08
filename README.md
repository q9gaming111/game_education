<!-- CI/CD trigger: Đảo Nhí Phiêu Lưu -->
# Đảo Nhí Phiêu Lưu — WebApp Game Giáo Dục Cho Bé 2–5 Tuổi

Trò chơi giáo dục tương tác dạng bản đồ phiêu lưu hoạt hình (Cartoon Adventure Map) tối ưu cho **iPad** và **iPhone 13 Pro Max** (hỗ trợ PWA Fullscreen trên iOS Safari, lưu tiến độ 100% qua `localStorage`).

## Tính năng chính
- **Bản đồ Hoạt hình Phiêu lưu 2 tầng (122 màn chơi)**:
  - **Bản đồ Quần Đảo Chủ Đề (Cartoon Archipelago Map)**: 4 hòn đảo địa hình 3D nổi trên đại dương có sóng biển, mây trôi, thuyền buồm, la bàn và đường hải trình chuyển động (**Thế Giới Động Vật**, **Thung Lũng Màu Sắc**, **Đảo Chữ Số 1–10**, **Đảo Hình Khối**).
  - **Bản đồ Đường Phiêu Lưu Dọc**: Đường mòn phiêu lưu chia chặng kèm thanh nhảy nhanh `Chặng 1–10` với `100` màn Động vật, `5` màn Màu sắc, `5` màn Chữ số và `12` màn Kéo khối hình (mở khóa độc lập từng chủ đề).
- **100 loài động vật & 100 bài tập đa dạng**: Nông trại (20), Rừng xanh (34), Chim trời (14), Dưới biển (19), Côn trùng (13) — hỗ trợ chuyển đổi trực tiếp giữa **🎨 Hoạt hình (Cartoon SVG)** và **📷 Ảnh thật ngoài đời** qua 7 dạng bài tập (tìm tên, nghe tiếng kêu, đoán bóng, môi trường sống, món ăn yêu thích, đố đặc điểm, ghép đôi hình mẫu).
- **Chủ đề Kéo Thả Khối Hình (`Đảo Hình Khối` — 12 màn)**: Kéo-thả trực quan 60fps bằng Pointer Events trên cảm ứng & chuột: thả 8 khối hình cơ bản vào khuôn bóng, phân loại khối To/Nhỏ & Màu sắc, và lắp ghép 8 đồ vật (Ngôi nhà, Cây thông, Đoàn tàu, Thuyền buồm, Tên lửa, Robot, Cây kem, Lâu đài).
- **Nhận diện mặt chữ số `1–10` thuần túy**: tập trung nhận diện dáng chữ số, không phép tính.
- **Âm thanh tuần tự & Giọng đọc Nữ Miền Nam (`vi-VN-HoaiMyNeural`)**:
  - `472` file giọng đọc Tiếng Việt 100% Miền Nam + `472` file Tiếng Anh (hỗ trợ chế độ Tiếng Việt / English / Song ngữ).
  - Phát tiếng kêu động vật thật trước khi đọc câu hỏi; sau khi chọn đúng đợi con vật kêu xong & đọc trọn chú thích đáp án rồi mới sang câu tiếp.
- **Thẻ Học Tự Do (`ExploreDeck` 4 tab: Động vật / Màu sắc / Chữ số / Hình khối) & Cổng Phụ Huynh nhấn giữ 2 giây** (tối ưu 60fps không `backdrop-blur`).

## Chạy & Kiểm thử
```bash
npm install
npx vite --host       # Chạy dev server mở bằng Safari trên iPhone/iPad qua mạng LAN
npm run audit:assets  # Kiểm tra 100 loài động vật, 8 hình khối & 100% giọng đọc Miền Nam
npm run build         # Kiểm tra TypeScript & build production (dist/)
npm run test:ui       # Chạy bộ automation test UI/UX Playwright (6 kịch bản)
```

## Tải lại Assets / Giọng đọc (tùy chọn)
```bash
npm run fetch-assets                  # Tải lại 100 hình Cartoon SVG, Ảnh thật Wikimedia, 8 hình khối & tiếng kêu
python3 scripts/update_animal_sounds.py # Cập nhật tiếng kêu động vật thật đã cắt chuẩn hóa
npm run generate-voices               # Tạo bộ giọng đọc MP3 (vi-VN-HoaiMyNeural & en-US-AnaNeural)
```
