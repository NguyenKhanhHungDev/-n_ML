# Bộ Câu Hỏi Trắc Nghiệm Ôn Tập Máy Học (49 Câu Đã Lọc)

- **Nguồn:** Lọc từ [de_on_tap_ml.md](de_on_tap_ml.md) (trích xuất từ thư mục Google Drive `ML` — Mã đề 006).
- **Tổng số câu:** 49 câu (các câu đầy đủ, không bị khuất, có bản sạch không bị gạch dấu X đỏ).
- **Lưu ý đầu đề:**
  - *Các số thực được hiển thị với dấu `.` phân tách phần nguyên và phần thực.*
  - *Trong tất cả các câu hỏi, thí sinh chỉ cần chọn một đáp án duy nhất và chọn đáp án sai không bị trừ điểm.*

---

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

### Câu 15 *(Nguồn: 05.jpg)*
Tại sao learning rate thích ứng lại hữu ích trong thực tế?
- **A.** Làm mô hình huấn luyện ngẫu nhiên hơn
- **B.** Tự động điều chỉnh tốc độ học theo tham số cụ thể
- **C.** Tránh tràn số
- **D.** Hạn chế overfitting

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
