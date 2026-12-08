# Bộ Câu Hỏi Trắc Nghiệm Ôn Tập Máy Học (Trích Xuất Từ Google Drive `ML`)

- **Nguồn:** Thư mục Google Drive [ML](https://drive.google.com/drive/folders/1o_JEW64GvW4U2Iiw8gyYoPjMqEztTr1T) — tổng cộng **32 ảnh** (`1.jpg` – `30.jpg`, trong đó có 2 ảnh trùng tên `17.jpg` và 2 ảnh trùng tên `18.jpg`, đều là các trang khác nhau nên được ký hiệu là `17_1.jpg`, `17_2.jpg`, `18_1.jpg`, `18_2.jpg`).
- **Tài liệu gốc trong ảnh:** Đề thi trắc nghiệm *Mã đề 006* (16 trang, 100 câu).
- **Quy ước ghi chú trong file:**
  - Các câu trùng lặp giữa nhiều ảnh đã được **gộp và loại bỏ trùng**; các câu bị tách qua 2 ảnh liên tiếp (`Câu 14`, `Câu 83`, `Câu 90`) đã được **ghép hoàn chỉnh**.
  - Các câu có nhãn `[Có dấu X đỏ]` là những câu bị gạch dấu X đỏ trên ảnh gốc (thường là câu bỏ qua/ngoài phạm vi ôn tập); nội dung vẫn được trích xuất đầy đủ để tiện đối chiếu.
  - Phần cuối (**Phần 2**) lưu giữ các đoạn câu hỏi bị cắt mép trên/dưới và không có bản đầy đủ ở ảnh khác.
- **Lưu ý đầu đề (từ `01.jpg`):**
  - *Các số thực được hiển thị với dấu `.` phân tách phần nguyên và phần thực.*
  - *Trong tất cả các câu hỏi, thí sinh chỉ cần chọn một đáp án duy nhất và chọn đáp án sai không bị trừ điểm.*

---

## Phần 1: Các Câu Hỏi Đầy Đủ (67 câu)

### Câu 1 *(Nguồn: 01.jpg)*
Trong mạng nơ-ron, chuẩn hóa lô (Batch Normalization) thường được đặt ở đâu?
- **A.** Trước hàm kích hoạt ReLU và sau lớp tuyến tính (Linear)
- **B.** Sau ReLU
- **C.** Sau lớp bỏ ngẫu nhiên (dropout)
- **D.** Trước lớp đầu vào (input layer)

### Câu 2 *(Nguồn: 01.jpg)*
Thành phần nào sau đây là một tham số có thể học trong một lớp tích chập?
- **A.** Kích thước của dữ liệu đầu vào
- **B.** Các giá trị trong bộ lọc
- **C.** Kích thước bước nhảy
- **D.** Kích thước padding

### Câu 3 *(Nguồn: 01.jpg, 02.jpg)*
Nếu mất mát (loss) không giảm sau 5 vòng lặp (epoch) đầu tiên dù tỷ lệ học là 0.001, bạn nên làm gì đầu tiên?
- **A.** Dừng lại và chọn mô hình khác
- **B.** Kiểm tra lại quy trình dữ liệu (data pipeline), tăng cường dữ liệu (augmentation) và bộ tối ưu
- **C.** Tăng tỷ lệ học lên 0.1
- **D.** Tăng số lớp của mô hình

### Câu 4 *(Nguồn: 01.jpg, 02.jpg)*
Hạn chế lớn nhất khi tinh chỉnh (fine-tune) toàn bộ mô hình GPT là gì?
- **A.** Không dùng được tiếng Việt
- **B.** Cần tài nguyên tính toán rất lớn
- **C.** Không dùng được API
- **D.** Không sinh được ảnh

### Câu 5 *(Nguồn: 02.jpg)*
Khi muốn trích xuất đặc trưng (features) từ ResNet50, bạn nên làm gì?
- **A.** Sử dụng bộ tối ưu Adam
- **B.** Sử dụng đầu ra từ lớp gần cuối (ví dụ: avgpool, penultimate, ...)
- **C.** Thêm nhiều lớp bỏ ngẫu nhiên (dropout)
- **D.** Thêm lớp kết nối đầy đủ siêu tốc (fully connected) mới

### Câu 7 *(Nguồn: 03.jpg)*
Điều nào sau đây là ĐÚNG khi so sánh SVM (support vector machine) với k-NN?
- **A.** Cả hai phương pháp chỉ được sử dụng cho các bài toán phân loại (không phải hồi quy)
- **B.** Huấn luyện SVM có thể tốn kém về mặt tính toán, đặc biệt đối với các bộ dữ liệu lớn, trong khi huấn luyện k-NN không liên quan đến quy trình huấn luyện rõ ràng
- **C.** SVM luôn tốt hơn k-NN trên mọi tập dữ liệu
- **D.** Dự đoán của cả hai phương pháp đều chậm vì cả hai đều cần xử lý tất cả các mẫu dữ liệu huấn luyện để dự đoán mẫu dữ liệu mới

### Câu 8 *(Nguồn: 03.jpg)*
Đối với SVM (support vector machine) phi tuyến, để dự đoán, đáp án nào đúng.
- **A.** Cần sử dụng cùng hàm chuyển đổi tương tự với giai đoạn huấn luyện
- **B.** Sử dụng một hàm chuyển đổi khác với giai đoạn huấn luyện
- **C.** SVM phi tuyến luôn tốt hơn SVM tuyến tính trong mọi tập dữ liệu
- **D.** Không cần hàm chuyển đổi

### Câu 11 *(Nguồn: 04.jpg)*
Trong Pandas, phương thức nào dùng để lấy 5 dòng đầu tiên của DataFrame?
- **A.** `df.head()`
- **B.** `df.take(5)`
- **C.** `df.top()`
- **D.** `df.first(5)`

### Câu 12 *(Nguồn: 04.jpg)*
Thuật toán học máy nào sau đây là phổ biến và hiệu quả, dựa trên ý tưởng bagging?
- **A.** XGBoost
- **B.** Hồi quy tuyến tính (Linear Regression)
- **C.** Cây quyết định (Decision Tree)
- **D.** Rừng ngẫu nhiên (Random Forest)

### Câu 13 *(Nguồn: 04.jpg)*
Kỹ thuật nào sau đây được sử dụng để giảm ảnh hưởng của nhiễu và ngoại lệ trong tập dữ liệu?
- **A.** Phân tích thành phần chính (Principal Component Analysis - PCA)
- **B.** Chính quy hóa (Regularization)
- **C.** Xác thực chéo (Cross-validation)
- **D.** Trích xuất đặc trưng (Feature extraction)

### Câu 14 *(Nguồn: ghép từ 04.jpg và 05.jpg; phần đầu trên 04.jpg có dấu X đỏ)*
Trong xử lý ngôn ngữ tự nhiên, đâu là thứ tự đúng của các bước xử lý cơ bản sau đây?
1. Tách từ (Tokenization)
2. Chuẩn hóa văn bản (Normalization)
3. Rút gọn từ (Stemming)
4. Gán nhãn từ loại (Part-of-speech tagging)

- **A.** $2 \rightarrow 1 \rightarrow 4 \rightarrow 3$
- **B.** $2 \rightarrow 1 \rightarrow 3 \rightarrow 4$
- **C.** $1 \rightarrow 3 \rightarrow 2 \rightarrow 4$
- **D.** $1 \rightarrow 2 \rightarrow 4 \rightarrow 3$

### Câu 15 *(Nguồn: 05.jpg)*
Tại sao learning rate thích ứng lại hữu ích trong thực tế?
- **A.** Làm mô hình huấn luyện ngẫu nhiên hơn
- **B.** Tự động điều chỉnh tốc độ học theo tham số cụ thể
- **C.** Tránh tràn số
- **D.** Hạn chế overfitting

### Câu 16 `[Có dấu X đỏ]` *(Nguồn: 05.jpg, 06.jpg)*
An là một học sinh giỏi toán. Khi biết rằng các mô hình ngôn ngữ lớn (LLM) có thể giải được những bài toán phức tạp, An đã thử nghiệm nhưng kết quả không như mong đợi. Tuy nhiên, sau khi tìm hiểu và áp dụng kỹ thuật Chain-of-Thought, An nhận thấy mô hình bắt đầu giải đúng nhiều bài toán hơn. Vậy, kỹ thuật Chain-of-Thought là gì?
- **A.** Yêu cầu mô hình trả lời càng ngắn gọn càng tốt để tiết kiệm tài nguyên
- **B.** Huấn luyện mô hình dự đoán từ tiếp theo bằng dữ liệu song ngữ
- **C.** Yêu cầu mô hình sinh câu hỏi thay vì câu trả lời
- **D.** Thúc đẩy mô hình giải bài toán bằng cách liệt kê từng bước suy luận trung gian

### Câu 17 *(Nguồn: 06.jpg)*
Trọng số các thuộc tính trong k-NN được được thực hiện bằng: *(nguyên văn trên đề ghi lặp "được được")*
- **A.** Cập nhật giá trị thuộc tính của mẫu dữ liệu theo các trọng số khác nhau
- **B.** Thuộc tính quan trọng hơn được thêm vào bởi trọng số lớn hơn
- **C.** Điều chỉnh phép tính khoảng cách bằng cách nhân từng thuộc tính với trọng số
- **D.** Một ma trận trọng số được sử dụng để tính toán các hàng xóm

### Câu 18 *(Nguồn: 06.jpg)*
Chúng ta muốn phân 7 điểm dữ liệu vào trong 3 cụm sử dụng thuật toán K-means (với khoảng cách Euclid). Giả sử rằng sau vòng lặp đầu tiên, các cụm C1, C2 và C3 chứa các điểm dữ liệu sau (trong không gian 2 chiều): C1 chứa 2 điểm dữ liệu: `(0,6)`, `(6,0)`; C2 chứa 3 điểm dữ liệu: `(2,2)`, `(4,4)`, `(6,6)`; C3 chứa 2 điểm dữ liệu: `(5,5)`, `(7,7)`. Tâm của 3 cụm sẽ là?
- **A.** C1: `(0,0)`, C2: `(48,48)`, C3: `(35,35)`
- **B.** C1: `(3,3)`, C2: `(4,4)`, C3: `(6,6)`
- **C.** C1: `(6,6)`, C2: `(12,12)`, C3: `(12,12)`
- **D.** C1: `(3,3)`, C2: `(6,6)`, C3: `(12,12)`

### Câu 19 *(Nguồn: 06.jpg)*
GloVe là một phương pháp nhúng từ (word embedding). Phát biểu nào sau đây mô tả đúng cách mà nhúng từ GloVe được tạo ra?
- **A.** Được tạo ra trong quá trình dịch máy
- **B.** Sử dụng cơ chế chú ý (attention) để tạo vector
- **C.** Được huấn luyện từ ma trận đồng xuất hiện (co-occurrence matrix) toàn cục
- **D.** Một dạng vector gồm các số 0 và một số 1 (one-hot vector)

### Câu 24 *(Nguồn: 07.jpg, 08.jpg)*
Giả sử rằng bạn sử dụng phương pháp 1-láng giềng gần nhất (1-NN) để dự đoán nhãn lớp cho dữ liệu $x$, dựa trên tập huấn luyện $D$ và thước đo khoảng cách $d$. 1-NN sẽ đưa ra dự đoán nào cho $x$?
- **A.** $y^*$ trong đó $(a^*, y^*) = \arg\min_{(a,y) \in D} d(x, y)$
- **B.** $y^*$ trong đó $(a^*, y^*) = \arg\min_{(a,y) \in D} d(x, a)$
- **C.** $a^*$ trong đó $(a^*, y^*) = \arg\min_{(a,y) \in D} d(x, a)$
- **D.** $y^*$ trong đó $(a^*, y^*) = \min_{(a,y) \in D} d(x, a)$

### Câu 25 *(Nguồn: 07.jpg, 08.jpg)*
Xét tập huấn luyện gồm 8 mẫu dưới đây. Mỗi mẫu được mô tả bằng 3 đặc trưng số $(F1, F2, F3)$ và thuộc về một trong ba lớp.

| ID | F1 | F2 | F3 | Lớp |
| :---: | :---: | :---: | :---: | :--- |
| S1 | 2 | 2 | 0 | Đỏ |
| S2 | 1 | 3 | 1 | Đỏ |
| S3 | 0 | 2 | 2 | Đỏ |
| S4 | 8 | 7 | 7 | Xanh dương |
| S5 | 9 | 6 | 6 | Xanh dương |
| S6 | 7 | 7 | 8 | Xanh dương |
| S7 | 5 | 2 | 5 | Xanh lá |
| S8 | 6 | 1 | 4 | Xanh lá |

Sử dụng thuật toán K-láng giềng gần nhất (k-NN) với khoảng cách Euclid và $k = 3$, lớp nào sẽ được dự đoán cho điểm truy vấn $Q = (6, 2, 6)$?
- **A.** Xanh dương
- **B.** Đỏ
- **C.** Xanh lá
- **D.** Hòa thuật toán không thể quyết định

### Câu 30 *(Nguồn: 09.jpg)*
Học tự giám sát (self-supervised learning) thường sử dụng phương pháp nào?
- **A.** Đầu phân loại (classification head)
- **B.** Phân cụm (clustering)
- **C.** Tăng cường dữ liệu (augmentation) và mất mát đối lập (contrastive loss)
- **D.** Gắn nhãn thủ công

### Câu 31 *(Nguồn: 09.jpg)*
Chuẩn hóa rất quan trọng đối với k-NN vì
- **A.** Giúp tránh được vấn đề một thuộc tính có thể đóng vai trò quyết định, lấn át các thuộc tính khác.
- **B.** Nó biến đổi các giá trị thuộc tính thành phạm vi $[0, 1]$ để dễ dàng tính toán.
- **C.** Nó cho phép so sánh và phân tích có ý nghĩa giữa các biến.
- **D.** Nó cần thiết để tính toán khoảng cách giữa các mẫu dữ liệu.

### Câu 32 `[Có dấu X đỏ]` *(Nguồn: 09.jpg)*
Cho bản đồ đặc trưng sau. Giá trị ở vị trí $(0,0)$ của bản đồ đặc trưng đầu ra sau khi áp dụng lớp gộp trung bình (Average Pooling) với kích thước cửa sổ $3 \times 3$ và bước nhảy 2 là:

```python
[[10,  20,  30,  40],   # lưu ý: số 20 bị nét X đỏ che, suy ra theo quy luật +10
 [50,  60,  70,  80],   # lưu ý: chữ số 7 của 70 bị nét X đỏ che
 [90,  100, 110, 120],  # lưu ý: số 110 bị nét X đỏ che
 [130, 140, 150, 160]]  # lưu ý: 150, 160 bị nét X đỏ che một phần
```

- **A.** 55
- **B.** 70
- **C.** 60
- **D.** 50

### Câu 37 *(Nguồn: 10.jpg)*
Dựa trên tập dữ liệu trong Bảng 1 dưới đây để xây dựng cây quyết định, hãy tính xấp xỉ entropy $H(\text{Passed})$. Cây quyết định này dự đoán liệu sinh viên có qua môn hay không (T là có, F là không), dựa trên điểm CGPA (H: cao, M: trung bình, L: thấp) và việc có ôn tập hay không (T hoặc F).

| CGPA | Ôn tập | Qua môn |
| :---: | :---: | :---: |
| H | F | T |
| H | T | T |
| M | F | F |
| M | T | T |
| L | F | F |
| L | T | T |

- **A.** 0.66
- **B.** 1.92
- **C.** 0.92
- **D.** 1.32

### Câu 40 *(Nguồn: 11.jpg, 12.jpg)*
Khi huấn luyện mạng nơ-ron đa tầng (MLP) bằng phương pháp tối ưu hóa theo lô nhỏ (mini-batch SGD), bạn cần làm gì sau mỗi vòng lặp (epoch) để đảm bảo mô hình học hiệu quả và tránh thiên lệch?
- **A.** Xáo trộn dữ liệu (shuffle) huấn luyện
- **B.** Sử dụng toàn bộ dữ liệu (full-batch) để cập nhật trọng số
- **C.** Đặt lại trọng số về giá trị ban đầu
- **D.** Chuyển sang sử dụng bộ tối ưu Adam

### Câu 41 `[Có dấu X đỏ]` *(Nguồn: 11.jpg, 12.jpg)*
Với Lấy mẫu phủ định (Negative Sampling), các mẫu sẽ được chọn như thế nào?
- **A.** Là các từ có độ tương đồng ngữ nghĩa cao với từ mục tiêu.
- **B.** Là các từ gần nhất với từ ngữ cảnh trong văn bản.
- **C.** Là các từ có nhãn đúng trong tập huấn luyện.
- **D.** Được chọn ngẫu nhiên từ toàn bộ từ vựng, thường theo một phân phối cố định.

### Câu 42 *(Nguồn: 11.jpg, 12.jpg)*
Cho trước tập dữ liệu không có nhãn gồm $N$ điểm dữ liệu: $\{x_1, x_2, \dots, x_N\}$. Chúng ta chạy K-means với 50 lần khởi tạo ngẫu nhiên tâm cụm khác nhau (luôn với cùng số lượng tâm cụm $K$) và thu được 50 bộ tâm cụm khác nhau. Đâu là cách được gợi ý cho việc chọn 1 kết quả từ 50 kết quả trên để sử dụng?
- **A.** Chọn kết quả mà $\frac{1}{N}\sum_{i=1}^{N} ||x_i - m_{z_i}||^2$ đạt giá trị nhỏ nhất trong 50 lần, với $m_{z_i}$ là tâm cụm mà $x_i$ được gán vào.
- **B.** Chọn lần chạy thứ mấy cũng có thể tốt
- **C.** Luôn chọn lần cuối cùng (thứ 50), vì lần này có khả năng đã hội tụ thành một giải pháp tốt
- **D.** Chỉ có cách duy nhất để chọn là yêu cầu dữ liệu phải có nhãn $y_i$

### Câu 44 *(Nguồn: 13.jpg)*
Tỷ lệ học thích ứng (adaptive learning rate) như AdaGrad, RMSProp, Adam giúp gì cho mô hình?
- **A.** Giảm kích thước mô hình
- **B.** Tăng kích thước lô (batch size)
- **C.** Giảm số vòng lặp (epoch) cần thiết
- **D.** Tự động điều chỉnh tốc độ học cho từng tham số

### Câu 45 `[Có dấu X đỏ]` *(Nguồn: 13.jpg)*
Trong tối ưu hóa theo lô nhỏ (mini-batch SGD), nếu kích thước lô (batch size) quá nhỏ, hệ quả thường gặp là gì?
- **A.** Giảm thời gian huấn luyện
- **B.** Gradient quá nhiễu, gây dao động
- **C.** Độ chính xác tăng nhanh
- **D.** Không ảnh hưởng

### Câu 46 `[Có dấu X đỏ trên 13.jpg]` *(Nguồn: 13.jpg, 14.jpg)*
Những chiến lược nào có thể giúp giảm vấn đề quá khớp (overfitting) trong cây quyết định?
- i. Giới hạn độ sâu tối đa của cây
- ii. Áp đặt số lượng mẫu tối thiểu tại các nút lá
- iii. Cắt tỉa cây (pruning)
- iv. Đảm bảo mỗi nút lá chứa duy nhất một lớp

- **A.** Không có lựa chọn nào đúng
- **B.** Tất cả
- **C.** (i), (ii) và (iii)
- **D.** (i), (iii), (iv)

### Câu 47 *(Nguồn: 13.jpg, 14.jpg)*
Một nơ-ron có 3 đầu vào với trọng số lần lượt là 1, 4 và 3, không có bias. Hàm truyền là hàm tuyến tính với hằng số tỷ lệ bằng 3. Các đầu vào lần lượt là 4, 8 và 5. Đầu ra sẽ là bao nhiêu?
- **A.** 162
- **B.** 153
- **C.** 139
- **D.** 160

### Câu 48 *(Nguồn: 14.jpg)*
Gradient của hàm số $2x^2 - 3y^2 + 4y - 10$ tại điểm $(0, 0)$ là gì?
- **A.** $1i + 10j$
- **B.** $2i - 3j$
- **C.** $-3i + 4j$
- **D.** $0i + 4j$

### Câu 49 `[Có dấu X đỏ]` *(Nguồn: 14.jpg)*
Khi huấn luyện mô hình phân loại nhiều lớp với tập dữ liệu mất cân bằng về nhãn lớp, nếu lớp hiếm (ít dữ liệu huấn luyện) gần như không được dự đoán, cách xử lý phù hợp là gì?
- **A.** Giảm số vòng lặp (epoch)
- **B.** Xóa lớp hiếm khỏi dữ liệu
- **C.** Tăng bỏ ngẫu nhiên (dropout)
- **D.** Sử dụng hàm mất mát có trọng số

### Câu 50 `[Có dấu X đỏ]` *(Nguồn: 14.jpg, 15.jpg)*
Khi tinh chỉnh (fine-tune) MobileNetV2 trên tập dữ liệu nhỏ, bước đầu tiên bạn nên làm là gì để tối ưu hóa hiệu suất?
- **A.** Tăng số lớp
- **B.** Thay toàn bộ mô hình
- **C.** Đóng băng (freeze) các lớp đầu tiên
- **D.** Tăng tỷ lệ học (learning rate)

### Câu 51 `[Có dấu X đỏ]` *(Nguồn: 14.jpg, 15.jpg)*
Khi huấn luyện bằng PyTorch, nếu GPU bị đầy bộ nhớ (Out-of-Memory - OOM), bạn nên thử gì đầu tiên?
- **A.** Chuyển sang dùng CPU
- **B.** Thêm bỏ ngẫu nhiên (dropout)
- **C.** Dùng mô hình lớn hơn
- **D.** Giảm kích thước lô (batch size) hoặc dùng tích lũy gradient (gradient accumulation)

### Câu 52 *(Nguồn: 15.jpg)*
Phương pháp nào sau đây KHÔNG thuộc nhóm học có giám sát?
- **A.** Cây quyết định
- **B.** Hồi quy tuyến tính với Ridge
- **C.** Naive Bayes
- **D.** K-means

### Câu 53 *(Nguồn: 15.jpg)*
Phát biểu nào sau đây là đúng về giải thuật học láng giềng gần nhất?
- **A.** Chỉ được sử dụng cho bài toán hồi quy
- **B.** Thuộc lớp bài toán học tham số
- **C.** Chỉ được sử dụng cho bài toán phân loại
- **D.** Được sử dụng cho cả bài toán phân loại và bài toán hồi quy

### Câu 54 *(Nguồn: 15.jpg)*
Mục đích chính của việc tăng cường dữ liệu trong huấn luyện mô hình học máy/học sâu là gì?
- **A.** Tăng tốc độ huấn luyện mô hình
- **B.** Giảm số lượng tham số của mô hình
- **C.** Giảm kích thước vật lý của tập dữ liệu gốc
- **D.** Cải thiện khả năng tổng quát hóa của mô hình

### Câu 58 *(Nguồn: 16.jpg, 17_1.jpg)*
Quan sát hai ma trận nhầm lẫn (Confusion Matrix) dưới đây, nhận định nào sau đây là chính xác nhất trong số các lựa chọn được đưa ra?

**Confusion Matrix - Train Set**

| True Label \ Predicted | A | B | C | D |
| :---: | :---: | :---: | :---: | :---: |
| **A** | 450 | 5 | 3 | 2 |
| **B** | 6 | 430 | 8 | 6 |
| **C** | 3 | 7 | 460 | 4 |
| **D** | 2 | 5 | 3 | 470 |

**Confusion Matrix - Test Set**

| True Label \ Predicted | A | B | C | D |
| :---: | :---: | :---: | :---: | :---: |
| **A** | 80 | 10 | 5 | 5 |
| **B** | 12 | 70 | 10 | 8 |
| **C** | 8 | 12 | 65 | 15 |
| **D** | 10 | 8 | 12 | 70 |

- **A.** Mô hình có dấu hiệu quá khớp (Overfitting) *(nguyên văn trên đề ghi "Overfiting")*
- **B.** Mô hình có dấu hiệu kém khớp (Underfitting).
- **C.** Độ chính xác trên tập kiểm thử và huấn luyện là gần như tương đương nhau.
- **D.** Sai số chỉ do phân bố lớp khác nhau giữa hai tập.

### Câu 59 *(Nguồn: 17_1.jpg)*
Entropy cao có nghĩa là các phần phân chia trong thuật toán cây quyết định ID3 thì
- **A.** Thuần khiết (Pure): Các điểm dữ liệu ở mỗi nhánh của cây quyết định tập trung đa số vào một lớp
- **B.** Không có ý nghĩa gì
- **C.** Không thuần khiết (Not pure): Các điểm dữ liệu ở mỗi nhánh của cây quyết định phân bố tương đối đều vào các lớp
- **D.** Có thể suy ra độ đo F1-score cao

### Câu 60 *(Nguồn: 17_1.jpg)*
Mục đích của việc thêm nhiễu Gaussian vào dữ liệu đầu vào khi huấn luyện là gì?
- **A.** Giảm số lớp cần thiết
- **B.** Tăng tính ổn định và khả năng chống nhiễu
- **C.** Giảm thời gian huấn luyện
- **D.** Tăng độ chính xác

### Câu 64 `[Có dấu X đỏ]` *(Nguồn: 18_1.jpg)*
Khi huấn luyện, nếu độ chính xác huấn luyện (training accuracy) tăng đều nhưng độ chính xác kiểm tra (validation accuracy) dao động mạnh và không cải thiện, nguyên nhân có thể là gì?
- **A.** Học quá mức (overfitting) hoặc dữ liệu kiểm tra chưa được xáo trộn kỹ
- **B.** Không sử dụng bỏ ngẫu nhiên (dropout)
- **C.** Mô hình quá nhỏ
- **D.** Số vòng lặp (epoch) quá ít

### Câu 65 `[Có dấu X đỏ]` *(Nguồn: 18_1.jpg, 17_2.jpg)*
Mục tiêu chính khi tinh chỉnh (fine-tune) mô hình BERT cho bài toán phân loại văn bản là gì?
- **A.** Tạo nhúng (embedding)
- **B.** Thay lớp cuối bằng một lớp phân loại
- **C.** Dùng mô hình sinh
- **D.** Tạo một bộ mã hóa (tokenizer) mới

### Câu 66 *(Nguồn: 17_2.jpg, 18_1.jpg)*
Nếu tỷ lệ học (learning rate) quá cao, điều gì có thể xảy ra trong quá trình huấn luyện?
- **A.** Mô hình dao động và không hội tụ
- **B.** Tăng khả năng regularization
- **C.** Hàm mất mát giảm đều đặn
- **D.** Mô hình hội tụ nhanh hơn

### Câu 67 *(Nguồn: 17_2.jpg, 18_1.jpg)*
Sự khác biệt giữa tập kiểm tra (test set) và tập xác thực (validation set) là gì?
- **A.** Tập xác thực là không cần thiết trong học máy.
- **B.** Tập xác thực dùng để điều chỉnh siêu tham số, còn tập kiểm tra dùng để đánh giá hiệu suất của mô hình.
- **C.** Tập xác thực và tập kiểm tra là một.
- **D.** Tập xác thực dùng để đánh giá hiệu suất mô hình trong quá trình huấn luyện, trong khi tập kiểm tra dùng để đánh giá sau khi huấn luyện.

### Câu 68 *(Nguồn: 17_2.jpg)*
Xét một Random Forest gồm $K$ cây với nhiệm vụ hồi quy. Mỗi cây quyết định $i$ có thể biểu diễn một hàm $T_i(x)$ của đầu vào $x$. Random Forest này biểu diễn hàm nào sau đây?
- **A.** $y(x) = \sum_{i=1}^{K} T_i(x)$
- **B.** $y(x) = \max_{i \in 1,\dots,K} T_i(x)$
- **C.** $y(x) = \sum_{i=1}^{K} T_i\left(\frac{x}{K}\right)$
- **D.** $y(x) = \frac{1}{K} \sum_{i=1}^{K} T_i(x)$

### Câu 69 *(Nguồn: 17_2.jpg)*
Để tải nhúng từ (embedding) Word2Vec đã được huấn luyện trước trong thư viện gensim, bạn sử dụng lệnh nào?
- **A.** `gensim.models.load("word2vec")`
- **B.** `import word2vec.load_model(path)`
- **C.** `KeyedVectors.load_word2vec_format(path)`
- **D.** `spacy.load_word2vec(path)`

### Câu 71 *(Nguồn: 18_2.jpg)*
Trong huấn luyện, nếu mất mát huấn luyện (training loss) giảm nhưng mất mát kiểm tra (validation loss) tăng, điều này cho thấy gì?
- **A.** Mô hình đang học quá mức (overfitting)
- **B.** Mô hình đang hội tụ
- **C.** Cần tăng tỷ lệ học (learning rate)
- **D.** Mô hình học chưa đủ (underfitting)

### Câu 72 `[Có dấu X đỏ]` *(Nguồn: 18_2.jpg)*
Trong các bài toán phân đoạn ảnh (image segmentation), một thách thức phổ biến là sự mất cân bằng nghiêm trọng giữa các lớp (ví dụ, diện tích của đối tượng cần phân đoạn (lớp tiền cảnh - foreground) có thể rất nhỏ so với phần còn lại của ảnh (lớp hậu cảnh - background)). Khi gặp tình huống mất cân bằng lớp như vậy, hàm mất mát (loss function) nào trong số các lựa chọn dưới đây thường được xem là hiệu quả hơn và được ưu tiên sử dụng thay cho hàm Cross-Entropy (CE) tiêu chuẩn?
- **A.** Mean Squared Error (MSE)
- **B.** Hinge Loss
- **C.** $L_1$ Loss
- **D.** Dice Loss

### Câu 77 *(Nguồn: 19.jpg)*
Stable Diffusion thuộc loại mô hình nào trong các lựa chọn sau?
- **A.** Bộ chuyển đổi (Transformer)
- **B.** Mô hình khuếch tán (Diffusion Model)
- **C.** GAN
- **D.** Bộ mã hóa tự động (autoencoder)

### Câu 78 *(Nguồn: 19.jpg, 20.jpg)*
Để áp dụng kỹ thuật dừng sớm (Early Stopping) trong huấn luyện, bạn cần theo dõi chỉ số nào để quyết định dừng huấn luyện?
- **A.** Mất mát kiểm tra (validation loss) hoặc độ chính xác kiểm tra (validation accuracy)
- **B.** Tỷ lệ học (learning rate)
- **C.** Số vòng lặp (epoch count)
- **D.** Mất mát huấn luyện (training loss)

### Câu 79 *(Nguồn: 19.jpg, 20.jpg)*
Lệnh nào dùng để chuyển mô hình sang GPU?
- **A.** `model.gpu()`
- **B.** `model.to('cuda')`
- **C.** `model.cuda.enable()`
- **D.** `model.device('GPU')`

### Câu 80 *(Nguồn: 19.jpg, 20.jpg)*
Hàm chi phí sử dụng MSE (mean squared error) từ dữ liệu sau là bao nhiêu?

| Giá trị kỳ vọng | 15 | 17 | 10 | 26 | 14 | 12 | 11 | 13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Giá trị thực tế** | 12 | 19 | 15 | 24 | 13 | 14 | 8 | 11 |

- **A.** 8.5
- **B.** 6.5
- **C.** 5.5
- **D.** 7.5

### Câu 81 `[Có dấu X đỏ trên 20.jpg]` *(Nguồn: ghép từ 19.jpg và 20.jpg)*
Thư viện LangChain được sử dụng để làm gì?
- **A.** Phân tích âm thanh
- **B.** Dịch máy
- **C.** Sinh văn bản tự nhiên
- **D.** Kết nối và xây dựng quy trình cho tác nhân ngôn ngữ lớn (LLM agent pipeline)

### Câu 82 *(Nguồn: 20.jpg)*
Trong mô hình hồi quy logistic sử dụng scikit-learn, thuộc tính nào chứa trọng số đã học của mô hình?
- **A.** `model.weights`
- **B.** `model.intercept`
- **C.** `model.coefficients`
- **D.** `model.coef` *(nguyên văn trên đề in `model.coef`)*

### Câu 83 *(Nguồn: ghép từ 21.jpg và 22.jpg; phần cuối cũng có ở 23.jpg)*
Bạn đang phát triển một hệ thống phân tích ảnh vệ tinh để xác định các loại cây trồng khác nhau trong một khu vực nông nghiệp rộng lớn. Sau khi tiền xử lý và trích xuất đặc trưng từ ảnh đa phổ, bạn áp dụng một mô hình phân cụm (clustering) dựa trên thuật toán K-means để phân đoạn các vùng có khả năng chứa cùng một loại cây trồng.

Giả sử sau khi chạy thuật toán K-means với $K = 3$, bạn thu được ba cụm $C_1, C_2, C_3$ đại diện cho ba loại cây trồng tiềm năng. Để đánh giá chất lượng phân cụm, bạn quyết định sử dụng một biến thể của Silhouette Coefficient.

Silhouette Coefficient cho một điểm dữ liệu $i$ được định nghĩa là:

$$s(i) = \frac{b(i) - a(i)}{\max(a(i), b(i))}$$

trong đó $a(i)$ là khoảng cách trung bình từ điểm $i$ đến tất cả các điểm khác trong cùng cụm. $b(i)$ là khoảng cách trung bình từ điểm $i$ đến tất cả các điểm trong cụm lân cận gần nhất (khác với cụm của $i$).

Trong trường hợp đang xét, mỗi pixel trong ảnh sau khi trích xuất đặc trưng có thể được coi là một điểm dữ liệu trong không gian đặc trưng nhiều chiều. Giả sử bạn chọn ngẫu nhiên một pixel $p$ thuộc cụm $C_1$. Sau khi tính toán, bạn có các giá trị sau:
- Khoảng cách trung bình từ pixel $p$ đến tất cả các pixel khác trong cụm $C_1$ là $a(p) = 0.35$.
- Khoảng cách trung bình từ pixel $p$ đến tất cả các pixel trong cụm $C_2$ là $d(p, C_2) = 0.60$.
- Khoảng cách trung bình từ pixel $p$ đến tất cả các pixel trong cụm $C_3$ là $d(p, C_3) = 0.45$.

Biết rằng $b(p)$ là khoảng cách trung bình nhỏ nhất từ pixel $p$ đến các điểm trong một cụm khác với cụm chứa $p$. Hãy tính Silhouette Coefficient $s(p)$ cho pixel $p$.
- **A.** 0.0
- **B.** 0.222
- **C.** 0.125
- **D.** 0.308

### Câu 84 *(Nguồn: 23.jpg, 24.jpg)*
Nếu khởi tạo trọng số (weight initialization) không phù hợp, hiện tượng nào có thể xảy ra trong quá trình huấn luyện?
- **A.** Mô hình học nhanh hơn
- **B.** Không ảnh hưởng vì bộ tối ưu sẽ điều chỉnh
- **C.** Học quá mức nhẹ (overfitting)
- **D.** Gradient biến mất (vanishing) hoặc nổ (exploding)

### Câu 85 *(Nguồn: 23.jpg, 24.jpg, 25.jpg)*
Để đánh giá mô hình phân loại ảnh với các lớp không cân bằng, chỉ số nào nên dùng thay vì chỉ độ chính xác (accuracy)?
- **A.** AUC (Area Under the Curve)
- **B.** Điểm F1 trung bình (Macro F1-score)
- **C.** RMSE (Root mean square error)
- **D.** Độ chính xác cao nhất (Top-1 accuracy)

### Câu 86 *(Nguồn: 24.jpg, 25.jpg)*
Sau khi huấn luyện mô hình phân loại với độ chính xác 90%, khách hàng muốn triển khai thực tế. Việc cần làm tiếp theo là gì?
- **A.** Nén ảnh đầu vào
- **B.** Chuyển mô hình sang TensorRT/ONNX để triển khai (deploy)
- **C.** Tăng thêm số vòng lặp (epoch) để đạt 95%
- **D.** Thay mô hình sang BERT

### Câu 87 *(Nguồn: 24.jpg, 25.jpg, 26.jpg)*
Khi xử lý dữ liệu ảnh, nếu một số ảnh bị hỏng (không mở được), cách tốt nhất để xử lý khi huấn luyện là gì?
- **A.** Tăng kích thước lô (batch size) để bù lại
- **B.** Bỏ qua toàn bộ thư mục chứa ảnh đó
- **C.** Bắt lỗi khi tải ảnh và bỏ qua ảnh bị hỏng
- **D.** Dừng toàn bộ huấn luyện

### Câu 88 *(Nguồn: 26.jpg, 27.jpg)*
Trong PyTorch, để thêm lớp bỏ ngẫu nhiên (dropout) với xác suất 0.5 vào mạng nơ-ron, bạn sử dụng lệnh nào?
- **A.** `F.dropout(0.5)`
- **B.** `nn.dropout(0.5)`
- **C.** `nn.Dropout(p=0.5)`
- **D.** `nn.Dropout2d(0.5)`

### Câu 89 *(Nguồn: 26.jpg, 27.jpg)*
Hãy xem xét một công cụ phát hiện các gói tin chứa mối đe dọa trong trường hợp chỉ có một số lượng nhỏ gói là mối đe dọa. Yêu cầu là công cụ cần phát hiện các gói đe dọa mà không bỏ sót gói nào. Đâu là độ đo quan trọng nhất để đánh giá công cụ?
- **A.** Accuracy
- **B.** F1
- **C.** Recall
- **D.** Precision

### Câu 90 *(Nguồn: 26.jpg, 27.jpg)*
Phương pháp nào dưới đây mà việc chuẩn hóa các thuộc tính dữ liệu đầu vào không ảnh hưởng đến kết quả dự đoán?
- **A.** Mạng nơ-ron (Neural Networks)
- **B.** Cây quyết định
- **C.** Soft-margin SVM
- **D.** k-NN

### Câu 91 *(Nguồn: 27.jpg)*
Mục tiêu huấn luyện của mô hình CBOW (Continuous Bag-of-Words) là gì?
- **A.** Sử dụng toàn bộ văn bản để dự đoán một từ bất kỳ
- **B.** Sử dụng vị trí của từ trong câu để dự đoán nghĩa của câu
- **C.** Sử dụng các từ xung quanh để dự đoán từ trung tâm
- **D.** Sử dụng từ trung tâm để dự đoán các từ xung quanh *(dòng D bị cắt nửa dưới ở mép ảnh, khôi phục từ nửa trên chữ)*

### Câu 93 *(Nguồn: 28.jpg)*
Điểm khác biệt chính giữa Stochastic Gradient Descent (SGD) và Mini-Batch Gradient Descent là gì?
- **A.** SGD luôn hội tụ nhanh hơn
- **B.** Mini-Batch Gradient Descent là một thuật toán hoàn toàn khác
- **C.** SGD không dùng được trong mạng nơ-ron
- **D.** SGD cập nhật tham số sau mỗi mẫu dữ liệu, Mini-Batch thì sau một nhóm mẫu

### Câu 96 *(Nguồn: 29.jpg)*
Quá khớp (Overfitting) có thể do
- **A.** Lựa chọn mô hình không phù hợp
- **B.** Độ phức tạp của bài toán học
- **C.** Một lỗi nào đó trong quá trình huấn luyện
- **D.** Nhiễu trong dữ liệu

### Câu 97 `[Có dấu X đỏ]` *(Nguồn: 29.jpg)*
Khi huấn luyện bộ mã hóa tự động (autoencoder), nếu ảnh đầu ra bị mờ, nguyên nhân có thể là gì?
- **A.** Bỏ ngẫu nhiên (dropout) quá thấp
- **B.** Bộ tối ưu sai
- **C.** Lớp ẩn quá nhỏ hoặc chính quy hóa (regularization) quá mạnh
- **D.** Kích thước lô (batch size) lớn

### Câu 98 `[Có dấu X đỏ]` *(Nguồn: 29.jpg)*
Mô hình DALL-E có khả năng đặc biệt nào?
- **A.** Phân đoạn vật thể
- **B.** Sinh ảnh từ mô tả văn bản
- **C.** Nén ảnh thành vector
- **D.** Sinh mô tả từ ảnh

### Câu 100 *(Nguồn: 30.jpg)*
Cho các tham số của mô hình SVM (support vector machine) đã huấn luyện và bảng dữ liệu dưới đây, dự đoán cho chỉ số 0 là gì?

Vector trọng số: $w = [2, -3]$, Độ lệch: $b = 1$

| Chỉ số | X1 | X2 |
| :---: | :---: | :---: |
| 0 | 1 | 2 |
| 1 | -1 | -1 |
| 2 | -1 | 2 |
| 3 | 4 | 5 |

- **A.** không xác định được
- **B.** không phân loại
- **C.** +1
- **D.** -1

---

## Phần 2: Các Câu Hỏi Bị Cắt Dở / Chưa Đầy Đủ Trong Ảnh (17 đoạn)

Những câu dưới đây chỉ xuất hiện một phần ở mép trên hoặc mép dưới của ảnh và không có ảnh khác chụp phần còn thiếu:

### Câu 6 `[Bị cắt cuối]` *(Nguồn: 02.jpg)*
Giả sử bạn đang xây dựng một mô hình phân loại cảm xúc văn bản (positive/negative) bằng cách sử dụng biểu diễn Bag-of-Words (BoW) và PyTorch (phiên bản $\ge 1.6$). Dưới đây là đoạn mã tiền xử lý đã được thực hiện:

```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.model_selection import train_test_split
import torch
import torch.nn as nn
```
*(Thiếu phần mã tiếp theo, câu hỏi và các phương án A–D)*

### Câu 9 `[Bị cắt cuối]` *(Nguồn: 03.jpg)*
Khi sử dụng `torchvision.models.resnet18(pretrained=True)` trong PyTorch, mục đích chính là gì?
*(Thiếu các phương án A–D)*

### Câu 10 (suy đoán số câu) `[Bị cắt đầu]` `[Có dấu X đỏ]` *(Nguồn: 04.jpg)*
*(Thiếu phần đề bài phía trên; bảng tọa độ bị dấu X đỏ che một phần)*

| ID | Tọa độ $(x_1, y_1, x_2, y_2)$ (pixel) | Độ tin cậy |
| :---: | :---: | :---: |
| $B_1$ | $([\text{bị che}], 100, 100)$ | 0.95 |
| $B_2$ | $([\text{bị che}]10, 90, 90)$ | 0.90 |
| $B_3$ | $(10[\text{bị che}], 1[\text{bị che}]5, 200, 200)$ | 0.85 |

Những hộp nào sẽ được giữ lại?
- **A.** $B_1$ và $B_2$
- **B.** Chỉ $B_1$
- **C.** $B_1$ và $B_3$
- **D.** $B_2$ và $B_3$

### Câu 23 (suy đoán số câu) `[Bị cắt đầu]` *(Nguồn: 07.jpg)*
*(Thiếu đề bài và phương án A)*
- **B.** Dùng mô hình dựa trên chú ý (attention-based) như BERT
- **C.** Chuyển sang dùng TF-IDF
- **D.** Bỏ nhúng (embedding), dùng vector gồm các số 0 và một số 1 (one-hot vector)

### Câu 26 `[Bị cắt cuối]` *(Nguồn: 08.jpg)*
Hình dưới đây biểu thị bản đồ đặc trưng (feature map) thu được sau khi áp dụng một bộ lọc Conv2D lên ảnh đầu vào kích thước $128 \times 128$.
*(Thiếu hình ảnh minh họa, câu hỏi và các phương án A–D)*

### Câu 33 `[Bị cắt cuối]` `[Có dấu X đỏ]` *(Nguồn: 09.jpg)*
Chương trình sau thực hiện:
- Tải ResNet-50 pre-trained trên ImageNet.
*(Thiếu các dòng tiếp theo và phương án A–D)*

### Câu 36 (suy đoán số câu) `[Bị cắt đầu]` *(Nguồn: 10.jpg)*
*(Thiếu đề bài)*
- **A.** Khối chú ý (attention block)
- **B.** Bỏ ngẫu nhiên (dropout)
- **C.** Lớp kết nối đầy đủ (fully connected) và hàm Softmax
- **D.** LSTM

### Câu 43 `[Bị cắt cuối]` *(Nguồn: 12.jpg)*
Sử dụng mô hình ResNet-18, với khoảng 11.7 triệu tham số, đã được tiền huấn luyện trên tập dữ liệu ImageNet làm điểm khởi đầu. Trong quá trình tinh chỉnh cho nhiệm vụ cụ thể, bạn áp dụng chiến lược đóng băng trọng số cho toàn bộ phần thân (backbone) của mô hình. Tuy nhiên, có một ngoại lệ đáng chú ý: bạn chỉ mở băng và cho phép cập nhật trọng số cho một khối duy nhất là BasicBlock thứ hai nằm trong lớp thứ tư (layer4), được gọi tắt là "block 4-2". Khối "block 4-2" này, bao gồm hai lớp tích chập $3 \times 3$:
*(Thiếu phần câu hỏi tiếp theo và các phương án A–D)*

### Câu 55 `[Bị cắt cuối]` `[Có dấu X đỏ]` *(Nguồn: 15.jpg)*
Khi sử dụng `BertTokenizer` từ Hugging Face, điều nào sau đây đúng?
*(Thiếu các phương án A–D)*

### Câu 61 `[Bị cắt cuối]` `[Có dấu X đỏ]` *(Nguồn: 17_1.jpg)*
Khi huấn luyện mạng GAN, nếu bộ tạo (generator) tạo ra ảnh toàn màu xám, nguyên nhân có thể là gì?
- **A.** Mất mát (loss) ... nhỏ *(bị che một phần bởi dấu X đỏ)*
*(Thiếu các phương án B–D)*

### Câu 63 (suy đoán số câu) `[Bị cắt đầu]` `[Có dấu X đỏ]` *(Nguồn: 18_1.jpg)*
*(Thiếu đề bài và phương án A–C)*
- **D.** Giảm kích thước lô (batch size)

### Câu 70 (suy đoán số câu) `[Bị cắt đầu]` *(Nguồn: 18_2.jpg)*
*(Thiếu đề bài và phương án A–C)*
- **D.** Log-xác suất sau khi áp dụng `log_softmax` lên đầu ra của mạng

### Câu 73 `[Bị cắt cuối]` `[Có dấu X đỏ]` *(Nguồn: 18_2.jpg)*
Mạng nơ-ron ResNet sử dụng một kỹ thuật quan trọng gọi là ... [giải] quyết hiện tượng biến mất đạo hàm (Vanishing Gradient) trong quá ... khối `identity_block` dưới đây, hãy liệt kê các thành phần chính ...
*(Bị che một phần bởi người ngồi trước và cắt mép dưới)*

### Câu 92 (suy đoán số câu) `[Bị cắt đầu]` *(Nguồn: 28.jpg)*
*(Thiếu đề bài và phương án A–B)*
- **C.** Đưa các ảnh được biến đổi từ cùng một ảnh gốc thông qua các phép biến đổi cơ bản tới gần nhau, đẩy các mẫu lấy từ các ảnh khác nhau xa nhau trên không gian biểu diễn (embedding space)
- **D.** Tối ưu hoá hàm cross-entropy có nhãn đầy đủ

### Câu 94 `[Bị cắt cuối]` `[Có dấu X đỏ]` *(Nguồn: 28.jpg)*
Giả sử các từ được biểu diễn bởi các vector 4 chiều như sau:
- $\text{w1} = [0.8, 0.6, 0.0, 0.2]$
- $\text{w2} = [[\text{bị che}]1, 0.3]$
- $\text{w3} = [1.0, 0.1, [\text{bị che}]0]$
- $\text{w4} = [0.0, 0.1, 0.[\text{bị che}]]$

Hãy tính độ tương đồng cosine giữa w1 và các từ còn lại (w2, w3, w4), sau đó chọn từ gần nhất với w1.
Công thức tính cosine similarity giữa hai vector $A$ và $B$ là:

$$\text{cosine similarity} = \frac{A \cdot B}{|A| \times |B|}$$

Với $A \cdot B$ là tích vô hướng giữa hai vector, $|A|$ là độ dài của vector $A$, tính bằng căn bậc hai tổng bình phương các thành phần.
*(Thiếu các phương án A–D và một số tọa độ bị dấu X đỏ che)*

### Câu 95 (suy đoán số câu) `[Bị cắt đầu]` *(Nguồn: 29.jpg)*
*(Thiếu đề bài và phương án A bị cắt gần hết)*
- **B.** Bộ chuyển đổi (Transformer) và Cơ chế chú ý (Attention)
- **C.** Bộ mã hóa (Encoder) và Bộ giải mã (Decoder)
- **D.** Bộ tạo (Generator) và Bộ phân biệt (Discriminator)

### Câu 99 (suy đoán số câu) `[Bị cắt đầu]` *(Nguồn: 30.jpg)*
*(Thiếu đề bài và phương án A bị cắt gần hết)*
- **B.** Để tạo ra các câu hoàn chỉnh và rõ nghĩa hơn
- **C.** Để làm giảm độ phức tạp và tập trung vào các từ mang nội dung quan trọng
- **D.** Để giữ lại tất cả các từ giúp cải thiện độ chính xác
