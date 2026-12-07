<!-- CI/CD trigger: Đảo Nhí Phiêu Lưu -->
# Đảo Nhí Phiêu Lưu — WebApp Game Giáo Dục Cho Bé 2–5 Tuổi

Trò chơi giáo dục tương tác dạng bản đồ phiêu lưu tối ưu cho **iPad** và **iPhone 13 Pro Max** (hỗ trợ PWA Fullscreen trên iOS Safari, lưu tiến độ 100% qua `localStorage`).

## Tính năng chính
- **Bản đồ 2 tầng (20 màn chơi)**:
  - **Map Chủ Đề Ngang**: 3 hòn đảo xếp ngang (**Thế Giới Động Vật**, **Thung Lũng Màu Sắc**, **Đảo Chữ Số 1–10**).
  - **Map Level Dọc**: Chạm vào từng chủ đề để mở bản đồ đường uốn lượn dọc gồm `10` màn Động vật, `5` màn Màu sắc, và `5` màn Chữ số (mở khóa độc lập từng chủ đề).
- **36 loài động vật đa môi trường**: Nông trại (9), Rừng xanh (9), Chim trời (4), Dưới biển (8), Côn trùng (6) — hỗ trợ chuyển đổi trực tiếp giữa **🎨 Hoạt hình (Cartoon SVG)** và **📷 Ảnh thật ngoài đời**.
- **Nhận diện mặt chữ số `1–10` thuần túy**: tập trung nhận diện dáng chữ số, không phép tính.
- **Âm thanh tuần tự & Giọng đọc Nữ Miền Nam (`vi-VN-HoaiMyNeural`)**:
  - `202` file giọng đọc Tiếng Việt 100% Miền Nam + `202` file Tiếng Anh (hỗ trợ chế độ Tiếng Việt / English / Song ngữ).
  - Phát tiếng kêu động vật thật trước khi đọc câu hỏi; sau khi chọn đúng đợi con vật kêu xong & đọc trọn chú thích đáp án rồi mới sang câu tiếp.
- **Thẻ Học Tự Do (`ExploreDeck`) & Cổng Phụ Huynh nhấn giữ 2 giây** (tối ưu 60fps không `backdrop-blur`).

## Chạy & Kiểm thử
```bash
npm install
npx vite --host       # Chạy dev server mở bằng Safari trên iPhone/iPad qua mạng LAN
npm run build         # Kiểm tra TypeScript & build production (dist/)
npm run test:ui       # Chạy bộ automation test UI/UX Playwright (5 kịch bản)
```

## Tải lại Assets / Giọng đọc (tùy chọn)
```bash
npm run fetch-assets                  # Tải lại hình Cartoon SVG, Ảnh thật Wikimedia & tiếng kêu
python scripts/update_animal_sounds.py # Cập nhật 10 tiếng kêu động vật thật đã cắt chuẩn hóa
npm run generate-voices               # Tạo bộ giọng đọc MP3 (vi-VN-HoaiMyNeural & en-US-AnaNeural)
```
