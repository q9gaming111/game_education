# Thư mục Assets (Hình Ảnh & Âm Thanh)

Bạn có thể tải bất kỳ hình ảnh hoặc âm thanh nào từ mạng và chép đè trực tiếp vào các thư mục dưới đây mà không cần sửa code:

- `public/assets/animals/cartoon/{id}.svg` — Hình hoạt hình của 12 con vật (`dog`, `cat`, `chicken`, `duck`, `cow`, `pig`, `lion`, `elephant`, `monkey`, `frog`, `bird`, `fish`).
- `public/assets/animals/real/{id}.jpg` — Ảnh chụp thật của 12 con vật (khuyên dùng kích thước ~330px–500px để WebApp luôn tải nhanh trên iPhone/iPad).
- `public/assets/objects/{id}.svg` — Hình minh họa đồ vật / hoa quả cho chủ đề Màu sắc & Số đếm.
- `public/assets/audio/animals/{id}.mp3` (hoặc `.wav`) — Tiếng kêu động vật thật (ngắn 1–2.5 giây, tự động cập nhật trong `manifest.json` hoặc chép đè trực tiếp file `.mp3`).
- `public/assets/audio/voice/vi/{key}.mp3` & `public/assets/audio/voice/en/{key}.mp3` — Bộ giọng đọc người dẫn truyện tự nhiên (tạo sẵn bằng Microsoft Neural `vi-VN-HoaiMyNeural` & `en-US-AnaNeural` qua lệnh `npm run generate-voices`, có thể chép đè bất kỳ file `.mp3` thu âm riêng nào).
