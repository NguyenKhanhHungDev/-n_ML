# Ôn Tập Máy Học — 102 Câu Trắc Nghiệm & Giải Thích Dễ Nhớ

Trang web ôn tập tương tác và tổng hợp tài liệu môn **Máy Học (Machine Learning)** gồm **102 câu trắc nghiệm** bám sát **9 chủ đề thi**, kèm lời giải chi tiết bằng ngôn ngữ đơn giản và mẹo nhớ nhanh.

## Nội dung chính
- **49 câu đề thi trọng tâm** (`data_exam.js`, tài liệu gốc trong `tai_lieu/de_on_tap_ml_49_cau.md`).
- **53 câu trắc nghiệm sách giáo trình Wiley 2019** đúng 9 chủ đề (`data_wiley.js`, kèm 12 ghi chú đính chính các câu in lỗi trong sách và bài tập tự luận bảng số trong `tai_lieu/cau_hoi_sach_wiley_tieng_viet.md`).
- **Tài liệu trích xuất đầy đủ từ 32 ảnh đề thi** (`tai_lieu/de_on_tap_ml.md`).

## Tính năng trang web học tập
- **3 giao diện màu dịu mắt:** Giấy kem · Xanh dịu · Ban đêm.
- **4 chế độ học:**
  1. **Học & Giải thích:** Chọn đáp án kiểm tra ngay hoặc bật *Hiện sẵn đáp án* để đọc lướt ôn nhanh.
  2. **Luyện đề nhanh:** Ẩn đáp án cho tới khi chọn, tự gom các câu chọn sai vào mục *Câu sai / Cần ôn*.
  3. **Flashcard:** Lật thẻ bằng phím `Space`, chuyển câu bằng `←` / `→`, đánh dấu *Đã thuộc* hoặc *Cần ôn*.
  4. **Công thức & Mẹo nhớ:** Tóm tắt 6 nhóm công thức tính tay (k-NN, K-means/Silhouette, Entropy ID3, Nơ-ron/Gradient, MSE/SSE, SVM) và bảng ghép nhanh từ khóa → đáp án.
- **Chạy tốt 100% offline**, tự động lưu tiến độ học trên trình duyệt (`localStorage`).

## Cách mở học
1. **Mở trực tiếp trên máy:** Nhấp đúp file `index.html` bằng trình duyệt web bất kỳ (Chrome, Firefox, Edge).
2. **Hoặc bật GitHub Pages:** Vào *Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)* để học online ngay trên điện thoại và máy tính.

## Cấu trúc thư mục
```text
.
├── index.html                           # Trang web học tập chính (sẵn sàng cho GitHub Pages)
├── styles.css                           # Giao diện 3 bảng màu dịu mắt, responsive
├── app.js                               # Logic 4 chế độ học, lọc 9 chủ đề, tìm kiếm & lưu tiến độ
├── data_exam.js                         # 49 câu đề thi kèm giải thích chi tiết & mẹo nhớ
├── data_wiley.js                        # 53 câu sách Wiley kèm giải thích, mẹo nhớ & đính chính
└── tai_lieu/
    ├── de_on_tap_ml.md                  # Bản trích xuất đầy đủ từ 32 ảnh (67 câu + 17 đoạn cắt)
    ├── de_on_tap_ml_49_cau.md           # Bản lọc 49 câu sạch, không bị khuất
    └── cau_hoi_sach_wiley_tieng_viet.md # 53 câu TN + toàn bộ tự luận & bài tập bảng theo 9 chủ đề
```
