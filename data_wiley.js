window.WILEY_QUESTIONS = [
  // =========================================================================
  // CHỦ ĐỀ 1: TỔNG QUAN HỌC MÁY, TIỀN XỬ LÝ DỮ LIỆU & ĐÁNH GIÁ MÔ HÌNH (20 câu)
  // =========================================================================

  // --- Chương 1: Tổng quan Học máy ---
  {
    id: "wiley-1-1",
    source: "wiley",
    label: "Wiley 1.1",
    topicId: 1,
    isCalc: false,
    question:
      "Giả sử chương trình email của bạn quan sát cách bạn đánh dấu email là thư rác (spam) hay không phải thư rác, và dựa trên các quan sát đó nó học cách lọc thư rác tốt hơn. Nhiệm vụ <code>T</code> (<em>task</em>) trong trường hợp này là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Phân loại email là thư rác hay không phải thư rác" },
      { key: "B", text: "Quan sát bạn gắn nhãn email là thư rác hay không phải thư rác" },
      { key: "C", text: "Số lượng email được phân loại đúng là thư rác / không phải thư rác" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Theo định nghĩa kinh điển của Tom Mitchell về Học máy, có 3 thành phần <strong>(T, E, P)</strong>:<br>• <strong>T (Task – Nhiệm vụ):</strong> Việc máy cần làm → <em>phân loại email là spam hay không spam</em> (đáp án A).<br>• <strong>E (Experience – Kinh nghiệm):</strong> Dữ liệu máy quan sát được → <em>xem bạn gắn nhãn thư rác</em> (ý B).<br>• <strong>P (Performance – Độ đo hiệu suất):</strong> Thước đo xem máy làm tốt tới đâu → <em>tỷ lệ/số lượng email phân loại đúng</em> (ý C).<br>Ví như một nhân viên mới học việc: việc cần làm là lọc thư (T), nhìn bạn làm mẫu là kinh nghiệm (E), còn tỷ lệ lọc đúng là điểm chấm KPI (P).",
    memoryTip: "T là Task (việc phải làm), E là Experience (dữ liệu học), P là Performance (điểm chấm kết quả).",
  },
  {
    id: "wiley-1-2",
    source: "wiley",
    label: "Wiley 1.2",
    topicId: 1,
    isCalc: false,
    question:
      "Một cửa hàng đồ chơi muốn dự đoán số lượng búp bê Barbie sẽ bán được trong 3 tháng tới. Đây là loại bài toán nào?",
    extraHtml: "",
    options: [
      { key: "A", text: "Học không giám sát (<em>Unsupervised</em>)" },
      { key: "B", text: "Học có giám sát (<em>Supervised</em>)" },
      { key: "C", text: "Học tăng cường (<em>Reinforcement</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Cửa hàng đã có <strong>dữ liệu lịch sử bán hàng</strong> kèm con số thực tế đã bán trong các tháng trước (đó chính là \"đáp án mẫu\" / nhãn <code>y</code>). Máy học từ quá khứ để đoán ra một con số cụ thể (số búp bê bán được) → đây là <strong>Học có giám sát</strong> (cụ thể là bài toán <em>hồi quy – regression</em>).<br>Còn <em>Học không giám sát</em> chỉ gom nhóm khi không hề có đáp án, và <em>Học tăng cường</em> giống việc huấn luyện thú cưng bằng thưởng–phạt.",
    memoryTip: "Có dữ liệu lịch sử kèm kết quả mẫu để đoán tương lai → Học có giám sát (Supervised).",
  },
  {
    id: "wiley-1-3",
    source: "wiley",
    label: "Wiley 1.3",
    topicId: 1,
    isCalc: false,
    question:
      "Cần loại học máy nào để gom nhóm một tập búp bê chưa gắn nhãn thành các nhóm Barbie, Frozen và Khác?",
    extraHtml: "",
    options: [
      { key: "A", text: "Học không giám sát (<em>Unsupervised learning</em>)" },
      { key: "B", text: "Học có giám sát (<em>Supervised learning</em>)" },
      { key: "C", text: "Học tăng cường (<em>Reinforcement learning</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Từ khóa vàng nằm ngay trong đề: <strong>\"chưa gắn nhãn\"</strong> và <strong>\"gom nhóm\"</strong>. Giống như đổ một thùng đồ chơi lẫn lộn ra sàn rồi tự chia theo ngoại hình giống nhau mà không ai dán mác sẵn cho bạn — đó chính là bài toán <em>phân cụm (clustering)</em> thuộc <strong>Học không giám sát (Unsupervised learning)</strong>.",
    memoryTip: "Thấy chữ 'chưa gắn nhãn' + 'gom nhóm' → chốt ngay Học không giám sát (Unsupervised).",
  },
  {
    id: "wiley-1-4",
    source: "wiley",
    label: "Wiley 1.4",
    topicId: 1,
    isCalc: false,
    question:
      "Một phần mềm được thiết kế để đánh giá xem tài khoản khách hàng có bị xâm nhập (hack) hay không là ví dụ của:",
    extraHtml: "",
    options: [
      { key: "A", text: "Học không giám sát (<em>Unsupervised learning</em>)" },
      { key: "B", text: "Phân loại có giám sát (<em>Supervised classification</em>)" },
      { key: "C", text: "Hồi quy có giám sát (<em>Supervised regression</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Đầu ra của bài toán chỉ có <strong>2 nhãn rời rạc</strong>: <code>Bị hack (Có)</code> hoặc <code>An toàn (Không)</code>, và mô hình học từ lịch sử các tài khoản đã được xác định bị hack/an toàn trước đó.<br>• Có nhãn mẫu → <strong>Có giám sát (Supervised)</strong>.<br>• Đầu ra là nhãn Có/Không (không phải số đo liên tục như giá tiền hay nhiệt độ) → <strong>Phân loại (Classification)</strong>.",
    memoryTip: "Đầu ra là Có/Không hoặc các nhóm nhãn rõ ràng → Phân loại có giám sát (Supervised classification).",
  },
  {
    id: "wiley-1-5",
    source: "wiley",
    label: "Wiley 1.5",
    topicId: 1,
    isCalc: false,
    question:
      "Những ví dụ nào sau đây được xếp vào loại thuật toán học không giám sát (<em>unsupervised learning</em>)?",
    extraHtml:
      "<ul><li><strong>(i)</strong> Cho các email đã gắn nhãn spam / không spam, học một bộ lọc spam.</li><li><strong>(ii)</strong> Cho một tập các bài báo trên web, gom nhóm chúng vào các lĩnh vực tài chính, phim ảnh và chính trị.</li><li><strong>(iii)</strong> Cho một cơ sở dữ liệu khách hàng, tự động khám phá các phân khúc thị trường và gom nhóm khách hàng vào các phân khúc khác nhau.</li><li><strong>(iv)</strong> Cho một cơ sở dữ liệu bệnh nhân đã được chẩn đoán mắc tiểu đường hoặc không, học cách phân loại bệnh nhân mới.</li></ul>",
    options: [
      { key: "A", text: "Cả i và iv" },
      { key: "B", text: "Cả i và iii" },
      { key: "C", text: "Cả ii và iii" },
      { key: "D", text: "Cả iii và iv" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "Ta soi từng ý theo tiêu chí <em>có nhãn sẵn hay không</em>:<br>• <strong>(i)</strong> Email <em>đã gắn nhãn</em> spam/không spam → Học có giám sát (loại).<br>• <strong>(ii)</strong> Gom nhóm bài báo chưa gắn nhãn theo chủ đề giống nhau → <strong>Không giám sát</strong>.<br>• <strong>(iii)</strong> Tự động khám phá và gom nhóm phân khúc khách hàng → <strong>Không giám sát</strong>.<br>• <strong>(iv)</strong> Bệnh nhân <em>đã được chẩn đoán</em> (có nhãn Có/Không) → Học có giám sát (loại).<br>Vậy đáp án đúng là <strong>C (ii và iii)</strong>.",
    memoryTip: "Đã gắn nhãn / đã chẩn đoán = Có giám sát; Tự gom nhóm / tự khám phá phân khúc = Không giám sát.",
  },

  // --- Chương 2: Mô hình & Hàm chi phí (MSE) ---
  {
    id: "wiley-2-1",
    source: "wiley",
    label: "Wiley 2.1",
    topicId: 1,
    isCalc: false,
    question: "Học có giám sát (<em>supervised learning</em>) còn được gọi là:",
    extraHtml: "",
    options: [
      { key: "A", text: "Học có người hướng dẫn (<em>Learning with a teacher</em>)" },
      { key: "B", text: "Học qua trải nghiệm (<em>Learning by experience</em>)" },
      { key: "C", text: "Học bằng trực giác (<em>Learning by intuition</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Trong học có giám sát, mỗi ví dụ đầu vào <code>x</code> đều đi kèm một đáp án đúng <code>y</code>. Bộ nhãn <code>y</code> này đóng vai trò như một <strong>\"người thầy\" (teacher)</strong> luôn chấm bài và chỉ ra máy đoán sai bao nhiêu để máy sửa lại. Vì thế học có giám sát còn gọi là <strong>Learning with a teacher</strong>.",
    memoryTip: "Supervised = có 'giám sát viên' = Learning with a teacher (học có thầy chấm đáp án).",
  },
  {
    id: "wiley-2-2",
    source: "wiley",
    label: "Wiley 2.2",
    topicId: 1,
    isCalc: false,
    question: "Hàm chi phí (<em>cost function</em>) còn được biết đến với tên gọi nào?",
    extraHtml: "",
    options: [
      { key: "A", text: "Hàm bình phương sai số (<em>Squared error function</em>)" },
      { key: "B", text: "Sai số bình phương trung bình (<em>Mean squared error – MSE</em>)" },
      { key: "C", text: "Bộ ước lượng bình phương tối thiểu (<em>Least square estimator</em>)" },
      { key: "D", text: "Cả (A) và (B)" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "Trong hồi quy (Chương 2 sách Wiley), hàm chi phí <code>J(θ)</code> đo độ lệch giữa giá trị dự đoán và giá trị thật bằng trung bình bình phương sai số:<br><code>J(θ) = (1 / 2m) · Σ(h(x<sub>i</sub>) − y<sub>i</sub>)<sup>2</sup></code>.<br>Nó thường được gọi là <strong>Squared error function (A)</strong> hoặc <strong>Mean squared error – MSE (B)</strong>. Còn <em>Least square estimator (C)</em> là tên của <em>bộ ước lượng/công thức tìm tham số</em>, không phải tên gọi của hàm chi phí.",
    memoryTip: "Cost function trong hồi quy = Squared error function = MSE → chọn Cả (A) và (B).",
  },
  {
    id: "wiley-2-3",
    source: "wiley",
    label: "Wiley 2.3",
    topicId: 1,
    isCalc: false,
    question:
      "Khi chúng ta có hai hoặc nhiều biến đầu vào và một biến đầu ra, hàm chi phí được biểu diễn bằng:",
    extraHtml: "",
    options: [
      { key: "A", text: "Đường cong lồi (<em>Convex curve</em>)" },
      { key: "B", text: "Đường cong lõm (<em>Concave curve</em>)" },
      { key: "C", text: "Đồ thị đường đồng mức (<em>Contour plot</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "Khi chỉ có 1 tham số, ta vẽ hàm chi phí thành một đường cong chữ U (parabol) 2D. Nhưng khi có <strong>từ 2 tham số trở lên</strong>, đồ thị hàm chi phí là một mặt cong 3D (hình cái bát). Để vẽ nó lên mặt giấy phẳng 2D cho dễ nhìn, người ta chiếu từ trên xuống thành các vòng tròn đồng tâm giống bản đồ địa hình đồi núi — gọi là <strong>đồ thị đường đồng mức (Contour plot)</strong>, tâm vòng trong cùng chính là đáy thấp nhất (chi phí nhỏ nhất).",
    memoryTip: "Hàm chi phí nhiều biến chiếu xuống mặt phẳng 2D giống bản đồ địa hình → Contour plot.",
  },
  {
    id: "wiley-2-4",
    source: "wiley",
    label: "Wiley 2.4",
    topicId: 1,
    isCalc: false,
    question:
      "Các tham số trong hàm chi phí được tính toán (tối ưu) bằng phương pháp nào?",
    extraHtml: "",
    options: [
      { key: "A", text: "Phương pháp giảm dần theo gradient (<em>Gradient descent method</em>)" },
      { key: "B", text: "Phương pháp tăng dần theo gradient (<em>Gradient ascent method</em>)" },
      { key: "C", text: "Không có đáp án nào ở trên" },
      { key: "D", text: "Cả (A) và (B)" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Mục tiêu của ta là làm cho <strong>chi phí (sai số) càng nhỏ càng tốt</strong>, giống như đang đứng trên sườn núi mù sương và muốn đi <em>xuống</em> đáy thung lũng. Vì vậy ta đi ngược chiều dốc lên (ngược chiều gradient) — đó là <strong>Gradient Descent (giảm dần theo gradient)</strong>.<br>Ngược lại, <em>Gradient Ascent</em> là leo lên đỉnh (dùng để cực đại hóa một hàm như hàm hợp lý – likelihood).",
    memoryTip: "Chi phí phải GIẢM xuống đáy → Gradient DESCENT (đi xuống).",
  },
  {
    id: "wiley-2-5",
    source: "wiley",
    label: "Wiley 2.5",
    topicId: 1,
    isCalc: false,
    question:
      "Nếu đầu ra của một mô hình học có giám sát là giá trị phân loại / rời rạc (<em>categorical output</em>), thì đó là:",
    extraHtml: "",
    options: [
      { key: "A", text: "Hồi quy (<em>Regression</em>)" },
      { key: "B", text: "Bộ phân loại (<em>Classifier</em>)" },
      { key: "C", text: "Dự báo (<em>Prediction</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Trong học có giám sát có hai nhánh lớn:<br>• Đầu ra là <strong>con số liên tục</strong> (giá nhà 3.5 tỷ, nhiệt độ 28.4°C) → <em>Hồi quy (Regression)</em>.<br>• Đầu ra là <strong>nhãn rời rạc / danh mục</strong> (Chó/Mèo, Đậu/Rớt, Spam/Thường) → <strong>Bộ phân loại (Classifier)</strong>.",
    memoryTip: "Đầu ra là nhãn/danh mục (categorical) → Classifier; đầu ra là số liên tục → Regression.",
  },

  // --- Chương 5: Tiền xử lý dữ liệu, Nhiễu, Chuẩn hóa & PCA ---
  {
    id: "wiley-5-1",
    source: "wiley",
    label: "Wiley 5.1",
    topicId: 1,
    isCalc: true,
    question:
      "Nhân tố (thành phần chính) đầu tiên trong một nghiệm PCA có giá trị riêng (<em>eigenvalue</em>) bằng <code>3.87</code>. Tổng tất cả các giá trị riêng là <code>9</code>. Tỷ lệ phương sai được giải thích bởi nhân tố đầu tiên này là bao nhiêu?",
    extraHtml: "",
    options: [
      { key: "A", text: "43%" },
      { key: "B", text: "34.83%" },
      { key: "C", text: "38.70%" },
      { key: "D", text: "11.10%" },
    ],
    answer: "A",
    bookAnswerNote:
      "Sách Wiley in nhầm đáp án C (38.70% — có lẽ do chia nhầm 3.87 cho 10 thay vì chia cho 9). Tính toán đúng là 3.87 / 9 = 0.43 = 43%, nên đáp án chuẩn toán học là A.",
    explain:
      "Trong PCA, mỗi giá trị riêng (<code>eigenvalue</code>) cho biết \"miếng bánh\" phương sai mà thành phần chính đó giữ lại được. Muốn biết nó chiếm bao nhiêu phần trăm tổng chiếc bánh, ta chỉ cần lấy phần của nó chia cho tổng:<br><strong>Bước 1:</strong> Công thức: <code>Tỷ lệ phương sai = λ<sub>1</sub> / Tổng các λ × 100%</code>.<br><strong>Bước 2:</strong> Thay số: <code>3.87 / 9 = 0.43</code>.<br><strong>Bước 3:</strong> Đổi sang phần trăm: <code>0.43 × 100% = 43%</code> → chọn <strong>A</strong>.",
    memoryTip: "Tỷ lệ phương sai của PC thứ i = (Eigenvalue thứ i) / (Tổng tất cả Eigenvalue) × 100%.",
  },
  {
    id: "wiley-5-2",
    source: "wiley",
    label: "Wiley 5.2",
    topicId: 1,
    isCalc: true,
    question:
      "Khi chạy phân tích thành phần chính (PCA), thu được các giá trị riêng sau: <code>2.731, 2.218, 0.442, 0.341, 0.183, 0.085</code>. Cần giữ lại bao nhiêu nhân tố để bảo toàn ít nhất <code>45%</code> phương sai?",
    extraHtml: "",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "4" },
      { key: "D", text: "6" },
    ],
    answer: "A",
    bookAnswerNote:
      "Sách Wiley in đáp án B (2 nhân tố). Tuy nhiên về toán học, tổng 6 giá trị riêng bằng đúng 6.0 và riêng nhân tố đầu tiên đã chiếm 2.731 / 6 ≈ 45.52% (vượt mốc 45%), nên thực tế chỉ cần giữ 1 nhân tố (đáp án A).",
    explain:
      "Ta cộng dồn tỷ lệ phương sai từ nhân tố lớn nhất trở xuống cho tới khi đạt ≥ 45%:<br><strong>Bước 1:</strong> Tính tổng tất cả giá trị riêng:<br><code>2.731 + 2.218 + 0.442 + 0.341 + 0.183 + 0.085 = 6.000</code>.<br><strong>Bước 2:</strong> Thử giữ <strong>1 nhân tố</strong> đầu tiên:<br><code>2.731 / 6.000 = 0.4552 = 45.52%</code>.<br><strong>Bước 3:</strong> Vì <code>45.52% > 45%</code>, chỉ cần <strong>1 nhân tố</strong> đã đạt yêu cầu! (Nếu giữ 2 nhân tố thì đạt tới <code>(2.731 + 2.218) / 6 = 82.48%</code>).",
    memoryTip: "PCA luôn cộng dồn λ từ lớn đến nhỏ, chia cho tổng λ: hễ vượt ngưỡng % đề yêu cầu là dừng ngay!",
  },
  {
    id: "wiley-5-3",
    source: "wiley",
    label: "Wiley 5.3",
    topicId: 1,
    isCalc: false,
    question:
      "Kỹ thuật nào sau đây là một phương pháp thay thế cho phân tích thành phần chính (PCA)?",
    extraHtml: "",
    options: [
      { key: "A", text: "Phân tích nhân tố (<em>Factor analysis</em>)" },
      { key: "B", text: "Phân tích thành phần độc lập (<em>Independent component analysis – ICA</em>)" },
      { key: "C", text: "Phân tích ngữ nghĩa tiềm ẩn (<em>Latent semantic analysis – LSA</em>)" },
      { key: "D", text: "Tất cả các đáp án trên" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "Cả 3 kỹ thuật trên đều cùng \"họ hàng\" giảm chiều dữ liệu / trích xuất yếu tố ẩn và thường được dùng thay thế PCA tùy bài toán:<br>• <strong>Factor Analysis (A):</strong> Tìm các nhân tố ẩn giải thích tương quan giữa các biến (rất phổ biến trong khảo sát tâm lý, kinh tế).<br>• <strong>ICA (B):</strong> Tách các tín hiệu độc lập thống kê (ví dụ tách giọng nói nhiều người trong một phòng ồn).<br>• <strong>LSA (C):</strong> Giảm chiều cho dữ liệu văn bản để tìm chủ đề ẩn (dùng SVD trên ma trận từ–tài liệu).<br>Do đó chọn <strong>D (Tất cả các đáp án trên)</strong>.",
    memoryTip: "Bộ ba thay thế PCA giảm chiều: Factor Analysis (nhân tố), ICA (tín hiệu độc lập), LSA (văn bản).",
  },
  {
    id: "wiley-5-4",
    source: "wiley",
    label: "Wiley 5.4",
    topicId: 1,
    isCalc: false,
    question:
      "Đại lượng nào sau đây dùng để đo độ phân tán (<em>spread</em>) của dữ liệu?",
    extraHtml: "",
    options: [
      { key: "A", text: "Trung bình (<em>Mean</em>)" },
      { key: "B", text: "Phương sai (<em>Variance</em>)" },
      { key: "C", text: "Hiệp phương sai (<em>Covariance</em>)" },
      { key: "D", text: "Tất cả các đáp án trên" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Hãy phân biệt 3 khái niệm thống kê cơ bản này:<br>• <strong>Mean (Trung bình):</strong> Đo vị trí <em>trung tâm</em> của dữ liệu (không đo độ trải rộng).<br>• <strong>Variance (Phương sai):</strong> Đo <strong>độ phân tán (spread)</strong> — các điểm dữ liệu nằm tản mác xa hay tụ sát quanh giá trị trung bình.<br>• <strong>Covariance (Hiệp phương sai):</strong> Đo xem <em>hai biến khác nhau</em> có cùng tăng/giảm với nhau hay không.<br>Ví dụ: hai lớp đều có điểm trung bình là 7, nhưng lớp A toàn điểm 6–8 (phương sai nhỏ), còn lớp B người 2 điểm người 10 điểm (phương sai lớn).",
    memoryTip: "Trung tâm = Mean; Độ trải rộng (spread) = Variance / Std; Quan hệ 2 biến = Covariance.",
  },
  {
    id: "wiley-5-5",
    source: "wiley",
    label: "Wiley 5.5",
    topicId: 1,
    isCalc: false,
    question:
      "Phương pháp nào sau đây <strong>không phải</strong> là một phương pháp tiền xử lý dữ liệu?",
    extraHtml: "",
    options: [
      { key: "A", text: "Làm sạch dữ liệu (<em>Data cleaning</em>)" },
      { key: "B", text: "Tích hợp dữ liệu (<em>Data integration</em>)" },
      { key: "C", text: "Biến đổi dữ liệu (<em>Data transformation</em>)" },
      { key: "D", text: "Tất cả các đáp án trên" },
    ],
    answer: "D",
    bookAnswerNote:
      "Lỗi biên tập trong đề gốc của sách Wiley! Thực tế cả 3 phương án A (Data cleaning), B (Data integration) và C (Data transformation) đều LÀ các bước tiền xử lý dữ liệu chuẩn. Tác giả có thể đã viết nhầm D là 'All of the above' thay vì 'None of the above' (hoặc lỡ thêm chữ 'NOT' vào đề) và in đáp án D.",
    explain:
      "Trong quy trình tiền xử lý dữ liệu (<em>Data Preprocessing</em>), có 4 trụ cột kinh điển:<br>1. <strong>Làm sạch dữ liệu (Data cleaning):</strong> Điền giá trị thiếu, lọc nhiễu.<br>2. <strong>Tích hợp dữ liệu (Data integration):</strong> Gộp nhiều nguồn bảng dữ liệu lại thành một.<br>3. <strong>Biến đổi dữ liệu (Data transformation):</strong> Chuẩn hóa thang đo, mã hóa biến.<br>4. <strong>Giảm chiều dữ liệu (Data reduction):</strong> PCA, chọn đặc trưng.<br>Vì A, B, C đều chắc chắn LÀ tiền xử lý, câu này bị lỗi biên tập ở sách gốc (sách chốt đáp án D — khi đi thi thật hãy đọc kỹ xem đáp án D ghi 'Tất cả' hay 'Không có đáp án nào').",
    memoryTip: "4 bước tiền xử lý chuẩn: Cleaning (làm sạch) – Integration (tích hợp) – Transformation (biến đổi) – Reduction (giảm chiều).",
  },

  // --- Chương 7: Hồi quy tuyến tính, SSE & Ngoại lệ ---
  {
    id: "wiley-7-1",
    source: "wiley",
    label: "Wiley 7.1",
    topicId: 1,
    isCalc: false,
    question:
      "Loại biểu đồ nào phù hợp nhất để kiểm tra mối quan hệ tuyến tính giữa biến phụ thuộc liên tục <code>y</code> và biến độc lập liên tục <code>x</code>?",
    extraHtml: "",
    options: [
      { key: "A", text: "Biểu đồ phân tán (<em>Scatter plot</em>)" },
      { key: "B", text: "Biểu đồ cột (<em>Barchart</em>)" },
      { key: "C", text: "Biểu đồ tần suất (<em>Histograms</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<strong>Biểu đồ phân tán (Scatter plot)</strong> chấm từng cặp tọa độ <code>(x, y)</code> lên mặt phẳng. Chỉ cần liếc mắt nhìn đám mây điểm xem nó có xếp thành một vệt thẳng nghiêng lên/xuống hay không là biết ngay <code>x</code> và <code>y</code> có quan hệ tuyến tính hay không.<br>Còn <em>Barchart</em> dùng so sánh các nhóm rời rạc, <em>Histogram</em> chỉ xem phân phối của 1 biến đơn lẻ.",
    memoryTip: "Soi quan hệ giữa 2 biến số liên tục (x, y) → luôn dùng Scatter plot (biểu đồ chấm phân tán).",
  },
  {
    id: "wiley-7-2",
    source: "wiley",
    label: "Wiley 7.2",
    topicId: 1,
    isCalc: false,
    question:
      "Hệ số tương quan giữa tuổi và sức khỏe của một người được tính ra là <code>-1.09</code>. Dựa trên kết quả này, bạn sẽ nói gì với bác sĩ?",
    extraHtml: "",
    options: [
      { key: "A", text: "Tuổi là biến dự báo tốt cho sức khỏe và có tương quan dương." },
      { key: "B", text: "Tuổi là biến dự báo kém cho sức khỏe và có tương quan âm." },
      { key: "C", text: "Tuổi là biến dự báo tốt cho sức khỏe và có tương quan âm." },
      { key: "D", text: "Tuổi là biến dự báo kém cho sức khỏe và có tương quan dương." },
    ],
    answer: "C",
    bookAnswerNote:
      "Cảnh báo toán học quan trọng: Hệ số tương quan Pearson r luôn phải nằm trong đoạn [-1, +1]! Vì vậy r = -1.09 thực chất là GIÁ TRỊ KHÔNG HỢP LỆ (đã tính nhầm ở đâu đó — ngoài đời cần báo bác sĩ kiểm tra lại phép tính). Tuy nhiên 4 đáp án trong sách không có lựa chọn 'tính sai' và sách Wiley in đáp án C.",
    explain:
      "Về mặt kiến thức chuẩn, bạn PHẢI nhớ: <strong>Hệ số tương quan <code>r</code> chỉ nằm từ <code>-1</code> đến <code>+1</code></strong> (không bao giờ có chuyện <code>r = -1.09</code> hay <code>+1.2</code>).<br>• Nếu đề thi cho phương án <em>\"Giá trị không hợp lệ / tính toán sai\"</em> → chọn ngay phương án đó.<br>• Còn trong bộ 4 đáp án gốc của sách Wiley này (không có lựa chọn báo sai), tác giả ngầm hiểu dấu âm là tương quan âm và độ lớn gần 1 là mạnh nên sách chấm <strong>C</strong>.",
    memoryTip: "Luôn nhớ: -1 ≤ r ≤ +1! Ra r = -1.09 nghĩa là tính sai (nhưng nếu đề Wiley ép chọn 1 trong 4 câu này thì sách chọn C).",
  },
  {
    id: "wiley-7-3",
    source: "wiley",
    label: "Wiley 7.3",
    topicId: 1,
    isCalc: false,
    question:
      "Bạn cần ước lượng bao nhiêu hệ số (<em>coefficients</em>) cho một mô hình hồi quy tuyến tính đơn giản (một biến độc lập)?",
    extraHtml: "",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Phương trình đường thẳng hồi quy tuyến tính đơn giản có dạng:<br><code>y = β<sub>0</sub> + β<sub>1</sub>·x</code> (hay <code>y = ax + b</code> hồi phổ thông).<br>Để vẽ được một đường thẳng duy nhất, ta cần ước lượng đúng <strong>2 hệ số</strong>:<br>1. <code>β<sub>0</sub></code> (hệ số chặn / intercept — điểm cắt trục tung).<br>2. <code>β<sub>1</sub></code> (hệ số góc / slope — độ dốc của đường thẳng).",
    memoryTip: "Hồi quy 1 biến: y = β₀ + β₁x → luôn cần 2 hệ số (1 chặn + 1 dốc). Tổng quát p biến thì cần p + 1 hệ số.",
  },
  {
    id: "wiley-7-4",
    source: "wiley",
    label: "Wiley 7.4",
    topicId: 1,
    isCalc: true,
    question:
      "Đồ thị đường hồi quy dự đoán <code>Y</code> từ <code>X</code> tại <code>x = 1, 2, 3, 4, 5</code> có các phần dư (<em>residuals</em>) lần lượt là <code>-0.2</code>, <code>0.4</code>, <code>-0.8</code>, <code>1.3</code>, <code>-0.7</code>. Tính tổng bình phương sai số (<strong>SSE</strong> — <em>Sum of Squared Errors</em>).",
    extraHtml: "",
    options: [
      { key: "A", text: "3.02" },
      { key: "B", text: "0.75" },
      { key: "C", text: "1.01" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<strong>SSE (Sum of Squared Errors)</strong> đúng như tên gọi: lấy từng phần dư <code>e<sub>i</sub></code> bình phương lên (để dấu âm thành dương), rồi cộng tất cả lại!<br><strong>Bước 1:</strong> Bình phương từng phần dư:<br>• <code>(-0.2)<sup>2</sup> = 0.04</code><br>• <code>(0.4)<sup>2</sup> = 0.16</code><br>• <code>(-0.8)<sup>2</sup> = 0.64</code><br>• <code>(1.3)<sup>2</sup> = 1.69</code><br>• <code>(-0.7)<sup>2</sup> = 0.49</code><br><strong>Bước 2:</strong> Cộng dồn: <code>0.04 + 0.16 + 0.64 + 1.69 + 0.49 = 3.02</code> → chọn <strong>A</strong>.",
    memoryTip: "SSE = bình phương từng phần dư rồi cộng tổng (không chia cho n; chia n mới thành MSE).",
  },
  {
    id: "wiley-7-5",
    source: "wiley",
    label: "Wiley 7.5",
    topicId: 1,
    isCalc: false,
    question:
      "Trên biểu đồ phân tán dữ liệu kèm đường hồi quy nét đứt, có 4 điểm in đậm: <code>a</code> gần <code>(-3, -2)</code> sát đường hồi quy, <code>b</code> gần <code>(0, 3)</code> trong cụm trung tâm, <code>c</code> gần <code>(5, 6)</code> sát đường hồi quy, và <code>d</code> tại <code>(8, 0)</code> nằm tách biệt rất xa đường hồi quy (ngoại lệ có đòn bẩy cao). Loại bỏ điểm nào sẽ ảnh hưởng lớn nhất đến đường hồi quy?",
    extraHtml: "",
    options: [
      { key: "A", text: "a" },
      { key: "B", text: "b" },
      { key: "C", text: "c" },
      { key: "D", text: "d" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "Hãy tưởng tượng đường hồi quy như một chiếc bập bênh cân bằng giữa các điểm dữ liệu. Hồi quy tuyến tính tối thiểu hóa <em>bình phương khoảng cách</em> (SSE), nên một điểm vừa nằm <strong>rất xa đầu mút trục X</strong> (đòn bẩy cao – <em>high leverage</em>) vừa <strong>lệch hẳn khỏi xu hướng chung</strong> như điểm <code>d(8, 0)</code> sẽ kéo lệch độ dốc đường thẳng cực mạnh.<br>Vì vậy bỏ điểm <strong>d</strong> sẽ khiến đường hồi quy bật lại và thay đổi nhiều nhất!",
    memoryTip: "Điểm ngoại lệ nằm xa rìa trục X và lệch xa đường thẳng có 'đòn bẩy' kéo mạnh nhất → bỏ nó đường hồi quy đổi nhiều nhất.",
  },

  // =========================================================================
  // CHỦ ĐỀ 2: MẠNG NƠ-RON (ANN / MLP), TỐI ƯU HÓA & HUẤN LUYỆN (6 câu)
  // =========================================================================

  // --- Chương 6: Mạng nơ-ron nhân tạo (ANN) ---
  {
    id: "wiley-6-1",
    source: "wiley",
    label: "Wiley 6.1",
    topicId: 2,
    isCalc: false,
    question: "Học không giám sát (<em>unsupervised learning</em>) là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Các đặc trưng của một nhóm không được nêu rõ ràng" },
      { key: "B", text: "Số lượng nhóm có thể chưa biết trước" },
      { key: "C", text: "Cả (A) và (B)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "C",
    bookAnswerNote:
      "Sách Wiley in đáp án D ('Không có đáp án nào ở trên'), nhưng theo định nghĩa chuẩn về học không giám sát thì cả hai đặc điểm A (không có mô tả/nhãn định nghĩa trước cho từng nhóm) và B (số nhóm có thể chưa biết sẵn) đều đúng → đáp án đúng khái niệm là C.",
    explain:
      "Trong học không giám sát (ví dụ mạng tự tổ chức hay phân cụm), ta chỉ đưa dữ liệu thô vào máy mà <strong>không hề có nhãn mẫu</strong>:<br>• Ta không chỉ rõ trước \"nhóm A phải có đặc điểm gì\" (ý A đúng).<br>• Nhiều khi ta thậm chí còn chưa biết dữ liệu thực tế có bao nhiêu nhóm tự nhiên (ý B đúng).<br>Máy phải tự quan sát độ giống nhau giữa các điểm để tự gom cụm → đáp án chuẩn là <strong>C (Cả A và B)</strong>.",
    memoryTip: "Không giám sát = không biết trước nhãn nhóm (A) và có thể chưa biết có mấy nhóm (B) → Cả A và B.",
  },
  {
    id: "wiley-6-4",
    source: "wiley",
    label: "Wiley 6.4",
    topicId: 2,
    isCalc: false,
    question: "Quá trình học (<em>learning</em>) trong mạng nơ-ron là một:",
    extraHtml: "",
    options: [
      { key: "A", text: "Quá trình chậm (<em>Slow process</em>)" },
      { key: "B", text: "Quá trình nhanh (<em>Fast process</em>)" },
      { key: "C", text: "Quá trình trung bình (<em>Moderate process</em>)" },
      { key: "D", text: "Có thể nhanh hoặc chậm" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Mạng nơ-ron không \"hiểu ngay lập tức\" sau 1 lần xem dữ liệu. Nó phải đi qua <strong>hàng trăm, hàng nghìn vòng lặp (epochs)</strong>, mỗi vòng chỉ nhích trọng số đi một chút xíu theo gradient để giảm dần sai số mà không bị vọt lố. Vì vậy trong lý thuyết ANN cổ điển (sách Wiley Chương 6), quá trình huấn luyện/học của mạng nơ-ron được đặc trưng là một <strong>quá trình chậm (Slow process)</strong> (nhưng một khi đã học xong thì lúc dự đoán lại rất nhanh!).",
    memoryTip: "Mạng nơ-ron: huấn luyện (learning) thì CHẬM (lặp chỉnh trọng số từng chút), còn lúc suy luận (predict) thì NHANH.",
  },
  {
    id: "wiley-6-5",
    source: "wiley",
    label: "Wiley 6.5",
    topicId: 2,
    isCalc: false,
    question:
      "Sự thay đổi của vector trọng số (<em>weight vector</em>) phụ thuộc vào tham số nào?",
    extraHtml: "",
    options: [
      { key: "A", text: "Hệ số học (<em>Learning constant / rate</em>)" },
      { key: "B", text: "Vector đầu vào (<em>Input vector</em>)" },
      { key: "C", text: "Tín hiệu học (<em>Learning signal</em>)" },
      { key: "D", text: "Tất cả các đáp án trên" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "Công thức tổng quát cập nhật trọng số trong mạng nơ-ron (Chương 6 sách Wiley) là:<br><code>Δw = c · r · x</code><br>Trong đó:<br>• <code>c</code>: Hệ số học / tốc độ học (A) — bước chỉnh to hay nhỏ.<br>• <code>r</code>: Tín hiệu học (C) — mức độ sai lệch báo về cho nơ-ron.<br>• <code>x</code>: Vector đầu vào (B) — tín hiệu đi vào nhánh trọng số đó.<br>Thiếu bất kỳ thành phần nào trong 3 yếu tố này đều không tính được <code>Δw</code> → chọn <strong>D</strong>.",
    memoryTip: "Nhớ công thức Δw = c · r · x (hệ số học × tín hiệu học × đầu vào) → phụ thuộc cả 3!",
  },
  {
    id: "wiley-6-6",
    source: "wiley",
    label: "Wiley 6.6",
    topicId: 2,
    isCalc: false,
    question:
      "Những phát biểu nào sau đây là ưu điểm của mạng nơ-ron so với máy tính truyền thống?",
    extraHtml:
      "<ul><li><strong>(i)</strong> Mạng nơ-ron có khả năng học từ ví dụ (<em>learn by example</em>).</li><li><strong>(ii)</strong> Mạng nơ-ron có khả năng chịu lỗi tốt hơn (<em>more fault tolerant</em>).</li><li><strong>(iii)</strong> Mạng nơ-ron phù hợp hơn cho hoạt động thời gian thực nhờ tốc độ tính toán song song cao.</li></ul>",
    options: [
      { key: "A", text: "(i) và (ii)" },
      { key: "B", text: "(i) và (iii)" },
      { key: "C", text: "Cả ba phát biểu đều đúng" },
      { key: "D", text: "Không có phát biểu nào đúng" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "Cả 3 điểm đều là thế mạnh kinh điển của mạng nơ-ron nhân tạo so với lập trình cứng <code>if-else</code> truyền thống:<br>• <strong>(i) Học từ ví dụ:</strong> Không cần viết từng luật chi tiết, chỉ cần đưa nhiều ví dụ cho mạng tự rút ra quy luật.<br>• <strong>(ii) Chịu lỗi tốt:</strong> Kiến thức được lưu phân tán trên rất nhiều trọng số; nếu dữ liệu hơi nhiễu hay hỏng vài nơ-ron, mạng chỉ giảm độ chính xác nhẹ chứ không \"sập\" hẳn như code truyền thống.<br>• <strong>(iii) Tính song song nhanh:</strong> Các nơ-ron trong cùng lớp tính toán đồng thời được (đặc biệt trên phần cứng song song/GPU), rất hợp cho dự đoán thời gian thực.",
    memoryTip: "3 siêu năng lực của ANN: Học từ ví dụ + Chịu lỗi tốt (phân tán) + Tính song song thời gian thực → cả 3 đều đúng.",
  },

  // --- Chương 14: Tối ưu hóa dựa trên đạo hàm / Gradient ---
  {
    id: "wiley-14-2",
    source: "wiley",
    label: "Wiley 14.2",
    topicId: 2,
    isCalc: false,
    question: "Phát biểu nào sau đây là <strong>KHÔNG ĐÚNG</strong>?",
    extraHtml: "",
    options: [
      { key: "A", text: "Nếu đạo hàm cấp hai tại x<sub>i</sub> âm, thì x<sub>i</sub> là điểm cực đại (giả sử f'(x<sub>i</sub>) = 0)." },
      { key: "B", text: "Nếu đạo hàm cấp một tại x<sub>i</sub> bằng 0, thì x<sub>i</sub> là một điểm tối ưu (cực trị)." },
      { key: "C", text: "Nếu x<sub>i</sub> là một điểm cực tiểu, thì đạo hàm cấp hai tại x<sub>i</sub> dương." },
      { key: "D", text: "Giá trị của hàm số tại điểm cực trị có thể dương hoặc âm." },
    ],
    answer: "B",
    bookAnswerNote:
      "Sách Wiley in đáp án C (vì hàm như f(x) = x⁴ có cực tiểu tại x = 0 nhưng f''(0) = 0 chứ không dương hẳn). Tuy nhiên về toán học giải tích, phát biểu B chắc chắn SAI kinh điển: f'(xᵢ) = 0 chỉ là điều kiện cần — đó hoàn toàn có thể là điểm uốn / điểm yên ngựa chứ không phải cực trị (ví dụ f(x) = x³ tại x = 0 có f'(0) = 0 nhưng hàm vẫn tăng mãi).",
    explain:
      "Hãy kiểm tra từng câu bằng ví dụ đơn giản:<br>• <strong>(A) Đúng</strong> (khi đã có điểm dừng <code>f'(x<sub>i</sub>) = 0</code>): <code>f''(x<sub>i</sub>) < 0</code> nghĩa là đồ thị úp xuống hình vòm → cực đại.<br>• <strong>(B) SAI!</strong> Xét hàm <code>f(x) = x<sup>3</sup></code> tại <code>x = 0</code>: đạo hàm <code>f'(0) = 3·0<sup>2</sup> = 0</code>, nhưng bên trái âm, bên phải dương — nó chỉ là một \"bậc nghỉ\" (<strong>điểm uốn / yên ngựa</strong>), hoàn toàn KHÔNG phải đỉnh hay đáy (cực trị)!<br>• <strong>(C)</strong> Có ngoại lệ nhỏ khi <code>f'' = 0</code> (như <code>x<sup>4</sup></code>), nên sách Wiley chọn C, nhưng B là cái bẫy sai rõ nhất trong học tối ưu và Gradient Descent (mắc kẹt ở saddle point).<br>• <strong>(D) Đúng:</strong> Đáy thung lũng có thể nằm trên hay dưới mực nước biển (ví dụ <code>f(x) = x<sup>2</sup> − 6</code> có cực tiểu bằng <code>-6</code>).",
    memoryTip: "f'(x) = 0 CHƯA chắc là cực trị — coi chừng điểm uốn (x³) hoặc điểm yên ngựa (saddle point)!",
  },
  {
    id: "wiley-14-3",
    source: "wiley",
    label: "Wiley 14.3",
    topicId: 2,
    isCalc: true,
    question:
      "Hàm số <code>f(x) = x<sup>2</sup> − 2x − 6</code> đạt giá trị nhỏ nhất tại <code>x</code> bằng bao nhiêu?",
    extraHtml: "",
    options: [
      { key: "A", text: "0" },
      { key: "B", text: "1" },
      { key: "C", text: "5" },
      { key: "D", text: "3" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Đây là một parabol ngửa lên (hệ số <code>a = 1 > 0</code>), nên đáy thấp nhất nằm đúng chỗ độ dốc (đạo hàm) bằng 0:<br><strong>Bước 1:</strong> Tính đạo hàm bậc nhất: <code>f'(x) = 2x − 2</code>.<br><strong>Bước 2:</strong> Cho <code>f'(x) = 0</code> ⇒ <code>2x − 2 = 0</code> ⇒ <code>x = 1</code>.<br><strong>Bước 3:</strong> Kiểm tra đạo hàm bậc hai: <code>f''(x) = 2 > 0</code> → chắc chắn là điểm cực tiểu!<br><em>Cách nhẩm nhanh:</em> <code>f(x) = (x − 1)<sup>2</sup> − 7 ≥ −7</code>, đạt nhỏ nhất khi <code>x − 1 = 0 ⇒ x = 1</code>.",
    memoryTip: "Tìm cực tiểu bậc 2: lấy đạo hàm cho bằng 0 (hoặc dùng công thức đỉnh parabol x = -b / 2a = 2 / 2 = 1).",
  },

  // =========================================================================
  // CHỦ ĐỀ 3: THUẬT TOÁN k-NN (k-LÁNG GIỀNG GẦN NHẤT) (4 câu)
  // =========================================================================

  // --- Chương 11: k-NN ---
  {
    id: "wiley-11-2",
    source: "wiley",
    label: "Wiley 11.2",
    topicId: 3,
    isCalc: false,
    question:
      "Độ đo khoảng cách nào sau đây <strong>không thể</strong> sử dụng trong k-NN?",
    extraHtml: "",
    options: [
      { key: "A", text: "Manhattan" },
      { key: "B", text: "Minkowski" },
      { key: "C", text: "Jaccard" },
      { key: "D", text: "Tất cả các đáp án trên" },
    ],
    answer: "D",
    bookAnswerNote:
      "Lỗi biên tập rõ ràng của sách Wiley! Thực tế CẢ BA độ đo Manhattan, Minkowski và Jaccard đều DÙNG ĐƯỢC hoàn toàn bình thường trong k-NN (tác giả đã in nhầm D là 'All of the above' thay vì 'None of the above' — 'Không có đáp án nào ở trên'). Sách in đáp án D.",
    explain:
      "Trong thuật toán k-NN, ta chỉ cần một thước đo khoảng cách phù hợp với loại dữ liệu:<br>• <strong>Manhattan (L1):</strong> Đi theo ô bàn cờ <code>|x<sub>1</sub> − x<sub>2</sub>| + |y<sub>1</sub> − y<sub>2</sub>|</code> — dùng tốt cho dữ liệu số.<br>• <strong>Minkowski:</strong> Công thức tổng quát chứa cả Manhattan (<code>p = 1</code>) và Euclid (<code>p = 2</code>) — mặc định trong Scikit-learn!<br>• <strong>Jaccard:</strong> Đo độ khác biệt giữa hai tập hợp / dữ liệu nhị phân (ví dụ giỏ hàng mua sắm) — dùng rất tốt trong k-NN!<br>Vì cả A, B, C đều <strong>dùng được</strong>, không có cái nào là \"không thể dùng\" (đáp án D trong sách gốc bị lỗi đánh máy từ 'None of the above' thành 'All of the above').",
    memoryTip: "k-NN cực kỳ linh hoạt: Euclid, Manhattan, Minkowski, Cosine hay Jaccard đều DÙNG ĐƯỢC hết!",
  },
  {
    id: "wiley-11-3",
    source: "wiley",
    label: "Wiley 11.3",
    topicId: 3,
    isCalc: false,
    question: "Phát biểu nào sau đây đúng về thuật toán <strong>k-NN</strong>?",
    extraHtml: "",
    options: [
      { key: "A", text: "Có thể dùng cho bài toán phân loại (<em>classification</em>)" },
      { key: "B", text: "Có thể dùng cho bài toán hồi quy (<em>regression</em>)" },
      { key: "C", text: "Cả (A) và (B)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "k-NN giống câu tục ngữ <em>\"Gần mực thì đen, gần đèn thì sáng\"</em> — tìm <code>k</code> hàng xóm gần nhất rồi nhìn vào họ để đoán, nên làm được <strong>cả 2 việc</strong>:<br>• <strong>Phân loại (Classification):</strong> Cho <code>k</code> hàng xóm <em>bỏ phiếu đa số</em> (nhãn nào đông hơn thì chọn nhãn đó).<br>• <strong>Hồi quy (Regression):</strong> Lấy <em>giá trị trung bình</em> của <code>k</code> hàng xóm (ví dụ đoán giá nhà bằng trung bình giá 3 căn giống nhất sát bên).",
    memoryTip: "k-NN đa năng: Phân loại = bỏ phiếu đa số; Hồi quy = lấy trung bình k láng giềng → Cả A và B.",
  },
  {
    id: "wiley-11-4",
    source: "wiley",
    label: "Wiley 11.4",
    topicId: 3,
    isCalc: true,
    question:
      "Khoảng cách Euclid giữa hai điểm dữ liệu <code>A(1, 3)</code> và <code>B(2, 3)</code> là bao nhiêu?",
    extraHtml: "",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "4" },
      { key: "D", text: "8" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Khoảng cách Euclid chính là đường chim bay (định lý Pytago):<br><strong>Bước 1:</strong> Công thức: <code>d(A, B) = √((x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup>)</code>.<br><strong>Bước 2:</strong> Thay <code>A(1, 3)</code> và <code>B(2, 3)</code>:<br><code>d = √((2 − 1)<sup>2</sup> + (3 − 3)<sup>2</sup>) = √(1<sup>2</sup> + 0<sup>2</sup>) = √1 = 1</code>.<br>Nhẩm nhanh: hai điểm có cùng tung độ <code>y = 3</code>, chỉ lệch nhau trên trục ngang từ 1 sang 2 nên cách đúng <strong>1</strong> đơn vị!",
    memoryTip: "Euclid = căn bậc hai của tổng bình phương hiệu tọa độ (định lý Pytago).",
  },
  {
    id: "wiley-11-5",
    source: "wiley",
    label: "Wiley 11.5",
    topicId: 3,
    isCalc: true,
    question:
      "Cho tập điểm dữ liệu 2 chiều ở bảng dưới đây. Hãy dự đoán nhãn lớp cho điểm dữ liệu mới <code>(x = 1, y = 1)</code> bằng thuật toán <strong>k-NN</strong> với khoảng cách Euclid và <code>k = 3</code>:",
    extraHtml:
      "<table><thead><tr><th>Nhãn lớp</th><th>Các điểm tọa độ (x, y)</th></tr></thead><tbody><tr><td><strong>Lớp +</strong></td><td><code>(0, 1)</code>, <code>(1, 0)</code>, <code>(1, 2)</code>, <code>(2, 3)</code></td></tr><tr><td><strong>Lớp ○</strong></td><td><code>(-1, 1)</code>, <code>(0, 2)</code>, <code>(1, -1)</code>, <code>(2, 2)</code></td></tr></tbody></table>",
    options: [
      { key: "A", text: "Lớp +" },
      { key: "B", text: "Lớp ○" },
      { key: "C", text: "Cần thêm dữ liệu để tính toán" },
      { key: "D", text: "Tất cả các đáp án trên" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Ta tính khoảng cách Euclid <code>d = √((x − 1)<sup>2</sup> + (y − 1)<sup>2</sup>)</code> từ điểm cần đoán <code>(1, 1)</code> đến từng điểm:<br><strong>Nhóm lớp +:</strong><br>• <code>(0, 1)</code> → <code>√((-1)<sup>2</sup> + 0<sup>2</sup>) = <strong>1</strong></code><br>• <code>(1, 0)</code> → <code>√(0<sup>2</sup> + (-1)<sup>2</sup>) = <strong>1</strong></code><br>• <code>(1, 2)</code> → <code>√(0<sup>2</sup> + 1<sup>2</sup>) = <strong>1</strong></code><br>• <code>(2, 3)</code> → <code>√(1<sup>2</sup> + 2<sup>2</sup>) = √5 ≈ 2.24</code><br><strong>Nhóm lớp ○:</strong><br>• <code>(0, 2)</code> → <code>√((-1)<sup>2</sup> + 1<sup>2</sup>) = √2 ≈ 1.41</code><br>• <code>(2, 2)</code> → <code>√(1<sup>2</sup> + 1<sup>2</sup>) = √2 ≈ 1.41</code><br>• <code>(-1, 1)</code> → <code>2</code>; <code>(1, -1)</code> → <code>2</code>.<br><strong>Kết luận:</strong> Với <code>k = 3</code>, 3 láng giềng gần nhất đều cách đúng <code>1</code> đơn vị là <code>(0, 1), (1, 0), (1, 2)</code> — cả 3/3 đều thuộc <strong>Lớp +</strong> → chọn <strong>A</strong>!",
    memoryTip: "Mẹo k-NN tính nhanh: 3 điểm lệch đúng 1 ô ngang/dọc luôn gần hơn (d = 1) so với điểm nằm chéo 1 ô (d = √2 ≈ 1.41).",
  },

  // =========================================================================
  // CHỦ ĐỀ 5: SVM (SUPPORT VECTOR MACHINE) & HỒI QUY LOGISTIC (13 câu)
  // =========================================================================

  // --- Chương 8: Hồi quy Logistic ---
  {
    id: "wiley-8-1",
    source: "wiley",
    label: "Wiley 8.1",
    topicId: 5,
    isCalc: false,
    question:
      "Chúng ta sử dụng phương pháp nào sau đây để khớp dữ liệu tốt nhất trong hồi quy logistic?",
    extraHtml: "",
    options: [
      { key: "A", text: "Bình phương sai số tối thiểu (<em>Least square error</em>)" },
      { key: "B", text: "Ước lượng hợp lý cực đại (<em>Maximum likelihood</em>)" },
      { key: "C", text: "Khoảng cách Jaccard (<em>Jaccard distance</em>)" },
      { key: "D", text: "Cả (A) và (B)" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Trong hồi quy tuyến tính, ta dùng <em>Bình phương sai số tối thiểu (Least squares / MSE)</em>. Nhưng trong <strong>hồi quy logistic</strong>, đầu ra là xác suất nằm trong <code>(0, 1)</code> qua hàm cong Sigmoid (nếu dùng MSE sẽ tạo ra hàm mất mát không lồi, nhiều hố cực tiểu cục bộ).<br>Thay vào đó, ta dùng <strong>Ước lượng hợp lý cực đại (Maximum Likelihood Estimation – MLE)</strong>: tìm tham số sao cho xác suất mô hình dự đoán khớp với các nhãn thực tế là <em>cao nhất có thể</em> (tương đương tối thiểu hóa Log Loss / Binary Cross-Entropy).",
    memoryTip: "Hồi quy tuyến tính dùng Least Squares (MSE); Hồi quy Logistic dùng Maximum Likelihood (MLE / Log-Loss).",
  },
  {
    id: "wiley-8-2",
    source: "wiley",
    label: "Wiley 8.2",
    topicId: 5,
    isCalc: false,
    question:
      "Phát biểu nào sau đây đúng về hàm logistic đối với mọi giá trị <code>x</code>, biết <code>Logistic(x)</code> là hàm logistic, <code>Logit(x)</code> là hàm logit, và <code>Logit_inv(x)</code> là hàm ngược logit?",
    extraHtml:
      "<table><thead><tr><th>Hàm</th><th>Ý nghĩa ánh xạ</th></tr></thead><tbody><tr><td><code>Logit(p) = ln(p / (1 − p))</code></td><td>Đổi xác suất <code>p ∈ (0, 1)</code> → số thực <code>(-∞, +∞)</code></td></tr><tr><td><code>Logistic(x) = 1 / (1 + e<sup>−x</sup>)</code></td><td>Đổi số thực <code>x ∈ (-∞, +∞)</code> → xác suất <code>p ∈ (0, 1)</code></td></tr></tbody></table>",
    options: [
      { key: "A", text: "<code>Logistic(x) = Logit(x)</code>" },
      { key: "B", text: "<code>Logistic(x) = Logit_inv(x)</code>" },
      { key: "C", text: "<code>Logit_inv(x) = Logit(x)</code>" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "B",
    bookAnswerNote:
      "Sách Wiley in nhầm đáp án A (Logistic(x) = Logit(x)). Về mặt toán học, hàm Logistic (Sigmoid) chính là hàm NGƯỢC của hàm Logit: nếu y = Logit(p) thì p = Logistic(y) = Logit_inv(y). Đáp án đúng là B.",
    explain:
      "Hai hàm này giống như hai phép đổi tiền qua lại:<br>• <strong>Logit</strong> nhận vào xác suất <code>p</code> (0 đến 1) và biến nó thành log-odds <code>x</code> (từ −∞ đến +∞).<br>• <strong>Logistic (Sigmoid)</strong> làm đúng chiều ngược lại: nhận vào số thực <code>x</code> và ép nó về lại xác suất <code>p</code> nằm trong (0, 1).<br>Vì đi ngược chiều nhau nên <strong><code>Logistic(x) = Logit_inv(x)</code></strong> (hàm ngược của logit) → chọn <strong>B</strong>.",
    memoryTip: "Logit biến xác suất → số thực; Logistic (Sigmoid) biến số thực → xác suất → hai hàm là NGƯỢC của nhau!",
  },
  {
    id: "wiley-8-3",
    source: "wiley",
    label: "Wiley 8.3",
    topicId: 5,
    isCalc: false,
    question:
      "Giả sử bạn áp dụng hồi quy logistic lên tập dữ liệu và thu được độ chính xác huấn luyện là <code>X</code> và độ chính xác kiểm tra là <code>Y</code>. Bây giờ bạn thêm vài đặc trưng mới vào cùng tập dữ liệu đó. Chọn phương án chính xác nhất:",
    extraHtml: "",
    options: [
      { key: "A", text: "Độ chính xác huấn luyện tăng lên" },
      { key: "B", text: "Độ chính xác huấn luyện tăng lên hoặc giữ nguyên" },
      { key: "C", text: "Độ chính xác kiểm tra giảm đi" },
      { key: "D", text: "Độ chính xác kiểm tra tăng lên hoặc giữ nguyên" },
    ],
    answer: "B",
    bookAnswerNote:
      "Sách Wiley ghi cả A và B trong mục đáp án. Tuy nhiên phương án chính xác nhất về mặt lý thuyết là B ('tăng lên hoặc giữ nguyên'), bởi nếu các đặc trưng mới không giúp ích gì, mô hình tối ưu chỉ cần gán trọng số của chúng bằng 0 và giữ nguyên độ chính xác cũ chứ không bắt buộc phải tăng hẳn.",
    explain:
      "Khi cho mô hình thêm đặc trưng mới (tăng độ linh hoạt):<br>• <strong>Trên tập huấn luyện (Train):</strong> Tệ nhất là đặc trưng mới vô dụng thì mô hình cho hệ số của nó bằng <code>0</code> để quay về mô hình cũ (độ chính xác <em>giữ nguyên</em>); còn nếu đặc trưng mới hữu ích thì mô hình khớp tập train tốt hơn (độ chính xác <em>tăng lên</em>). Tức là <strong>tăng hoặc giữ nguyên (B)</strong>.<br>• <strong>Trên tập kiểm tra (Test):</strong> Không thể khẳng định chắc chắn! Đặc trưng tốt thì test tăng, còn đặc trưng nhiễu gây overfitting thì test giảm.",
    memoryTip: "Thêm đặc trưng → điểm Train chỉ có TĂNG hoặc GIỮ NGUYÊN (không giảm), còn điểm Test thì hên xui tùy có overfit hay không.",
  },
  {
    id: "wiley-8-4",
    source: "wiley",
    label: "Wiley 8.4",
    topicId: 5,
    isCalc: false,
    question:
      "Cho đồ thị hai mô hình logistic ứng với phần tuyến tính <code>β<sub>0</sub> + β<sub>1</sub>X</code>: <strong>đường nét liền</strong> tăng dần từ <code>0</code> lên <code>1</code> khi <code>X</code> tăng, còn <strong>đường nét đứt</strong> giảm dần từ <code>1</code> về <code>0</code> khi <code>X</code> tăng. Phát biểu nào đúng về hệ số <code>β<sub>1</sub></code>?",
    extraHtml: "",
    options: [
      { key: "A", text: "β<sub>1</sub> của đường nét liền lớn hơn đường nét đứt" },
      { key: "B", text: "β<sub>1</sub> của đường nét liền nhỏ hơn đường nét đứt" },
      { key: "C", text: "β<sub>1</sub> của cả hai mô hình bằng nhau" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote:
      "Sách Wiley in nhầm đáp án B. Thực tế đường nét liền đồng biến (đi lên từ 0 → 1) nên có β₁ > 0, còn đường nét đứt nghịch biến (đi xuống từ 1 → 0) nên có β₁ < 0. Vì số dương luôn lớn hơn số âm, đáp án đúng chắc chắn là A.",
    explain:
      "Trong hàm xác suất logistic <code>p = 1 / (1 + e<sup>−(β<sub>0</sub> + β<sub>1</sub>X)</sup>)</code>, dấu của <code>β<sub>1</sub></code> quyết định chiều đi của đường cong hình chữ S:<br>• <strong>Đường nét liền đi LÊN (0 → 1):</strong> Khi <code>X</code> tăng thì xác suất tăng → <strong><code>β<sub>1</sub> > 0</code></strong> (số dương).<br>• <strong>Đường nét đứt đi XUỐNG (1 → 0):</strong> Khi <code>X</code> tăng thì xác suất giảm → <strong><code>β<sub>1</sub> < 0</code></strong> (số âm).<br>Mọi số dương đều lớn hơn mọi số âm → <code>β<sub>1</sub></code> của đường nét liền <strong>lớn hơn</strong> đường nét đứt → chọn <strong>A</strong>.",
    memoryTip: "Đường S đi lên → β₁ dương (> 0); đường S đi xuống → β₁ âm (< 0). Dương luôn lớn hơn âm!",
  },
  {
    id: "wiley-8-5",
    source: "wiley",
    label: "Wiley 8.5",
    topicId: 5,
    isCalc: false,
    question:
      "Cho 3 biểu đồ phân tán kèm ranh giới quyết định của hồi quy logistic: <strong>Hình A</strong> là đường thẳng đơn giản; <strong>Hình B</strong> là đường cong mượt; <strong>Hình C</strong> là đường cong uốn lượn phức tạp bao quanh từng điểm ngoại lệ. Hình nào biểu thị ranh giới quyết định bị <strong>quá khớp (<em>overfitting</em>)</strong>?",
    extraHtml: "",
    options: [
      { key: "A", text: "A" },
      { key: "B", text: "B" },
      { key: "C", text: "C" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "Quá khớp (<strong>Overfitting</strong>) giống như học sinh <em>học vẹt</em> từng dấu chấm phẩy trong đề cương thay vì hiểu bản chất:<br>• <strong>Hình A (đường thẳng quá đơn giản):</strong> Dễ bị <em>kém khớp (underfitting)</em> nếu dữ liệu vốn cong.<br>• <strong>Hình B (đường cong mượt):</strong> Nắm đúng xu hướng chính → khớp tốt (good fit).<br>• <strong>Hình C (uốn lượn ngoằn ngoèo ôm từng điểm nhiễu):</strong> Cố đạt 100% trên dữ liệu tập học nhưng sẽ đoán trật lất trên dữ liệu mới → điển hình của <strong>Overfitting</strong>!",
    memoryTip: "Ranh giới ngoằn ngoèo cố ôm bằng được từng điểm ngoại lệ = học vẹt = Overfitting.",
  },
  {
    id: "wiley-8-6",
    source: "wiley",
    label: "Wiley 8.6",
    topicId: 5,
    isCalc: false,
    question:
      "Giả sử một đồ thị hàm chi phí có 4 đáy thung lũng (gồm 1 cực tiểu toàn cục thấp nhất và 3 cực tiểu cục bộ cao hơn). Có bao nhiêu cực tiểu cục bộ (<em>local minima</em>) trên đồ thị?",
    extraHtml: "",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "Trên đồ thị có tổng cộng 4 đáy thung lũng:<br>• 1 đáy sâu nhất toàn bản đồ gọi là <strong>cực tiểu toàn cục (global minimum)</strong>.<br>• <strong>3 đáy còn lại</strong> nằm cao hơn — nếu Gradient Descent rơi vào đây sẽ tưởng đã xuống đáy nhưng thực ra chưa phải thấp nhất — đó chính là <strong>3 cực tiểu cục bộ (local minima)</strong> (theo cách đếm tách riêng cực tiểu cục bộ với cực tiểu toàn cục của sách Wiley) → chọn <strong>C</strong>.",
    memoryTip: "Đếm tổng số đáy trừ đi 1 đáy sâu nhất (global minimum) = số local minima 'bẫy' còn lại (4 − 1 = 3).",
  },
  {
    id: "wiley-8-7",
    source: "wiley",
    label: "Wiley 8.7",
    topicId: 5,
    isCalc: false,
    question: "Hồi quy logistic thuộc loại thuật toán nào?",
    extraHtml: "",
    options: [
      { key: "A", text: "Hồi quy có giám sát (<em>Supervised regression</em>)" },
      { key: "B", text: "Phân loại có giám sát (<em>Supervised classification</em>)" },
      { key: "C", text: "Học không giám sát (<em>Unsupervised learning</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Đừng bị cái tên <em>\"Hồi quy\" (Regression)</em> đánh lừa! Tuy bên trong nó tính ra con số xác suất từ 0 đến 1, mục đích cuối cùng của <strong>Logistic Regression</strong> là so xác suất đó với ngưỡng (thường là <code>0.5</code>) để chia mẫu vào các <strong>nhãn lớp rời rạc</strong> (ví dụ Có/Không, Đậu/Rớt, Bệnh/Khỏe). Vì vậy nó là thuật toán <strong>Phân loại có giám sát (Supervised classification)</strong>!",
    memoryTip: "Cú lừa kinh điển: mang tên 'Hồi quy Logistic' nhưng thực chất là thuật toán PHÂN LOẠI có giám sát!",
  },
  {
    id: "wiley-8-8",
    source: "wiley",
    label: "Wiley 8.8",
    topicId: 5,
    isCalc: false,
    question:
      "Một bộ phân loại hồi quy logistic chỉ dùng hai biến nhị phân <code>x<sub>1</sub>, x<sub>2</sub> ∈ {0, 1}</code> có thể phân loại hoàn hảo tập dữ liệu dạng <strong>XNOR</strong> sau đây không?",
    extraHtml:
      "<table><thead><tr><th>x<sub>1</sub></th><th>x<sub>2</sub></th><th>Nhãn lớp</th></tr></thead><tbody><tr><td><code>0</code></td><td><code>0</code></td><td><strong>+</strong></td></tr><tr><td><code>1</code></td><td><code>1</code></td><td><strong>+</strong></td></tr><tr><td><code>0</code></td><td><code>1</code></td><td><strong>−</strong></td></tr><tr><td><code>1</code></td><td><code>0</code></td><td><strong>−</strong></td></tr></tbody></table>",
    options: [
      { key: "A", text: "Không. Các mẫu không khả tách tuyến tính (<em>not linearly separable</em>)" },
      { key: "B", text: "Có. Không cần khái niệm khả tách tuyến tính ở đây" },
      { key: "C", text: "Không thể dùng hồi quy logistic trong tình huống này" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote:
      "Sách Wiley in đáp án C ('Không thể dùng hồi quy logistic trong tình huống này'), nhưng chuẩn xác nhất về mặt lý thuyết phải là A: lý do trực tiếp là dữ liệu XNOR không khả tách tuyến tính trong không gian (x₁, x₂). Thực tế nếu tạo thêm đặc trưng phi tuyến (như x₁·x₂) thì hồi quy logistic vẫn phân loại hoàn hảo được!",
    explain:
      "Hãy vẽ hình vuông 4 góc trên giấy:<br>• Hai góc chéo nhau <code>(0, 0)</code> và <code>(1, 1)</code> mang dấu <strong>+</strong>.<br>• Hai góc chéo còn lại <code>(0, 1)</code> và <code>(1, 0)</code> mang dấu <strong>−</strong>.<br>Hồi quy logistic chuẩn chỉ vẽ được <strong>một đường thẳng duy nhất</strong> (<code>β<sub>0</sub> + β<sub>1</sub>x<sub>1</sub> + β<sub>2</sub>x<sub>2</sub> = 0</code>). Bạn hãy thử cầm thước kẻ một đường thẳng bất kỳ trên tờ giấy — KHÔNG BAO GIỜ tách được 2 góc chéo <strong>+</strong> ra khỏi 2 góc chéo <strong>−</strong>! Dữ liệu kiểu XOR/XNOR này gọi là <strong>không khả tách tuyến tính</strong> → chọn <strong>A</strong>.",
    memoryTip: "XOR / XNOR có 2 dấu + nằm chéo nhau → 1 đường thẳng không thể cắt tách → Không khả tách tuyến tính!",
  },

  // --- Chương 10: Máy vector hỗ trợ (SVM) ---
  {
    id: "wiley-10-1",
    source: "wiley",
    label: "Wiley 10.1",
    topicId: 5,
    isCalc: false,
    question:
      "Sai số tổng quát hóa (<em>generalization error</em>) đối với SVM có nghĩa là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Thước đo khoảng cách từ siêu phẳng đến các vector hỗ trợ" },
      { key: "B", text: "Thước đo mức độ chính xác của SVM khi dự đoán trên dữ liệu chưa từng thấy (<em>unseen data</em>)" },
      { key: "C", text: "Tổng lượng sai số" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "\"Tổng quát hóa\" (<em>generalization</em>) là khả năng áp dụng kiến thức đã học vào <strong>bài thi thật chưa từng gặp</strong>. Vì vậy, <strong>sai số tổng quát hóa</strong> đo xem mô hình SVM đoán chính xác (hay sai lệch) thế nào trên <strong>dữ liệu mới chưa từng thấy (unseen data)</strong>.<br><em>Lưu ý nhiễu:</em> Ý A là định nghĩa của <em>lề (margin)</em>, không phải sai số tổng quát hóa.",
    memoryTip: "Generalization = khả năng 'đi thi thật' trên dữ liệu mới chưa từng thấy (unseen data).",
  },
  {
    id: "wiley-10-2",
    source: "wiley",
    label: "Wiley 10.2",
    topicId: 5,
    isCalc: false,
    question: "Lề cứng (<em>hard margin</em>) trong SVM có nghĩa là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "SVM cho phép rất ít (hoặc không) sai số trong phân loại" },
      { key: "B", text: "SVM cho phép lượng sai số phân loại lớn" },
      { key: "C", text: "Cả hai ý trên" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Hãy hình dung hai hàng rào ngăn cách 2 lớp dữ liệu:<br>• <strong>Lề cứng (Hard margin):</strong> \"Luật thép\" — tuyệt đối <strong>không cho phép (hoặc rất ít)</strong> điểm nào vi phạm lề hay bị xếp sai lớp. Nhược điểm là chỉ cần 1 điểm nhiễu lạc chỗ là không vẽ được đường thẳng hoặc đường thẳng bị bẻ méo.<br>• <strong>Lề mềm (Soft margin):</strong> Linh hoạt hơn, cho phép vài điểm ngoại lệ lấn lề để giữ đường chia tổng thể đẹp và rộng.",
    memoryTip: "Hard margin = luật cứng, gần như KHÔNG tha thứ sai số nào trên tập train (ngược với Soft margin).",
  },
  {
    id: "wiley-10-3",
    source: "wiley",
    label: "Wiley 10.3",
    topicId: 5,
    isCalc: false,
    question:
      "Độ phức tạp thời gian tối thiểu để huấn luyện SVM là <code>O(n<sup>2</sup>)</code>. Theo thực tế này, kích thước tập dữ liệu nào <strong>không phù hợp nhất</strong> với SVM?",
    extraHtml: "",
    options: [
      { key: "A", text: "Tập dữ liệu lớn (<em>Large datasets</em>)" },
      { key: "B", text: "Tập dữ liệu nhỏ (<em>Small datasets</em>)" },
      { key: "C", text: "Tập dữ liệu cỡ trung bình (<em>Medium sized datasets</em>)" },
      { key: "D", text: "Kích thước không quan trọng" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Độ phức tạp <code>O(n<sup>2</sup>)</code> (thực tế thường từ <code>O(n<sup>2</sup>)</code> đến <code>O(n<sup>3</sup>)</code> với SVM kernel) có nghĩa là khi số mẫu <code>n</code> tăng gấp 10 lần, thời gian chạy tăng gấp <strong>100 đến 1.000 lần</strong>!<br>Ví dụ: 1.000 mẫu chạy mất 1 giây, nhưng 1.000.000 mẫu có thể mất cả tuần và tràn RAM lưu ma trận kernel. Vì thế SVM rất mạnh trên tập dữ liệu nhỏ và vừa, nhưng <strong>không phù hợp nhất cho tập dữ liệu rất lớn (Large datasets)</strong>.",
    memoryTip: "Thời gian tăng theo bình phương O(n²) → dữ liệu càng LỚN chạy càng 'chết đứng' → SVM ngại Large datasets!",
  },
  {
    id: "wiley-10-4",
    source: "wiley",
    label: "Wiley 10.4",
    topicId: 5,
    isCalc: false,
    question: "SVM kém hiệu quả hơn khi:",
    extraHtml: "",
    options: [
      { key: "A", text: "Dữ liệu khả tách tuyến tính" },
      { key: "B", text: "Dữ liệu sạch và sẵn sàng sử dụng" },
      { key: "C", text: "Dữ liệu có nhiều nhiễu và chứa các điểm chồng lấn giữa các lớp (<em>noisy and overlapping points</em>)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "SVM tỏa sáng nhất khi giữa hai lớp có một \"hành lang trống\" (margin) rõ ràng (như A và B). Ngược lại, khi <strong>dữ liệu có nhiều nhiễu và các lớp trộn lẫn, chồng lấn lên nhau (C)</strong>, SVM rất khó tìm được siêu phẳng có lề đẹp, dễ phải bẻ cong ranh giới quá mức gây overfitting và tụt hiệu năng rõ rệt.",
    memoryTip: "SVM thích dữ liệu sạch, ranh giới tách rõ; ghét nhất dữ liệu NHIỄU và CHỒNG LẤN giữa các lớp.",
  },
  {
    id: "wiley-10-5",
    source: "wiley",
    label: "Wiley 10.5",
    topicId: 5,
    isCalc: false,
    question: "Những ứng dụng nào sau đây là ứng dụng thực tế của SVM?",
    extraHtml: "",
    options: [
      { key: "A", text: "Phân loại văn bản và siêu văn bản" },
      { key: "B", text: "Phân loại ảnh" },
      { key: "C", text: "Phân nhóm các bài báo" },
      { key: "D", text: "Tất cả các đáp án trên" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "SVM xử lý cực tốt dữ liệu có <strong>số chiều rất lớn</strong> (nhiều đặc trưng), nên trước thời bùng nổ Deep Learning nó là \"ông vua\" trong cả 3 mảng này:<br>• <strong>Phân loại văn bản / trang web (A):</strong> Hàng chục nghìn từ vựng (chiều cao nhưng thưa).<br>• <strong>Phân loại ảnh (B):</strong> Nhận diện chữ viết tay, khuôn mặt (kết hợp đặc trưng HOG + SVM).<br>• <strong>Phân loại/gom chủ đề bài báo (C):</strong> Thể thao, kinh tế, chính trị...<br>→ Chọn <strong>D (Tất cả các đáp án trên)</strong>.",
    memoryTip: "SVM mạnh ở không gian nhiều chiều → cân tốt Văn bản + Ảnh + Bài báo → Tất cả đều đúng.",
  },

  // =========================================================================
  // CHỦ ĐỀ 6: CÂY QUYẾT ĐỊNH (DECISION TREE) & RỪNG NGẪU NHIÊN (6 câu)
  // =========================================================================

  // --- Chương 9: Cây quyết định ---
  {
    id: "wiley-9-1",
    source: "wiley",
    label: "Wiley 9.1",
    topicId: 6,
    isCalc: false,
    question: "Cây quyết định (<em>decision tree</em>) là gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Một lưu đồ (<em>Flowchart</em>)" },
      {
        key: "B",
        text: "Cấu trúc mà nút trong (<em>internal node</em>) biểu diễn phép kiểm tra trên một thuộc tính, mỗi nhánh biểu diễn kết quả kiểm tra, và mỗi nút lá (<em>leaf node</em>) biểu diễn nhãn lớp",
      },
      {
        key: "C",
        text: "Là lưu đồ và có cấu trúc mà nút trong biểu diễn phép kiểm tra trên một thuộc tính, mỗi nhánh biểu diễn kết quả kiểm tra, và mỗi nút lá biểu diễn nhãn lớp",
      },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "C",
    bookAnswerNote: "",
    explain:
      "Cây quyết định trông hệt như một <strong>lưu đồ hỏi–đáp (flowchart)</strong> gồm 3 thành phần rõ ràng:<br>• <strong>Nút trong (Internal node):</strong> Đặt câu hỏi kiểm tra một thuộc tính (ví dụ: <em>\"Trời có mưa không?\"</em>).<br>• <strong>Nhánh (Branch):</strong> Câu trả lời (<em>Có / Không</em>).<br>• <strong>Nút lá (Leaf node):</strong> Kết luận cuối cùng / nhãn lớp (<em>Ở nhà / Đi chơi</em>).<br>Phương án <strong>C</strong> gộp đầy đủ cả hình thức (lưu đồ) lẫn cấu trúc 3 phần nên chính xác nhất!",
    memoryTip: "Cây quyết định = Lưu đồ (Flowchart) + Nút hỏi thuộc tính + Nhánh kết quả + Lá ra nhãn lớp.",
  },
  {
    id: "wiley-9-2",
    source: "wiley",
    label: "Wiley 9.2",
    topicId: 6,
    isCalc: false,
    question: "Những ý nào sau đây là ưu điểm của cây quyết định?",
    extraHtml: "",
    options: [
      { key: "A", text: "Có thể thêm các kịch bản có thể xảy ra" },
      { key: "B", text: "Là mô hình hộp trắng (<em>white box model</em>), dễ giải thích" },
      { key: "C", text: "Có thể xác định giá trị xấu nhất, tốt nhất và kỳ vọng cho các kịch bản khác nhau" },
      { key: "D", text: "Tất cả các đáp án trên" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "Cây quyết định rất được sếp và chuyên gia kinh doanh yêu thích nhờ cả 3 ưu điểm:<br>• <strong>(A) Linh hoạt mở rộng:</strong> Dễ dàng bổ sung thêm nhánh/kịch bản mới.<br>• <strong>(B) Hộp trắng (White box):</strong> Nhìn vào từng nhánh <code>Nếu... thì...</code> là hiểu ngay tại sao mô hình ra quyết định (khác với mạng nơ-ron là \"hộp đen\").<br>• <strong>(C) Phân tích kịch bản:</strong> Lần theo các nhánh ta tính được ngay trường hợp tốt nhất, xấu nhất và giá trị kỳ vọng.<br>→ Chọn <strong>D</strong>.",
    memoryTip: "Decision Tree là mô hình HỘP TRẮNG (white box) — dễ nhìn, dễ thêm kịch bản, dễ tính tốt/xấu/kỳ vọng.",
  },
  {
    id: "wiley-9-3",
    source: "wiley",
    label: "Wiley 9.3",
    topicId: 6,
    isCalc: false,
    question:
      "Nút quyết định (<em>decision node</em>) trong cây quyết định minh họa điều gì?",
    extraHtml: "",
    options: [
      { key: "A", text: "Mô tả quy trình dữ liệu" },
      { key: "B", text: "Điều kiện kiểm tra (<em>Test specification</em>)" },
      { key: "C", text: "Lớp của mẫu dữ liệu" },
      { key: "D", text: "Mô tả giá trị dữ liệu" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Đừng nhầm giữa <strong>nút quyết định (nút trong)</strong> và <strong>nút lá</strong>:<br>• <strong>Nút quyết định (Decision node):</strong> Là nơi đặt <strong>điều kiện kiểm tra (test specification)</strong> trên một thuộc tính (ví dụ: <code>Tuổi &lt; 30?</code>) để rẽ nhánh (ý B).<br>• <strong>Nút lá (Leaf node):</strong> Mới là nơi ghi <em>lớp của mẫu dữ liệu</em> (ý C).",
    memoryTip: "Nút quyết định = đặt câu hỏi kiểm tra (Test); Nút lá = chốt nhãn lớp (Class).",
  },
  {
    id: "wiley-9-4",
    source: "wiley",
    label: "Wiley 9.4",
    topicId: 6,
    isCalc: false,
    question:
      "Trong hình dữ liệu 2 chiều <code>(x<sub>1</sub>, x<sub>2</sub>)</code> có 3 điểm <code>+1</code> và 3 điểm <code>-1</code>, đường chia đứng <code>x<sub>1</sub> = x<sub>11</sub></code> gán bên trái là <code>+1</code> và bên phải là <code>-1</code>. Bên trái có 3 điểm <code>+1</code> và <strong>1 điểm <code>-1</code></strong>; bên phải có 2 điểm <code>-1</code>. Có bao nhiêu điểm bị phân loại sai?",
    extraHtml:
      "<table><thead><tr><th>Vùng chia</th><th>Nhãn dự đoán</th><th>Thực tế trong vùng</th><th>Số điểm sai</th></tr></thead><tbody><tr><td>Bên trái (<code>x<sub>1</sub> &lt; x<sub>11</sub></code>)</td><td><code>+1</code></td><td>3 điểm <code>+1</code>, <strong>1 điểm <code>-1</code></strong></td><td><strong>1</strong></td></tr><tr><td>Bên phải (<code>x<sub>1</sub> &gt; x<sub>11</sub></code>)</td><td><code>-1</code></td><td>2 điểm <code>-1</code></td><td><strong>0</strong></td></tr></tbody></table>",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "Ta chỉ cần đếm số điểm \"lạc bầy\" ở mỗi bên đường chia:<br>• <strong>Bên phải (gán -1):</strong> Cả 2 điểm đều là <code>-1</code> → <strong>0 điểm sai</strong>.<br>• <strong>Bên trái (gán +1):</strong> Có 3 điểm <code>+1</code> (đúng) và duy nhất <strong>1 điểm <code>-1</code></strong> bị gán nhầm thành <code>+1</code> → <strong>1 điểm sai</strong>.<br>Tổng cộng chỉ có đúng <strong>1</strong> điểm bị phân loại sai → chọn <strong>A</strong>.",
    memoryTip: "Đếm số điểm khác màu với nhãn được gán cho vùng đó: bên trái lạc 1 điểm (-1), bên phải lạc 0 → tổng sai = 1.",
  },
  {
    id: "wiley-9-5",
    source: "wiley",
    label: "Wiley 9.5",
    topicId: 6,
    isCalc: false,
    question:
      "Tiếp tục Câu 9.4 (điểm <code>-1</code> bị gán sai có hoành độ <code>x<sub>1</sub></code> nằm kẹp giữa hai điểm <code>+1</code>), điểm chia nào trên đặc trưng <code>x<sub>1</sub></code> sẽ phân loại đúng toàn bộ dữ liệu chỉ bằng một lát cắt đứng?",
    extraHtml: "",
    options: [
      { key: "A", text: "Lớn hơn x<sub>11</sub>" },
      { key: "B", text: "Nhỏ hơn x<sub>11</sub>" },
      { key: "C", text: "Bằng x<sub>11</sub>" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "Hãy hình dung 3 điểm xếp hàng ngang trên trục <code>x<sub>1</sub></code> theo thứ tự: <code>[ +1 ] —— [ -1 ] —— [ +1 ]</code>.<br>Dù bạn có kéo vạch cắt thẳng đứng sang trái (<code>&lt; x<sub>11</sub></code>), sang phải (<code>&gt; x<sub>11</sub></code>) hay giữ nguyên (<code>= x<sub>11</sub></code>), thì <strong>một nhát cắt đứng duy nhất trên trục <code>x<sub>1</sub></code> KHÔNG THỂ</strong> tách được điểm <code>-1</code> đang nằm kẹp giữa hai điểm <code>+1</code> (luôn có ít nhất 1 điểm bị sai)!<br>Muốn tách sạch cần cắt thêm theo trục <code>x<sub>2</sub></code> hoặc dùng nhiều hơn 1 lát cắt → chọn <strong>D (Không có đáp án nào ở trên)</strong>.",
    memoryTip: "Một điểm (-1) nằm kẹp giữa hai điểm (+1) trên trục x₁ → không có 1 vạch chia đứng nào tách sạch được!",
  },
  {
    id: "wiley-9-6",
    source: "wiley",
    label: "Wiley 9.6",
    topicId: 6,
    isCalc: false,
    question:
      "Trong tình huống nào <strong>tỷ số thu lợi thông tin (<em>gain ratio</em>)</strong> được ưu tiên hơn <strong>độ lợi thông tin (<em>information gain</em>)</strong>?",
    extraHtml: "",
    options: [
      { key: "A", text: "Khi biến phân loại có rất nhiều giá trị/nhóm (<em>very large number of categories</em>)" },
      { key: "B", text: "Khi biến phân loại có rất ít giá trị/nhóm" },
      { key: "C", text: "Cả (A) và (B)" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<strong>Information Gain (dùng trong ID3)</strong> có một điểm yếu chí mạng: nó rất \"thiên vị\" các cột có <strong>cực kỳ nhiều giá trị khác nhau</strong> (ví dụ cột <em>Mã số sinh viên</em> hay <em>Số CCCD</em>). Nếu chia theo CCCD, mỗi sinh viên rẽ ra 1 nhánh riêng → độ thuần khiết 100%, Information Gain cao ngất ngưởng, nhưng cây học vẹt hoàn toàn vô dụng cho người mới!<br><strong>Gain Ratio (dùng trong C4.5)</strong> khắc phục bằng cách chia Information Gain cho <code>SplitInfo</code> (phạt nặng những thuộc tính tách quá nhiều nhánh) → nên cực kỳ ưu tiên khi biến phân loại có <strong>rất nhiều giá trị/nhóm (A)</strong>.",
    memoryTip: "Information Gain bị 'mê' cột nhiều giá trị (như ID/CCCD) → dùng Gain Ratio (C4.5) để phạt chia quá nhiều nhánh!",
  },

  // =========================================================================
  // CHỦ ĐỀ 8: HỌC KHÔNG GIÁM SÁT — PHÂN CỤM K-MEANS & SILHOUETTE (4 câu)
  // =========================================================================

  // --- Chương 13: Phân cụm & K-means ---
  {
    id: "wiley-13-1",
    source: "wiley",
    label: "Wiley 13.1",
    topicId: 8,
    isCalc: false,
    question: "Phát biểu nào sau đây là đúng?",
    extraHtml: "",
    options: [
      { key: "A", text: "Việc gán các quan sát vào các cụm không thay đổi giữa các vòng lặp liên tiếp trong k-means." },
      { key: "B", text: "Việc gán các quan sát vào các cụm thay đổi giữa các vòng lặp liên tiếp trong k-means." },
      { key: "C", text: "Việc gán các quan sát vào các cụm luôn giảm giữa các vòng lặp liên tiếp trong k-means." },
      { key: "D", text: "Việc gán các quan sát vào các cụm luôn tăng giữa các vòng lặp liên tiếp trong k-means." },
    ],
    answer: "B",
    bookAnswerNote:
      "Sách Wiley in đáp án A (mô tả thời điểm thuật toán ĐÃ HỘI TỤ để dừng). Tuy nhiên trong suốt quá trình chạy lặp của k-means trước khi hội tụ, các tâm cụm dịch chuyển nên việc gán điểm vào cụm CÓ THAY ĐỔI giữa các vòng lặp liên tiếp → đúng bản chất quá trình lặp là B.",
    explain:
      "Thuật toán K-means lặp đi lặp lại 2 bước cho đến khi ổn định:<br>1. <strong>Gán cụm:</strong> Mỗi điểm chọn về với tâm cụm (centroid) gần mình nhất.<br>2. <strong>Cập nhật tâm:</strong> Tính lại tâm cụm mới bằng trung bình tọa độ các điểm trong cụm.<br>Vì tâm cụm dịch chuyển sau mỗi vòng nên <strong>trong quá trình chạy lặp, các điểm ở vùng ranh giới sẽ đổi sang cụm gần hơn (B)</strong>. Chỉ đến vòng cuối cùng khi không còn điểm nào đổi cụm nữa (trạng thái hội tụ — giống ý A) thì thuật toán mới dừng hẳn.",
    memoryTip: "Đang chạy lặp K-means → điểm ĐỔI cụm liên tục (B); khi KHÔNG đổi nữa → đã hội tụ và dừng!",
  },
  {
    id: "wiley-13-2",
    source: "wiley",
    label: "Wiley 13.2",
    topicId: 8,
    isCalc: false,
    question:
      "Những điều kiện nào sau đây có thể dùng làm điều kiện dừng (<em>termination conditions</em>) trong thuật toán <strong>k-means</strong>?",
    extraHtml:
      "<ul><li><strong>(i)</strong> Đạt số vòng lặp cố định (<code>max_iter</code>).</li><li><strong>(ii)</strong> Việc gán quan sát vào cụm không thay đổi giữa các vòng lặp.</li><li><strong>(iii)</strong> Các tâm cụm (<em>centroids</em>) không thay đổi giữa các vòng lặp liên tiếp.</li><li><strong>(iv)</strong> Dừng khi tổng bình phương sai số phần dư (<em>RSS / WCSS</em>) giảm xuống dưới một ngưỡng cho trước.</li></ul>",
    options: [
      { key: "A", text: "i, iii và iv" },
      { key: "B", text: "i, ii và iii" },
      { key: "C", text: "i, ii và iv" },
      { key: "D", text: "Tất cả các ý trên" },
    ],
    answer: "D",
    bookAnswerNote: "",
    explain:
      "Cả 4 tiêu chí trên đều là những điều kiện dừng hoàn toàn hợp lệ và hay dùng trong thực tế (như trong Scikit-learn):<br>• <strong>(i) Hết số vòng lặp tối đa:</strong> Tránh chạy mãi không dừng.<br>• <strong>(ii) Nhãn cụm không đổi &amp; (iii) Tâm cụm đứng yên:</strong> Dấu hiệu thuật toán đã hội tụ.<br>• <strong>(iv) Sai số RSS/WCSS đủ nhỏ (dưới ngưỡng):</strong> Chất lượng gom cụm đã đạt yêu cầu.<br>→ Chọn <strong>D (Tất cả các ý trên)</strong>.",
    memoryTip: "4 nút STOP của K-means: Hết vòng lặp (i) – Điểm hết nhảy cụm (ii) – Tâm hết di chuyển (iii) – Sai số RSS đủ nhỏ (iv).",
  },
  {
    id: "wiley-13-3",
    source: "wiley",
    label: "Wiley 13.3",
    topicId: 8,
    isCalc: false,
    question:
      "Thuật toán phân cụm nào sau đây <strong>nhạy cảm nhất với ngoại lệ (<em>outliers</em>)</strong>?",
    extraHtml: "",
    options: [
      { key: "A", text: "Thuật toán phân cụm k-means" },
      { key: "B", text: "Thuật toán phân cụm k-medians" },
      { key: "C", text: "Thuật toán phân cụm k-modes" },
      { key: "D", text: "Thuật toán phân cụm k-medoids" },
    ],
    answer: "A",
    bookAnswerNote: "",
    explain:
      "<strong>K-means</strong> dùng <strong>trung bình cộng (mean)</strong> và tối thiểu hóa bình phương khoảng cách để đặt tâm cụm.<br>Hãy tưởng tượng 9 người có thu nhập 10 triệu và 1 tỷ phú có thu nhập 10 tỷ bước vào phòng: <em>trung bình cộng (mean)</em> vọt lên hơn 1 tỷ ngay lập tức (kéo lệch hẳn tâm cụm!), trong khi <em>trung vị (median trong k-medians)</em> hay <em>điểm đại diện thật (medoid trong k-medoids)</em> vẫn vững vàng ở mức 10 triệu.<br>Vì vậy <strong>K-means (A)</strong> là thuật toán \"sợ\" ngoại lệ nhất!",
    memoryTip: "Mean (trung bình cộng) cực sợ ngoại lệ → K-MEANS nhạy cảm với outlier nhất; muốn chống nhiễu đổi sang K-medians / K-medoids.",
  },
  {
    id: "wiley-13-5",
    source: "wiley",
    label: "Wiley 13.5",
    topicId: 8,
    isCalc: false,
    question:
      "Dựa trên biểu đồ khuỷu tay (<em>Elbow plot</em>) có tổng bình phương sai số trong cụm (WCSS) giảm dốc mạnh từ <code>K = 1</code> đến <code>K = 6</code> rồi gần như đi ngang từ <code>K = 6</code> đến <code>K = 15</code>, số cụm tối ưu nên chọn là bao nhiêu?",
    extraHtml: "",
    options: [
      { key: "A", text: "5" },
      { key: "B", text: "6" },
      { key: "C", text: "14" },
      { key: "D", text: "Không có đáp án nào ở trên" },
    ],
    answer: "B",
    bookAnswerNote: "",
    explain:
      "Phương pháp <strong>Elbow (khuỷu tay)</strong> tìm đúng điểm gấp khúc giống cùi chỏ cánh tay:<br>• Từ <code>K = 1</code> đến <code>K = 6</code>: thêm cụm giúp sai số WCSS giảm rất mạnh (rất \"đáng tiền\").<br>• Sau <code>K = 6</code> (từ 6 đến 15): đường cong gần như phẳng ngang — thêm cụm chỉ làm mô hình rườm rà mà sai số giảm chẳng đáng bao nhiêu.<br>Điểm gấp khúc chính là <strong><code>K = 6</code></strong> → chọn <strong>B</strong>.",
    memoryTip: "Elbow method: chỗ nào đường WCSS đang lao dốc bỗng bẻ ngang (đỉnh cùi chỏ) thì chốt K ngay tại đó!",
  },
];
