# Cẩm Nang Ôn Tập Máy Học — Đọc 1 Lần Là Hiểu, Vào Thi Là Nhớ

> **Mục tiêu của file này:** Giải thích toàn bộ kiến thức cốt lõi của **9 chủ đề** (bao phủ trọn vẹn **49 câu đề thi** + **53 câu sách Wiley**) bằng ngôn ngữ đời thường, có ví dụ dễ hình dung, ví dụ tính tay từng bước và câu chốt nhớ nhanh. Chỉ cần đọc kỹ file này 1–2 lượt rồi quay lại bấm trắc nghiệm là bạn sẽ nhớ rất chắc.

---

## Mục Lục Nhanh (9 Chủ Đề)
1. [Bản chất Học máy, Tiền xử lý dữ liệu & Đánh giá mô hình](#1-bản-chất-học-máy-tiền-xử-lý-dữ-liệu--đánh-giá-mô-hình)
2. [Mạng Nơ-ron (ANN / MLP), Gradient & Kỹ thuật huấn luyện](#2-mạng-nơ-ron-ann--mlp-gradient--kỹ-thuật-huấn-luyện)
3. [Thuật toán k-NN (k-Láng giềng gần nhất)](#3-thuật-toán-k-nn-k-láng-giềng-gần-nhất)
4. [Thị giác máy tính (CNN / ResNet), Dữ liệu ảnh & Học tự giám sát](#4-thị-giác-máy-tính-cnn--resnet-dữ-liệu-ảnh--học-tự-giám-sát)
5. [SVM (Máy vector hỗ trợ) & Hồi quy Logistic](#5-svm-máy-vector-hỗ-trợ--hồi-quy-logistic)
6. [Cây quyết định (Decision Tree) & Rừng ngẫu nhiên (Random Forest)](#6-cây-quyết-định-decision-tree--rừng-ngẫu-nhiên-random-forest)
7. [NLP, Mô hình ngôn ngữ lớn (LLM) & Mô hình sinh (GenAI)](#7-nlp-mô-hình-ngôn-ngữ-lớn-llm--mô-hình-sinh-genai)
8. [Học không giám sát — Phân cụm K-means & Silhouette](#8-học-không-giám-sát--phân-cụm-k-means--silhouette)
9. [Thực hành PyTorch & Triển khai mô hình (Deploy)](#9-thực-hành-pytorch--triển-khai-mô-hình-deploy)
10. [Bảng tổng hợp 8 Công thức tính tay & Các bẫy trắc nghiệm hay gặp](#10-bảng-tổng-hợp-8-công-thức-tính-tay--các-bẫy-trắc-nghiệm-hay-gặp)

---

## 1. Bản chất Học máy, Tiền xử lý dữ liệu & Đánh giá mô hình

### 1.1. Học máy là gì? Định nghĩa (T, E, P) của Tom Mitchell
Thay vì lập trình từng câu lệnh `if/else` cứng nhắc, ta cho máy tính **tự học quy luật từ dữ liệu**. Theo Tom Mitchell, một bài toán học máy gồm 3 phần:
- **T (Task — Nhiệm vụ):** Việc máy phải làm (vd: *phân loại email là spam hay không spam*).
- **E (Experience — Kinh nghiệm):** Dữ liệu máy quan sát được để học (vd: *nhìn bạn đánh dấu các email cũ*).
- **P (Performance — Độ đo hiệu suất):** Thước đo chấm điểm xem máy làm tốt tới đâu (vd: *tỷ lệ email phân loại đúng*).

### 1.2. Phân biệt 3 kiểu học máy chính
Hãy tưởng tượng như cách một học sinh ôn thi:

| Kiểu học | Hiểu nôm na | Dữ liệu có nhãn (đáp án mẫu) không? | Ví dụ điển hình |
| :--- | :--- | :---: | :--- |
| **Học có giám sát** *(Supervised — học có thầy)* | Học từ đề có sẵn đáp án để đoán bài mới | **Có nhãn** | • **Phân loại** *(đầu ra là nhãn rời rạc)*: email spam/không spam, tài khoản bị hack/an toàn.<br>• **Hồi quy** *(đầu ra là con số liên tục)*: đoán số búp bê bán được, đoán giá nhà. |
| **Học không giám sát** *(Unsupervised)* | Đổ 1 đống đồ chưa dán nhãn ra, tự gom cái giống nhau thành nhóm | **Không có nhãn** | **K-means** (gom nhóm khách hàng, gom nhóm bài báo, gom nhóm búp bê chưa gắn nhãn). |
| **Học tăng cường** *(Reinforcement)* | Thử-sai trong môi trường, làm tốt được thưởng, làm sai bị phạt | Không có nhãn sẵn, có điểm thưởng/phạt | AI chơi cờ, xe tự lái, robot tập đi. |

> **Chốt nhớ:** Cây quyết định, Hồi quy tuyến tính (Ridge), Naive Bayes đều là **học có giám sát**. Thấy **K-means** hoặc chữ **"chưa gắn nhãn / gom nhóm"** → **học không giám sát**.

### 1.3. Tiền xử lý dữ liệu, Nhiễu & Chuẩn hóa (Normalization)
Dữ liệu ngoài đời luôn lộn xộn (thiếu ô, gõ sai, có điểm lạc loài). Trước khi cho máy học, ta phải làm 4 việc: **Làm sạch** (*data cleaning*), **Tích hợp** (*data integration*), **Biến đổi / Chuẩn hóa** (*data transformation*), và **Giảm chiều** (*PCA*).

- **Giảm ảnh hưởng của nhiễu & ngoại lệ:**
  - **Chính quy hóa (Regularization):** Giống như "dây cương" phạt các trọng số quá lớn, ép mô hình giữ đường dự đoán mượt mà, không uốn éo chạy theo từng điểm nhiễu/ngoại lệ.
  - **PCA (Phân tích thành phần chính):** Nén nhiều cột đặc trưng thành ít cột quan trọng nhất (giữ lại các hướng có phương sai lớn nhất). Tỷ lệ phương sai giữ lại của thành phần 1 = $\frac{\lambda_1}{\sum \lambda_i}$. Các phương pháp thay thế PCA: *Factor Analysis, ICA, LSA*.
  - Đo độ phân tán dữ liệu dùng **Phương sai (Variance)** (không phải trung bình Mean).
- **Chuẩn hóa dữ liệu (Feature Scaling / Normalization):** Đưa các cột về cùng thang đo (ví dụ `[0, 1]` hoặc trung bình 0).
  - **Bắt buộc cần chuẩn hóa:** Các thuật toán tính **khoảng cách** (k-NN, K-means, SVM) hoặc chạy **Gradient** (Mạng nơ-ron). Nếu không chuẩn hóa, cột có số lớn (như *Lương = 20.000.000*) sẽ đè bẹp cột số nhỏ (*Tuổi = 25*).
  - **KHÔNG bị ảnh hưởng bởi chuẩn hóa:** **Cây quyết định (Decision Tree)** — vì cây chỉ hỏi *"Tuổi > 30?"* từng cột riêng lẻ, nhân cả cột lên 1000 lần thì thứ tự lớn/nhỏ vẫn y nguyên!

### 1.4. Chia tập dữ liệu & Căn bệnh Quá khớp (Overfitting)
Khi làm dự án ML, ta chia dữ liệu làm **3 phần riêng biệt**:
1. **Tập huấn luyện (Training set):** Tài liệu để mô hình học.
2. **Tập xác thực (Validation set):** Đề thi thử dùng để **chỉnh siêu tham số** (chọn learning rate, độ sâu cây, số epoch dừng sớm).
3. **Tập kiểm tra (Test set):** Đề thi thật giữ kín đến cuối cùng để **đánh giá hiệu suất thực tế** của mô hình.

**So sánh 2 lỗi kinh điển:**
- **Kém khớp (Underfitting):** Học quá sơ sài (mô hình quá đơn giản, vd dùng đường thẳng khớp dữ liệu cong) → sai nhiều trên **cả tập Train lẫn tập Test**.
- **Quá khớp (Overfitting — "học vẹt"):** Học thuộc lòng cả những chi tiết lặt vặt và **nhiễu trong dữ liệu huấn luyện** → làm cực giỏi trên tập Train nhưng gặp bài mới trên tập Test lại làm kém!
  - **Dấu hiệu nhận biết ngay trong đề thi:**
    1. Trên **Ma trận nhầm lẫn (Confusion Matrix):** Tập Train đúng ~97% (số nằm gần hết trên đường chéo chính), còn tập Test tụt xuống ~71% → **Overfitting**.
    2. Trên **đường cong Loss:** `Training loss` tiếp tục **giảm**, nhưng `Validation loss` bắt đầu **tăng** → **Overfitting**.
    3. Trên **hình ranh giới quyết định:** Đường cong ngoằn ngoèo cố lượn qua từng điểm đơn lẻ → **Overfitting**.

### 1.5. Các độ đo đánh giá (Metrics) & Hàm mất mát (Cost Function)

**A. Cho bài toán Hồi quy (dự đoán con số):**
- **SSE (Sum of Squared Errors):** Tổng bình phương sai số $= \sum (y_{\text{thực}} - y_{\text{dự đoán}})^2$.
- **MSE (Mean Squared Error — Hàm chi phí bình phương trung bình):** Lấy SSE chia cho số mẫu $n$:
  $$\text{MSE} = \frac{1}{n}\sum_{i=1}^{n} (y_i - \hat{y}_i)^2$$
- **Biểu diễn hàm chi phí nhiều biến:** Khi có từ **2 biến đầu vào trở lên**, hàm chi phí thường được vẽ bằng **đồ thị đường đồng mức (Contour plot)** (tương tự bản đồ địa hình chỉ độ cao, tâm vòng tròn là đáy thấp nhất — điểm tối ưu).
- **Cực tiểu cục bộ vs toàn cục:** Trên đồ thị hàm chi phí có nhiều "đáy thung lũng", đáy sâu nhất là **cực tiểu toàn cục (global minimum)**, các đáy nông hơn là **cực tiểu cục bộ (local minima)**.
- **Ví dụ tính tay (Câu 80):**
  - Kỳ vọng: `15, 17, 10, 26, 14, 12, 11, 13` | Thực tế: `12, 19, 15, 24, 13, 14, 8, 11`
  - Hiệu từng cặp: `3, -2, -5, 2, 1, -2, 3, 2`
  - Bình phương từng hiệu: `9, 4, 25, 4, 1, 4, 9, 4` → Tổng (SSE) $= 60$.
  - Chia cho $n = 8$ mẫu → $\text{MSE} = 60 / 8 = \mathbf{7.5}$.
- **Biểu đồ & Tương quan trong Hồi quy tuyến tính:**
  - Xem quan hệ tuyến tính giữa 2 biến liên tục $x, y$ → dùng **Biểu đồ phân tán (Scatter plot)**.
  - Hồi quy tuyến tính đơn giản $y = \beta_0 + \beta_1 x$ có **2 hệ số** cần ước lượng ($\beta_0$ và $\beta_1$).
  - Hệ số tương quan Pearson $r$ **luôn nằm trong đoạn $[-1, 1]$** (ra `-1.09` là tính sai/vô lý!).
  - Điểm ngoại lệ nằm xa cụm chính theo phương ngang (high-leverage outlier) sẽ kéo lệch đường hồi quy mạnh nhất nếu bị bỏ/giữ.

**B. Cho bài toán Phân loại (đặc biệt khi dữ liệu mất cân bằng lớp):**
Giả sử có 1000 gói tin mạng, chỉ có 5 gói chứa mã độc (rất mất cân bằng). Nếu mô hình đoán bừa 100% là "an toàn", độ chính xác (`Accuracy`) vẫn là **99.5%** — nghe rất cao nhưng thực tế **vô dụng** vì bỏ lọt toàn bộ mã độc!
- **Recall (Độ nhạy / Độ phủ):** Trong tất cả các ca **thực sự nguy hiểm**, máy bắt được bao nhiêu %?
  - Gặp đề yêu cầu **"phát hiện mối đe dọa mà KHÔNG BỎ SÓT ca nào"** (như phát hiện mã độc, ung thư) → chọn ngay **Recall**.
- **Precision (Độ chính xác dương):** Trong các ca máy báo động, bao nhiêu % là báo đúng? (Ưu tiên khi ghét báo động giả).
- **Macro F1-score (Điểm F1 trung bình các lớp):** Tính F1 cho từng lớp rồi lấy trung bình cộng đều nhau — không để lớp đông áp đảo lớp hiếm → cực chuẩn cho **phân loại ảnh nhiều lớp không cân bằng**.

**C. Lệnh Pandas hay hỏi:**
- Lấy **5 dòng đầu tiên** của DataFrame trong Pandas: **`df.head()`**.

---

## 2. Mạng Nơ-ron (ANN / MLP), Gradient & Kỹ thuật huấn luyện

### 2.1. Cách hoạt động của 1 Nơ-ron nhân tạo
Một nơ-ron giống như chiếc máy tính nhỏ làm đúng **2 bước**:
1. **Nhân từng đầu vào $x_i$ với trọng số $w_i$ rồi cộng lại** (thêm bias $b$ nếu có): $z = w_1 x_1 + w_2 x_2 + \dots + b$.
2. **Đưa tổng $z$ qua hàm truyền / hàm kích hoạt $f(z)$** để ra kết quả.

- **Ví dụ tính tay (Câu 47):** Đầu vào `(4, 8, 5)`, trọng số `(1, 4, 3)`, không bias, hàm truyền tuyến tính có hằng số tỷ lệ là `3`:
  - Bước 1: $z = 1\times 4 + 4\times 8 + 3\times 5 = 4 + 32 + 15 = 51$.
  - Bước 2: Đầu ra $= 3 \times 51 = \mathbf{153}$.
- **Đặc điểm ANN:** Quá trình học của mạng nơ-ron là quá trình chậm (lặp nhiều vòng); mức thay đổi trọng số phụ thuộc vào tốc độ học, vector đầu vào và tín hiệu học. Ưu điểm lớn của ANN so với máy tính truyền thống: học từ ví dụ, chịu lỗi tốt, xử lý song song nhanh.

### 2.2. Đạo hàm riêng & Gradient $\nabla f$ — "La bàn chỉ hướng dốc"
Học máy tìm bộ trọng số tốt nhất bằng cách **tìm đáy thung lũng của hàm chi phí** (chỗ sai số nhỏ nhất). Để biết phải đi hướng nào xuống dốc, ta tính **Gradient** (vector gồm các đạo hàm riêng theo từng biến):
$$\nabla f(x, y) = \frac{\partial f}{\partial x}\,i + \frac{\partial f}{\partial y}\,j$$
- Khi đạo hàm theo $x$: coi $y$ như con số cố định (đạo hàm hằng số bằng 0).
- Khi đạo hàm theo $y$: coi $x$ như con số cố định.
- **Ví dụ tính tay (Câu 48):** Tìm Gradient của $f(x, y) = 2x^2 - 3y^2 + 4y - 10$ tại điểm $(0, 0)$:
  - Theo $x$: $\frac{\partial f}{\partial x} = 4x \xrightarrow{x=0} 0$.
  - Theo $y$: $\frac{\partial f}{\partial y} = -6y + 4 \xrightarrow{y=0} 4$.
  - Kết quả: $\mathbf{0i + 4j}$.
- **Tìm cực tiểu hàm 1 biến (Wiley 14.3):** $f(x) = x^2 - 2x - 6 \Rightarrow f'(x) = 2x - 2 = 0 \Rightarrow x = 1$ (vì $f''(1) = 2 > 0$ nên $x=1$ là cực tiểu). *(Lưu ý: $f'(x) = 0$ chưa chắc là cực trị — có thể là điểm uốn như $y = x^3$ tại $x=0$!)*

### 2.3. Gradient Descent, SGD, Mini-Batch & Learning Rate
Hãy tưởng tượng bạn bịt mắt đi xuống núi:
- **Gradient Descent (GD):** Xem hết toàn bộ dữ liệu rồi mới bước 1 bước → chính xác nhưng cực chậm khi dữ liệu lớn.
- **Stochastic Gradient Descent (SGD):** Xem đúng **1 mẫu dữ liệu** là cập nhật trọng số ngay → rất nhanh nhưng đi ngoằn ngoèo.
- **Mini-Batch Gradient Descent:** Xem **1 nhóm nhỏ (batch)** (vd 32 hoặc 64 mẫu) rồi mới cập nhật → cân bằng giữa tốc độ và độ ổn định.
  - **Mẹo quan trọng trong Mini-Batch SGD:** Sau mỗi vòng lặp (**epoch**), bắt buộc phải **xáo trộn dữ liệu (shuffle)** để tránh mô hình học vẹt theo thứ tự sắp xếp dữ liệu và tránh thiên lệch!
- **Tốc độ học (Learning Rate — kích thước mỗi bước chân):**
  - Nếu **quá cao** (bước quá dài) → nhảy vọt qua đáy thung lũng, làm mô hình **dao động mạnh và không hội tụ**.
  - **Learning rate thích ứng (Adaptive LR như AdaGrad, RMSProp, Adam):** Tự động điều chỉnh kích thước bước học **riêng cho từng tham số** (tham số nào đổi nhiều thì đi chậm lại, tham số nào ít cập nhật thì bước rộng hơn).

### 2.4. 4 Kỹ thuật thực chiến giữ mạng nơ-ron học ngon
1. **Batch Normalization (Chuẩn hóa lô):** Đặt **sau lớp tuyến tính (Linear/Conv) và trước hàm kích hoạt ReLU** → *"nắn số về mức cân bằng rồi mới bật ReLU"* để mạng học nhanh, không chết nơ-ron.
2. **Khởi tạo trọng số (Weight Initialization):** Nếu khởi tạo quá bé hoặc quá lớn ngay từ đầu, khi truyền đạo hàm ngược qua nhiều lớp sẽ gây **Vanishing Gradient** (đạo hàm teo về 0, mạng hết học) hoặc **Exploding Gradient** (đạo hàm nổ tung thành `NaN`).
3. **Dừng sớm (Early Stopping):** Theo dõi **`validation loss` hoặc `validation accuracy`**; khi thấy kết quả trên tập validation ngừng cải thiện (hoặc loss bắt đầu quay đầu tăng) thì dừng ngay để chống Overfitting.
4. **Debug khi Loss không giảm sau 5 epoch đầu (dù LR = 0.001):** Đừng vội đổi mô hình hay tăng vọt LR lên 0.1! Việc đầu tiên luôn là **kiểm tra lại quy trình dữ liệu (data pipeline), augmentation và bộ tối ưu (optimizer)** xem có lỗi code/nhãn/chuẩn hóa không.

---

## 3. Thuật toán k-NN (k-Láng giềng gần nhất)

**Tư duy siêu dễ hiểu:** *"Ngưu tầm ngưu, mã tầm mã"* — muốn đoán nhãn của một điểm mới, chỉ cần tìm **$k$ hàng xóm gần nó nhất** trong tập huấn luyện rồi:
- Nếu là **phân loại:** Bầu chọn theo số đông (nhãn nào chiếm đa số trong $k$ hàng xóm thì chọn nhãn đó).
- Nếu là **hồi quy:** Lấy trung bình cộng giá trị của $k$ hàng xóm.

### 5 điểm cốt lõi hay ra thi về k-NN:
1. **Bản chất:** Thuật toán **phi tham số** (*non-parametric*), dùng được cho **cả phân loại và hồi quy** (không chỉ 1 loại!).
2. **Học lười (Lazy learning):** Gần như **không có quy trình huấn luyện** (chỉ lưu lại dữ liệu), nhưng khi **dự đoán lại chậm** nếu dữ liệu lớn vì phải đo khoảng cách tới tất cả các điểm mẫu.
3. **Công thức 1-NN (Câu 24):** Tìm cặp $(a^*, y^*) \in D$ sao cho khoảng cách giữa đầu vào $x$ và **đặc trưng $a$** là nhỏ nhất, rồi trả về **nhãn $y^*$**:
   $$y^* \text{ với } (a^*, y^*) = \arg\min_{(a,y) \in D} d(x, a)$$
   *(Cẩn thận bẫy: phải là `arg min` của `d(x, a)` — đo khoảng cách tới đặc trưng `a`, KHÔNG phải tới nhãn `y`, và dùng `arg min` chứ không phải `min`!)*
4. **Chuẩn hóa & Trọng số thuộc tính:**
   - **Tại sao bắt buộc chuẩn hóa:** Tránh việc 1 thuộc tính có biên độ số quá lớn lấn át toàn bộ các thuộc tính còn lại khi tính khoảng cách.
   - **Đánh trọng số thuộc tính:** Thực hiện bằng cách **nhân từng thuộc tính với trọng số tương ứng** ngay trong phép tính khoảng cách.
   - Độ đo khoảng cách dùng được trong k-NN: Euclid, Manhattan, Minkowski, Jaccard...
5. **Ví dụ tính tay k-NN với khoảng cách Euclid (Câu 25):**
   - Công thức: $d(Q, S) = \sqrt{(q_1 - s_1)^2 + (q_2 - s_2)^2 + (q_3 - s_3)^2}$.
   - Điểm truy vấn $Q = (6, 2, 6)$, $k = 3$:
     - Tới `S7 = (5, 2, 5)` (Xanh lá): $\sqrt{1^2 + 0^2 + 1^2} = \sqrt{2} \approx \mathbf{1.41}$ (gần #1)
     - Tới `S8 = (6, 1, 4)` (Xanh lá): $\sqrt{0^2 + 1^2 + 2^2} = \sqrt{5} \approx \mathbf{2.24}$ (gần #2)
     - Tới `S5 = (9, 6, 6)` (Xanh dương): $\sqrt{3^2 + 4^2 + 0^2} = \sqrt{25} = \mathbf{5.00}$ (gần #3)
   - Trong 3 láng giềng gần nhất có **2 Xanh lá, 1 Xanh dương** → Dự đoán: **Xanh lá**.

---

## 4. Thị giác máy tính (CNN / ResNet), Dữ liệu ảnh & Học tự giám sát

Chủ đề này có 5 câu thực chiến cực dễ ăn điểm nếu nắm đúng từ khóa:
1. **Lớp tích chập (Conv2D) học cái gì?**
   - Chỉ học **các giá trị số nằm bên trong bộ lọc (filter / kernel)** (để phát hiện cạnh, góc, họa tiết).
   - Kích thước ảnh đầu vào, bước nhảy (*stride*), lề đệm (*padding*) đều là thông số do con người tự cài đặt, máy không học.
2. **Trích xuất đặc trưng (Feature Extraction) từ ResNet50:**
   - ResNet50 đã học cách "nhìn hiểu" ảnh từ hàng triệu tấm ảnh ImageNet. Để lấy vector đặc trưng của ảnh mới, ta bỏ lớp phân loại 1000 lớp ở cuối đi và lấy **đầu ra từ lớp gần cuối** (như `avgpool` / lớp *penultimate*).
3. **Học tự giám sát (Self-supervised learning):**
   - Học từ dữ liệu **không có nhãn do người gắn** bằng cách tự tạo bài toán: lấy 1 ảnh gốc, dùng **tăng cường dữ liệu (augmentation)** (cắt, xoay, đổi màu) tạo ra 2 phiên bản khác nhau của cùng 1 ảnh, rồi dùng **hàm mất mát đối lập (contrastive loss)** để kéo 2 ảnh cùng gốc lại gần nhau và đẩy các ảnh khác gốc ra xa nhau.
4. **Thêm nhiễu Gaussian vào dữ liệu ảnh khi huấn luyện:**
   - Giống việc luyện mắt trong điều kiện hơi mờ/nhiễu nhẹ → giúp mô hình **tăng tính ổn định và khả năng chống nhiễu** (cũng giúp giảm overfitting).
5. **Gặp ảnh bị hỏng (không mở được) trong thư mục dữ liệu:**
   - Không dừng cả quá trình train và cũng không xóa cả thư mục — cách chuẩn là **bắt lỗi (`try/except`) khi đọc ảnh và bỏ qua đúng ảnh bị hỏng đó**.

---

## 5. SVM (Máy vector hỗ trợ) & Hồi quy Logistic

### 5.1. Hồi quy Logistic (Logistic Regression)
- **Bản chất:** Dù mang tên "hồi quy" nhưng dùng cho bài toán **phân loại có giám sát** (chủ yếu phân loại nhị phân 0/1). Nó tính giá trị tuyến tính $z = \beta_0 + \beta_1 x$ rồi ép qua **hàm Sigmoid (Logistic)** về xác suất trong khoảng $(0, 1)$.
- **Mối quan hệ hàm:** Hàm **Logistic (Sigmoid)** là **hàm ngược của hàm Logit** (`Logistic(x) = Logit_inv(x)`).
  - Nếu $\beta_1 > 0$: đường cong Sigmoid đi lên (từ 0 lên 1). Nếu $\beta_1 < 0$: đường cong đi xuống (từ 1 về 0).
- **Cách ước lượng tham số:** Dùng **Ước lượng hợp lý cực đại (Maximum Likelihood Estimation — MLE)**, KHÔNG dùng bình phương sai số tối thiểu (Least Squares).
- **Hạn chế tuyến tính:** Ranh giới quyết định mặc định là một đường thẳng → **không thể phân loại hoàn hảo** dữ liệu không khả tách tuyến tính như bài toán **XOR / XNOR** nếu chỉ dùng 2 biến gốc $x_1, x_2$.
- **Khi thêm đặc trưng (features) mới:** Độ chính xác trên **tập huấn luyện (training accuracy) luôn tăng lên hoặc giữ nguyên** (còn trên tập test có thể tăng hoặc giảm nếu bị quá khớp).
- **Lệnh scikit-learn:** Trọng số đã học nằm trong thuộc tính **`model.coef`** (trong code thực tế là `model.coef_`, trên đề in `model.coef`).

### 5.2. Máy vector hỗ trợ (SVM — Support Vector Machine)
**Tư duy dễ nhớ:** Giữa 2 nhóm điểm (ví dụ dấu `+` và dấu `-`), có vô số đường thẳng ngăn cách được, nhưng SVM chọn **con đường rộng nhất có thể** (tối đa hóa khoảng cách lề — *margin*). Những điểm nằm sát mép đường nhất chống đỡ lề gọi là **Vector hỗ trợ (Support Vectors)**.

- **Lề cứng (Hard margin):** Hầu như **không cho phép phân loại sai** → vì vậy SVM hoạt động kém hiệu quả khi dữ liệu **nhiều nhiễu và có các điểm chồng lấn giữa các lớp**.
- **Sai số tổng quát hóa (Generalization error) & Ứng dụng:** Sai số tổng quát hóa đo mức độ chính xác của SVM khi dự đoán trên **dữ liệu mới chưa từng thấy (unseen data)**. Ứng dụng thực tế của SVM rất rộng: **phân loại văn bản/siêu văn bản, phân loại ảnh, phân nhóm bài báo**.
- **So sánh SVM và k-NN (Câu 7 & Wiley 10.3):**
  - **SVM:** Huấn luyện rất tốn kém (độ phức tạp tối thiểu $O(n^2)$ → **không hợp với tập dữ liệu quá lớn**), nhưng khi dự đoán lại **rất nhanh** (chỉ cần tính với vài support vectors).
  - **k-NN:** Không tốn công huấn luyện, nhưng dự đoán chậm vì phải quét toàn bộ tập huấn luyện.
- **SVM phi tuyến (Kernel / RBF):** Khi dữ liệu không thể tách bằng đường thẳng, ta dùng hàm chuyển đổi / kernel đưa dữ liệu lên không gian nhiều chiều hơn để tách phẳng. **Quy tắc vàng:** Lúc dự đoán mẫu mới **bắt buộc dùng đúng cùng hàm chuyển đổi** như lúc huấn luyện!
- **Cách tính tay dự đoán SVM tuyến tính (Câu 100):**
  - Công thức: $f(x) = w \cdot x + b = w_1 x_1 + w_2 x_2 + b$.
  - Cho $w = [2, -3],\; b = 1$ và điểm $x = [1, 2]$:
    $$f(x) = 2(1) + (-3)(2) + 1 = 2 - 6 + 1 = -3 < 0 \Rightarrow \text{Dự đoán lớp } \mathbf{-1}$$
  - *(Nếu $f(x) \ge 0$ thì dự đoán lớp $+1$.)*

---

## 6. Cây quyết định (Decision Tree) & Rừng ngẫu nhiên (Random Forest)

### 6.1. Cây quyết định (Decision Tree)
- **Cấu trúc:** Giống một lưu đồ hỏi–đáp `Có/Không`:
  - **Nút trong / Nút quyết định (Decision node):** Chứa phép kiểm tra trên một thuộc tính (vd *"Trời có mưa không?"*).
  - **Nhánh (Branch):** Kết quả của phép kiểm tra.
  - **Nút lá (Leaf node):** Chứa nhãn lớp dự đoán cuối cùng.
- **Ưu điểm:** Là **mô hình hộp trắng (white-box)** cực dễ hiểu/giải thích, **không cần chuẩn hóa dữ liệu**, xử lý được nhiều kịch bản.

### 6.2. Entropy, ID3 & Gain Ratio
Để chọn thuộc tính nào đặt ở gốc cây trước, thuật toán **ID3** dùng **Entropy** (đo độ "lộn xộn / hỗn tạp" của dữ liệu):
$$H(S) = -p_+ \log_2(p_+) - p_- \log_2(p_-)$$
- **Entropy = 0 (thấp nhất):** Tập dữ liệu **thuần khiết 100%** (toàn bộ thuộc 1 lớp duy nhất).
- **Entropy cao (tối đa = 1 với 2 lớp):** Tập dữ liệu **không thuần khiết (Not pure)** — các điểm phân bố lẫn lộn tương đối đều vào các lớp (kiểu 50/50).
- **Ví dụ tính tay Entropy (Câu 37):** Bảng có 6 sinh viên gồm **4 Qua môn (`T`)** và **2 Trượt (`F`)**:
  - $p_T = \frac{4}{6} = \frac{2}{3} \approx 0.667$, $p_F = \frac{2}{6} = \frac{1}{3} \approx 0.333$.
  - $H(\text{Passed}) = -\frac{2}{3}\log_2\left(\frac{2}{3}\right) - \frac{1}{3}\log_2\left(\frac{1}{3}\right) \approx 0.39 + 0.528 \approx \mathbf{0.92}$.
- **Information Gain vs Gain Ratio:** Information Gain hay thiên vị thuộc tính có quá nhiều giá trị riêng lẻ (như *Mã sinh viên*). Khi gặp biến phân loại có **rất nhiều nhóm/giá trị**, ta dùng **Gain Ratio** để công bằng hơn.

### 6.3. Bagging & Rừng ngẫu nhiên (Random Forest)
- Một cây quyết định đứng 1 mình rất dễ bị **học vẹt (Overfitting)**.
- **Bagging (Bootstrap Aggregating):** Tạo nhiều tập dữ liệu con (lấy mẫu ngẫu nhiên có hoàn lại), huấn luyện nhiều cây quyết định **độc lập song song**, rồi gộp kết quả lại → thuật toán nổi tiếng và hiệu quả nhất dựa trên Bagging chính là **Random Forest (Rừng ngẫu nhiên)**. *(Còn XGBoost là dựa trên **Boosting** — sửa lỗi nối tiếp nhau!)*
- **Công thức dự đoán của Random Forest hồi quy gồm $K$ cây (Câu 68):** Lấy **trung bình cộng** đầu ra của cả $K$ cây:
  $$y(x) = \frac{1}{K} \sum_{i=1}^{K} T_i(x)$$

---

## 7. NLP, Mô hình ngôn ngữ lớn (LLM) & Mô hình sinh (GenAI)

Chỉ cần nhớ chắc **4 mô hình + 4 đặc trưng nhận diện** sau:
1. **GloVe (Global Vectors):** Phương pháp biến từ thành vector (*word embedding*) được huấn luyện từ **ma trận đồng xuất hiện (co-occurrence matrix) toàn cục** — thống kê tần suất 2 từ xuất hiện gần nhau trên toàn bộ kho văn bản.
2. **Word2Vec trong thư viện `gensim`:** Lệnh nạp bộ vector đã huấn luyện sẵn là:
   ```python
   KeyedVectors.load_word2vec_format(path)
   ```
3. **Tinh chỉnh toàn bộ (Full fine-tune) mô hình GPT:** Mô hình GPT có hàng tỷ tham số, nên hạn chế lớn nhất khi fine-tune toàn bộ là **cần tài nguyên tính toán (GPU / VRAM) rất lớn**.
4. **Stable Diffusion:** Thuộc loại **Mô hình khuếch tán (Diffusion Model)** (tạo ảnh bằng cách học quá trình khử nhiễu dần từ nhiễu trắng thành ảnh sắc nét).

---

## 8. Học không giám sát — Phân cụm K-means & Silhouette

### 8.1. Cách chạy thuật toán K-means
Mục tiêu: Chia $N$ điểm dữ liệu không nhãn thành **$K$ cụm** sao cho các điểm trong cùng cụm nằm gần tâm cụm của mình nhất.
1. Khởi tạo ngẫu nhiên $K$ tâm cụm (*centroids*).
2. **Bước gán cụm:** Mỗi điểm được gán vào cụm có tâm gần nhất (thường dùng khoảng cách Euclid).
3. **Bước cập nhật tâm cụm:** Tính lại tâm mỗi cụm bằng **trung bình cộng tọa độ** của các điểm nằm trong cụm đó.
   - **Ví dụ tính tay (Câu 18):**
     - Cụm `C1`: `(0,6)` và `(6,0)` → tâm $= \left(\frac{0+6}{2}, \frac{6+0}{2}\right) = \mathbf{(3, 3)}$.
     - Cụm `C2`: `(2,2), (4,4), (6,6)` → tâm $= \left(\frac{2+4+6}{3}, \frac{2+4+6}{3}\right) = \mathbf{(4, 4)}$.
     - Cụm `C3`: `(5,5)` và `(7,7)` → tâm $= \left(\frac{5+7}{2}, \frac{5+7}{2}\right) = \mathbf{(6, 6)}$.
4. **Điều kiện dừng:** Đạt đủ số vòng lặp cố định, HOẶC việc gán cụm không đổi nữa, HOẶC các tâm cụm đứng yên, HOẶC tổng bình phương sai số (RSS) nhỏ hơn ngưỡng.

### 8.2. 3 câu hỏi lý thuyết rất hay ra về K-means
- **Nhạy cảm với ngoại lệ (Outliers):** Trong 4 thuật toán (`k-means`, `k-medians`, `k-modes`, `k-medoids`), **k-means nhạy cảm với ngoại lệ nhất** vì tâm cụm tính bằng trung bình cộng — chỉ cần 1 điểm ở rất xa là kéo lệch cả tâm cụm!
- **Chạy 50 lần khởi tạo ngẫu nhiên → chọn bộ tâm cụm nào? (Câu 42):** Chọn lần chạy có hàm mất mát biến dạng đạt **giá trị nhỏ nhất**:
  $$\frac{1}{N}\sum_{i=1}^{N} \|x_i - m_{z_i}\|^2 \quad \text{nhỏ nhất}$$
- **Chọn số cụm $K$ tối ưu:** Dùng biểu đồ **Elbow (Khuỷu tay)** — nhìn chỗ đường tổng sai số trong cụm đang giảm dốc mạnh bỗng bẻ ngang rõ rệt (ví dụ ở Wiley 13.5 là $K = 6$).

### 8.3. Đánh giá phân cụm bằng Silhouette Coefficient $s(p)$
Công thức cho 1 điểm $p$:
$$s(p) = \frac{b(p) - a(p)}{\max\bigl(a(p),\, b(p)\bigr)}$$
- **$a(p)$ ("anh em"):** Khoảng cách trung bình từ $p$ tới các điểm khác **trong cùng cụm**.
- **$b(p)$ ("bên cạnh"):** Khoảng cách trung bình **NHỎ NHẤT** từ $p$ tới một **cụm hàng xóm khác**.
- Giá trị $s(p)$ nằm trong $[-1, +1]$, càng gần $+1$ tức là $p$ rất sát cụm mình và rất xa cụm khác (phân cụm cực đẹp).
- **Ví dụ tính tay (Câu 83):** $a(p) = 0.35$, khoảng cách tới $C_2$ là $0.60$, tới $C_3$ là $0.45$:
  - Lấy cụm hàng xóm gần nhất: $b(p) = \min(0.60, 0.45) = 0.45$.
  - $s(p) = \frac{0.45 - 0.35}{\max(0.35, 0.45)} = \frac{0.10}{0.45} \approx \mathbf{0.222}$.

---

## 9. Thực hành PyTorch & Triển khai mô hình (Deploy)

Chỉ cần nhớ đúng **2 thao tác thực tế**:
1. **Chuyển mô hình PyTorch sang chạy trên GPU:**
   ```python
   model.to('cuda')
   ```
2. **Triển khai mô hình (Deploy) cho khách hàng sau khi đã train đạt độ chính xác tốt (vd 90%):**
   - Chuyển mô hình sang định dạng tối ưu tốc độ suy luận như **TensorRT / ONNX** để đưa vào hệ thống thực tế (không đổi sang BERT, cũng không cố train thêm epoch vô tội vạ dễ gây overfitting).

---

## 10. Bảng tổng hợp 8 Công thức tính tay & Các bẫy trắc nghiệm hay gặp

### A. 8 Công thức tính tay cần thuộc lòng trước khi vào phòng thi

| Dạng bài | Công thức cốt lõi | Mẹo bấm máy 5 giây |
| :--- | :--- | :--- |
| **1. Tâm cụm K-means** | $\bar{x} = \frac{\sum x_i}{m},\; \bar{y} = \frac{\sum y_i}{m}$ | Cộng từng tọa độ rồi chia số điểm trong cụm |
| **2. Khoảng cách Euclid (k-NN)** | $d = \sqrt{\sum (q_j - s_j)^2}$ | Chỉ cần so sánh $d^2$ (khỏi bấm căn) để tìm $k$ điểm nhỏ nhất |
| **3. Entropy (ID3)** | $H = -p_+\log_2(p_+) - p_-\log_2(p_-)$ | Nhớ: $4T/2F \Rightarrow 0.92$; $50/50 \Rightarrow 1$; thuần 1 lớp $\Rightarrow 0$ |
| **4. Đầu ra Nơ-ron tuyến tính** | $z = \sum w_i x_i + b;\; y = c \cdot z$ | Nhân từng cặp cộng lại, xong nhân hệ số hàm truyền |
| **5. Gradient 2 biến** | $\nabla f = \frac{\partial f}{\partial x}i + \frac{\partial f}{\partial y}j$ | Đạo hàm theo $x$ coi $y$ là hằng số (và ngược lại), rồi thế điểm |
| **6. SSE & MSE** | $\text{SSE} = \sum (y - \hat{y})^2;\; \text{MSE} = \frac{\text{SSE}}{n}$ | **S**SE = Sum (cộng), **M**SE = Mean (cộng rồi chia $n$) |
| **7. Silhouette $s(p)$** | $s(p) = \frac{b(p) - a(p)}{\max(a(p), b(p))}$ | Nhớ lấy $b(p) = \mathbf{\min}$ khoảng cách tới các cụm khác! |
| **8. Dự đoán SVM tuyến tính** | $f(x) = w \cdot x + b$ | Ra $\ge 0 \Rightarrow +1$; ra $< 0 \Rightarrow -1$ |

### B. 10 Cái bẫy trắc nghiệm hay làm thí sinh mất điểm oan
1. **1-NN (Câu 24):** Khoảng cách đo giữa $x$ và đặc trưng $a$ (`d(x, a)`), KHÔNG phải `d(x, y)`, và dùng `arg min` để lấy cặp $(a^*, y^*)$ rồi trả về nhãn $y^*$.
2. **Bagging vs Boosting (Câu 12):** **Bagging** → **Random Forest**; còn **XGBoost** là **Boosting**!
3. **Random Forest hồi quy (Câu 68):** Phải có hệ số **$\frac{1}{K}$** (trung bình cộng), KHÔNG chọn tổng $\sum T_i(x)$ hay $\max$.
4. **Chuẩn hóa dữ liệu (Câu 90):** Chỉ **Cây quyết định** không bị ảnh hưởng; k-NN, SVM, Mạng nơ-ron đều bị ảnh hưởng mạnh.
5. **Validation set vs Test set (Câu 67):** Validation dùng **chỉnh siêu tham số**, Test dùng **đánh giá hiệu suất cuối cùng** (khác với câu D nói chung chung "đánh giá trong/sau quá trình huấn luyện").
6. **Không bỏ sót mối đe dọa (Câu 89):** Nhớ chữ *"không bỏ sót"* → chọn **Recall** (không chọn Precision hay Accuracy).
7. **BatchNorm đặt ở đâu (Câu 1):** **Sau Linear, trước ReLU** (không phải sau ReLU).
8. **Silhouette (Câu 83):** Đề cho 2 cụm khác ($C_2 = 0.60$, $C_3 = 0.45$) — phải chọn số **nhỏ hơn** ($0.45$) làm $b(p)$!
9. **SVM vs k-NN (Câu 7):** SVM tốn công **huấn luyện** (nhưng dự đoán nhanh); k-NN không có bước huấn luyện rõ ràng (nhưng dự đoán chậm).
10. **Cảnh giác lỗi in đáp án trong sách Wiley 2019:** Nếu ôn thêm sách Wiley, nhớ các câu sách in nhầm nhưng bản chất toán học phải là:
    - Tỷ lệ phương sai `3.87 / 9 = 43%` (không phải `38.7%`).
    - Hệ số tương quan luôn thuộc `[-1, 1]` (`-1.09` là vô lý).
    - `Logistic(x) = Logit_inv(x)` (hàm ngược của Logit, không bằng Logit).
    - Đường Sigmoid đi lên có $\beta_1 > 0$, lớn hơn đường đi xuống ($\beta_1 < 0$).
    - Hồi quy Logistic cơ bản không tách được dữ liệu XNOR vì không khả tách tuyến tính.
    - Trong k-NN, cả Manhattan, Minkowski và Jaccard đều dùng được.
    - $f'(x) = 0$ chưa chắc là cực trị (có thể là điểm uốn).
