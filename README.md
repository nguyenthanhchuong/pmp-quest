# PMP Quest

Luyện thi PMP như chơi game. Câu hỏi song ngữ Anh - Việt (đề tiếng Anh giống đề
thi, bản Việt để đọc hiểu, giải thích bằng tiếng Việt). Chạy trên điện thoại, iPad
và máy tính; cài ra màn hình chính được.

Mở: https://nguyenthanhchuong.github.io/pmp-quest/

## Cách chơi

| Mục | Mô tả |
|---|---|
| **Bản đồ** | Chia theo 3 domain (People, Process, Business Environment). Mỗi màn 5 câu, 3 mạng: sai 3 câu là thua. Không sai câu nào được 3 sao. Qua màn (từ 1 sao) mở màn kế tiếp |
| **Ôn tập** | Câu sai quay lại theo hộp Leitner 1-5 (hạn 0, 1, 3, 7, 14 ngày). Câu mới trả lời đúng vào hộp 2, sai về hộp 1; chỉ lên hộp khi đúng và đã đến hạn |
| **Thi thử** | Bấm giờ, không có đáp án giữa chừng, nộp bài mới xem kết quả theo domain kèm giải thích các câu sai |
| **Thưởng** | XP (10/câu đúng ở màn, 5 khi ôn, 3 khi thi thử, 10/sao, 20 khi đạt mục tiêu ngày), cấp độ, chuỗi ngày học, huy hiệu |

Phím tắt trên máy tính: A-D hoặc 1-4 để chọn đáp án, Enter để đi tiếp.

## Thêm câu hỏi

Sửa `questions.js` (mẫu cấu trúc ở đầu file): mã `P` = People, `R` = Process,
`B` = Business Environment; đúng 4 đáp án; `a` là vị trí đáp án đúng (0-3); mọi chữ
đều có cả `en` và `vi`. Xong mở `test.html` — nó kiểm tra cấu trúc cả ngân hàng và
báo câu nào sai. Rồi **tăng số `?v=` của `questions.js`** trong `index.html` và `sw.js`,
tăng `CACHE_VERSION` trong `sw.js`.

Tất cả câu hỏi là câu **gốc** viết theo phạm vi kiến thức, không chép từ đề của
PMI hay các khoá luyện thi, và chưa được PMI kiểm duyệt. Câu nghi ngờ thì bấm
"Báo câu sai" trong app, danh sách nằm ở mục Tiến độ.

## Số liệu chưa kiểm chứng

- **Đã đối chiếu** trên trang pmi.org ngày 03/12/2026: đề thi 180 câu, 240 phút, ba
  domain People / Process / Business Environment.
- **Chưa kiểm chứng**: tỷ lệ phần trăm từng domain (đang dùng 42/50/8 để chọn câu
  thi thử, sửa ở `DOMAIN_WEIGHT` trong `logic.js`) và phiên bản đề cương áp dụng cho
  kỳ thi 26/01/2027. Trang PMI chỉ liệt kê tên domain, bản PDF đề cương cần tải về
  đối chiếu.
- Mốc 70% trong kết quả thi thử là mốc tự đặt để theo dõi, không phải điểm chuẩn của PMI.

## Cấu trúc

- `questions.js` — ngân hàng câu hỏi.
- `logic.js` — toàn bộ luật chơi (ôn ngắt quãng, XP, sao, chuỗi ngày, chọn câu thi thử,
  kiểm tra ngân hàng), không đụng DOM.
- `test.html` — mở là chạy hơn 40 phép thử, gồm cả phép thử đối chứng cho bộ kiểm tra.
- `app.js` / `index.html` / `style.css` — giao diện, sáng/tối theo hệ thống.
- `sw.js` — service worker ưu tiên mạng, cache chỉ dự phòng khi mất mạng.

Tiến độ lưu trong `localStorage` (khoá `pmpq_state`), có nút xuất/nhập tệp JSON ở mục Tiến độ.
