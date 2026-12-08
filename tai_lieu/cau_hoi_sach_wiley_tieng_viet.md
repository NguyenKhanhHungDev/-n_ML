# Câu Hỏi Ôn Tập Sách *Machine Learning* (Wiley, 2019) — Lọc Đúng 9 Chủ Đề Thi

- **Nguồn sách:** [2019_Machine_Learning_Wiley.pdf](2019_Machine_Learning_Wiley.pdf) — *Machine Learning* (Anuradha Srinivasaraghavan & Vincy Joseph, Wiley India, 2019).
- **Cách tổ chức:** Trích xuất và dịch **100% toàn bộ câu hỏi trắc nghiệm (53 câu)** + **100% câu hỏi tự luận ngắn, câu hỏi ôn tập và bài tập bảng số** bám sát **đúng 9 chủ đề** bạn đã lọc từ [de_on_tap_ml_49_cau.md](de_on_tap_ml_49_cau.md).
- **Đã loại bỏ toàn bộ câu lệch chủ đề** trong sách (cú pháp Python cơ bản, sinh học nơ-ron, xác suất tung đồng xu / Naive Bayes, Hidden Markov Model, phân cụm phân cấp / EM, bài toán rào đất / hình hộp tối ưu giải tích, đại số ma trận thuần túy).

| Chủ đề trong bộ đề 49 câu | Có trong sách Wiley 2019? | Chương tương ứng | Số câu TN |
| :--- | :---: | :--- | :---: |
| 1. Tổng quan Học máy, Tiền xử lý & Đánh giá mô hình | Có | Ch. 1, 2, 4, 5, 7 | 20 |
| 2. Mạng Nơ-ron (ANN / MLP), Tối ưu hóa & Huấn luyện | Một phần (ANN + Gradient Descent) | Ch. 6, 14 | 6 |
| 3. Thuật toán k-NN | Có | Ch. 11 | 4 |
| 4. Thị giác máy tính (CNN / ResNet), Dữ liệu ảnh & Self-supervised | Không | — | 0 |
| 5. SVM & Hồi quy Logistic | Có | Ch. 8, 10 | 13 |
| 6. Cây quyết định & Random Forest | Có phần Cây quyết định (ID3/Entropy) | Ch. 9 | 6 |
| 7. NLP, LLM & Generative AI | Không | — | 0 |
| 8. Phân cụm K-means & Silhouette | Có phần K-means (không có Silhouette) | Ch. 13 | 4 |
| 9. Thực hành PyTorch & Triển khai (MLOps / Deploy) | Không | — | 0 |
| **Tổng cộng** | **6 / 9 chủ đề có câu hỏi** | **10 chương** | **53 câu** |

---

## Chủ đề 1: Tổng quan Học máy, Tiền xử lý dữ liệu & Đánh giá mô hình
*Đối chiếu bộ đề 49 câu: Câu 11, 13, 52, 58, 67, 71, 80, 85, 89, 90, 96.*
*Nguồn trong sách: Chương 1, 2, 4 (mục Pandas/NumPy/Scikit-learn), 5 và 7.*

### A. Câu hỏi trắc nghiệm (20 câu)

#### 1.1. Tổng quan Học máy *(Chương 1)*

**Câu 1.1.** Giả sử chương trình email của bạn quan sát cách bạn đánh dấu email là thư rác (spam) hay không phải thư rác, và dựa trên các quan sát đó nó học cách lọc thư rác tốt hơn. Nhiệm vụ $T$ (*task*) trong trường hợp này là gì?
- **a.** Phân loại email là thư rác hay không phải thư rác
- **b.** Quan sát bạn gắn nhãn email là thư rác hay không phải thư rác
- **c.** Số lượng email được phân loại đúng là thư rác / không phải thư rác
- **d.** Không có đáp án nào ở trên

**Câu 1.2.** Một cửa hàng đồ chơi muốn dự đoán số lượng búp bê Barbie sẽ bán được trong 3 tháng tới. Đây là loại bài toán nào?
- **a.** Học không giám sát (*Unsupervised*)
- **b.** Học có giám sát (*Supervised*)
- **c.** Học tăng cường (*Reinforcement*)
- **d.** Không có đáp án nào ở trên

**Câu 1.3.** Cần loại học máy nào để gom nhóm một tập búp bê chưa gắn nhãn thành các nhóm Barbie, Frozen và Khác?
- **a.** Học không giám sát (*Unsupervised learning*)
- **b.** Học có giám sát (*Supervised learning*)
- **c.** Học tăng cường (*Reinforcement learning*)
- **d.** Không có đáp án nào ở trên

**Câu 1.4.** Một phần mềm được thiết kế để đánh giá xem tài khoản khách hàng có bị xâm nhập (hack) hay không là ví dụ của:
- **a.** Học không giám sát (*Unsupervised learning*)
- **b.** Phân loại có giám sát (*Supervised classification*)
- **c.** Hồi quy có giám sát (*Supervised regression*)
- **d.** Không có đáp án nào ở trên

**Câu 1.5.** Những ví dụ nào sau đây được xếp vào loại thuật toán học không giám sát (*unsupervised learning*)?
- i. Cho các email đã gắn nhãn spam / không spam, học một bộ lọc spam.
- ii. Cho một tập các bài báo trên web, gom nhóm chúng vào các lĩnh vực tài chính, phim ảnh và chính trị.
- iii. Cho một cơ sở dữ liệu khách hàng, tự động khám phá các phân khúc thị trường và gom nhóm khách hàng vào các phân khúc khác nhau.
- iv. Cho một cơ sở dữ liệu bệnh nhân đã được chẩn đoán mắc tiểu đường hoặc không, học cách phân loại bệnh nhân mới.
- **a.** Cả i và iv
- **b.** Cả i và iii
- **c.** Cả ii và iii
- **d.** Cả iii và iv

> **Đáp án sách (Chương 1):** `1.1(a)` · `1.2(b)` · `1.3(a)` · `1.4(b)` · `1.5(c)`

#### 1.2. Mô hình & Hàm chi phí — MSE *(Chương 2)*

**Câu 2.1.** Học có giám sát (*supervised learning*) còn được gọi là:
- **a.** Học có người hướng dẫn (*Learning with a teacher*)
- **b.** Học qua trải nghiệm (*Learning by experience*)
- **c.** Học bằng trực giác (*Learning by intuition*)
- **d.** Không có đáp án nào ở trên

**Câu 2.2.** Hàm chi phí (*cost function*) còn được biết đến với tên gọi nào?
- **a.** Hàm bình phương sai số (*Squared error function*)
- **b.** Sai số bình phương trung bình (*Mean squared error - MSE*)
- **c.** Bộ ước lượng bình phương tối thiểu (*Least square estimator*)
- **d.** Cả (a) và (b)

**Câu 2.3.** Khi chúng ta có hai hoặc nhiều biến đầu vào và một biến đầu ra, hàm chi phí được biểu diễn bằng:
- **a.** Đường cong lồi (*Convex curve*)
- **b.** Đường cong lõm (*Concave curve*)
- **c.** Đồ thị đường đồng mức (*Contour plot*)
- **d.** Không có đáp án nào ở trên

**Câu 2.4.** Các tham số trong hàm chi phí được tính toán (tối ưu) bằng phương pháp nào?
- **a.** Phương pháp giảm dần theo gradient (*Gradient descent method*)
- **b.** Phương pháp tăng dần theo gradient (*Gradient ascent method*)
- **c.** Không có đáp án nào ở trên
- **d.** Cả (a) và (b)

**Câu 2.5.** Nếu đầu ra của một mô hình học có giám sát là giá trị phân loại / rời rạc (*categorical output*), thì đó là:
- **a.** Hồi quy (*Regression*)
- **b.** Bộ phân loại (*Classifier*)
- **c.** Dự báo (*Prediction*)
- **d.** Không có đáp án nào ở trên

> **Đáp án sách (Chương 2):** `2.1(a)` · `2.2(d)` · `2.3(c)` · `2.4(a)` · `2.5(b)`

#### 1.3. Tiền xử lý dữ liệu, Nhiễu, Chuẩn hóa & PCA *(Chương 5)*

**Câu 5.1.** Nhân tố (thành phần chính) đầu tiên trong một nghiệm có giá trị riêng (*eigenvalue*) bằng $3.87$. Tổng tất cả các giá trị riêng là $9$. Tỷ lệ phương sai được giải thích bởi nhân tố đầu tiên này là bao nhiêu?
- **a.** $43\%$
- **b.** $34.83\%$
- **c.** $38.70\%$
- **d.** $11.10\%$

**Câu 5.2.** Khi chạy phân tích thành phần chính (PCA), thu được các giá trị riêng sau: `2.731, 2.218, 0.442, 0.341, 0.183, 0.085`. Cần giữ lại bao nhiêu nhân tố để bảo toàn $45\%$ phương sai?
- **a.** 1
- **b.** 2
- **c.** 4
- **d.** 6

**Câu 5.3.** Kỹ thuật nào sau đây là một phương pháp thay thế cho phân tích thành phần chính (PCA)?
- **a.** Phân tích nhân tố (*Factor analysis*)
- **b.** Phân tích thành phần độc lập (*Independent component analysis - ICA*)
- **c.** Phân tích ngữ nghĩa tiềm ẩn (*Latent semantic analysis - LSA*)
- **d.** Tất cả các đáp án trên

**Câu 5.4.** Đại lượng nào sau đây dùng để đo độ phân tán (*spread*) của dữ liệu?
- **a.** Trung bình (*Mean*)
- **b.** Phương sai (*Variance*)
- **c.** Hiệp phương sai (*Covariance*)
- **d.** Tất cả các đáp án trên

**Câu 5.5.** Phương pháp nào sau đây **không phải** là một phương pháp tiền xử lý dữ liệu?
- **a.** Làm sạch dữ liệu (*Data cleaning*)
- **b.** Tích hợp dữ liệu (*Data integration*)
- **c.** Biến đổi dữ liệu (*Data transformation*)
- **d.** Tất cả các đáp án trên

> **Đáp án sách (Chương 5):** `5.1(c)` · `5.2(b)` · `5.3(d)` · `5.4(b)` · `5.5(d)`
> - **Đính chính `5.1`:** $\frac{3.87}{9} = 43\%$ → đúng về toán học là **(a)** (sách in nhầm `(c)`).
> - **Lưu ý `5.2`:** Tổng $= 6.0$; thành phần 1 chiếm $2.731/6 \approx 45.5\%$ (1 nhân tố đã vượt $45\%$, sách chọn `(b)`).
> - **Đính chính `5.5`:** Cả (a), (b), (c) đều **là** phương pháp tiền xử lý dữ liệu (lỗi biên tập đề gốc của sách).

#### 1.4. Hồi quy tuyến tính, SSE & Ngoại lệ *(Chương 7)*

**Câu 7.1.** Loại biểu đồ nào phù hợp nhất để kiểm tra mối quan hệ tuyến tính giữa biến phụ thuộc liên tục $y$ và biến độc lập liên tục $x$?
- **a.** Biểu đồ phân tán (*Scatter plot*)
- **b.** Biểu đồ cột (*Barchart*)
- **c.** Biểu đồ tần suất (*Histograms*)
- **d.** Không có đáp án nào ở trên

**Câu 7.2.** Hệ số tương quan giữa tuổi và sức khỏe của một người được tính ra là `-1.09`. Dựa trên kết quả này, bạn sẽ nói gì với bác sĩ?
- **a.** Tuổi là biến dự báo tốt cho sức khỏe và có tương quan dương.
- **b.** Tuổi là biến dự báo kém cho sức khỏe và có tương quan âm.
- **c.** Tuổi là biến dự báo tốt cho sức khỏe và có tương quan âm.
- **d.** Tuổi là biến dự báo kém cho sức khỏe và có tương quan dương.

**Câu 7.3.** Bạn cần ước lượng bao nhiêu hệ số (*coefficients*) cho một mô hình hồi quy tuyến tính đơn giản (một biến độc lập)?
- **a.** 1
- **b.** 2
- **c.** 3
- **d.** 4

**Câu 7.4.** Đồ thị đường hồi quy dự đoán $Y$ từ $X$ tại $x = 1, 2, 3, 4, 5$ có các phần dư (*residuals*) lần lượt là `-0.2`, `0.4`, `-0.8`, `1.3`, `-0.7`. Tính tổng bình phương sai số (**SSE** — *Sum of Squared Errors*).
- **a.** 3.02
- **b.** 0.75
- **c.** 1.01
- **d.** Không có đáp án nào ở trên

**Câu 7.5.** Trên biểu đồ phân tán dữ liệu kèm đường hồi quy nét đứt, có 4 điểm in đậm: `a` gần `(-3, -2)` sát đường hồi quy, `b` gần `(0, 3)` trong cụm trung tâm, `c` gần `(5, 6)` sát đường hồi quy, và `d` tại `(8, 0)` nằm tách biệt rất xa đường hồi quy (ngoại lệ có đòn bẩy cao). Loại bỏ điểm nào sẽ ảnh hưởng lớn nhất đến đường hồi quy?
- **a.** a
- **b.** b
- **c.** c
- **d.** d

> **Đáp án sách (Chương 7):** `7.1(a)` · `7.2(c)` · `7.3(b)` · `7.4(a)` · `7.5(d)`
> - **Đính chính `7.2`:** Hệ số tương quan Pearson luôn nằm trong $[-1, 1]$, nên `-1.09` là giá trị **không hợp lệ / tính sai** (sách vẫn in đáp án `(c)`).
> - *Giải `7.4`:* $\text{SSE} = (-0.2)^2 + 0.4^2 + (-0.8)^2 + 1.3^2 + (-0.7)^2 = 3.02$.

### B. Toàn bộ câu hỏi tự luận & bài tập đúng chủ đề (Chủ đề 1)

**Từ Chương 1 (Tổng quan Học máy):**
1. Định nghĩa học máy theo Tom Mitchell (nhiệm vụ $T$, kinh nghiệm $E$, độ đo hiệu suất $P$).
2. Học có giám sát (*supervised learning*) là gì? Học không giám sát (*unsupervised learning*) là gì? Chúng khác nhau như thế nào?
3. Giải thích bài toán thiết kế chương trình chơi cờ vua theo $(T, E, P)$.
4. Minh họa bằng một ví dụ đơn giản cách học có giám sát xử lý bài toán khách hàng vỡ nợ vay (*loan defaulters*).
5. Xếp các hoạt động sau vào học có giám sát hay không giám sát và giải thích lý do:
   - (a) Tìm thuật toán nhận diện các nhóm nghiên cứu theo nhiều lĩnh vực khác nhau.
   - (b) Tính tỷ suất sinh lời đầu tư khi biết giá trị đầu tư ban đầu.
   - (c) Xác định khối u vú là ác tính hay lành tính dựa trên tập dữ liệu chuẩn từ kho UCI.
6. Ghép ứng dụng với kỹ thuật tương ứng: *Phát hiện gian lận thẻ tín dụng*, *Tần suất từ trong bài báo*, *Phân loại thư rác/thư thường*, *Dự đoán giá cổ phiếu* ↔ *Phân loại có giám sát*, *Hồi quy có giám sát*, *Học không giám sát*, *Phân tích ngoại lệ (Outlier analysis)*.
7. Nêu một số ứng dụng của học máy; các loại thuật toán học máy; và sau khi huấn luyện xong mô hình học có giám sát thì bạn làm gì với mô hình đó?

**Từ Chương 2 (Mô hình & Hàm chi phí):**
8. Tập huấn luyện (*training set*) là gì? Tại sao cần hàm giả thuyết (*hypothesis*)?
9. Viết ký hiệu hàm chi phí (*cost function*) và giải thích các biến trong công thức. Tại sao hàm chi phí còn gọi là hàm sai số bình phương trung bình (**MSE**)?
10. Vai trò của hàm Gradient trong việc cực tiểu hóa hàm chi phí là gì? Ý nghĩa của tốc độ học (*learning rate*) trong thuật toán *steepest descent* là gì?
11. Tại sao dùng đồ thị đường đồng mức (*contour plot*)? Giải thích cách thiết lập hàm chi phí cho bài toán 1 biến và nhiều biến (ví dụ dự đoán cân nặng từ tuổi, chiều cao, giới tính).
12. *(Bài tập bảng MSE)* Trong ba mô hình dự đoán dưới đây, mô hình nào khớp dữ liệu tốt nhất? Hãy chứng minh bằng tính sai số:

| $x$ | $y$ | `best_fit_1` | `best_fit_2` | `best_fit_3` |
| :---: | :---: | :---: | :---: | :---: |
| 1.00 | 1.00 | 0.50 | 1.00 | 1.50 |
| 2.00 | 2.50 | 1.00 | 2.00 | 3.00 |
| 3.00 | 3.50 | 1.50 | 3.00 | 4.00 |

**Từ Chương 4 (Pandas, NumPy, Scikit-learn):**
13. Tại sao **NumPy** lại phổ biến?
14. **DataFrame** trong **Pandas** là gì?
15. **Scikit-learn** được sử dụng như thế nào trong các thuật toán học máy?

**Từ Chương 5 (Tiền xử lý dữ liệu, Nhiễu, Chuẩn hóa & PCA):**
16. Tại sao tiền xử lý dữ liệu lại không thể thiếu? Liệt kê các kỹ thuật làm sạch dữ liệu và các cách điền dữ liệu bị thiếu (*missing data*).
17. Tại sao cần làm mượt dữ liệu (*data smoothing*)? Giải thích các phương pháp chia giỏ (*binning*) để giảm nhiễu.
18. Tại sao việc **chuẩn hóa các biến (*normalization*)** lại cần thiết? Cần thực hiện những phép biến đổi dữ liệu nào trước khi giảm chiều dữ liệu?
19. Tích hợp dữ liệu (*data integration*) thực hiện thế nào và gặp vấn đề gì?
20. Phân biệt hiệp phương sai (*covariance*) và tương quan (*correlation*). Với dữ liệu 5 chiều cần tính bao nhiêu giá trị hiệp phương sai? Mối liên hệ giữa độ lệch trung bình, độ lệch chuẩn và phương sai là gì?
21. Minh họa khái niệm **PCA** bằng một ví dụ phù hợp.

**Từ Chương 7 (Hồi quy, Overfitting/Underfitting & Đánh giá):**
22. Sự đánh đổi (*trade-off*) giữa mô hình **kém khớp (*underfitting*)** và **quá khớp (*overfitting*)** trong hồi quy là gì?
23. Nếu hệ số tương quan là $0.9$ thì kết luận gì về $X$ và $Y$? Nếu hệ số tương quan là $-1.09$ thì kết luận đó có hợp lý không? Tại sao biểu đồ phân tán phù hợp nhất để xem quan hệ giữa $X$ và $Y$?
24. *(Nhận diện Overfitting từ hình)* Cho 3 đồ thị trên cùng tập điểm dữ liệu có dạng parabol nhẹ: Hình 1 là đường thẳng cắt ngang; Hình 2 là đường cong bậc 2 uốn mượt theo xu hướng dữ liệu; Hình 3 là đường gấp khúc đi qua chính xác mọi điểm dữ liệu. Hình nào khớp tốt nhất (*best fitted*), hình nào bị quá khớp (*overfitted*), và trường hợp nào có sai số huấn luyện (*training error*) cao hơn?
25. Phân biệt hồi quy (*regression*) và phân loại (*classification*). Các độ đo nào dùng để đánh giá độ chính xác của dự đoán hồi quy?
26. *(Bài tập tính đường hồi quy bình phương tối thiểu)* Cho doanh số công ty (triệu USD) theo năm: `(2005, 12), (2006, 19), (2007, 29), (2008, 37), (2009, 45)`. (a) Tìm đường hồi quy $y = ax + b$; (b) Dự đoán doanh số năm 2012.
27. *(Bài tập tính phần dư)* Cho bảng nhiệt độ (°C) và số hành khách xe buýt: `(42, 173), (37, 149), (46, 185), (30, 123), (50, 201), (43, 174), (43, 175), (46, 188), (46, 186), (49, 198)`. Tìm phương trình hồi quy bình phương tối thiểu, dự đoán số hành khách khi nhiệt độ $45^\circ\text{C}$, và tính phần dư (*residual*) tại quan sát đầu tiên `(42, 173)`.

---

## Chủ đề 2: Mạng Nơ-ron (ANN / MLP), Tối ưu hóa & Huấn luyện
*Đối chiếu bộ đề 49 câu: Câu 1, 3, 15, 40, 44, 47, 48, 66, 78, 84, 93.*
*Nguồn trong sách: Chương 6 (ANN) & Chương 14 (Optimization / Gradient Descent). Lưu ý: BatchNorm, Adam, Early Stopping, Weight Initialization, Debug training là nội dung Deep Learning hiện đại không có trong sách Wiley 2019.*

### A. Câu hỏi trắc nghiệm (6 câu)

#### 2.1. Mạng nơ-ron nhân tạo *(Chương 6 — đã bỏ 2 câu sinh học synapse/dendrite)*

**Câu 6.1.** Học không giám sát (*unsupervised learning*) là gì?
- **a.** Các đặc trưng của một nhóm không được nêu rõ ràng
- **b.** Số lượng nhóm có thể chưa biết trước
- **c.** Cả (a) và (b)
- **d.** Không có đáp án nào ở trên

**Câu 6.4.** Quá trình học (*learning*) trong mạng nơ-ron là một:
- **a.** Quá trình chậm (*Slow process*)
- **b.** Quá trình nhanh (*Fast process*)
- **c.** Quá trình trung bình (*Moderate process*)
- **d.** Có thể nhanh hoặc chậm

**Câu 6.5.** Sự thay đổi của vector trọng số (*weight vector*) phụ thuộc vào tham số nào?
- **a.** Hệ số học (*Learning*)
- **b.** Vector đầu vào (*Input vector*)
- **c.** Tín hiệu học (*Learning signal*)
- **d.** Tất cả các đáp án trên

**Câu 6.6.** Những phát biểu nào sau đây là ưu điểm của mạng nơ-ron so với máy tính truyền thống?
- i. Mạng nơ-ron có khả năng học từ ví dụ (*learn by example*)
- ii. Mạng nơ-ron có khả năng chịu lỗi tốt hơn (*more fault tolerant*)
- iii. Mạng nơ-ron phù hợp hơn cho hoạt động thời gian thực nhờ tốc độ tính toán cao
- **a.** (i) và (ii)
- **b.** (i) và (iii)
- **c.** Cả ba phát biểu đều đúng
- **d.** Không có phát biểu nào đúng

> **Đáp án sách (Chương 6):** `6.1(d)` · `6.4(a)` · `6.5(d)` · `6.6(c)`
> - **Đính chính `6.1`:** Theo định nghĩa chuẩn, đáp án hợp lý là **(c)** (sách in `(d)`).

#### 2.2. Tối ưu hóa dựa trên đạo hàm / Gradient *(Chương 14 — đã bỏ 3 câu Newton/rào đất/hình hộp)*

**Câu 14.2.** Phát biểu nào sau đây là **KHÔNG ĐÚNG**?
- **a.** Nếu đạo hàm cấp hai tại $x_i$ âm, thì $x_i$ là điểm cực đại *(giả sử $f'(x_i)=0$)*.
- **b.** Nếu đạo hàm cấp một tại $x_i$ bằng $0$, thì $x_i$ là một điểm tối ưu (cực trị).
- **c.** Nếu $x_i$ là một điểm cực tiểu, thì đạo hàm cấp hai tại $x_i$ dương.
- **d.** Giá trị của hàm số tại điểm cực trị có thể dương hoặc âm.

**Câu 14.3.** Hàm số $f(x) = x^2 - 2x - 6$ đạt giá trị nhỏ nhất tại $x$ bằng bao nhiêu?
- **a.** 0
- **b.** 1
- **c.** 5
- **d.** 3

> **Đáp án sách (Chương 14):** `14.2(c)` · `14.3(b)`
> - **Đính chính `14.2`:** Về toán học **(b)** chắc chắn sai (vì $f'(x)=0$ có thể là điểm uốn/yên ngựa, như $x^3$ tại $0$); **(c)** cũng có ngoại lệ $f''(x)=0$ như $x^4$ tại $0$. Sách in `(c)`.
> - *Giải `14.3`:* $f'(x) = 2x - 2 = 0 \Rightarrow x = 1$.

### B. Toàn bộ câu hỏi tự luận & bài tập đúng chủ đề (Chủ đề 2)

**Từ Chương 6 (ANN):**
1. Nơ-ron nhân tạo đơn giản là gì? **Perceptron** trong học máy là gì?
2. Liệt kê các ưu điểm, ứng dụng thực tế và những điều ANN có thể / không thể làm được.
3. Liệt kê các hàm kích hoạt (*activation functions*) được dùng trong mạng nơ-ron nhân tạo.
4. Yêu cầu đối với các luật học (*learning rules*) trong ANN là gì? Có những nhóm thuật toán học nào?
5. Mô hình tất định (*deterministic models*) là gì? Tại sao các bài toán khả tách tuyến tính (*linearly separable*) lại được quan tâm?
6. Những điểm giống nhau giữa nơ-ron sinh học và nơ-ron nhân tạo là gì?
7. Tại sao các bài toán không khả tách tuyến tính cần hai lớp? Chứng minh với bài toán **EXOR** dùng mô hình McCulloch–Pitts.

**Từ Chương 14 (Tối ưu hóa & Gradient Descent):**
8. Định nghĩa bài toán tối ưu hóa và các loại bài toán tối ưu hóa.
9. Liệt kê ưu điểm và nhược điểm của phương pháp tối ưu **dựa trên đạo hàm (*derivative-based*)** so với **không dùng đạo hàm (*derivative-free*)**.
10. Liệt kê và giải thích từng bước của thuật toán **Gradient Descent** (*Steepest Descent*) kèm ví dụ minh họa.
11. Viết đoạn mã Python tìm cực tiểu cục bộ của hàm số $f(x) = x^4 - 3x^3 + 2$ bằng Gradient Descent.

---

## Chủ đề 3: Thuật toán k-NN (k-Láng giềng gần nhất)
*Đối chiếu bộ đề 49 câu: Câu 17, 24, 25, 31, 53.*
*Nguồn trong sách: Chương 11 (mục 11.4 k-NN & 11.5 Đánh giá bộ phân loại; đã bỏ câu Bayes/tung đồng xu).*

### A. Câu hỏi trắc nghiệm (4 câu)

**Câu 11.2.** Độ đo khoảng cách nào sau đây **không thể** sử dụng trong k-NN?
- **a.** Manhattan
- **b.** Minkowski
- **c.** Jaccard
- **d.** Tất cả các đáp án trên

**Câu 11.3.** Phát biểu nào sau đây đúng về thuật toán **k-NN**?
- **a.** Có thể dùng cho bài toán phân loại (*classification*)
- **b.** Có thể dùng cho bài toán hồi quy (*regression*)
- **c.** Cả (a) và (b)
- **d.** Không có đáp án nào ở trên

**Câu 11.4.** Khoảng cách Euclid giữa hai điểm dữ liệu $A(1, 3)$ và $B(2, 3)$ là bao nhiêu?
- **a.** 1
- **b.** 2
- **c.** 4
- **d.** 8

**Câu 11.5.** Cho tập điểm dữ liệu 2 chiều trên đồ thị:
- Lớp `+`: `(0, 1)`, `(1, 0)`, `(1, 2)`, `(2, 3)`
- Lớp `○`: `(-1, 1)`, `(0, 2)`, `(1, -1)`, `(2, 2)`

Hãy dự đoán nhãn lớp cho điểm dữ liệu mới $(x = 1, y = 1)$ bằng thuật toán **k-NN** với khoảng cách Euclid và $k = 3$:
- **a.** Lớp `+`
- **b.** Lớp `○`
- **c.** Cần thêm dữ liệu để tính toán
- **d.** Tất cả các đáp án trên

> **Đáp án sách (Chương 11):** `11.2(d)` · `11.3(c)` · `11.4(a)` · `11.5(a)`
> - **Đính chính `11.2`:** Cả Manhattan, Minkowski và Jaccard đều **dùng được** trong k-NN (lỗi đề gốc sách in "All of the above" thay vì "None of the above").
> - *Giải `11.5`:* 3 điểm gần `(1,1)` nhất cách đúng $1$ đơn vị là `(0,1)`, `(1,0)`, `(1,2)` — đều thuộc lớp `+`.

### B. Toàn bộ câu hỏi tự luận & bài tập bảng k-NN (Chủ đề 3)

1. Khi nào thuật toán **k-láng giềng gần nhất (k-NN)** có thể thất bại?
2. Làm thế nào để đo lường hiệu quả của k-NN? *(Liên hệ mục 11.5 trong sách: Confusion Matrix, Accuracy, Precision, Recall, Specificity, F-Score.)*
3. **k-NN** khác **k-means clustering** ở những điểm nào?
4. Quá trình phân loại được thực hiện như thế nào trong thuật toán k-NN?
5. *(Bài tập bảng k-NN — Chương 11 Short Q4)* Sử dụng k-NN trên tập huấn luyện sau để phân loại trường hợp mới (`Age = 48` tuổi và `Loan = 1,42,000`):

| Age (Tuổi) | Loan (Khoản vay) | Default (Vỡ nợ) |
| :---: | :---: | :---: |
| 25 | 40,000 | N |
| 35 | 60,000 | N |
| 45 | 80,000 | N |
| 20 | 20,000 | N |
| 35 | 1,20,000 | N |
| 52 | 18,000 | N |
| 23 | 95,000 | Y |
| 40 | 62,000 | Y |
| 60 | 1,00,000 | Y |
| 48 | 2,20,000 | Y |
| 33 | 1,50,000 | Y |

*(Gợi ý ôn thi: chú ý thang đo chênh lệch rất lớn giữa `Age` và `Loan` → liên hệ trực tiếp Câu 31 về tầm quan trọng của chuẩn hóa dữ liệu trong k-NN!)*

6. *(Bài tập bảng k-NN — Chương 11 Review Q5)* Sử dụng k-NN để dự đoán cỡ áo phông (*T-Shirt Size*) cho một khách hàng mới có cân nặng `61 kg` và chiều cao `161 cm` dựa trên bảng dữ liệu sau:

| Height (cm) | Weight (kg) | T-Shirt Size |
| :---: | :---: | :---: |
| 158 | 58 | M |
| 158 | 59 | M |
| 158 | 63 | M |
| 160 | 59 | M |
| 160 | 60 | M |
| 163 | 60 | M |
| 163 | 61 | M |
| 160 | 64 | L |
| 163 | 64 | L |
| 165 | 61 | L |
| 165 | 62 | L |
| 165 | 65 | L |
| 168 | 62 | L |
| 168 | 63 | L |
| 168 | 66 | L |
| 170 | 63 | L |
| 170 | 64 | L |
| 170 | 68 | L |

---

## Chủ đề 4: Thị giác máy tính (CNN / ResNet), Dữ liệu ảnh & Học tự giám sát
*Đối chiếu bộ đề 49 câu: Câu 2, 5, 30, 60, 87.*
> **Không có trong sách `2019_Machine_Learning_Wiley.pdf`:** Cuốn sách chỉ dạy Học máy cổ điển và ANN cơ bản, không có chương hay câu hỏi nào về CNN, ResNet, xử lý ảnh hỏng hay Self-supervised learning.

---

## Chủ đề 5: SVM (Support Vector Machine) & Hồi quy Logistic
*Đối chiếu bộ đề 49 câu: Câu 7, 8, 82, 100.*
*Nguồn trong sách: Chương 8 (Hồi quy Logistic) & Chương 10 (SVM).*

### A. Câu hỏi trắc nghiệm (13 câu)

#### 5.1. Hồi quy Logistic *(Chương 8)*

**Câu 8.1.** Chúng ta sử dụng phương pháp nào sau đây để khớp dữ liệu tốt nhất trong hồi quy logistic?
- **a.** Bình phương sai số tối thiểu (*Least square error*)
- **b.** Ước lượng hợp lý cực đại (*Maximum likelihood*)
- **c.** Khoảng cách Jaccard (*Jaccard distance*)
- **d.** Cả (a) và (b)

**Câu 8.2.** Phát biểu nào sau đây đúng về hàm logistic đối với mọi giá trị $x$, biết `Logistic(x)` là hàm logistic, `Logit(x)` là hàm logit, `Logit_inv(x)` là hàm ngược logit:
- **a.** `Logistic(x) = Logit(x)`
- **b.** `Logistic(x) = Logit_inv(x)`
- **c.** `Logit_inv(x) = Logit(x)`
- **d.** Không có đáp án nào ở trên

**Câu 8.3.** Giả sử bạn áp dụng hồi quy logistic lên tập dữ liệu và thu được độ chính xác huấn luyện là $X$ và độ chính xác kiểm tra là $Y$. Bây giờ bạn thêm vài đặc trưng mới vào cùng tập dữ liệu đó. Chọn (các) phương án đúng:
- **a.** Độ chính xác huấn luyện tăng lên
- **b.** Độ chính xác huấn luyện tăng lên hoặc giữ nguyên
- **c.** Độ chính xác kiểm tra giảm đi
- **d.** Độ chính xác kiểm tra tăng lên hoặc giữ nguyên

**Câu 8.4.** Cho đồ thị hai mô hình logistic $Y = \beta_0 + \beta_1 X$: **đường nét liền** tăng dần từ $0$ lên $1$, còn **đường nét đứt** giảm dần từ $1$ về $0$. Phát biểu nào đúng về hệ số $\beta_1$?
- **a.** $\beta_1$ của đường nét liền lớn hơn đường nét đứt
- **b.** $\beta_1$ của đường nét liền nhỏ hơn đường nét đứt
- **c.** $\beta_1$ của cả hai mô hình bằng nhau
- **d.** Không có đáp án nào ở trên

**Câu 8.5.** Cho 3 biểu đồ phân tán kèm ranh giới quyết định của hồi quy logistic: **A** là đường thẳng đơn giản; **B** là đường cong mượt; **C** là đường cong uốn lượn phức tạp bao quanh từng điểm ngoại lệ. Hình nào biểu thị ranh giới quyết định bị **quá khớp (*overfitting*)**?
- **a.** A
- **b.** B
- **c.** C
- **d.** Không có đáp án nào ở trên

**Câu 8.6.** Giả sử một đồ thị hàm chi phí có 4 đáy thung lũng (gồm 1 cực tiểu toàn cục và 3 cực tiểu cục bộ cao hơn). Có bao nhiêu cực tiểu cục bộ (*local minima*) trên đồ thị?
- **a.** 1
- **b.** 2
- **c.** 3
- **d.** 4

**Câu 8.7.** Hồi quy logistic thuộc loại thuật toán nào?
- **a.** Hồi quy có giám sát (*Supervised regression*)
- **b.** Phân loại có giám sát (*Supervised classification*)
- **c.** Học không giám sát (*Unsupervised learning*)
- **d.** Không có đáp án nào ở trên

**Câu 8.8.** Một bộ phân loại hồi quy logistic chỉ dùng hai biến nhị phân $x_1, x_2 \in \{0, 1\}$ có thể phân loại hoàn hảo tập dữ liệu `(0,0) → +`, `(1,1) → +`, `(0,1) → −`, `(1,0) → −` *(dạng XNOR)* không?
- **a.** Không. Các mẫu không khả tách tuyến tính (*not linearly separable*)
- **b.** Có. Không cần khái niệm khả tách tuyến tính ở đây
- **c.** Không thể dùng hồi quy logistic trong tình huống này
- **d.** Không có đáp án nào ở trên

> **Đáp án sách (Chương 8):** `8.1(b)` · `8.2(a)` · `8.3(a) và (b)` · `8.4(b)` · `8.5(c)` · `8.6(c)` · `8.7(b)` · `8.8(c)`
> - **Đính chính `8.2`:** Hàm logistic là hàm ngược của logit → đúng là **(b)** (sách in nhầm `(a)`).
> - **Đính chính `8.4`:** Đường nét liền đồng biến ($\beta_1 > 0$) lớn hơn đường nét đứt nghịch biến ($\beta_1 < 0$) → đúng là **(a)** (sách in nhầm `(b)`).
> - **Đính chính `8.8`:** Chuẩn xác nhất là **(a)** vì dữ liệu không khả tách tuyến tính (sách in `(c)`).

#### 5.2. Máy vector hỗ trợ — SVM *(Chương 10)*

**Câu 10.1.** Sai số tổng quát hóa (*generalization error*) đối với SVM có nghĩa là gì?
- **a.** Thước đo khoảng cách từ siêu phẳng đến các vector hỗ trợ
- **b.** Thước đo mức độ chính xác của SVM khi dự đoán trên dữ liệu chưa từng thấy (*unseen data*)
- **c.** Tổng lượng sai số
- **d.** Không có đáp án nào ở trên

**Câu 10.2.** Lề cứng (*hard margin*) trong SVM có nghĩa là gì?
- **a.** SVM cho phép rất ít (hoặc không) sai số trong phân loại
- **b.** SVM cho phép lượng sai số phân loại lớn
- **c.** Cả hai ý trên
- **d.** Không có đáp án nào ở trên

**Câu 10.3.** Độ phức tạp thời gian tối thiểu để huấn luyện SVM là $O(n^2)$. Theo thực tế này, kích thước tập dữ liệu nào **không phù hợp nhất** với SVM?
- **a.** Tập dữ liệu lớn (*Large datasets*)
- **b.** Tập dữ liệu nhỏ (*Small datasets*)
- **c.** Tập dữ liệu cỡ trung bình (*Medium sized datasets*)
- **d.** Kích thước không quan trọng

**Câu 10.4.** SVM kém hiệu quả hơn khi:
- **a.** Dữ liệu khả tách tuyến tính
- **b.** Dữ liệu sạch và sẵn sàng sử dụng
- **c.** Dữ liệu có nhiều nhiễu và chứa các điểm chồng lấn giữa các lớp (*noisy and overlapping points*)
- **d.** Không có đáp án nào ở trên

**Câu 10.5.** Những ứng dụng nào sau đây là ứng dụng thực tế của SVM?
- **a.** Phân loại văn bản và siêu văn bản
- **b.** Phân loại ảnh
- **c.** Phân nhóm các bài báo
- **d.** Tất cả các đáp án trên

> **Đáp án sách (Chương 10):** `10.1(b)` · `10.2(a)` · `10.3(a)` · `10.4(c)` · `10.5(d)`

### B. Toàn bộ câu hỏi tự luận & ôn tập đúng chủ đề (Chủ đề 5)

**Từ Chương 8 (Hồi quy Logistic):**
1. Khi nào hồi quy logistic được gọi là hồi quy logistic thứ bậc (*ordinal*)?
2. Phép biến đổi logit (*logit transformation*) là gì? Hàm mũ của hàm hồi quy tuyến tính tương đương với gì?
3. Tại sao sử dụng phương pháp ước lượng hợp lý cực đại (*Maximum Likelihood Estimation*) và nó giúp tính tham số của hàm logit như thế nào? Khi nào kết luận độ khớp mô hình được cải thiện đáng kể?
4. Tại sao lại gọi là *"hồi quy logistic"* nếu nó dùng cho bài toán **phân loại**? Hồi quy logistic khác hồi quy tuyến tính ở điểm nào?
5. Ý nghĩa của tỷ số chênh (*odds ratio*) và cách diễn giải các hệ số logit (*logit coefficients*) là gì? Giải thích kèm ví dụ phân tích dữ liệu từ hệ số và đầu ra thực tế.

**Từ Chương 10 (SVM):**
6. Sai số tổng quát hóa, lề cứng (*hard margin*), vector hỗ trợ (*support vectors*), tham số chi phí (*cost parameter*) trong SVM nghĩa là gì? SVM là loại bộ phân loại gì?
7. Giải thích ngắn gọn nguyên lý hoạt động, mục tiêu và ứng dụng thực tế của SVM.
8. Tại sao trong nhiều trường hợp SVM có thể đạt độ chính xác cao hơn hồi quy logistic?
9. Lề (*margin*) của siêu phẳng tách được tính như thế nào?
10. Vai trò của hàm nhân cơ sở xuyên tâm (**RBF** — *Radial Basis Functions*) trong việc tách các mẫu **phi tuyến** là gì? Minh họa cách RBF giải bài toán khả tách tuyến tính cho hàm EXOR và vẽ sơ đồ chỉ ra AND, OR, NAND, NOR khả tách tuyến tính còn EXOR thì không.

---

## Chủ đề 6: Cây quyết định (Decision Tree) & Rừng ngẫu nhiên (Random Forest)
*Đối chiếu bộ đề 49 câu: Câu 12, 37, 59, 68.*
*Nguồn trong sách: Chương 9 (Decision Tree — lưu ý: sách không có mục riêng về Bagging / Random Forest).*

### A. Câu hỏi trắc nghiệm (6 câu)

**Câu 9.1.** Cây quyết định (*decision tree*) là gì?
- **a.** Một lưu đồ (*Flowchart*)
- **b.** Cấu trúc mà nút trong (*internal node*) biểu diễn phép kiểm tra trên một thuộc tính, mỗi nhánh biểu diễn kết quả kiểm tra, và mỗi nút lá (*leaf node*) biểu diễn nhãn lớp
- **c.** Là lưu đồ và có cấu trúc mà nút trong biểu diễn phép kiểm tra trên một thuộc tính, mỗi nhánh biểu diễn kết quả kiểm tra, và mỗi nút lá biểu diễn nhãn lớp
- **d.** Không có đáp án nào ở trên

**Câu 9.2.** Những ý nào sau đây là ưu điểm của cây quyết định?
- **a.** Có thể thêm các kịch bản có thể xảy ra
- **b.** Là mô hình hộp trắng (*white box model*), dễ giải thích
- **c.** Có thể xác định giá trị xấu nhất, tốt nhất và kỳ vọng cho các kịch bản khác nhau
- **d.** Tất cả các đáp án trên

**Câu 9.3.** Nút quyết định (*decision node*) trong cây quyết định minh họa điều gì?
- **a.** Mô tả quy trình dữ liệu
- **b.** Điều kiện kiểm tra (*Test specification*)
- **c.** Lớp của mẫu dữ liệu
- **d.** Mô tả giá trị dữ liệu

**Câu 9.4.** Trong hình dữ liệu 2 chiều $(x_1, x_2)$ có 3 điểm `+1` và 3 điểm `-1`, đường chia đứng $x_1 = x_{11}$ gán bên trái là `+1` và bên phải là `-1`. Bên trái có 3 điểm `+1` và **1 điểm `-1`**; bên phải có 2 điểm `-1`. Có bao nhiêu điểm bị phân loại sai?
- **a.** 1
- **b.** 2
- **c.** 3
- **d.** 4

**Câu 9.5.** Tiếp tục Câu 9.4 (điểm `-1` bị gán sai có $x_1$ nằm kẹp giữa hai điểm `+1`), điểm chia nào trên đặc trưng $x_1$ sẽ phân loại đúng toàn bộ dữ liệu?
- **a.** Lớn hơn $x_{11}$
- **b.** Nhỏ hơn $x_{11}$
- **c.** Bằng $x_{11}$
- **d.** Không có đáp án nào ở trên

**Câu 9.6.** Trong tình huống nào **tỷ số thu lợi thông tin (*gain ratio*)** được ưu tiên hơn **độ lợi thông tin (*information gain*)**?
- **a.** Khi biến phân loại có rất nhiều giá trị/nhóm (*very large number of categories*)
- **b.** Khi biến phân loại có rất ít giá trị/nhóm
- **c.** Cả (a) và (b)
- **d.** Không có đáp án nào ở trên

> **Đáp án sách (Chương 9):** `9.1(c)` · `9.2(d)` · `9.3(b)` · `9.4(a)` · `9.5(d)` · `9.6(a)`

### B. Toàn bộ câu hỏi tự luận & ôn tập đúng chủ đề (Chủ đề 6)

1. **Cắt tỉa (*pruning*)** trong cây quyết định là gì? So sánh cắt tỉa trước (*pre-pruning*) và cắt tỉa sau (*post-pruning*).
2. Khi nào ưu tiên phân loại (*classification*) hơn hồi quy (*regression*)?
3. Trong chỉ số **Gini Index**, độ thuần khiết (*purity*) có ý nghĩa gì?
4. Ý nghĩa của **Entropy** trong thuật toán **ID3** là gì?
5. Mục tiêu của việc xây dựng cây quyết định là gì? Các vấn đề chính gặp phải trong cây quyết định là gì (*overfitting, underfitting, giá trị liên tục, giá trị thiếu...*)?
6. Ý nghĩa của **Information Gain** là gì? Làm thế nào quyết định độ phù hợp của đặc trưng? Trình bày mối quan hệ giữa **Entropy**, **Information Gain** và **chọn đặc trưng (*feature selection*)**.
7. Giải thích nguyên lý hoạt động của cây quyết định bằng một ví dụ và nêu các độ đo chọn thuộc tính (*attribute selection measures*).

---

## Chủ đề 7: NLP, Mô hình ngôn ngữ lớn (LLM) & Mô hình sinh (Generative AI)
*Đối chiếu bộ đề 49 câu: Câu 4, 19, 69, 77.*
> **Không có trong sách `2019_Machine_Learning_Wiley.pdf`:** Cuốn sách không có chương hay câu hỏi nào về NLP, Word2Vec/GloVe, GPT/LLM hay Diffusion Model.

---

## Chủ đề 8: Học không giám sát — Phân cụm K-means & Silhouette
*Đối chiếu bộ đề 49 câu: Câu 18, 42, 83.*
*Nguồn trong sách: Chương 13 (Phân cụm & K-means; đã bỏ câu phân cụm phân cấp / dendrogram / EM. Lưu ý: sách không có câu hỏi về Silhouette Coefficient).*

### A. Câu hỏi trắc nghiệm (4 câu)

**Câu 13.1.** Phát biểu nào sau đây là đúng?
- **a.** Việc gán các quan sát vào các cụm không thay đổi giữa các vòng lặp liên tiếp trong k-means.
- **b.** Việc gán các quan sát vào các cụm thay đổi giữa các vòng lặp liên tiếp trong k-means.
- **c.** Việc gán các quan sát vào các cụm luôn giảm giữa các vòng lặp liên tiếp trong k-means.
- **d.** Việc gán các quan sát vào các cụm luôn tăng giữa các vòng lặp liên tiếp trong k-means.

**Câu 13.2.** Những điều kiện nào sau đây có thể dùng làm điều kiện dừng (*termination conditions*) trong **k-means**?
- i. Đạt số vòng lặp cố định.
- ii. Việc gán quan sát vào cụm không thay đổi giữa các vòng lặp (trừ trường hợp cực tiểu cục bộ xấu).
- iii. Các tâm cụm (*centroids*) không thay đổi giữa các vòng lặp liên tiếp.
- iv. Dừng khi tổng bình phương sai số phần dư (*RSS*) giảm xuống dưới một ngưỡng.
- **a.** i, iii và iv
- **b.** i, ii và iii
- **c.** i, ii và iv
- **d.** Tất cả các ý trên

**Câu 13.3.** Thuật toán phân cụm nào sau đây **nhạy cảm nhất với ngoại lệ (*outliers*)**?
- **a.** Thuật toán phân cụm k-means
- **b.** Thuật toán phân cụm k-medians
- **c.** Thuật toán phân cụm k-modes
- **d.** Thuật toán phân cụm k-medoids

**Câu 13.5.** Dựa trên biểu đồ *Elbow* (tổng bình phương sai số trong cụm giảm dốc mạnh từ $K=1$ đến $K=6$ rồi gần như đi ngang từ $K=6$ đến $K=15$), số cụm tối ưu nên chọn là bao nhiêu?
- **a.** 5
- **b.** 6
- **c.** 14
- **d.** Không có đáp án nào ở trên

> **Đáp án sách (Chương 13):** `13.1(a)` · `13.2(d)` · `13.3(a)` · `13.5(b)`
> - **Đính chính `13.1`:** Trong các vòng lặp trước khi hội tụ, việc gán cụm có thay đổi (**b**); khi hội tụ thì không đổi (sách in `(a)`).

### B. Toàn bộ câu hỏi tự luận & bài tập bảng K-means (Chủ đề 8)

1. Nêu một ứng dụng của thuật toán k-means và giải thích ngắn gọn. Nêu các yêu cầu và ứng dụng chung của phân cụm (*clustering*).
2. Giải thích các độ đo khoảng cách khác nhau dùng trong phân cụm.
3. Vẽ lưu đồ (trình bày quy trình từng bước) của thuật toán **k-means**. Làm thế nào để xác định số cụm $K$ trong k-means?
4. *(Bài tập K-means 1 chiều — Chương 13 Very Short Q3)* Sử dụng k-means để phân tập dữ liệu `{2, 4, 10, 12, 3, 20, 30, 11, 25}` thành **2 cụm**, trình bày từng bước.
5. *(Bài tập K-means 1 chiều — Chương 13 Review Q1)* Sử dụng k-means để chia tập `{2, 3, 6, 8, 9, 12, 15, 18, 22}` thành **3 cụm**.
6. *(Bài tập ma trận khoảng cách — Chương 13 Short Q1)* Tính ma trận khoảng cách cho các tọa độ $(x, y)$ trong bảng sau:

| Điểm | Tọa độ $x$ | Tọa độ $y$ |
| :---: | :---: | :---: |
| p1 | 0.4005 | 0.5306 |
| p2 | 0.2148 | 0.3854 |
| p3 | 0.3457 | 0.3156 |
| p4 | 0.2652 | 0.1875 |
| p5 | 0.0789 | 0.4139 |
| p6 | 0.4548 | 0.3022 |

7. *(Bài tập K-means 2 chiều — Chương 13 Short Q3)* Áp dụng thuật toán k-means để phân cụm tập dữ liệu 7 đối tượng dưới đây (gồm 2 thuộc tính $A, B$):

| Đối tượng | A | B |
| :---: | :---: | :---: |
| 1 | 1.0 | 1.0 |
| 2 | 1.5 | 2.0 |
| 3 | 3.0 | 4.0 |
| 4 | 5.0 | 7.0 |
| 5 | 3.5 | 5.0 |
| 6 | 4.5 | 5.0 |
| 7 | 3.5 | 4.5 |

8. *(Bài tập K-means 2 chiều — Chương 13 Short Q4)* Dùng thuật toán k-means và khoảng cách Euclid để phân 8 điểm sau thành **3 cụm**: $A_1=(2,10), A_2=(2,5), A_3=(8,4), A_4=(5,8), A_5=(7,5), A_6=(6,4), A_7=(1,2), A_8=(4,9)$. Ma trận khoảng cách Euclid cho sẵn:

| | A1 | A2 | A3 | A4 | A5 | A6 | A7 | A8 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **A1** | $0$ | $\sqrt{25}$ | $\sqrt{36}$ | $\sqrt{13}$ | $\sqrt{50}$ | $\sqrt{52}$ | $\sqrt{65}$ | $\sqrt{5}$ |
| **A2** | | $0$ | $\sqrt{37}$ | $\sqrt{18}$ | $\sqrt{25}$ | $\sqrt{17}$ | $\sqrt{10}$ | $\sqrt{20}$ |
| **A3** | | | $0$ | $\sqrt{25}$ | $\sqrt{2}$ | $\sqrt{2}$ | $\sqrt{53}$ | $\sqrt{41}$ |
| **A4** | | | | $0$ | $\sqrt{13}$ | $\sqrt{17}$ | $\sqrt{52}$ | $\sqrt{2}$ |
| **A5** | | | | | $0$ | $\sqrt{2}$ | $\sqrt{45}$ | $\sqrt{25}$ |
| **A6** | | | | | | $0$ | $\sqrt{29}$ | $\sqrt{29}$ |
| **A7** | | | | | | | $0$ | $\sqrt{58}$ |
| **A8** | | | | | | | | $0$ |

Giả sử 3 tâm cụm khởi tạo ban đầu là $A_1, A_4, A_7$. Hãy chạy k-means **1 vòng lặp** và tìm:
- (a) Các cụm mới (những điểm thuộc từng cụm).
- (b) Tọa độ tâm của các cụm mới.

---

## Chủ đề 9: Thực hành PyTorch & Triển khai mô hình (MLOps / Deploy)
*Đối chiếu bộ đề 49 câu: Câu 79, 86.*
> **Không có trong sách `2019_Machine_Learning_Wiley.pdf`:** Cuốn sách chỉ giới thiệu Python/NumPy/Pandas/Scikit-learn, không có PyTorch, GPU CUDA hay TensorRT/ONNX.
