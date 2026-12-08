window.EXAM_QUESTIONS = [
  {
    id: "exam-1",
    source: "exam",
    label: "Câu 1",
    topicId: 2,
    isCalc: false,
    question: "Trong mạng nơ-ron, chuẩn hóa lô (Batch Normalization) thường được đặt ở đâu?",
    extraHtml: "",
    options: [
      { key: "A", text: "Trước hàm kích hoạt ReLU và sau lớp tuyến tính (Linear)" },
      { key: "B", text: "Sau ReLU" },
      { key: "C", text: "Sau lớp bỏ ngẫu nhiên (dropout)" },
      { key: "D", text: "Trước lớp đầu vào (input layer)" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> Trong thiết kế gốc và phổ biến nhất của mạng nơ-ron, <b>Batch Normalization (BatchNorm)</b> được đặt ngay <b>sau lớp tuyến tính</b> (như Linear hoặc Conv) và <b>trước hàm kích hoạt phi tuyến</b> (như ReLU).<br>" +
      "• <b>Lý do dễ hiểu:</b> Lớp tuyến tính vừa tính xong tổng có trọng số <code>z = Wx + b</code> có thể bị lệch quá lớn hoặc quá nhỏ. BatchNorm sẽ 'nắn' các số này về quanh trung bình 0 và phương sai 1 trước khi đưa vào ReLU, giúp tránh tình trạng 'chết nơ-ron' (dead ReLU) và giúp mạng hội tụ nhanh, ổn định hơn.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Nếu đặt sau ReLU (B) thì các giá trị âm đã bị cắt thành 0 mất rồi; đặt sau Dropout (C) thường làm lệch phương sai giữa lúc train và lúc test; còn trước Input (D) chỉ có tiền xử lý dữ liệu chứ chưa vào mạng.",
    memoryTip: "Thứ tự chuẩn trong mạng sâu: Linear / Conv → BatchNorm → ReLU (Nắn số xong mới bật ReLU).",
  },
  {
    id: "exam-2",
    source: "exam",
    label: "Câu 2",
    topicId: 4,
    isCalc: false,
    question: "Thành phần nào sau đây là một tham số có thể học trong một lớp tích chập?",
    extraHtml: "",
    options: [
      { key: "A", text: "Kích thước của dữ liệu đầu vào" },
      { key: "B", text: "Các giá trị trong bộ lọc" },
      { key: "C", text: "Kích thước bước nhảy" },
      { key: "D", text: "Kích thước padding" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Trong lớp tích chập (Convolutional Layer), <b>các giá trị trọng số bên trong bộ lọc (filter / kernel)</b> (cùng với độ lệch bias nếu có) là những con số được mạng tự động cập nhật trong quá trình lan truyền ngược (backpropagation) để học cách nhận diện cạnh, góc, họa tiết trên ảnh.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Kích thước dữ liệu đầu vào (A) là tính chất cố định của ảnh; còn bước nhảy (stride - C) và lề đệm (padding - D) là các <b>siêu tham số (hyperparameters)</b> do người lập trình chọn trước khi huấn luyện, mô hình không tự học chúng.",
    memoryTip: "Bộ lọc (kernel) thì máy tự học; còn Stride và Padding là do người đặt tay từ trước.",
  },
  {
    id: "exam-3",
    source: "exam",
    label: "Câu 3",
    topicId: 2,
    isCalc: false,
    question: "Nếu mất mát (loss) không giảm sau 5 vòng lặp (epoch) đầu tiên dù tỷ lệ học là 0.001, bạn nên làm gì đầu tiên?",
    extraHtml: "",
    options: [
      { key: "A", text: "Dừng lại và chọn mô hình khác" },
      { key: "B", text: "Kiểm tra lại quy trình dữ liệu (data pipeline), tăng cường dữ liệu (augmentation) và bộ tối ưu" },
      { key: "C", text: "Tăng tỷ lệ học lên 0.1" },
      { key: "D", text: "Tăng số lớp của mô hình" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Khi loss 'đứng im' ngay từ những epoch đầu tiên dù tốc độ học <code>0.001</code> là mức khá chuẩn, nguyên nhân phổ biến nhất nằm ở lỗi kỹ thuật trong đường ống huấn luyện: dữ liệu chưa chuẩn hóa, gán nhầm nhãn, augmentation làm hỏng ảnh quá mức, hoặc cấu hình sai bộ tối ưu (ví dụ quên <code>zero_grad()</code> hay chưa truyền đúng tham số vào optimizer). Do đó bước đầu tiên luôn là <b>kiểm tra lại data pipeline, augmentation và optimizer</b>.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Đổi mô hình ngay (A) là quá vội khi chưa tìm ra lỗi; tăng vọt learning rate lên 0.1 (C) rất dễ làm nổ loss; tăng thêm lớp (D) chỉ làm mạng nặng và khó học hơn nếu gốc rễ là lỗi dữ liệu.",
    memoryTip: "Loss đứng im đầu trận: đừng vội đổi xe hay tăng ga, hãy kiểm tra xăng và máy (data pipeline & optimizer) trước.",
  },
  {
    id: "exam-4",
    source: "exam",
    label: "Câu 4",
    topicId: 7,
    isCalc: false,
    question: "Hạn chế lớn nhất khi tinh chỉnh (fine-tune) toàn bộ mô hình GPT là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Không dùng được tiếng Việt" },
      { key: "B", text: "Cần tài nguyên tính toán rất lớn" },
      { key: "C", text: "Không dùng được API" },
      { key: "D", text: "Không sinh được ảnh" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Các mô hình ngôn ngữ lớn như GPT có hàng tỷ đến hàng trăm tỷ tham số. Khi <b>full fine-tuning</b> (cập nhật toàn bộ trọng số), hệ thống phải lưu trọng số, gradient và trạng thái bộ tối ưu (như Adam) cho tất cả các tham số đó, đòi hỏi lượng bộ nhớ GPU (VRAM), điện năng và thời gian tính toán khổng lồ. Chính vì vậy các kỹ thuật tiết kiệm như LoRA hay PEFT ra đời.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> GPT hỗ trợ đa ngôn ngữ kể cả tiếng Việt (A sai); hoàn toàn dùng được qua API (C sai); và việc sinh ảnh không phải là nhược điểm của bước fine-tune GPT vốn là mô hình ngôn ngữ (D sai).",
    memoryTip: "Full fine-tune mô hình GPT khổng lồ = đốt VRAM và GPU cực mạnh.",
  },
  {
    id: "exam-5",
    source: "exam",
    label: "Câu 5",
    topicId: 4,
    isCalc: false,
    question: "Khi muốn trích xuất đặc trưng (features) từ ResNet50, bạn nên làm gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Sử dụng bộ tối ưu Adam" },
      { key: "B", text: "Sử dụng đầu ra từ lớp gần cuối (ví dụ: avgpool, penultimate, ...)" },
      { key: "C", text: "Thêm nhiều lớp bỏ ngẫu nhiên (dropout)" },
      { key: "D", text: "Thêm lớp kết nối đầy đủ siêu tốc (fully connected) mới" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Trong các mạng CNN tiền huấn luyện như ResNet50, lớp cuối cùng (<code>fc</code>) chỉ dùng để ra xác suất cho 1000 lớp của ImageNet. Ngay trước nó là <b>lớp gần cuối (penultimate layer, ví dụ <code>avgpool</code>)</b> tạo ra vector đặc trưng 2048 chiều rất giàu thông tin ngữ nghĩa về bức ảnh. Vì vậy, khi trích xuất đặc trưng (feature extraction), ta bỏ lớp phân loại cuối và lấy đầu ra của lớp gần cuối này.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Adam (A) chỉ là thuật toán tối ưu khi huấn luyện; thêm Dropout (C) để chống overfitting chứ không tạo đặc trưng; thêm lớp FC mới (D) là bước để phân loại bài toán mới chứ không phải cách trích xuất đặc trưng gốc.",
    memoryTip: "Trích xuất đặc trưng từ ResNet50: cắt lớp cuối (FC), lấy đầu ra ở lớp sát cuối (avgpool / penultimate).",
  },
  {
    id: "exam-7",
    source: "exam",
    label: "Câu 7",
    topicId: 5,
    isCalc: false,
    question: "Điều nào sau đây là ĐÚNG khi so sánh SVM (support vector machine) với k-NN?",
    extraHtml: "",
    options: [
      { key: "A", text: "Cả hai phương pháp chỉ được sử dụng cho các bài toán phân loại (không phải hồi quy)" },
      { key: "B", text: "Huấn luyện SVM có thể tốn kém về mặt tính toán, đặc biệt đối với các bộ dữ liệu lớn, trong khi huấn luyện k-NN không liên quan đến quy trình huấn luyện rõ ràng" },
      { key: "C", text: "SVM luôn tốt hơn k-NN trên mọi tập dữ liệu" },
      { key: "D", text: "Dự đoán của cả hai phương pháp đều chậm vì cả hai đều cần xử lý tất cả các mẫu dữ liệu huấn luyện để dự đoán mẫu dữ liệu mới" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Để huấn luyện SVM, máy phải giải một bài toán tối ưu bậc hai phức tạp nên khá tốn thời gian khi số lượng mẫu lớn. Ngược lại, <b>k-NN là thuật toán học lười (lazy learning)</b> — ở bước 'huấn luyện', nó gần như không làm gì ngoài việc lưu trữ nguyên bộ dữ liệu vào bộ nhớ.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b><br>" +
      "- (A) Sai vì cả hai đều làm được hồi quy (SVR cho SVM và k-NN Regression cho k-NN).<br>" +
      "- (C) Sai theo định lý 'Không có bữa trưa miễn phí' (No Free Lunch): không thuật toán nào thắng trên mọi tập dữ liệu.<br>" +
      "- (D) Sai vì chỉ k-NN mới phải quét lại toàn bộ tập huấn luyện lúc dự đoán; còn SVM khi dự đoán chỉ cần dùng một tập nhỏ các <b>vector hỗ trợ (support vectors)</b> nên nhanh hơn nhiều.",
    memoryTip: "SVM học vất vả (tối ưu nặng) nhưng dự đoán gọn; k-NN học 'lười' (chỉ cất dữ liệu) nhưng dự đoán vất vả.",
  },
  {
    id: "exam-8",
    source: "exam",
    label: "Câu 8",
    topicId: 5,
    isCalc: false,
    question: "Đối với SVM (support vector machine) phi tuyến, để dự đoán, đáp án nào đúng.",
    extraHtml: "",
    options: [
      { key: "A", text: "Cần sử dụng cùng hàm chuyển đổi tương tự với giai đoạn huấn luyện" },
      { key: "B", text: "Sử dụng một hàm chuyển đổi khác với giai đoạn huấn luyện" },
      { key: "C", text: "SVM phi tuyến luôn tốt hơn SVM tuyến tính trong mọi tập dữ liệu" },
      { key: "D", text: "Không cần hàm chuyển đổi" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> SVM phi tuyến hoạt động bằng cách ánh xạ dữ liệu từ không gian gốc lên một không gian đặc trưng mới (nhiều chiều hơn) nhờ hàm chuyển đổi <code>φ(x)</code> (hoặc thông qua hàm nhân kernel <code>K(x, x')</code>), rồi tìm siêu phẳng phân tách trong không gian đó. Khi gặp điểm dữ liệu mới cần dự đoán, ta bắt buộc phải <b>dùng đúng cùng một hàm chuyển đổi / kernel như lúc huấn luyện</b> để đặt nó vào cùng một 'hệ quy chiếu' với siêu phẳng đã học.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Dùng hàm khác (B) hay không chuyển đổi (D) sẽ làm điểm mới nằm lệch hệ tọa độ so với siêu phẳng; còn (C) sai vì nếu dữ liệu vốn tách tuyến tính sẵn thì SVM tuyến tính nhanh hơn và ít bị overfitting hơn.",
    memoryTip: "Lúc học biến hình bằng phép biến đổi (kernel) nào, lúc thi dự đoán phải dùng y hệt phép biến đổi đó.",
  },
  {
    id: "exam-11",
    source: "exam",
    label: "Câu 11",
    topicId: 1,
    isCalc: false,
    question: "Trong Pandas, phương thức nào dùng để lấy 5 dòng đầu tiên của DataFrame?",
    extraHtml: "",
    options: [
      { key: "A", text: "<code>df.head()</code>" },
      { key: "B", text: "<code>df.take(5)</code>" },
      { key: "C", text: "<code>df.top()</code>" },
      { key: "D", text: "<code>df.first(5)</code>" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> Trong thư viện Pandas (Python), phương thức <code>df.head(n)</code> trả về <code>n</code> dòng đầu tiên của DataFrame, và <b>giá trị mặc định là <code>n = 5</code></b>. Vì thế chỉ cần gọi <code>df.head()</code> là xem được ngay 5 dòng đầu.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> <code>df.top()</code> không tồn tại trong Pandas; <code>df.take()</code> đòi hỏi truyền vào một danh sách chỉ số vị trí (như <code>[0, 1, 2]</code>); còn <code>df.first()</code> dùng để lọc theo khoảng thời gian (như <code>'5D'</code> cho chuỗi thời gian), không phải lấy 5 dòng đầu.",
    memoryTip: "Xem đầu bảng dùng <code>df.head()</code> (mặc định 5 dòng), xem đuôi bảng dùng <code>df.tail()</code>.",
  },
  {
    id: "exam-12",
    source: "exam",
    label: "Câu 12",
    topicId: 6,
    isCalc: false,
    question: "Thuật toán học máy nào sau đây là phổ biến và hiệu quả, dựa trên ý tưởng bagging?",
    extraHtml: "",
    options: [
      { key: "A", text: "XGBoost" },
      { key: "B", text: "Hồi quy tuyến tính (Linear Regression)" },
      { key: "C", text: "Cây quyết định (Decision Tree)" },
      { key: "D", text: "Rừng ngẫu nhiên (Random Forest)" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D.</b> <b>Rừng ngẫu nhiên (Random Forest)</b> là đại diện kinh điển nhất của kỹ thuật <b>Bagging (Bootstrap Aggregating)</b>: nó tạo ra nhiều tập con dữ liệu bằng cách lấy mẫu có hoàn lại, huấn luyện độc lập nhiều cây quyết định song song (kèm chọn ngẫu nhiên tập con đặc trưng ở mỗi nút chia), rồi tổng hợp kết quả bằng bỏ phiếu hoặc lấy trung bình để giảm phương sai (variance).<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> XGBoost (A) dựa trên <b>Boosting</b> (huấn luyện nối tiếp, cây sau sửa lỗi cho cây trước — ngay trong tên đã có chữ 'Boost'!); còn Hồi quy tuyến tính (B) và một Cây quyết định đơn lẻ (C) là các mô hình đơn, không phải phương pháp tổ hợp Bagging.",
    memoryTip: "Bagging = Random Forest (nhiều cây mọc song song); Boosting = XGBoost / AdaBoost (cây sau sửa lỗi cây trước).",
  },
  {
    id: "exam-13",
    source: "exam",
    label: "Câu 13",
    topicId: 1,
    isCalc: false,
    question: "Kỹ thuật nào sau đây được sử dụng để giảm ảnh hưởng của nhiễu và ngoại lệ trong tập dữ liệu?",
    extraHtml: "",
    options: [
      { key: "A", text: "Phân tích thành phần chính (Principal Component Analysis - PCA)" },
      { key: "B", text: "Chính quy hóa (Regularization)" },
      { key: "C", text: "Xác thực chéo (Cross-validation)" },
      { key: "D", text: "Trích xuất đặc trưng (Feature extraction)" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> <b>Chính quy hóa (Regularization — như L1, L2, Dropout)</b> thêm một thành phần phạt vào hàm mất mát để kìm hãm các trọng số quá lớn. Nhờ đó, mô hình trở nên 'mượt mà' hơn, không cố uốn lượn để bám theo các điểm <b>nhiễu (noise)</b> hay <b>ngoại lệ (outliers)</b> trong tập huấn luyện, giúp giảm rõ rệt tác động xấu của chúng lên dự đoán.<br>" +
      "• <b>Vì sao các đáp án khác không chính xác bằng:</b><br>" +
      "- <b>PCA (A):</b> Chủ yếu dùng để giảm chiều dữ liệu (đôi khi giữ các thành phần chính có thể lọc bớt nhiễu nhỏ, nhưng bản thân PCA lại <i>rất nhạy cảm với ngoại lệ</i> vì tối đa hóa phương sai).<br>" +
      "- <b>Cross-validation (C):</b> Là phương pháp đánh giá và chọn mô hình, không trực tiếp xử lý nhiễu.<br>" +
      "- <b>Feature extraction (D):</b> Là quá trình tạo biểu diễn đặc trưng mới từ dữ liệu thô.",
    memoryTip: "Regularization như 'dây cương' giữ mô hình không lao theo nhiễu và ngoại lệ để chống overfitting.",
  },
  {
    id: "exam-15",
    source: "exam",
    label: "Câu 15",
    topicId: 2,
    isCalc: false,
    question: "Tại sao learning rate thích ứng lại hữu ích trong thực tế?",
    extraHtml: "",
    options: [
      { key: "A", text: "Làm mô hình huấn luyện ngẫu nhiên hơn" },
      { key: "B", text: "Tự động điều chỉnh tốc độ học theo tham số cụ thể" },
      { key: "C", text: "Tránh tràn số" },
      { key: "D", text: "Hạn chế overfitting" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Trong mạng nơ-ron, không phải trọng số nào cũng cập nhật với tần suất và độ lớn gradient như nhau. Các bộ tối ưu dùng <b>learning rate thích ứng</b> (như AdaGrad, RMSProp, Adam) sẽ <b>tự động điều chỉnh bước nhảy riêng cho từng tham số</b>: tham số nào có gradient lớn và xuất hiện liên tục sẽ đi bước nhỏ lại cho ổn định, còn tham số ít cập nhật sẽ được đi bước lớn hơn để học kịp.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Mục tiêu của nó là hội tụ nhanh và ổn định chứ không phải tăng tính ngẫu nhiên (A), không phải công cụ chống tràn số (C — đó là gradient clipping), và cũng không phải kỹ thuật regularization trực tiếp (D).",
    memoryTip: "Thích ứng (Adaptive) = may đo tốc độ học riêng cho từng tham số thay vì dùng chung một cỡ cho tất cả.",
  },
  {
    id: "exam-17",
    source: "exam",
    label: "Câu 17",
    topicId: 3,
    isCalc: false,
    question: "Trọng số các thuộc tính trong k-NN được thực hiện bằng:",
    extraHtml: "",
    options: [
      { key: "A", text: "Cập nhật giá trị thuộc tính của mẫu dữ liệu theo các trọng số khác nhau" },
      { key: "B", text: "Thuộc tính quan trọng hơn được thêm vào bởi trọng số lớn hơn" },
      { key: "C", text: "Điều chỉnh phép tính khoảng cách bằng cách nhân từng thuộc tính với trọng số" },
      { key: "D", text: "Một ma trận trọng số được sử dụng để tính toán các hàng xóm" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C.</b> Trong thuật toán k-NN chuẩn, mọi thuộc tính đều đóng góp ngang nhau vào khoảng cách. Khi một số thuộc tính quan trọng hơn các thuộc tính khác (feature weighting), ta <b>điều chỉnh công thức tính khoảng cách bằng cách nhân mức chênh lệch của từng thuộc tính với trọng số tương ứng</b>, ví dụ: <code>d(x, y) = √( Σ w<sub>j</sub> · (x<sub>j</sub> - y<sub>j</sub>)<sup>2</sup> )</code>. Thuộc tính càng quan trọng thì <code>w<sub>j</sub></code> càng lớn, làm sự khác biệt ở thuộc tính đó ảnh hưởng mạnh hơn đến khoảng cách.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Ta không cộng thêm trọng số (B sai), không nhất thiết phải sửa dữ liệu gốc (A diễn đạt chưa đúng cơ chế khoảng cách có trọng số), và không cần ma trận trọng số phức tạp cho từng hàng xóm (D sai).",
    memoryTip: "Đánh trọng số thuộc tính trong k-NN = nhân thêm trọng số w<sub>j</sub> ngay trong công thức tính khoảng cách.",
  },
  {
    id: "exam-18",
    source: "exam",
    label: "Câu 18",
    topicId: 8,
    isCalc: true,
    question:
      "Chúng ta muốn phân 7 điểm dữ liệu vào trong 3 cụm sử dụng thuật toán K-means (với khoảng cách Euclid). Giả sử rằng sau vòng lặp đầu tiên, các cụm C1, C2 và C3 chứa các điểm dữ liệu sau (trong không gian 2 chiều): C1 chứa 2 điểm dữ liệu: <code>(0,6)</code>, <code>(6,0)</code>; C2 chứa 3 điểm dữ liệu: <code>(2,2)</code>, <code>(4,4)</code>, <code>(6,6)</code>; C3 chứa 2 điểm dữ liệu: <code>(5,5)</code>, <code>(7,7)</code>. Tâm của 3 cụm sẽ là?",
    extraHtml: "",
    options: [
      { key: "A", text: "C1: <code>(0,0)</code>, C2: <code>(48,48)</code>, C3: <code>(35,35)</code>" },
      { key: "B", text: "C1: <code>(3,3)</code>, C2: <code>(4,4)</code>, C3: <code>(6,6)</code>" },
      { key: "C", text: "C1: <code>(6,6)</code>, C2: <code>(12,12)</code>, C3: <code>(12,12)</code>" },
      { key: "D", text: "C1: <code>(3,3)</code>, C2: <code>(6,6)</code>, C3: <code>(12,12)</code>" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Trong K-means, tâm mới (centroid) của mỗi cụm chính là <b>trung bình cộng từng tọa độ</b> của tất cả các điểm thuộc cụm đó:<br>" +
      "• <b>Cụm C1</b> gồm 2 điểm <code>(0, 6)</code> và <code>(6, 0)</code>:<br>" +
      "&nbsp;&nbsp;<code>x = (0 + 6) / 2 = 3</code>; <code>y = (6 + 0) / 2 = 3</code> → <b>Tâm C1 = (3, 3)</b>.<br>" +
      "• <b>Cụm C2</b> gồm 3 điểm <code>(2, 2)</code>, <code>(4, 4)</code>, <code>(6, 6)</code>:<br>" +
      "&nbsp;&nbsp;<code>x = (2 + 4 + 6) / 3 = 12 / 3 = 4</code>; <code>y = (2 + 4 + 6) / 3 = 4</code> → <b>Tâm C2 = (4, 4)</b>.<br>" +
      "• <b>Cụm C3</b> gồm 2 điểm <code>(5, 5)</code> và <code>(7, 7)</code>:<br>" +
      "&nbsp;&nbsp;<code>x = (5 + 7) / 2 = 6</code>; <code>y = (5 + 7) / 2 = 6</code> → <b>Tâm C3 = (6, 6)</b>.<br>" +
      "• <b>Bẫy cần tránh:</b> Đáp án C là lỗi quên chia cho số điểm (chỉ cộng tổng); đáp án A là lỗi đi nhân tọa độ lại với nhau.",
    memoryTip: "Tâm cụm K-means = cộng tất cả tọa độ trong cụm rồi CHIA ĐỀU cho số điểm của cụm đó.",
  },
  {
    id: "exam-19",
    source: "exam",
    label: "Câu 19",
    topicId: 7,
    isCalc: false,
    question: "GloVe là một phương pháp nhúng từ (word embedding). Phát biểu nào sau đây mô tả đúng cách mà nhúng từ GloVe được tạo ra?",
    extraHtml: "",
    options: [
      { key: "A", text: "Được tạo ra trong quá trình dịch máy" },
      { key: "B", text: "Sử dụng cơ chế chú ý (attention) để tạo vector" },
      { key: "C", text: "Được huấn luyện từ ma trận đồng xuất hiện (co-occurrence matrix) toàn cục" },
      { key: "D", text: "Một dạng vector gồm các số 0 và một số 1 (one-hot vector)" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C.</b> <b>GloVe</b> là viết tắt của <b>Global Vectors for Word Representation</b>. Thay vì chỉ nhìn từng cửa sổ ngữ cảnh cục bộ như Word2Vec, GloVe thống kê số lần các cặp từ xuất hiện cạnh nhau trên <b>toàn bộ kho văn bản</b> để lập thành một <b>ma trận đồng xuất hiện (co-occurrence matrix) toàn cục</b>, sau đó phân rã/tối ưu ma trận này để tìm ra vector dày đặc cho từng từ.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Attention (B) thuộc về kiến trúc Transformer/BERT; dịch máy (A) không phải cách huấn luyện GloVe; còn one-hot vector (D) là biểu diễn thưa cổ điển (chỉ toàn 0 và một số 1), không nắm bắt được ngữ nghĩa giữa các từ.",
    memoryTip: "GloVe = Global Vectors → nhớ ngay chữ 'Global' (toàn cục) gắn với ma trận đồng xuất hiện toàn cục.",
  },
  {
    id: "exam-24",
    source: "exam",
    label: "Câu 24",
    topicId: 3,
    isCalc: false,
    question:
      "Giả sử rằng bạn sử dụng phương pháp 1-láng giềng gần nhất (1-NN) để dự đoán nhãn lớp cho dữ liệu <code>x</code>, dựa trên tập huấn luyện <code>D</code> và thước đo khoảng cách <code>d</code>. 1-NN sẽ đưa ra dự đoán nào cho <code>x</code>?",
    extraHtml: "",
    options: [
      { key: "A", text: "<code>y*</code> trong đó <code>(a*, y*) = argmin<sub>(a, y) ∈ D</sub> d(x, y)</code>" },
      { key: "B", text: "<code>y*</code> trong đó <code>(a*, y*) = argmin<sub>(a, y) ∈ D</sub> d(x, a)</code>" },
      { key: "C", text: "<code>a*</code> trong đó <code>(a*, y*) = argmin<sub>(a, y) ∈ D</sub> d(x, a)</code>" },
      { key: "D", text: "<code>y*</code> trong đó <code>(a*, y*) = min<sub>(a, y) ∈ D</sub> d(x, a)</code>" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Mỗi mẫu trong tập huấn luyện <code>D</code> là một cặp <code>(a, y)</code> gồm vector đặc trưng <code>a</code> và nhãn lớp <code>y</code>. Thuật toán 1-NN làm đúng 2 bước:<br>" +
      "1. Tìm cặp mẫu <code>(a*, y*)</code> trong <code>D</code> sao cho khoảng cách giữa đặc trưng cần dự đoán <code>x</code> và đặc trưng <code>a</code> là nhỏ nhất → dùng <code>argmin<sub>(a, y) ∈ D</sub> d(x, a)</code>.<br>" +
      "2. Trả về <b>nhãn <code>y*</code></b> của người hàng xóm gần nhất đó.<br>" +
      "• <b>Soi lỗi 3 đáp án bẫy:</b><br>" +
      "- <b>A sai</b> vì viết <code>d(x, y)</code>: không thể đo khoảng cách giữa đặc trưng <code>x</code> và nhãn <code>y</code>.<br>" +
      "- <b>C sai</b> vì trả về <code>a*</code> (tọa độ đặc trưng) thay vì nhãn lớp <code>y*</code>.<br>" +
      "- <b>D sai</b> vì dùng <code>min</code> thay cho <code>argmin</code>: <code>min</code> trả về <i>con số khoảng cách nhỏ nhất</i>, còn <code>argmin</code> mới trả về <i>cặp phần tử <code>(a*, y*)</code></i> đạt khoảng cách nhỏ nhất đó.",
    memoryTip: "1-NN: đo khoảng cách d(x, a), dùng argmin để lấy phần tử, và trả về nhãn y*.",
  },
  {
    id: "exam-25",
    source: "exam",
    label: "Câu 25",
    topicId: 3,
    isCalc: true,
    question:
      "Xét tập huấn luyện gồm 8 mẫu dưới đây. Mỗi mẫu được mô tả bằng 3 đặc trưng số <code>(F1, F2, F3)</code> và thuộc về một trong ba lớp. Sử dụng thuật toán K-láng giềng gần nhất (k-NN) với khoảng cách Euclid và <code>k = 3</code>, lớp nào sẽ được dự đoán cho điểm truy vấn <code>Q = (6, 2, 6)</code>?",
    extraHtml:
      '<table><thead><tr><th>ID</th><th>F1</th><th>F2</th><th>F3</th><th>Lớp</th></tr></thead><tbody>' +
      "<tr><td>S1</td><td>2</td><td>2</td><td>0</td><td>Đỏ</td></tr>" +
      "<tr><td>S2</td><td>1</td><td>3</td><td>1</td><td>Đỏ</td></tr>" +
      "<tr><td>S3</td><td>0</td><td>2</td><td>2</td><td>Đỏ</td></tr>" +
      "<tr><td>S4</td><td>8</td><td>7</td><td>7</td><td>Xanh dương</td></tr>" +
      "<tr><td>S5</td><td>9</td><td>6</td><td>6</td><td>Xanh dương</td></tr>" +
      "<tr><td>S6</td><td>7</td><td>7</td><td>8</td><td>Xanh dương</td></tr>" +
      "<tr><td>S7</td><td>5</td><td>2</td><td>5</td><td>Xanh lá</td></tr>" +
      "<tr><td>S8</td><td>6</td><td>1</td><td>4</td><td>Xanh lá</td></tr>" +
      "</tbody></table>",
    options: [
      { key: "A", text: "Xanh dương" },
      { key: "B", text: "Đỏ" },
      { key: "C", text: "Xanh lá" },
      { key: "D", text: "Hòa thuật toán không thể quyết định" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C (Xanh lá).</b> Ta tính khoảng cách Euclid từ điểm truy vấn <code>Q = (6, 2, 6)</code> đến từng điểm bằng công thức <code>d = √((F1 - 6)<sup>2</sup> + (F2 - 2)<sup>2</sup> + (F3 - 6)<sup>2</sup>)</code>:<br>" +
      "• <b>S7 (5, 2, 5) — Xanh lá:</b> <code>√((5-6)<sup>2</sup> + (2-2)<sup>2</sup> + (5-6)<sup>2</sup>) = √(1 + 0 + 1) = √2 ≈ 1.41</code> (Gần nhất #1)<br>" +
      "• <b>S8 (6, 1, 4) — Xanh lá:</b> <code>√((6-6)<sup>2</sup> + (1-2)<sup>2</sup> + (4-6)<sup>2</sup>) = √(0 + 1 + 4) = √5 ≈ 2.24</code> (Gần nhất #2)<br>" +
      "• <b>S5 (9, 6, 6) — Xanh dương:</b> <code>√((9-6)<sup>2</sup> + (6-2)<sup>2</sup> + (6-6)<sup>2</sup>) = √(9 + 16 + 0) = √25 = 5.00</code> (Gần nhất #3)<br>" +
      "• <b>Các điểm còn lại đều xa hơn:</b> S4 = <code>√(4+25+1) = √30 ≈ 5.48</code>; S6 = <code>√(1+25+4) = √30 ≈ 5.48</code>; S2 = <code>√(25+1+25) = √51 ≈ 7.14</code>; S1 = <code>√52 ≈ 7.21</code>; S3 = <code>√52 ≈ 7.21</code>.<br>" +
      "• <b>Bỏ phiếu với k = 3:</b> 3 hàng xóm gần nhất là <b>S7 (Xanh lá), S8 (Xanh lá), S5 (Xanh dương)</b> → Tỷ số <b>2 Xanh lá : 1 Xanh dương</b> → Dự đoán là <b>Xanh lá</b>.",
    memoryTip: "Tính k-NN nhanh: chỉ cần so sánh bình phương khoảng cách (khỏi bấm căn) rồi đếm phiếu k điểm nhỏ nhất.",
  },
  {
    id: "exam-30",
    source: "exam",
    label: "Câu 30",
    topicId: 4,
    isCalc: false,
    question: "Học tự giám sát (self-supervised learning) thường sử dụng phương pháp nào?",
    extraHtml: "",
    options: [
      { key: "A", text: "Đầu phân loại (classification head)" },
      { key: "B", text: "Phân cụm (clustering)" },
      { key: "C", text: "Tăng cường dữ liệu (augmentation) và mất mát đối lập (contrastive loss)" },
      { key: "D", text: "Gắn nhãn thủ công" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C.</b> Trong <b>học tự giám sát (Self-Supervised Learning — như SimCLR, MoCo)</b>, ta không cần con người ngồi gắn nhãn. Thay vào đó, từ một bức ảnh gốc, ta dùng <b>tăng cường dữ liệu (augmentation)</b> (cắt, xoay, đổi màu...) để tạo ra hai phiên bản khác nhau của cùng một ảnh (cặp dương), rồi dùng <b>hàm mất mát đối lập (contrastive loss)</b> kéo hai phiên bản cùng ảnh lại gần nhau và đẩy các ảnh khác ra xa nhau.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Gắn nhãn thủ công (D) là học có giám sát (supervised); đầu phân loại (A) thường chỉ gắn thêm sau khi đã học xong đặc trưng; phân cụm (B) là học không giám sát truyền thống.",
    memoryTip: "Self-Supervised Learning hiện đại = Augmentation (tạo 2 góc nhìn cùng ảnh) + Contrastive Loss (kéo gần cùng ảnh, đẩy xa ảnh khác).",
  },
  {
    id: "exam-31",
    source: "exam",
    label: "Câu 31",
    topicId: 3,
    isCalc: false,
    question: "Chuẩn hóa rất quan trọng đối với k-NN vì",
    extraHtml: "",
    options: [
      { key: "A", text: "Giúp tránh được vấn đề một thuộc tính có thể đóng vai trò quyết định, lấn át các thuộc tính khác." },
      { key: "B", text: "Nó biến đổi các giá trị thuộc tính thành phạm vi [0, 1] để dễ dàng tính toán." },
      { key: "C", text: "Nó cho phép so sánh và phân tích có ý nghĩa giữa các biến." },
      { key: "D", text: "Nó cần thiết để tính toán khoảng cách giữa các mẫu dữ liệu." },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> Thuật toán k-NN dựa hoàn toàn vào <b>khoảng cách</b> giữa các điểm dữ liệu. Hãy tưởng tượng một thuộc tính là 'Thu nhập' (đơn vị hàng chục triệu đồng) và thuộc tính kia là 'Tuổi' (chỉ từ 18 đến 80): khi tính khoảng cách Euclid, độ chênh của 'Thu nhập' lớn gấp hàng trăm nghìn lần 'Tuổi' nên sẽ <b>lấn át hoàn toàn</b> các thuộc tính nhỏ hơn. Chuẩn hóa đưa tất cả về cùng một thang đo để mọi thuộc tính có tiếng nói công bằng.<br>" +
      "• <b>Vì sao các đáp án khác không chính xác nhất:</b> Chuẩn hóa không chỉ có Min-Max về [0, 1] (còn có Z-score StandardScaler, nên B chưa đủ); không chuẩn hóa vẫn tính được khoảng cách nhưng kết quả bị lệch (nên D sai); C quá chung chung.",
    memoryTip: "k-NN đo khoảng cách: không chuẩn hóa thì cột số 'triệu' sẽ đè bẹp cột số 'chục'.",
  },
  {
    id: "exam-37",
    source: "exam",
    label: "Câu 37",
    topicId: 6,
    isCalc: true,
    question:
      "Dựa trên tập dữ liệu trong Bảng 1 dưới đây để xây dựng cây quyết định, hãy tính xấp xỉ entropy <code>H(Passed)</code>. Cây quyết định này dự đoán liệu sinh viên có qua môn hay không (<code>T</code> là có, <code>F</code> là không), dựa trên điểm CGPA (<code>H</code>: cao, <code>M</code>: trung bình, <code>L</code>: thấp) và việc có ôn tập hay không (<code>T</code> hoặc <code>F</code>).",
    extraHtml:
      '<table><thead><tr><th>CGPA</th><th>Ôn tập</th><th>Qua môn</th></tr></thead><tbody>' +
      "<tr><td>H</td><td>F</td><td>T</td></tr>" +
      "<tr><td>H</td><td>T</td><td>T</td></tr>" +
      "<tr><td>M</td><td>F</td><td>F</td></tr>" +
      "<tr><td>M</td><td>T</td><td>T</td></tr>" +
      "<tr><td>L</td><td>F</td><td>F</td></tr>" +
      "<tr><td>L</td><td>T</td><td>T</td></tr>" +
      "</tbody></table>",
    options: [
      { key: "A", text: "0.66" },
      { key: "B", text: "1.92" },
      { key: "C", text: "0.92" },
      { key: "D", text: "1.32" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C (0.92).</b> Ta đếm số nhãn ở cột <b>Qua môn (Passed)</b> trong tổng cộng 6 sinh viên:<br>" +
      "• Số mẫu <code>T</code> (qua môn): <b>4</b> → xác suất <code>p(T) = 4/6 = 2/3</code>.<br>" +
      "• Số mẫu <code>F</code> (trượt): <b>2</b> → xác suất <code>p(F) = 2/6 = 1/3</code>.<br>" +
      "• Áp dụng công thức Entropy: <code>H(Passed) = -p(T)·log<sub>2</sub>(p(T)) - p(F)·log<sub>2</sub>(p(F))</code><br>" +
      "&nbsp;&nbsp;<code>H = -(2/3)·log<sub>2</sub>(2/3) - (1/3)·log<sub>2</sub>(1/3)</code><br>" +
      "&nbsp;&nbsp;<code>H ≈ -(0.6667)·(-0.5850) - (0.3333)·(-1.5850)</code><br>" +
      "&nbsp;&nbsp;<code>H ≈ 0.3900 + 0.5283 = 0.9183 ≈ 0.92</code>.<br>" +
      "• <b>Mẹo loại trừ siêu nhanh khi thi:</b> Với bài toán nhị phân (2 lớp T/F), Entropy <b>luôn nằm trong đoạn [0, 1]</b> (cao nhất là 1 khi chia 50-50). Vì vậy loại ngay B (1.92) và D (1.32)! Tỷ lệ 4:2 khá gần 3:3 nên Entropy phải gần 1 (0.92 chứ không thấp tới 0.66).",
    memoryTip: "Entropy 2 lớp không bao giờ vượt quá 1; tỷ lệ 4:2 gần 50-50 nên H ≈ 0.92.",
  },
  {
    id: "exam-40",
    source: "exam",
    label: "Câu 40",
    topicId: 2,
    isCalc: false,
    question:
      "Khi huấn luyện mạng nơ-ron đa tầng (MLP) bằng phương pháp tối ưu hóa theo lô nhỏ (mini-batch SGD), bạn cần làm gì sau mỗi vòng lặp (epoch) để đảm bảo mô hình học hiệu quả và tránh thiên lệch?",
    extraHtml: "",
    options: [
      { key: "A", text: "Xáo trộn dữ liệu (shuffle) huấn luyện" },
      { key: "B", text: "Sử dụng toàn bộ dữ liệu (full-batch) để cập nhật trọng số" },
      { key: "C", text: "Đặt lại trọng số về giá trị ban đầu" },
      { key: "D", text: "Chuyển sang sử dụng bộ tối ưu Adam" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> Nếu giữ nguyên thứ tự dữ liệu qua mọi epoch (nhất là khi dữ liệu đang xếp theo từng lớp, ví dụ 100 ảnh mèo trước rồi mới đến 100 ảnh chó), các mini-batch sẽ luôn lặp lại đúng bộ mẫu cũ, khiến gradient bị lệch theo chu kỳ và mô hình học kém tổng quát. Việc <b>xáo trộn dữ liệu (shuffle)</b> ở mỗi epoch giúp mỗi mini-batch đại diện tốt hơn cho toàn bộ tập dữ liệu và hội tụ mượt hơn.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Đặt lại trọng số (C) sẽ xóa sạch mọi thứ mạng vừa học được; chuyển sang full-batch (B) làm mất lợi thế tốc độ của mini-batch; đổi sang Adam (D) không thay thế được việc shuffle dữ liệu.",
    memoryTip: "Qua mỗi epoch mini-batch, nhớ xáo bài (shuffle) để mạng không học vẹt theo thứ tự đề.",
  },
  {
    id: "exam-42",
    source: "exam",
    label: "Câu 42",
    topicId: 8,
    isCalc: false,
    question:
      "Cho trước tập dữ liệu không có nhãn gồm <code>N</code> điểm dữ liệu: <code>{x<sub>1</sub>, x<sub>2</sub>, …, x<sub>N</sub>}</code>. Chúng ta chạy K-means với 50 lần khởi tạo ngẫu nhiên tâm cụm khác nhau (luôn với cùng số lượng tâm cụm <code>K</code>) và thu được 50 bộ tâm cụm khác nhau. Đâu là cách được gợi ý cho việc chọn 1 kết quả từ 50 kết quả trên để sử dụng?",
    extraHtml: "",
    options: [
      {
        key: "A",
        text: "Chọn kết quả mà <code>(1/N) · Σ<sub>i=1..N</sub> ||x<sub>i</sub> - m<sub>z<sub>i</sub></sub>||<sup>2</sup></code> đạt giá trị nhỏ nhất trong 50 lần, với <code>m<sub>z<sub>i</sub></sub></code> là tâm cụm mà <code>x<sub>i</sub></code> được gán vào.",
      },
      { key: "B", text: "Chọn lần chạy thứ mấy cũng có thể tốt" },
      { key: "C", text: "Luôn chọn lần cuối cùng (thứ 50), vì lần này có khả năng đã hội tụ thành một giải pháp tốt" },
      { key: "D", text: "Chỉ có cách duy nhất để chọn là yêu cầu dữ liệu phải có nhãn <code>y<sub>i</sub></code>" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> Thuật toán K-means rất dễ bị kẹt ở cực tiểu cục bộ tùy vào vị trí khởi tạo ngẫu nhiên ban đầu. Vì thế thực tế người ta chạy nhiều lần (như 50 lần) rồi chọn lần chạy có <b>hàm mục tiêu biến dạng (distortion / inertia) nhỏ nhất</b> — tức là trung bình bình phương khoảng cách từ mỗi điểm <code>x<sub>i</sub></code> tới tâm cụm của nó <code>m<sub>z<sub>i</sub></sub></code> càng nhỏ thì các cụm càng gom chặt và gọn.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Các lần khởi tạo độc lập với nhau nên lần thứ 50 chẳng liên quan hay tốt hơn các lần trước (C sai); chọn bừa một lần dễ dính nghiệm xấu (B sai); còn K-means là học không giám sát nên không cần nhãn <code>y<sub>i</sub></code> (D sai).",
    memoryTip: "Chạy K-means nhiều lần → chọn lần có tổng bình phương khoảng cách tới tâm (inertia) NHỎ NHẤT.",
  },
  {
    id: "exam-44",
    source: "exam",
    label: "Câu 44",
    topicId: 2,
    isCalc: false,
    question: "Tỷ lệ học thích ứng (adaptive learning rate) như AdaGrad, RMSProp, Adam giúp gì cho mô hình?",
    extraHtml: "",
    options: [
      { key: "A", text: "Giảm kích thước mô hình" },
      { key: "B", text: "Tăng kích thước lô (batch size)" },
      { key: "C", text: "Giảm số vòng lặp (epoch) cần thiết" },
      { key: "D", text: "Tự động điều chỉnh tốc độ học cho từng tham số" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D.</b> Bản chất trực tiếp của nhóm thuật toán <b>tỷ lệ học thích ứng</b> (AdaGrad, RMSProp, Adam) là lưu lại lịch sử bình phương gradient của <b>từng tham số riêng lẻ</b> để tự động tăng hoặc giảm tốc độ học cho riêng tham số đó.<br>" +
      "• <b>Lưu ý phân biệt D với C:</b> Dù hệ quả tích cực là mô hình thường hội tụ nhanh hơn (có thể ít epoch hơn), nhưng <b>cơ chế cốt lõi và chính xác nhất</b> mà các bộ tối ưu này thực hiện chính là <b>tự động điều chỉnh learning rate cho từng tham số</b> (đáp án D). Giảm kích thước mô hình (A) hay tăng batch size (B) hoàn toàn không liên quan.",
    memoryTip: "AdaGrad / RMSProp / Adam → hễ thấy 'thích ứng (adaptive)' là chọn 'tự động điều chỉnh tốc độ học cho từng tham số'.",
  },
  {
    id: "exam-47",
    source: "exam",
    label: "Câu 47",
    topicId: 2,
    isCalc: true,
    question:
      "Một nơ-ron có 3 đầu vào với trọng số lần lượt là <code>1</code>, <code>4</code> và <code>3</code>, không có bias. Hàm truyền là hàm tuyến tính với hằng số tỷ lệ bằng <code>3</code>. Các đầu vào lần lượt là <code>4</code>, <code>8</code> và <code>5</code>. Đầu ra sẽ là bao nhiêu?",
    extraHtml: "",
    options: [
      { key: "A", text: "162" },
      { key: "B", text: "153" },
      { key: "C", text: "139" },
      { key: "D", text: "160" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B (153).</b> Tính lần lượt theo 2 bước rất đơn giản:<br>" +
      "• <b>Bước 1 — Tính tổng có trọng số (không có bias nên b = 0):</b><br>" +
      "&nbsp;&nbsp;<code>z = w<sub>1</sub>x<sub>1</sub> + w<sub>2</sub>x<sub>2</sub> + w<sub>3</sub>x<sub>3</sub> = (1 × 4) + (4 × 8) + (3 × 5)</code><br>" +
      "&nbsp;&nbsp;<code>z = 4 + 32 + 15 = 51</code>.<br>" +
      "• <b>Bước 2 — Đưa qua hàm truyền tuyến tính <code>f(z) = 3 · z</code> (hằng số tỷ lệ = 3):</b><br>" +
      "&nbsp;&nbsp;<code>y = 3 × 51 = 153</code>.<br>" +
      "• <b>Kiểm tra nhanh:</b> Vì <code>y = 3 × z</code> với <code>z</code> nguyên nên kết quả chắc chắn phải chia hết cho 3 (loại ngay 139 và 160).",
    memoryTip: "Nơ-ron nhân tích vô hướng trước: (1×4 + 4×8 + 3×5) = 51, rồi nhân hằng số tỷ lệ 3 ra 153.",
  },
  {
    id: "exam-48",
    source: "exam",
    label: "Câu 48",
    topicId: 2,
    isCalc: true,
    question: "Gradient của hàm số <code>2x<sup>2</sup> - 3y<sup>2</sup> + 4y - 10</code> tại điểm <code>(0, 0)</code> là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "<code>1i + 10j</code>" },
      { key: "B", text: "<code>2i - 3j</code>" },
      { key: "C", text: "<code>-3i + 4j</code>" },
      { key: "D", text: "<code>0i + 4j</code>" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D (<code>0i + 4j</code>).</b> Gradient của hàm <code>f(x, y) = 2x<sup>2</sup> - 3y<sup>2</sup> + 4y - 10</code> là vector gồm hai đạo hàm riêng theo <code>x</code> (gắn với <code>i</code>) và theo <code>y</code> (gắn với <code>j</code>):<br>" +
      "• <b>Bước 1 — Đạo hàm riêng theo <code>x</code> (coi <code>y</code> là hằng số):</b><br>" +
      "&nbsp;&nbsp;<code>∂f/∂x = 4x</code>.<br>" +
      "&nbsp;&nbsp;Thay <code>x = 0</code> vào: <code>∂f/∂x = 4 × 0 = 0</code>.<br>" +
      "• <b>Bước 2 — Đạo hàm riêng theo <code>y</code> (coi <code>x</code> là hằng số):</b><br>" +
      "&nbsp;&nbsp;<code>∂f/∂y = -6y + 4</code>.<br>" +
      "&nbsp;&nbsp;Thay <code>y = 0</code> vào: <code>∂f/∂y = -6 × 0 + 4 = 4</code>.<br>" +
      "• <b>Kết luận:</b> <code>∇f(0, 0) = 0i + 4j</code>. (Chú ý hằng số <code>-10</code> đạo hàm bằng 0 nên biến mất hoàn toàn).",
    memoryTip: "Gradient tại (0, 0) của đa thức = chỉ còn lại đúng hệ số bậc 1 của x (là 0) và bậc 1 của y (là 4) → 0i + 4j!",
  },
  {
    id: "exam-52",
    source: "exam",
    label: "Câu 52",
    topicId: 1,
    isCalc: false,
    question: "Phương pháp nào sau đây KHÔNG thuộc nhóm học có giám sát?",
    extraHtml: "",
    options: [
      { key: "A", text: "Cây quyết định" },
      { key: "B", text: "Hồi quy tuyến tính với Ridge" },
      { key: "C", text: "Naive Bayes" },
      { key: "D", text: "K-means" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D.</b> <b>K-means</b> là thuật toán <b>phân cụm (clustering)</b> thuộc nhóm <b>học không giám sát (unsupervised learning)</b> — nó chỉ nhận dữ liệu đầu vào không có nhãn và tự gom các điểm gần nhau vào K nhóm.<br>" +
      "• <b>Vì sao các đáp án khác thuộc học có giám sát:</b> Cây quyết định (A), Hồi quy tuyến tính Ridge (B), và Naive Bayes (C) đều cần có sẵn nhãn đáp án <code>y</code> trong tập huấn luyện để học cách dự đoán.",
    memoryTip: "K-means là phân cụm không cần nhãn → Học KHÔNG giám sát (đừng nhầm với k-NN là học CÓ giám sát!).",
  },
  {
    id: "exam-53",
    source: "exam",
    label: "Câu 53",
    topicId: 3,
    isCalc: false,
    question: "Phát biểu nào sau đây là đúng về giải thuật học láng giềng gần nhất?",
    extraHtml: "",
    options: [
      { key: "A", text: "Chỉ được sử dụng cho bài toán hồi quy" },
      { key: "B", text: "Thuộc lớp bài toán học tham số" },
      { key: "C", text: "Chỉ được sử dụng cho bài toán phân loại" },
      { key: "D", text: "Được sử dụng cho cả bài toán phân loại và bài toán hồi quy" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D.</b> Giải thuật láng giềng gần nhất (k-NN) dùng được cho <b>cả hai loại bài toán</b>:<br>" +
      "• <b>Phân loại (Classification):</b> Chọn nhãn xuất hiện nhiều nhất (bỏ phiếu đa số) trong k láng giềng gần nhất.<br>" +
      "• <b>Hồi quy (Regression):</b> Lấy <b>trung bình cộng</b> giá trị mục tiêu của k láng giềng gần nhất.<br>" +
      "• <b>Vì sao B sai:</b> k-NN thuộc nhóm <b>học phi tham số (non-parametric)</b> vì nó không học một bộ trọng số cố định như hồi quy tuyến tính hay mạng nơ-ron, mà lưu trực tiếp dữ liệu để tra cứu. A và C sai vì nói 'chỉ dùng cho một loại'.",
    memoryTip: "k-NN đa năng: phân loại thì 'bỏ phiếu đa số', hồi quy thì 'lấy trung bình', và là thuật toán PHI tham số.",
  },
  {
    id: "exam-58",
    source: "exam",
    label: "Câu 58",
    topicId: 1,
    isCalc: true,
    question:
      "Quan sát hai ma trận nhầm lẫn (Confusion Matrix) dưới đây, nhận định nào sau đây là chính xác nhất trong số các lựa chọn được đưa ra?",
    extraHtml:
      '<p><strong>Confusion Matrix - Train Set</strong></p>' +
      '<table><thead><tr><th>True Label \\ Predicted</th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>' +
      "<tr><td><b>A</b></td><td>450</td><td>5</td><td>3</td><td>2</td></tr>" +
      "<tr><td><b>B</b></td><td>6</td><td>430</td><td>8</td><td>6</td></tr>" +
      "<tr><td><b>C</b></td><td>3</td><td>7</td><td>460</td><td>4</td></tr>" +
      "<tr><td><b>D</b></td><td>2</td><td>5</td><td>3</td><td>470</td></tr>" +
      "</tbody></table>" +
      '<p><strong>Confusion Matrix - Test Set</strong></p>' +
      '<table><thead><tr><th>True Label \\ Predicted</th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>' +
      "<tr><td><b>A</b></td><td>80</td><td>10</td><td>5</td><td>5</td></tr>" +
      "<tr><td><b>B</b></td><td>12</td><td>70</td><td>10</td><td>8</td></tr>" +
      "<tr><td><b>C</b></td><td>8</td><td>12</td><td>65</td><td>15</td></tr>" +
      "<tr><td><b>D</b></td><td>10</td><td>8</td><td>12</td><td>70</td></tr>" +
      "</tbody></table>",
    options: [
      { key: "A", text: "Mô hình có dấu hiệu quá khớp (Overfitting)" },
      { key: "B", text: "Mô hình có dấu hiệu kém khớp (Underfitting)." },
      { key: "C", text: "Độ chính xác trên tập kiểm thử và huấn luyện là gần như tương đương nhau." },
      { key: "D", text: "Sai số chỉ do phân bố lớp khác nhau giữa hai tập." },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A (Overfitting).</b> Ta tính nhanh độ chính xác (Accuracy = tổng đường chéo chính / tổng toàn bảng) trên từng tập:<br>" +
      "• <b>Trên tập Train:</b><br>" +
      "&nbsp;&nbsp;- Số dự đoán đúng (đường chéo chính): <code>450 + 430 + 460 + 470 = 1810</code>.<br>" +
      "&nbsp;&nbsp;- Tổng số mẫu (4 hàng): <code>460 + 450 + 474 + 480 = 1864</code>.<br>" +
      "&nbsp;&nbsp;- <b>Train Accuracy</b> = <code>1810 / 1864 ≈ 97.1%</code> (rất cao!).<br>" +
      "• <b>Trên tập Test:</b><br>" +
      "&nbsp;&nbsp;- Số dự đoán đúng (đường chéo chính): <code>80 + 70 + 65 + 70 = 285</code>.<br>" +
      "&nbsp;&nbsp;- Tổng số mẫu (mỗi hàng 100): <code>100 + 100 + 100 + 100 = 400</code>.<br>" +
      "&nbsp;&nbsp;- <b>Test Accuracy</b> = <code>285 / 400 = 71.25%</code> (tụt gần 26% so với tập Train!).<br>" +
      "• <b>Kết luận:</b> Làm cực tốt trên bài cũ (97.1%) nhưng gặp đề mới tụt thảm hại (71.25%) là dấu hiệu kinh điển của <b>quá khớp (Overfitting)</b>. D sai vì tỷ lệ 4 lớp ở cả Train lẫn Test đều khá cân bằng (~25% mỗi lớp).",
    memoryTip: "Train 97.1% mà Test chỉ 71.25% → học tủ giỏi, đi thi thật tụt dốc = Overfitting.",
  },
  {
    id: "exam-59",
    source: "exam",
    label: "Câu 59",
    topicId: 6,
    isCalc: false,
    question: "Entropy cao có nghĩa là các phần phân chia trong thuật toán cây quyết định ID3 thì",
    extraHtml: "",
    options: [
      { key: "A", text: "Thuần khiết (Pure): Các điểm dữ liệu ở mỗi nhánh của cây quyết định tập trung đa số vào một lớp" },
      { key: "B", text: "Không có ý nghĩa gì" },
      { key: "C", text: "Không thuần khiết (Not pure): Các điểm dữ liệu ở mỗi nhánh của cây quyết định phân bố tương đối đều vào các lớp" },
      { key: "D", text: "Có thể suy ra độ đo F1-score cao" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C.</b> Trong lý thuyết thông tin và cây quyết định ID3, <b>Entropy đo độ hỗn loạn / độ bất định</b> của dữ liệu:<br>" +
      "• <b>Entropy = 0 (thấp nhất):</b> Nhánh hoàn toàn <b>thuần khiết (pure)</b> — 100% mẫu thuộc về cùng một lớp, không còn gì phải phân vân.<br>" +
      "• <b>Entropy cao (tiến tới cực đại):</b> Nhánh <b>không thuần khiết (not pure)</b> — các lớp trộn lẫn tương đối đều nhau (ví dụ 50% Đậu, 50% Trượt), rất khó đoán.<br>" +
      "• Vì vậy, thuật toán ID3 luôn cố chọn thuộc tính phân chia sao cho Entropy sau khi chia <b>giảm xuống nhiều nhất</b> (Information Gain lớn nhất).",
    memoryTip: "Entropy = độ 'lộn xộn': Entropy cao là trộn đều không thuần khiết; Entropy = 0 là sạch tinh một lớp.",
  },
  {
    id: "exam-60",
    source: "exam",
    label: "Câu 60",
    topicId: 4,
    isCalc: false,
    question: "Mục đích của việc thêm nhiễu Gaussian vào dữ liệu đầu vào khi huấn luyện là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Giảm số lớp cần thiết" },
      { key: "B", text: "Tăng tính ổn định và khả năng chống nhiễu" },
      { key: "C", text: "Giảm thời gian huấn luyện" },
      { key: "D", text: "Tăng độ chính xác" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Việc thêm nhiễu Gaussian (Gaussian noise) vào ảnh hoặc dữ liệu đầu vào là một kỹ thuật <b>tăng cường dữ liệu (data augmentation)</b> kiêm <b>chính quy hóa (regularization)</b>. Nó giống như việc 'rèn luyện trong điều kiện thời tiết xấu': mô hình buộc phải tập trung vào đặc trưng cốt lõi thay vì nhớ từng pixel chính xác, từ đó <b>ổn định hơn, ít overfitting hơn và chống chịu tốt với nhiễu</b> ngoài đời thực.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Nó không làm giảm số lớp (A), thường làm mô hình cần học kỹ hơn chứ không rút ngắn thời gian train (C), và mục đích trực tiếp là độ bền vững/chống nhiễu chứ không đảm bảo cứ thêm nhiễu là độ chính xác tự tăng (D).",
    memoryTip: "Thêm nhiễu Gaussian lúc luyện tập = 'tiêm vắc-xin' giúp mô hình bền bỉ và chống nhiễu tốt hơn.",
  },
  {
    id: "exam-66",
    source: "exam",
    label: "Câu 66",
    topicId: 2,
    isCalc: false,
    question: "Nếu tỷ lệ học (learning rate) quá cao, điều gì có thể xảy ra trong quá trình huấn luyện?",
    extraHtml: "",
    options: [
      { key: "A", text: "Mô hình dao động và không hội tụ" },
      { key: "B", text: "Tăng khả năng regularization" },
      { key: "C", text: "Hàm mất mát giảm đều đặn" },
      { key: "D", text: "Mô hình hội tụ nhanh hơn" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> Hãy tưởng tượng hàm mất mát giống như một cái thung lũng và bạn đang bước xuống đáy. <b>Learning rate</b> là độ dài mỗi bước chân: nếu bước quá dài (quá cao), bạn sẽ <b>nhảy vọt qua đáy sang tận sườn đối diện</b>, rồi lại nhảy ngược lại, khiến loss <b>dao động mạnh, thậm chí phân kỳ (tăng vọt thành NaN) và không hội tụ</b>.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Learning rate vừa đủ mới giúp giảm loss đều (C) và hội tụ nhanh (D); còn quá cao sẽ làm hỏng quá trình tối ưu chứ không tăng regularization (B).",
    memoryTip: "Learning rate quá nhỏ → đi rùa bò; quá lớn → nhảy quá đà, dao động lung tung và không hội tụ.",
  },
  {
    id: "exam-67",
    source: "exam",
    label: "Câu 67",
    topicId: 1,
    isCalc: false,
    question: "Sự khác biệt giữa tập kiểm tra (test set) và tập xác thực (validation set) là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Tập xác thực là không cần thiết trong học máy." },
      { key: "B", text: "Tập xác thực dùng để điều chỉnh siêu tham số, còn tập kiểm tra dùng để đánh giá hiệu suất của mô hình." },
      { key: "C", text: "Tập xác thực và tập kiểm tra là một." },
      { key: "D", text: "Tập xác thực dùng để đánh giá hiệu suất mô hình trong quá trình huấn luyện, trong khi tập kiểm tra dùng để đánh giá sau khi huấn luyện." },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Trong quy trình học máy chuẩn, dữ liệu thường chia làm 3 phần với vai trò riêng biệt:<br>" +
      "• <b>Train set:</b> Để học trọng số mô hình.<br>" +
      "• <b>Validation set (tập xác thực):</b> Đóng vai trò như 'đề thi thử' để <b>điều chỉnh siêu tham số (hyperparameter tuning)</b>, chọn kiến trúc tốt nhất và áp dụng Early Stopping.<br>" +
      "• <b>Test set (tập kiểm tra):</b> Đóng vai trò như 'đề thi thật' được khóa kín tới phút chót, chỉ mở một lần để <b>đánh giá khách quan hiệu suất cuối cùng</b> của mô hình.<br>" +
      "• <b>Phân biệt kỹ B với D:</b> D nghe có vẻ hợp lý nhưng chỉ mô tả thời điểm ('trong' vs 'sau') mà bỏ mất chức năng cốt lõi làm nên sự tồn tại của Validation set là <b>điều chỉnh siêu tham số và chọn mô hình</b>. Vì vậy <b>B</b> là đáp án chuẩn xác nhất.",
    memoryTip: "Validation = đề thi thử để chỉnh siêu tham số; Test = đề thi thật để chấm điểm cuối cùng.",
  },
  {
    id: "exam-68",
    source: "exam",
    label: "Câu 68",
    topicId: 6,
    isCalc: false,
    question:
      "Xét một Random Forest gồm <code>K</code> cây với nhiệm vụ hồi quy. Mỗi cây quyết định <code>i</code> có thể biểu diễn một hàm <code>T<sub>i</sub>(x)</code> của đầu vào <code>x</code>. Random Forest này biểu diễn hàm nào sau đây?",
    extraHtml: "",
    options: [
      { key: "A", text: "<code>y(x) = Σ<sub>i=1..K</sub> T<sub>i</sub>(x)</code>" },
      { key: "B", text: "<code>y(x) = max<sub>i ∈ 1,…,K</sub> T<sub>i</sub>(x)</code>" },
      { key: "C", text: "<code>y(x) = Σ<sub>i=1..K</sub> T<sub>i</sub>(x / K)</code>" },
      { key: "D", text: "<code>y(x) = (1 / K) · Σ<sub>i=1..K</sub> T<sub>i</sub>(x)</code>" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D.</b> Trong bài toán <b>hồi quy (Regression)</b>, mỗi cây quyết định <code>T<sub>i</sub>(x)</code> trong rừng sẽ đưa ra một con số dự đoán (ví dụ: dự đoán giá nhà). Random Forest tổng hợp kết quả của cả <code>K</code> cây bằng cách lấy <b>trung bình cộng</b>: <code>y(x) = (1/K) · Σ<sub>i=1..K</sub> T<sub>i</sub>(x)</code>.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Nếu chỉ cộng tổng mà không chia <code>K</code> (A) thì kết quả sẽ bị phóng đại gấp <code>K</code> lần; lấy <code>max</code> (B) dễ bị một cây đoán lệch phá hỏng; còn chia đầu vào <code>x/K</code> trước khi đưa vào cây (C) là hoàn toàn sai nghĩa.",
    memoryTip: "Random Forest: phân loại thì 'bỏ phiếu đa số', hồi quy thì 'cộng tất cả K cây rồi chia K' (trung bình cộng).",
  },
  {
    id: "exam-69",
    source: "exam",
    label: "Câu 69",
    topicId: 7,
    isCalc: false,
    question: "Để tải nhúng từ (embedding) Word2Vec đã được huấn luyện trước trong thư viện gensim, bạn sử dụng lệnh nào?",
    extraHtml: "",
    options: [
      { key: "A", text: "<code>gensim.models.load(\"word2vec\")</code>" },
      { key: "B", text: "<code>import word2vec.load_model(path)</code>" },
      { key: "C", text: "<code>KeyedVectors.load_word2vec_format(path)</code>" },
      { key: "D", text: "<code>spacy.load_word2vec(path)</code>" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C.</b> Trong thư viện <code>gensim</code>, lớp chuyên quản lý các vector từ đã huấn luyện sẵn là <code>KeyedVectors</code> (từ <code>gensim.models.KeyedVectors</code>). Để nạp file định dạng Word2Vec gốc (như GoogleNews <code>.bin</code> hoặc <code>.txt</code>), ta dùng đúng cú pháp <code>KeyedVectors.load_word2vec_format(path, binary=...)</code>.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Cú pháp A, B (thậm chí sai cú pháp Python vì không gọi hàm trong câu lệnh <code>import</code>), và D (spaCy không phải gensim) đều là lệnh giả.",
    memoryTip: "Gensim nạp Word2Vec pre-trained → nhớ ngay lớp <code>KeyedVectors.load_word2vec_format(path)</code>.",
  },
  {
    id: "exam-71",
    source: "exam",
    label: "Câu 71",
    topicId: 1,
    isCalc: false,
    question: "Trong huấn luyện, nếu mất mát huấn luyện (training loss) giảm nhưng mất mát kiểm tra (validation loss) tăng, điều này cho thấy gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Mô hình đang học quá mức (overfitting)" },
      { key: "B", text: "Mô hình đang hội tụ" },
      { key: "C", text: "Cần tăng tỷ lệ học (learning rate)" },
      { key: "D", text: "Mô hình học chưa đủ (underfitting)" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> Khi <b>training loss tiếp tục giảm</b> (làm bài cũ ngày càng ít sai) nhưng <b>validation loss bắt đầu quay đầu tăng lên</b> (làm đề mới ngày càng sai nhiều), đó là dấu hiệu rõ rệt nhất cho thấy mô hình đã bắt đầu <b>học thuộc lòng nhiễu của tập huấn luyện — tức là quá khớp (overfitting)</b>.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Nếu hội tụ tốt (B) thì cả hai đường loss phải cùng giảm rồi đi ngang ổn định; nếu underfitting (D) thì cả train loss lẫn validation loss đều còn cao; tăng learning rate (C) không phải cách chữa overfitting.",
    memoryTip: "Hai đường loss tách nhau (Train đi xuống, Validation đi lên) = Overfitting đang xảy ra!",
  },
  {
    id: "exam-77",
    source: "exam",
    label: "Câu 77",
    topicId: 7,
    isCalc: false,
    question: "Stable Diffusion thuộc loại mô hình nào trong các lựa chọn sau?",
    extraHtml: "",
    options: [
      { key: "A", text: "Bộ chuyển đổi (Transformer)" },
      { key: "B", text: "Mô hình khuếch tán (Diffusion Model)" },
      { key: "C", text: "GAN" },
      { key: "D", text: "Bộ mã hóa tự động (autoencoder)" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Ngay từ tên gọi <b>Stable Diffusion</b> đã cho thấy nó thuộc họ <b>Mô hình khuếch tán (Diffusion Model — cụ thể là Latent Diffusion Model)</b>. Cơ chế cốt lõi của nó là học cách thêm nhiễu dần vào ảnh rồi <b>khử nhiễu từng bước ngược lại</b> để sinh ra bức ảnh sắc nét từ nhiễu ngẫu nhiên (kèm điều kiện văn bản).<br>" +
      "• <b>Ghi chú nhỏ tránh nhầm:</b> Dù kiến trúc bên trong Stable Diffusion có sử dụng thêm VAE (autoencoder) để nén ảnh và cơ chế cross-attention của Transformer để đọc prompt, nhưng <b>họ mô hình sinh chính của nó vẫn là Diffusion Model</b> (khác với GAN gồm 2 mạng đối kháng Generator–Discriminator).",
    memoryTip: "Stable Diffusion → nhìn ngay chữ 'Diffusion' = Mô hình khuếch tán (khử nhiễu để vẽ ảnh).",
  },
  {
    id: "exam-78",
    source: "exam",
    label: "Câu 78",
    topicId: 2,
    isCalc: false,
    question: "Để áp dụng kỹ thuật dừng sớm (Early Stopping) trong huấn luyện, bạn cần theo dõi chỉ số nào để quyết định dừng huấn luyện?",
    extraHtml: "",
    options: [
      { key: "A", text: "Mất mát kiểm tra (validation loss) hoặc độ chính xác kiểm tra (validation accuracy)" },
      { key: "B", text: "Tỷ lệ học (learning rate)" },
      { key: "C", text: "Số vòng lặp (epoch count)" },
      { key: "D", text: "Mất mát huấn luyện (training loss)" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là A.</b> Mục tiêu của <b>Early Stopping</b> là dừng huấn luyện ngay tại thời điểm mô hình tổng quát hóa tốt nhất trước khi bị overfitting. Để biết lúc nào mô hình hết cải thiện trên dữ liệu mới, ta phải theo dõi <b>chỉ số trên tập xác thực</b> (như <b>validation loss</b> ngừng giảm hoặc <b>validation accuracy</b> ngừng tăng sau một số epoch kiên nhẫn — <code>patience</code>).<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Training loss (D) thường cứ giảm mãi kể cả khi đã overfit nặng nên theo dõi nó sẽ không biết lúc nào cần dừng; learning rate (B) hay số epoch (C) không phản ánh chất lượng mô hình.",
    memoryTip: "Early Stopping = canh chừng Validation (loss/accuracy): hết cải thiện là bấm phanh dừng ngay.",
  },
  {
    id: "exam-79",
    source: "exam",
    label: "Câu 79",
    topicId: 9,
    isCalc: false,
    question: "Lệnh nào dùng để chuyển mô hình sang GPU?",
    extraHtml: "",
    options: [
      { key: "A", text: "<code>model.gpu()</code>" },
      { key: "B", text: "<code>model.to('cuda')</code>" },
      { key: "C", text: "<code>model.cuda.enable()</code>" },
      { key: "D", text: "<code>model.device('GPU')</code>" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Trong PyTorch, phương thức chuẩn và linh hoạt nhất để đưa mô hình (hoặc tensor) lên GPU NVIDIA là <code>model.to('cuda')</code> (hoặc dùng biến <code>device = torch.device('cuda')</code> rồi gọi <code>model.to(device)</code>; ngoài ra cũng có hàm viết tắt <code>model.cuda()</code>).<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> <code>model.gpu()</code>, <code>model.cuda.enable()</code> và <code>model.device('GPU')</code> đều không phải là phương thức hợp lệ trong PyTorch.",
    memoryTip: "PyTorch đẩy mô hình lên GPU: dùng <code>model.to('cuda')</code> (nhớ chữ 'to' và 'cuda').",
  },
  {
    id: "exam-80",
    source: "exam",
    label: "Câu 80",
    topicId: 1,
    isCalc: true,
    question: "Hàm chi phí sử dụng MSE (mean squared error) từ dữ liệu sau là bao nhiêu?",
    extraHtml:
      '<table><thead><tr><th>Chỉ tiêu</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody>' +
      "<tr><td><b>Giá trị kỳ vọng</b></td><td>15</td><td>17</td><td>10</td><td>26</td><td>14</td><td>12</td><td>11</td><td>13</td></tr>" +
      "<tr><td><b>Giá trị thực tế</b></td><td>12</td><td>19</td><td>15</td><td>24</td><td>13</td><td>14</td><td>8</td><td>11</td></tr>" +
      "</tbody></table>",
    options: [
      { key: "A", text: "8.5" },
      { key: "B", text: "6.5" },
      { key: "C", text: "5.5" },
      { key: "D", text: "7.5" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D (7.5).</b> Công thức <b>MSE</b> (trung bình bình phương sai số) là <code>MSE = (1/n) · Σ (y<sub>i</sub> - ŷ<sub>i</sub>)<sup>2</sup></code> với <code>n = 8</code> mẫu:<br>" +
      "• <b>Bước 1 — Tính sai số rồi bình phương từng cặp:</b><br>" +
      "&nbsp;&nbsp;1) <code>(15 - 12)<sup>2</sup> = 3<sup>2</sup> = 9</code><br>" +
      "&nbsp;&nbsp;2) <code>(17 - 19)<sup>2</sup> = (-2)<sup>2</sup> = 4</code><br>" +
      "&nbsp;&nbsp;3) <code>(10 - 15)<sup>2</sup> = (-5)<sup>2</sup> = 25</code><br>" +
      "&nbsp;&nbsp;4) <code>(26 - 24)<sup>2</sup> = 2<sup>2</sup> = 4</code><br>" +
      "&nbsp;&nbsp;5) <code>(14 - 13)<sup>2</sup> = 1<sup>2</sup> = 1</code><br>" +
      "&nbsp;&nbsp;6) <code>(12 - 14)<sup>2</sup> = (-2)<sup>2</sup> = 4</code><br>" +
      "&nbsp;&nbsp;7) <code>(11 - 8)<sup>2</sup> = 3<sup>2</sup> = 9</code><br>" +
      "&nbsp;&nbsp;8) <code>(13 - 11)<sup>2</sup> = 2<sup>2</sup> = 4</code><br>" +
      "• <b>Bước 2 — Cộng tổng bình phương sai số:</b> <code>9 + 4 + 25 + 4 + 1 + 4 + 9 + 4 = 60</code>.<br>" +
      "• <b>Bước 3 — Chia cho số lượng mẫu (n = 8):</b> <code>MSE = 60 / 8 = 7.5</code>.",
    memoryTip: "MSE = Trừ nhau → Bình phương → Cộng hết (60) → Chia số mẫu (8) = 7.5.",
  },
  {
    id: "exam-82",
    source: "exam",
    label: "Câu 82",
    topicId: 5,
    isCalc: false,
    question: "Trong mô hình hồi quy logistic sử dụng scikit-learn, thuộc tính nào chứa trọng số đã học của mô hình?",
    extraHtml: "",
    options: [
      { key: "A", text: "<code>model.weights</code>" },
      { key: "B", text: "<code>model.intercept</code>" },
      { key: "C", text: "<code>model.coefficients</code>" },
      { key: "D", text: "<code>model.coef</code>" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D (<code>model.coef</code>).</b> Trong các mô hình tuyến tính và hồi quy logistic của <code>scikit-learn</code> (như <code>LogisticRegression</code>), trọng số (hệ số góc) học được lưu trong thuộc tính <b><code>coef_</code></b> (đề thi in rút gọn bỏ dấu gạch dưới cuối thành <code>model.coef</code>).<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> <code>intercept_</code> (B) là hệ số tự do / độ lệch <b>bias</b> (chứ không phải trọng số của các đặc trưng); còn <code>weights</code> (A) và <code>coefficients</code> (C) không phải tên thuộc tính trong scikit-learn.",
    memoryTip: "Scikit-learn: trọng số là <code>coef_</code> (coefficient viết tắt), còn bias là <code>intercept_</code>.",
  },
  {
    id: "exam-83",
    source: "exam",
    label: "Câu 83",
    topicId: 8,
    isCalc: true,
    question:
      "Bạn đang phát triển một hệ thống phân tích ảnh vệ tinh để xác định các loại cây trồng khác nhau bằng K-means với <code>K = 3</code>, thu được ba cụm <code>C<sub>1</sub>, C<sub>2</sub>, C<sub>3</sub></code>. Silhouette Coefficient cho một điểm <code>i</code> được định nghĩa là:<br>" +
      "<code>s(i) = (b(i) - a(i)) / max(a(i), b(i))</code><br>" +
      "trong đó <code>a(i)</code> là khoảng cách trung bình từ điểm <code>i</code> đến các điểm khác trong cùng cụm, còn <code>b(i)</code> là khoảng cách trung bình nhỏ nhất từ điểm <code>i</code> đến các điểm trong một cụm khác (cụm lân cận gần nhất).<br>" +
      "Xét một pixel <code>p</code> thuộc cụm <code>C<sub>1</sub></code> có:<br>" +
      "• <code>a(p) = 0.35</code> (khoảng cách trung bình trong cụm <code>C<sub>1</sub></code>)<br>" +
      "• <code>d(p, C<sub>2</sub>) = 0.60</code> (khoảng cách trung bình tới cụm <code>C<sub>2</sub></code>)<br>" +
      "• <code>d(p, C<sub>3</sub>) = 0.45</code> (khoảng cách trung bình tới cụm <code>C<sub>3</sub></code>)<br>" +
      "Hãy tính Silhouette Coefficient <code>s(p)</code> cho pixel <code>p</code>.",
    extraHtml: "",
    options: [
      { key: "A", text: "0.0" },
      { key: "B", text: "0.222" },
      { key: "C", text: "0.125" },
      { key: "D", text: "0.308" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B (0.222).</b> Ta thay số theo đúng 3 bước:<br>" +
      "• <b>Bước 1 — Xác định <code>a(p)</code> (độ gắn kết trong cụm nhà C<sub>1</sub>):</b> Đề đã cho sẵn <code>a(p) = 0.35</code>.<br>" +
      "• <b>Bước 2 — Xác định <code>b(p)</code> (khoảng cách tới cụm hàng xóm GẦN NHẤT):</b><br>" +
      "&nbsp;&nbsp;Ta có hai cụm khác là <code>C<sub>2</sub></code> (0.60) và <code>C<sub>3</sub></code> (0.45) → Chọn giá trị nhỏ hơn:<br>" +
      "&nbsp;&nbsp;<code>b(p) = min(0.60, 0.45) = 0.45</code>.<br>" +
      "• <b>Bước 3 — Thay vào công thức Silhouette:</b><br>" +
      "&nbsp;&nbsp;<code>s(p) = (b(p) - a(p)) / max(a(p), b(p)) = (0.45 - 0.35) / max(0.35, 0.45) = 0.10 / 0.45 = 2/9 ≈ 0.222</code>.<br>" +
      "• <b>Cẩn thận bẫy:</b> Nếu nhầm lấy <code>b(p) = 0.60</code> thì sẽ tính ra <code>(0.60 - 0.35)/0.60 = 0.417</code> (sai vì b phải là cụm <i>gần nhất</i>).",
    memoryTip: "Silhouette = (b - a) / max(a, b), nhớ b luôn là cụm hàng xóm GẦN NHẤT (lấy min).",
  },
  {
    id: "exam-84",
    source: "exam",
    label: "Câu 84",
    topicId: 2,
    isCalc: false,
    question: "Nếu khởi tạo trọng số (weight initialization) không phù hợp, hiện tượng nào có thể xảy ra trong quá trình huấn luyện?",
    extraHtml: "",
    options: [
      { key: "A", text: "Mô hình học nhanh hơn" },
      { key: "B", text: "Không ảnh hưởng vì bộ tối ưu sẽ điều chỉnh" },
      { key: "C", text: "Học quá mức nhẹ (overfitting)" },
      { key: "D", text: "Gradient biến mất (vanishing) hoặc nổ (exploding)" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D.</b> Khi lan truyền ngược qua nhiều lớp của mạng sâu, gradient được nhân dồn liên tiếp với các ma trận trọng số:<br>" +
      "• Nếu khởi tạo trọng số <b>quá nhỏ</b> (ví dụ 0.01), nhân nhiều lần sẽ làm gradient teo dần về 0 → <b>Gradient biến mất (vanishing gradient)</b>, các lớp đầu không học được gì.<br>" +
      "• Nếu khởi tạo trọng số <b>quá lớn</b> (ví dụ 10), nhân nhiều lần sẽ làm gradient phình to vô hạn → <b>Gradient bùng nổ (exploding gradient)</b>, loss ra NaN.<br>" +
      "• Nếu khởi tạo tất cả bằng 0 thì mọi nơ-ron học giống hệt nhau (mất phá vỡ đối xứng). Do đó người ta dùng khởi tạo Xavier (Glorot) hoặc He.<br>" +
      "• <b>Vì sao A, B, C sai:</b> Khởi tạo sai làm bộ tối ưu tắc nghẽn chứ không thể tự sửa dễ dàng (B sai) và càng không giúp học nhanh hơn (A sai).",
    memoryTip: "Khởi tạo trọng số quá nhỏ → Gradient biến mất; quá lớn → Gradient nổ tung (nên mới cần Xavier / He).",
  },
  {
    id: "exam-85",
    source: "exam",
    label: "Câu 85",
    topicId: 1,
    isCalc: false,
    question: "Để đánh giá mô hình phân loại ảnh với các lớp không cân bằng, chỉ số nào nên dùng thay vì chỉ độ chính xác (accuracy)?",
    extraHtml: "",
    options: [
      { key: "A", text: "AUC (Area Under the Curve)" },
      { key: "B", text: "Điểm F1 trung bình (Macro F1-score)" },
      { key: "C", text: "RMSE (Root mean square error)" },
      { key: "D", text: "Độ chính xác cao nhất (Top-1 accuracy)" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B (Macro F1-score).</b> Khi phân loại ảnh nhiều lớp bị mất cân bằng (ví dụ 95% ảnh bình thường, 5% ảnh lỗi), Accuracy dễ 'lừa mắt' vì đoán bừa tất cả là lớp đông cũng đã đạt 95%. <b>Macro F1-score</b> tính F1-score riêng cho từng lớp rồi <b>lấy trung bình đều các lớp</b>, nên lớp ít mẫu cũng có trọng số ngang bằng lớp đông mẫu — chỉ cần đoán kém ở lớp hiếm là Macro F1 tụt ngay.<br>" +
      "• <b>Vì sao các đáp án khác không phù hợp bằng:</b><br>" +
      "- <b>RMSE (C):</b> Chỉ dùng cho bài toán hồi quy (số liên tục), không dùng cho phân loại.<br>" +
      "- <b>Top-1 accuracy (D):</b> Bản chất chính là Accuracy nên vẫn bị lớp đông chi phối.<br>" +
      "- <b>AUC (A):</b> ROC-AUC gốc thiết kế cho phân loại nhị phân (và có thể vẫn tỏ ra lạc quan giả khi lớp âm quá áp đảo); trong phân loại ảnh đa lớp mất cân bằng, <b>Macro F1-score</b> là lựa chọn trực tiếp và chuẩn mực nhất.",
    memoryTip: "Phân loại đa lớp mất cân bằng → dùng Macro F1-score để lớp thiểu số không bị lớp đa số nuốt chửng.",
  },
  {
    id: "exam-86",
    source: "exam",
    label: "Câu 86",
    topicId: 9,
    isCalc: false,
    question: "Sau khi huấn luyện mô hình phân loại với độ chính xác 90%, khách hàng muốn triển khai thực tế. Việc cần làm tiếp theo là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Nén ảnh đầu vào" },
      { key: "B", text: "Chuyển mô hình sang TensorRT/ONNX để triển khai (deploy)" },
      { key: "C", text: "Tăng thêm số vòng lặp (epoch) để đạt 95%" },
      { key: "D", text: "Thay mô hình sang BERT" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B.</b> Khi mô hình đã đạt yêu cầu và sẵn sàng đưa vào vận hành thực tế (production), bước chuẩn trong kỹ thuật MLOps/Deploy là <b>xuất và tối ưu mô hình sang định dạng thực thi nhanh như ONNX hoặc TensorRT</b> để giảm độ trễ (latency), tiết kiệm tài nguyên và chạy mượt trên server hoặc thiết bị biên.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Train thêm quá nhiều epoch (C) dễ gây overfitting mà chưa chắc tăng lên 95%; nén ảnh bừa bãi (A) có thể làm mờ đặc trưng giảm độ chính xác; còn BERT (D) là mô hình ngôn ngữ (NLP) không liên quan tới việc deploy mô hình hiện tại.",
    memoryTip: "Đưa mô hình ra thực tế (deploy) → xuất sang ONNX / TensorRT để chạy nhanh, gọn, đa nền tảng.",
  },
  {
    id: "exam-87",
    source: "exam",
    label: "Câu 87",
    topicId: 4,
    isCalc: false,
    question: "Khi xử lý dữ liệu ảnh, nếu một số ảnh bị hỏng (không mở được), cách tốt nhất để xử lý khi huấn luyện là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Tăng kích thước lô (batch size) để bù lại" },
      { key: "B", text: "Bỏ qua toàn bộ thư mục chứa ảnh đó" },
      { key: "C", text: "Bắt lỗi khi tải ảnh và bỏ qua ảnh bị hỏng" },
      { key: "D", text: "Dừng toàn bộ huấn luyện" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C.</b> Trong các bộ dữ liệu ảnh thực tế (hàng chục nghìn ảnh), thỉnh thoảng sẽ lẫn vài file bị lỗi tải xuống hoặc sai định dạng. Cách xử lý chuẩn và an toàn nhất là <b>dùng cơ chế bắt lỗi (như <code>try...except</code>) trong bước nạp dữ liệu (Dataset / DataLoader) để ghi log và bỏ qua đúng những ảnh bị hỏng đó</b> (hoặc lọc sạch trước khi train), giữ nguyên phần dữ liệu tốt còn lại.<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Bỏ cả thư mục (B) gây mất dữ liệu sạch oan uổng; dừng cả quá trình huấn luyện (D) làm gián đoạn công việc; còn tăng batch size (A) không hề sửa được lỗi đọc file hỏng.",
    memoryTip: "Gặp vài tấm ảnh hỏng giữa kho ảnh lớn: bắt lỗi (try/except) rồi bỏ đúng ảnh hỏng đó đi.",
  },
  {
    id: "exam-89",
    source: "exam",
    label: "Câu 89",
    topicId: 1,
    isCalc: false,
    question:
      "Hãy xem xét một công cụ phát hiện các gói tin chứa mối đe dọa trong trường hợp chỉ có một số lượng nhỏ gói là mối đe dọa. Yêu cầu là công cụ cần phát hiện các gói đe dọa mà không bỏ sót gói nào. Đâu là độ đo quan trọng nhất để đánh giá công cụ?",
    extraHtml: "",
    options: [
      { key: "A", text: "Accuracy" },
      { key: "B", text: "F1" },
      { key: "C", text: "Recall" },
      { key: "D", text: "Precision" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là C (Recall).</b> Công thức <code>Recall = TP / (TP + FN)</code> đo xem trong tất cả các gói tin <i>thực sự nguy hiểm</i>, hệ thống đã tóm được bao nhiêu phần trăm. Yêu cầu <b>'không bỏ sót gói đe dọa nào'</b> chính là phải giảm tối đa số ca bỏ sót (<b>False Negative = FN → 0</b>), tương đương với việc tối ưu hóa <b>Recall</b> càng gần 100% càng tốt.<br>" +
      "• <b>Phân biệt với các độ đo khác:</b><br>" +
      "- <b>Precision (D):</b> Đo độ 'báo đúng' (tránh báo động giả — FP), quan trọng khi sợ làm phiền người dùng (như lọc spam email).<br>" +
      "- <b>Accuracy (A):</b> Vô dụng vì gói đe dọa rất ít (dữ liệu mất cân bằng).<br>" +
      "- <b>F1 (B):</b> Cân bằng Precision và Recall, nhưng khi đề nhấn mạnh ưu tiên hàng đầu là <i>không bỏ sót</i> thì <b>Recall</b> là số 1.",
    memoryTip: "Sợ BỎ SÓT (ung thư, gian lận, mã độc) → ưu tiên RECALL; sợ BÁO NHẦM (spam) → ưu tiên PRECISION.",
  },
  {
    id: "exam-90",
    source: "exam",
    label: "Câu 90",
    topicId: 1,
    isCalc: false,
    question: "Phương pháp nào dưới đây mà việc chuẩn hóa các thuộc tính dữ liệu đầu vào không ảnh hưởng đến kết quả dự đoán?",
    extraHtml: "",
    options: [
      { key: "A", text: "Mạng nơ-ron (Neural Networks)" },
      { key: "B", text: "Cây quyết định" },
      { key: "C", text: "Soft-margin SVM" },
      { key: "D", text: "k-NN" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là B (Cây quyết định).</b> Cây quyết định (và các mô hình dựa trên cây như Random Forest, XGBoost) phân chia dữ liệu bằng cách so sánh ngưỡng trên từng đặc trưng độc lập (ví dụ <code>Tuổi &gt; 30</code>). Khi bạn nhân hay cộng toàn bộ một cột theo phép biến đổi đơn điệu (chuẩn hóa Min-Max hoặc Z-score), <b>thứ tự lớn–nhỏ giữa các mẫu không hề thay đổi</b>, nên cây chỉ cần dịch ngưỡng tương ứng và cho ra kết quả dự đoán y hệt.<br>" +
      "• <b>Vì sao các phương pháp khác chịu ảnh hưởng mạnh:</b> k-NN (D) và SVM (C) tính khoảng cách/tích vô hướng trực tiếp trên tọa độ nên cực kỳ nhạy với thang đo; Mạng nơ-ron (A) tối ưu bằng Gradient Descent nên dữ liệu không chuẩn hóa sẽ làm hội tụ chậm hoặc mất ổn định.",
    memoryTip: "Họ nhà Cây (Decision Tree, Random Forest, XGBoost) chỉ so sánh lớn–bé nên miễn nhiễm với chuẩn hóa!",
  },
  {
    id: "exam-93",
    source: "exam",
    label: "Câu 93",
    topicId: 2,
    isCalc: false,
    question: "Điểm khác biệt chính giữa Stochastic Gradient Descent (SGD) và Mini-Batch Gradient Descent là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "SGD luôn hội tụ nhanh hơn" },
      { key: "B", text: "Mini-Batch Gradient Descent là một thuật toán hoàn toàn khác" },
      { key: "C", text: "SGD không dùng được trong mạng nơ-ron" },
      { key: "D", text: "SGD cập nhật tham số sau mỗi mẫu dữ liệu, Mini-Batch thì sau một nhóm mẫu" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D.</b> Cả hai đều cùng một nguyên lý Gradient Descent, chỉ khác nhau ở <b>số lượng mẫu dùng cho mỗi lần cập nhật trọng số (batch size)</b>:<br>" +
      "• <b>SGD thuần túy (Stochastic GD):</b> <code>batch_size = 1</code> — cứ xem xong <b>1 mẫu duy nhất</b> là cập nhật trọng số ngay (nhanh nhưng đường đi rất rung lắc).<br>" +
      "• <b>Mini-Batch GD:</b> <code>batch_size = B</code> (ví dụ 32, 64, 128) — xem một <b>nhóm nhỏ các mẫu</b>, tính trung bình gradient rồi mới cập nhật (vừa tận dụng tính toán song song trên GPU, vừa ổn định hơn SGD).<br>" +
      "• <b>Vì sao các đáp án khác sai:</b> Mini-Batch thực chất là phiên bản dung hòa giữa SGD và Batch GD (B sai); SGD dùng rất phổ biến trong mạng nơ-ron (C sai) và không phải lúc nào cũng hội tụ nhanh hơn Mini-Batch (A sai).",
    memoryTip: "Batch = cả tập; Mini-Batch = từng nhóm nhỏ (32/64 mẫu); SGD thuần = từng mẫu một (1 mẫu).",
  },
  {
    id: "exam-96",
    source: "exam",
    label: "Câu 96",
    topicId: 1,
    isCalc: false,
    question: "Quá khớp (Overfitting) có thể do",
    extraHtml: "",
    options: [
      { key: "A", text: "Lựa chọn mô hình không phù hợp" },
      { key: "B", text: "Độ phức tạp của bài toán học" },
      { key: "C", text: "Một lỗi nào đó trong quá trình huấn luyện" },
      { key: "D", text: "Nhiễu trong dữ liệu" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D (Nhiễu trong dữ liệu).</b> Một trong những nguyên nhân kinh điển nhất gây ra <b>Overfitting</b> là khi tập huấn luyện chứa nhiều <b>nhiễu (noise)</b> hoặc dữ liệu quá ít so với sức chứa của mô hình. Khi đó, mô hình không chỉ học quy luật thật mà còn <b>'học vẹt' luôn cả các dao động ngẫu nhiên và sai số nhiễu</b>, dẫn đến sai nặng khi áp dụng lên dữ liệu mới.<br>" +
      "• <b>Giải thích nhanh các phương án khác:</b> Các đáp án A, B, C đều diễn đạt rất mơ hồ (chọn mô hình quá đơn giản lại gây underfitting chứ không phải overfitting; bài toán phức tạp không tự đồng nghĩa với overfitting). Trong sách giáo khoa học máy chuẩn, <b>nhiễu trong dữ liệu</b> và mô hình quá phức tạp là hai thủ phạm kinh điển nhất của overfitting.",
    memoryTip: "Overfitting = học thuộc cả NHỮNG HẠT NHIỄU trong tập huấn luyện thay vì chỉ học quy luật chung.",
  },
  {
    id: "exam-100",
    source: "exam",
    label: "Câu 100",
    topicId: 5,
    isCalc: true,
    question:
      "Cho các tham số của mô hình SVM (support vector machine) đã huấn luyện và bảng dữ liệu dưới đây, dự đoán cho chỉ số <code>0</code> là gì?<br>Vector trọng số: <code>w = [2, -3]</code>, Độ lệch: <code>b = 1</code>",
    extraHtml:
      '<table><thead><tr><th>Chỉ số</th><th>X1</th><th>X2</th></tr></thead><tbody>' +
      "<tr><td><b>0</b></td><td>1</td><td>2</td></tr>" +
      "<tr><td>1</td><td>-1</td><td>-1</td></tr>" +
      "<tr><td>2</td><td>-1</td><td>2</td></tr>" +
      "<tr><td>3</td><td>4</td><td>5</td></tr>" +
      "</tbody></table>",
    options: [
      { key: "A", text: "không xác định được" },
      { key: "B", text: "không phân loại" },
      { key: "C", text: "+1" },
      { key: "D", text: "-1" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "<b>Đáp án đúng là D (<code>-1</code>).</b> Hàm quyết định của SVM tuyến tính là <code>y = sign(w · x + b)</code>:<br>" +
      "• <b>Bước 1 — Lấy tọa độ của dòng có chỉ số 0:</b> <code>x = [X1, X2] = [1, 2]</code>.<br>" +
      "• <b>Bước 2 — Tính giá trị biểu thức tuyến tính <code>w · x + b</code>:</b><br>" +
      "&nbsp;&nbsp;<code>f(x) = w<sub>1</sub>·X1 + w<sub>2</sub>·X2 + b = (2 × 1) + (-3 × 2) + 1 = 2 - 6 + 1 = -3</code>.<br>" +
      "• <b>Bước 3 — Xét dấu để kết luận nhãn:</b><br>" +
      "&nbsp;&nbsp;Vì <code>f(x) = -3 &lt; 0</code> nên nhãn dự đoán là <b><code>-1</code></b> (nếu lớn hơn 0 thì dự đoán <code>+1</code>).",
    memoryTip: "SVM dự đoán nhãn = tính w·x + b: dương ra +1, âm ra -1 (2×1 - 3×2 + 1 = -3 → -1).",
  },
];
