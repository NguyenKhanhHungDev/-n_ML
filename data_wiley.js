window.WILEY_QUESTIONS = [
  {
    "id": "wiley-1-1",
    "source": "wiley",
    "label": "Wiley 1.1",
    "topicId": 1,
    "isCalc": false,
    "question": "Giả sử chương trình email của bạn quan sát cách bạn đánh dấu email là thư rác (spam) hay không phải thư rác, và dựa trên các quan sát đó nó học cách lọc thư rác tốt hơn. Nhiệm vụ <code>T</code> (<em>task</em>) trong trường hợp này là gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Phân loại email là thư rác hay không phải thư rác"
      },
      {
        "key": "B",
        "text": "Quan sát bạn gắn nhãn email là thư rác hay không phải thư rác"
      },
      {
        "key": "C",
        "text": "Số lượng email được phân loại đúng là thư rác / không phải thư rác"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Trong bộ <b>(T, E, P)</b>, <b>T (Task)</b> là việc máy cần làm: <b>phân loại email là spam hay không</b>.<br>Quan sát bạn gắn nhãn là kinh nghiệm (E), còn số email lọc đúng là độ đo hiệu suất (P).",
    "memoryTip": "T = Việc cần làm, E = Kinh nghiệm học, P = Điểm chấm."
  },
  {
    "id": "wiley-1-2",
    "source": "wiley",
    "label": "Wiley 1.2",
    "topicId": 1,
    "isCalc": false,
    "question": "Một cửa hàng đồ chơi muốn dự đoán số lượng búp bê Barbie sẽ bán được trong 3 tháng tới. Đây là loại bài toán nào?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Học không giám sát (<em>Unsupervised</em>)"
      },
      {
        "key": "B",
        "text": "Học có giám sát (<em>Supervised</em>)"
      },
      {
        "key": "C",
        "text": "Học tăng cường (<em>Reinforcement</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Cửa hàng đã có <b>dữ liệu lịch sử bán hàng kèm kết quả mẫu</b> để máy học cách đoán số lượng sắp bán.<br>Có đáp án mẫu để học chính là <b>Học có giám sát (Supervised)</b>.",
    "memoryTip": "Có đáp án mẫu từ lịch sử để đoán → Học có giám sát."
  },
  {
    "id": "wiley-1-3",
    "source": "wiley",
    "label": "Wiley 1.3",
    "topicId": 1,
    "isCalc": false,
    "question": "Cần loại học máy nào để gom nhóm một tập búp bê chưa gắn nhãn thành các nhóm Barbie, Frozen và Khác?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Học không giám sát (<em>Unsupervised learning</em>)"
      },
      {
        "key": "B",
        "text": "Học có giám sát (<em>Supervised learning</em>)"
      },
      {
        "key": "C",
        "text": "Học tăng cường (<em>Reinforcement learning</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Tập búp bê <b>chưa có nhãn sẵn</b>, máy phải tự nhìn điểm giống nhau để <b>tự gom nhóm</b>.<br>Học không có đáp án mẫu chính là <b>Học không giám sát (Unsupervised)</b>.",
    "memoryTip": "Chưa gắn nhãn + tự gom nhóm → Học không giám sát."
  },
  {
    "id": "wiley-1-4",
    "source": "wiley",
    "label": "Wiley 1.4",
    "topicId": 1,
    "isCalc": false,
    "question": "Một phần mềm được thiết kế để đánh giá xem tài khoản khách hàng có bị xâm nhập (hack) hay không là ví dụ của:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Học không giám sát (<em>Unsupervised learning</em>)"
      },
      {
        "key": "B",
        "text": "Phân loại có giám sát (<em>Supervised classification</em>)"
      },
      {
        "key": "C",
        "text": "Hồi quy có giám sát (<em>Supervised regression</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Máy học từ dữ liệu tài khoản đã biết (có nhãn mẫu) để đoán 2 nhãn rời rạc: <b>Bị hack</b> hoặc <b>An toàn</b>.<br>Đoán nhãn Có/Không có dữ liệu mẫu là <b>Phân loại có giám sát</b>.",
    "memoryTip": "Đầu ra là nhãn Có/Không có mẫu → Phân loại có giám sát."
  },
  {
    "id": "wiley-1-5",
    "source": "wiley",
    "label": "Wiley 1.5",
    "topicId": 1,
    "isCalc": false,
    "question": "Những ví dụ nào sau đây được xếp vào loại thuật toán học không giám sát (<em>unsupervised learning</em>)?",
    "extraHtml": "<ul><li><strong>(i)</strong> Cho các email đã gắn nhãn spam / không spam, học một bộ lọc spam.</li><li><strong>(ii)</strong> Cho một tập các bài báo trên web, gom nhóm chúng vào các lĩnh vực tài chính, phim ảnh và chính trị.</li><li><strong>(iii)</strong> Cho một cơ sở dữ liệu khách hàng, tự động khám phá các phân khúc thị trường và gom nhóm khách hàng vào các phân khúc khác nhau.</li><li><strong>(iv)</strong> Cho một cơ sở dữ liệu bệnh nhân đã được chẩn đoán mắc tiểu đường hoặc không, học cách phân loại bệnh nhân mới.</li></ul>",
    "options": [
      {
        "key": "A",
        "text": "Cả i và iv"
      },
      {
        "key": "B",
        "text": "Cả i và iii"
      },
      {
        "key": "C",
        "text": "Cả ii và iii"
      },
      {
        "key": "D",
        "text": "Cả iii và iv"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Chỉ có <b>(ii) gom nhóm bài báo</b> và <b>(iii) tự tìm phân khúc khách hàng</b> là không có nhãn, máy tự gom nhóm.<br>Hai ý còn lại đều có nhãn sẵn nên là học có giám sát.",
    "memoryTip": "Tự gom nhóm, tự tìm phân khúc (không nhãn) → Không giám sát."
  },
  {
    "id": "wiley-2-1",
    "source": "wiley",
    "label": "Wiley 2.1",
    "topicId": 1,
    "isCalc": false,
    "question": "Học có giám sát (<em>supervised learning</em>) còn được gọi là:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Học có người hướng dẫn (<em>Learning with a teacher</em>)"
      },
      {
        "key": "B",
        "text": "Học qua trải nghiệm (<em>Learning by experience</em>)"
      },
      {
        "key": "C",
        "text": "Học bằng trực giác (<em>Learning by intuition</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Mỗi ví dụ đầu vào đều đi kèm đáp án đúng, giống như có <b>người thầy (teacher)</b> chấm bài và chỉ lỗi để máy sửa.<br>Vì vậy còn gọi là <b>Learning with a teacher</b>.",
    "memoryTip": "Supervised = có giám sát = học có người thầy (teacher)."
  },
  {
    "id": "wiley-2-2",
    "source": "wiley",
    "label": "Wiley 2.2",
    "topicId": 1,
    "isCalc": false,
    "question": "Hàm chi phí (<em>cost function</em>) còn được biết đến với tên gọi nào?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Hàm bình phương sai số (<em>Squared error function</em>)"
      },
      {
        "key": "B",
        "text": "Sai số bình phương trung bình (<em>Mean squared error – MSE</em>)"
      },
      {
        "key": "C",
        "text": "Bộ ước lượng bình phương tối thiểu (<em>Least square estimator</em>)"
      },
      {
        "key": "D",
        "text": "Cả (A) và (B)"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Trong hồi quy, hàm chi phí đo độ lệch giữa dự đoán và giá trị thật bằng trung bình bình phương sai số.<br>Nó vừa gọi là <b>Squared error function (A)</b> vừa gọi là <b>Mean squared error – MSE (B)</b>.",
    "memoryTip": "Hàm chi phí hồi quy = Squared error = MSE → Cả A, B."
  },
  {
    "id": "wiley-2-3",
    "source": "wiley",
    "label": "Wiley 2.3",
    "topicId": 1,
    "isCalc": false,
    "question": "Khi chúng ta có hai hoặc nhiều biến đầu vào và một biến đầu ra, hàm chi phí được biểu diễn bằng:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Đường cong lồi (<em>Convex curve</em>)"
      },
      {
        "key": "B",
        "text": "Đường cong lõm (<em>Concave curve</em>)"
      },
      {
        "key": "C",
        "text": "Đồ thị đường đồng mức (<em>Contour plot</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Hàm chi phí nhiều biến tạo thành mặt cong 3D hình cái bát.<br>Để vẽ phẳng lên 2D, ta chiếu từ trên xuống thành các vòng tròn đồng tâm giống bản đồ địa hình — gọi là <b>đồ thị đường đồng mức (Contour plot)</b>.",
    "memoryTip": "Chiếu hàm chi phí nhiều biến xuống 2D → Đồ thị đường đồng mức."
  },
  {
    "id": "wiley-2-4",
    "source": "wiley",
    "label": "Wiley 2.4",
    "topicId": 1,
    "isCalc": false,
    "question": "Các tham số trong hàm chi phí được tính toán (tối ưu) bằng phương pháp nào?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Phương pháp giảm dần theo gradient (<em>Gradient descent method</em>)"
      },
      {
        "key": "B",
        "text": "Phương pháp tăng dần theo gradient (<em>Gradient ascent method</em>)"
      },
      {
        "key": "C",
        "text": "Không có đáp án nào ở trên"
      },
      {
        "key": "D",
        "text": "Cả (A) và (B)"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Mục tiêu là làm sai số (chi phí) <b>giảm xuống đáy nhỏ nhất</b>, giống như đi xuống chân núi.<br>Ta đi ngược chiều dốc lên bằng <b>Gradient descent (giảm dần theo gradient)</b>.",
    "memoryTip": "Muốn chi phí giảm xuống đáy → Gradient DESCENT (đi xuống)."
  },
  {
    "id": "wiley-2-5",
    "source": "wiley",
    "label": "Wiley 2.5",
    "topicId": 1,
    "isCalc": false,
    "question": "Nếu đầu ra của một mô hình học có giám sát là giá trị phân loại / rời rạc (<em>categorical output</em>), thì đó là:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Hồi quy (<em>Regression</em>)"
      },
      {
        "key": "B",
        "text": "Bộ phân loại (<em>Classifier</em>)"
      },
      {
        "key": "C",
        "text": "Dự báo (<em>Prediction</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Khi đầu ra là <b>nhãn rời rạc / danh mục</b> (Đậu/Rớt, Chó/Mèo, Spam/Thường) thay vì con số liên tục, mô hình đó là <b>Bộ phân loại (Classifier)</b>.",
    "memoryTip": "Đầu ra là nhãn (categorical) → Classifier; số liên tục → Regression."
  },
  {
    "id": "wiley-3-1",
    "source": "wiley",
    "label": "Wiley 3.1",
    "topicId": 10,
    "isCalc": false,
    "question": "Chuyển vị (<em>transpose</em>) của một ma trận hình chữ nhật là:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Ma trận hình chữ nhật (<em>Rectangular matrix</em>)"
      },
      {
        "key": "B",
        "text": "Ma trận đường chéo (<em>Diagonal matrix</em>)"
      },
      {
        "key": "C",
        "text": "Ma trận vuông (<em>Square matrix</em>)"
      },
      {
        "key": "D",
        "text": "Ma trận vô hướng (<em>Scalar matrix</em>)"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Chuyển vị là đổi hàng thành cột: ma trận cỡ <code>m × n</code> (với <code>m ≠ n</code>) sẽ thành cỡ <code>n × m</code>, nên vẫn là <b>ma trận hình chữ nhật</b>.",
    "memoryTip": "Chuyển vị chỉ xoay ngang thành dọc — chữ nhật xoay xong vẫn là chữ nhật."
  },
  {
    "id": "wiley-3-2",
    "source": "wiley",
    "label": "Wiley 3.2",
    "topicId": 10,
    "isCalc": false,
    "question": "Chuyển vị của một ma trận cột (<em>column matrix</em>) là:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Ma trận không (<em>Zero matrix</em>)"
      },
      {
        "key": "B",
        "text": "Ma trận đường chéo (<em>Diagonal matrix</em>)"
      },
      {
        "key": "C",
        "text": "Ma trận cột (<em>Column matrix</em>)"
      },
      {
        "key": "D",
        "text": "Ma trận hàng (<em>Row matrix</em>)"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Ma trận cột chỉ có 1 cột đứng (cỡ <code>m × 1</code>). Khi chuyển vị (đổi cột thành hàng), nó nằm ngang ra thành <b>ma trận hàng</b> (cỡ <code>1 × m</code>).",
    "memoryTip": "Cột đứng chuyển vị thành hàng ngang (m × 1 → 1 × m)."
  },
  {
    "id": "wiley-3-3",
    "source": "wiley",
    "label": "Wiley 3.3",
    "topicId": 10,
    "isCalc": false,
    "question": "Hai ma trận <code>A</code> và <code>B</code> nhân được với nhau để ra <code>AB</code> khi nào?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Cả hai đều là ma trận chữ nhật"
      },
      {
        "key": "B",
        "text": "Cả hai có cùng kích thước"
      },
      {
        "key": "C",
        "text": "Số cột của A bằng số cột của B"
      },
      {
        "key": "D",
        "text": "Số cột của A bằng số hàng của B"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Để nhân <code>A(m × n)</code> với <code>B(n × p)</code>, hai con số ở giữa phải khớp nhau: <b>số cột của A bằng số hàng của B</b>.",
    "memoryTip": "Nhân ma trận A × B: cột trước (A) bằng hàng sau (B)."
  },
  {
    "id": "wiley-3-4",
    "source": "wiley",
    "label": "Wiley 3.4",
    "topicId": 10,
    "isCalc": false,
    "question": "Hai ma trận <code>A</code> và <code>B</code> cộng được với nhau khi nào?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Cả hai đều là ma trận chữ nhật"
      },
      {
        "key": "B",
        "text": "Cả hai có cùng kích thước / cùng cấp (<em>same order</em>)"
      },
      {
        "key": "C",
        "text": "Số cột của A bằng số cột của B"
      },
      {
        "key": "D",
        "text": "Số hàng của A bằng số cột của B"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Phép cộng ma trận là cộng từng ô ở đúng vị trí tương ứng với nhau, nên <code>A</code> và <code>B</code> bắt buộc phải <b>có cùng số hàng và cùng số cột</b>.",
    "memoryTip": "Cộng ma trận = cộng từng ô tương ứng → phải cùng kích thước."
  },
  {
    "id": "wiley-3-5",
    "source": "wiley",
    "label": "Wiley 3.5",
    "topicId": 10,
    "isCalc": false,
    "question": "Chuyển vị của một ma trận hàng (<em>row matrix</em>) là:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Ma trận không (<em>Zero matrix</em>)"
      },
      {
        "key": "B",
        "text": "Ma trận đường chéo (<em>Diagonal matrix</em>)"
      },
      {
        "key": "C",
        "text": "Ma trận cột (<em>Column matrix</em>)"
      },
      {
        "key": "D",
        "text": "Ma trận hàng (<em>Row matrix</em>)"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Ma trận hàng nằm ngang (cỡ <code>1 × n</code>). Khi chuyển vị, nó dựng đứng lên thành <b>ma trận cột</b> (cỡ <code>n × 1</code>).",
    "memoryTip": "Hàng ngang chuyển vị thành cột đứng (1 × n → n × 1)."
  },
  {
    "id": "wiley-4-1",
    "source": "wiley",
    "label": "Wiley 4.1",
    "topicId": 10,
    "isCalc": false,
    "question": "Kết quả đầu ra của đoạn mã Python sau là gì? (<em>sách dùng cú pháp Python 2</em>)",
    "extraHtml": "<pre><code>Print 9//2</code></pre>",
    "options": [
      {
        "key": "A",
        "text": "4.5"
      },
      {
        "key": "B",
        "text": "4.0"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "Error (Lỗi)"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "Trong Python 3 thực tế, Print viết hoa chữ P và thiếu ngoặc sẽ báo lỗi; sách ngầm kiểm tra phép chia lấy phần nguyên 9 // 2 = 4.",
    "explain": "Toán tử <code>//</code> trong Python là <b>chia lấy phần nguyên</b> (bỏ phần thập phân). Ta có <code>9 / 2 = 4.5</code> → lấy phần nguyên ra <b>4</b>.",
    "memoryTip": "Hai gạch // là chia lấy phần nguyên: 9 // 2 = 4."
  },
  {
    "id": "wiley-4-2",
    "source": "wiley",
    "label": "Wiley 4.2",
    "topicId": 10,
    "isCalc": false,
    "question": "Kết quả đầu ra của chương trình Python sau là gì?",
    "extraHtml": "<pre><code>i = 0\nwhile i &lt; 3:\n    print i\n    i++\n    print i+1</code></pre>",
    "options": [
      {
        "key": "A",
        "text": "0 2 1 3 2 4"
      },
      {
        "key": "B",
        "text": "0 1 2 3 4 5"
      },
      {
        "key": "C",
        "text": "Error (Lỗi)"
      },
      {
        "key": "D",
        "text": "1 0 2 4 3 5"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Python <b>không có toán tử <code>i++</code></b> (chỉ C/Java/JS mới có). Muốn tăng thêm 1 phải viết <code>i += 1</code>, nên dòng <code>i++</code> gây <b>lỗi cú pháp (Error)</b>.",
    "memoryTip": "Python không có i++ → thấy i++ là báo Error ngay."
  },
  {
    "id": "wiley-4-3",
    "source": "wiley",
    "label": "Wiley 4.3",
    "topicId": 10,
    "isCalc": false,
    "question": "Kết quả đầu ra của đoạn mã Python sau là gì?",
    "extraHtml": "<pre><code>L = ['a', 'b', 'c', 'd']\nprint \"\".join(L)</code></pre>",
    "options": [
      {
        "key": "A",
        "text": "Error"
      },
      {
        "key": "B",
        "text": "None"
      },
      {
        "key": "C",
        "text": "abcd"
      },
      {
        "key": "D",
        "text": "['a', 'b', 'c', 'd']"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Hàm <code>\"\".join(L)</code> ghép tất cả chữ cái trong danh sách <code>L</code> lại với nhau bằng chuỗi rỗng (không có dấu cách ở giữa) → ra chuỗi <b><code>abcd</code></b>.",
    "memoryTip": "\"\".join(L) = dính liền mọi phần tử trong list thành 1 chuỗi."
  },
  {
    "id": "wiley-4-4",
    "source": "wiley",
    "label": "Wiley 4.4",
    "topicId": 10,
    "isCalc": false,
    "question": "Cho <code>list1 = [3, 4, 5, 20, 5, 25, 1, 3]</code>. Sau khi chạy <code>list1.pop(1)</code>, danh sách <code>list1</code> còn lại gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "[3, 4, 5, 20, 5, 25, 1, 3]"
      },
      {
        "key": "B",
        "text": "[1, 3, 3, 4, 5, 5, 20, 25]"
      },
      {
        "key": "C",
        "text": "[3, 5, 20, 5, 25, 1, 3]"
      },
      {
        "key": "D",
        "text": "[1, 3, 4, 5, 20, 5, 25]"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Trong Python, chỉ số đếm từ <b>0</b>: vị trí 0 là <code>3</code>, vị trí <b>1</b> là <code>4</code>. Lệnh <code>pop(1)</code> xóa phần tử ở vị trí 1 (số <code>4</code>) → còn <code>[3, 5, 20, 5, 25, 1, 3]</code>.",
    "memoryTip": "pop(1) xóa phần tử đứng thứ 2 (vì Python đếm từ 0)."
  },
  {
    "id": "wiley-4-5",
    "source": "wiley",
    "label": "Wiley 4.5",
    "topicId": 10,
    "isCalc": false,
    "question": "Kết quả đầu ra của chương trình Python sau là gì?",
    "extraHtml": "<pre><code>print \"Hello World\"[::-1]</code></pre>",
    "options": [
      {
        "key": "A",
        "text": "dlroW olleH"
      },
      {
        "key": "B",
        "text": "Hello Worl"
      },
      {
        "key": "C",
        "text": "d"
      },
      {
        "key": "D",
        "text": "Error"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Cú pháp cắt chuỗi <code>[::-1]</code> nghĩa là đi từ cuối về đầu với bước nhảy <code>-1</code> → <b>đảo ngược toàn bộ chuỗi</b> thành <code>dlroW olleH</code>.",
    "memoryTip": "[::-1] trong Python = đảo ngược chuỗi từ đuôi lên đầu."
  },
  {
    "id": "wiley-4-6",
    "source": "wiley",
    "label": "Wiley 4.6",
    "topicId": 10,
    "isCalc": false,
    "question": "Một hàm Python không có lệnh trả về giá trị (<code>return</code>) thì mặc định trả về gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "int"
      },
      {
        "key": "B",
        "text": "bool"
      },
      {
        "key": "C",
        "text": "void"
      },
      {
        "key": "D",
        "text": "None"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Khác với C/Java dùng <code>void</code>, mọi hàm trong Python nếu không <code>return</code> gì thì mặc định đều trả về đối tượng đặc biệt là <b><code>None</code></b>.",
    "memoryTip": "Hàm Python không return gì → mặc định trả về None."
  },
  {
    "id": "wiley-4-7",
    "source": "wiley",
    "label": "Wiley 4.7",
    "topicId": 10,
    "isCalc": false,
    "question": "Kết quả đầu ra của chương trình Python sau là gì?",
    "extraHtml": "<pre><code>print 0.1 + 0.2 == 0.3</code></pre>",
    "options": [
      {
        "key": "A",
        "text": "True"
      },
      {
        "key": "B",
        "text": "False"
      },
      {
        "key": "C",
        "text": "Phụ thuộc vào máy tính"
      },
      {
        "key": "D",
        "text": "Error"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Máy tính lưu số thực theo hệ nhị phân nên bị sai số cực nhỏ: <code>0.1 + 0.2</code> thực chất bằng <code>0.30000000000000004</code> ≠ <code>0.3</code> → kết quả là <b><code>False</code></b>.",
    "memoryTip": "Số thực nhị phân bị lẻ đuôi: 0.1 + 0.2 == 0.3 ra False."
  },
  {
    "id": "wiley-4-8",
    "source": "wiley",
    "label": "Wiley 4.8",
    "topicId": 10,
    "isCalc": false,
    "question": "Với mảng NumPy 2 chiều tên <code>bats</code>, làm thế nào để lấy phần tử ở <b>cột thứ 5, hàng thứ 2</b>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "<code>bats[2,5]</code>"
      },
      {
        "key": "B",
        "text": "<code>bats(1,4)</code>"
      },
      {
        "key": "C",
        "text": "<code>bats[1,4]</code>"
      },
      {
        "key": "D",
        "text": "<code>bats[4,1]</code>"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "NumPy luôn viết <b><code>[hàng, cột]</code></b> bằng ngoặc vuông và đếm từ 0:<br>• Hàng thứ 2 → chỉ số <b>1</b>.<br>• Cột thứ 5 → chỉ số <b>4</b> → <b><code>bats[1,4]</code></b>.",
    "memoryTip": "NumPy dùng ngoặc vuông [hàng - 1, cột - 1]: hàng 2 cột 5 → [1,4]."
  },
  {
    "id": "wiley-4-9",
    "source": "wiley",
    "label": "Wiley 4.9",
    "topicId": 10,
    "isCalc": false,
    "question": "Cho <code>a = [1,2,3,4,5]</code> và <code>b = [6,7,8,9]</code>. Muốn nối thành danh sách 1 chiều <code>a = [1,2,3,4,5,6,7,8,9]</code>, chọn lệnh nào?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "<code>a.append</code>"
      },
      {
        "key": "B",
        "text": "<code>a.extend(b)</code>"
      },
      {
        "key": "C",
        "text": "Cả (A) và (B)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "<code>a.extend(b)</code> lấy <b>từng phần tử</b> của <code>b</code> nối phẳng vào đuôi <code>a</code>. Còn <code>a.append(b)</code> sẽ nhét nguyên cả cụm list <code>[6,7,8,9]</code> thành 1 phần tử lồng bên trong.",
    "memoryTip": "extend(b) = trải phẳng nối tiếp; append(b) = nhét nguyên cục lồng vào."
  },
  {
    "id": "wiley-4-10",
    "source": "wiley",
    "label": "Wiley 4.10",
    "topicId": 10,
    "isCalc": false,
    "question": "Khi đã <code>import numpy as np</code>, lệnh nào tạo ra ma trận đơn vị cỡ <code>3 × 3</code>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "<code>np.eye(3)</code>"
      },
      {
        "key": "B",
        "text": "<code>identity(3)</code>"
      },
      {
        "key": "C",
        "text": "<code>np.array([1, 0, 0], [0, 1, 0], [0, 0, 1])</code>"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "<code>np.eye(3)</code> là hàm chuẩn của NumPy tạo ma trận đơn vị <code>3 × 3</code> (đường chéo chính toàn số 1, còn lại 0). Đáp án C sai cú pháp vì thiếu cặp ngoặc vuông bọc ngoài.",
    "memoryTip": "Tạo ma trận đơn vị trong NumPy: nhớ ngay np.eye(n)."
  },
  {
    "id": "wiley-5-1",
    "source": "wiley",
    "label": "Wiley 5.1",
    "topicId": 1,
    "isCalc": true,
    "question": "Nhân tố (thành phần chính) đầu tiên trong một nghiệm PCA có giá trị riêng (<em>eigenvalue</em>) bằng <code>3.87</code>. Tổng tất cả các giá trị riêng là <code>9</code>. Tỷ lệ phương sai được giải thích bởi nhân tố đầu tiên này là bao nhiêu?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "43%"
      },
      {
        "key": "B",
        "text": "34.83%"
      },
      {
        "key": "C",
        "text": "38.70%"
      },
      {
        "key": "D",
        "text": "11.10%"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "Sách Wiley in nhầm đáp án C (38.70%), nhưng tính đúng 3.87 / 9 = 43% (A).",
    "explain": "• Công thức: <code>Tỷ lệ phương sai = λ<sub>1</sub> / Tổng λ × 100%</code><br>• Tính: <code>3.87 / 9 = 0.43</code> = <b>43%</b>",
    "memoryTip": "Tỷ lệ phương sai PCA = Eigenvalue đó / Tổng Eigenvalue × 100%."
  },
  {
    "id": "wiley-5-2",
    "source": "wiley",
    "label": "Wiley 5.2",
    "topicId": 1,
    "isCalc": true,
    "question": "Khi chạy phân tích thành phần chính (PCA), thu được các giá trị riêng sau: <code>2.731, 2.218, 0.442, 0.341, 0.183, 0.085</code>. Cần giữ lại bao nhiêu nhân tố để bảo toàn ít nhất <code>45%</code> phương sai?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "6"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "Sách Wiley in đáp án B (2), nhưng riêng nhân tố đầu đã đạt 2.731 / 6 ≈ 45.52% > 45% nên chỉ cần 1 nhân tố (A).",
    "explain": "• Tổng 6 giá trị riêng: <code>2.731 + 2.218 + 0.442 + 0.341 + 0.183 + 0.085 = 6.0</code><br>• Riêng nhân tố 1: <code>2.731 / 6 = 45.52%</code> (đã vượt 45%) → chỉ cần <b>1 nhân tố</b>.",
    "memoryTip": "Cộng dồn từ λ lớn nhất chia tổng: vừa qua ngưỡng % là dừng!"
  },
  {
    "id": "wiley-5-3",
    "source": "wiley",
    "label": "Wiley 5.3",
    "topicId": 1,
    "isCalc": false,
    "question": "Kỹ thuật nào sau đây là một phương pháp thay thế cho phân tích thành phần chính (PCA)?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Phân tích nhân tố (<em>Factor analysis</em>)"
      },
      {
        "key": "B",
        "text": "Phân tích thành phần độc lập (<em>Independent component analysis – ICA</em>)"
      },
      {
        "key": "C",
        "text": "Phân tích ngữ nghĩa tiềm ẩn (<em>Latent semantic analysis – LSA</em>)"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Cả 3 đều là kỹ thuật giảm chiều / tìm yếu tố ẩn có thể thay PCA tùy dữ liệu:<br><b>Factor Analysis</b> (nhân tố ẩn), <b>ICA</b> (tách tín hiệu độc lập), và <b>LSA</b> (rút gọn văn bản).",
    "memoryTip": "Bộ ba thay PCA: Factor Analysis, ICA, LSA → Tất cả."
  },
  {
    "id": "wiley-5-4",
    "source": "wiley",
    "label": "Wiley 5.4",
    "topicId": 1,
    "isCalc": false,
    "question": "Đại lượng nào sau đây dùng để đo độ phân tán (<em>spread</em>) của dữ liệu?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Trung bình (<em>Mean</em>)"
      },
      {
        "key": "B",
        "text": "Phương sai (<em>Variance</em>)"
      },
      {
        "key": "C",
        "text": "Hiệp phương sai (<em>Covariance</em>)"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "<b>Phương sai (Variance)</b> đo xem các điểm dữ liệu nằm tản mác xa hay tụ sát quanh trung bình (độ trải rộng / spread).<br>Còn Mean đo vị trí trung tâm, Covariance đo quan hệ giữa 2 biến.",
    "memoryTip": "Trung tâm = Mean; Độ trải rộng (spread) = Variance."
  },
  {
    "id": "wiley-5-5",
    "source": "wiley",
    "label": "Wiley 5.5",
    "topicId": 1,
    "isCalc": false,
    "question": "Phương pháp nào sau đây <strong>không phải</strong> là một phương pháp tiền xử lý dữ liệu?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Làm sạch dữ liệu (<em>Data cleaning</em>)"
      },
      {
        "key": "B",
        "text": "Tích hợp dữ liệu (<em>Data integration</em>)"
      },
      {
        "key": "C",
        "text": "Biến đổi dữ liệu (<em>Data transformation</em>)"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "Lỗi biên tập sách Wiley: cả A, B, C đều LÀ bước tiền xử lý chuẩn; sách gõ nhầm 'All' thay vì 'None' và chốt D.",
    "explain": "4 bước tiền xử lý chuẩn gồm: <b>Làm sạch (Cleaning)</b>, <b>Tích hợp (Integration)</b>, <b>Biến đổi (Transformation)</b> và <b>Giảm chiều (Reduction)</b>.<br>Vì A, B, C đều là tiền xử lý nên câu gốc bị lỗi đề (sách chốt D).",
    "memoryTip": "4 bước tiền xử lý: Cleaning – Integration – Transformation – Reduction."
  },
  {
    "id": "wiley-6-1",
    "source": "wiley",
    "label": "Wiley 6.1",
    "topicId": 2,
    "isCalc": false,
    "question": "Học không giám sát (<em>unsupervised learning</em>) là gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Các đặc trưng của một nhóm không được nêu rõ ràng"
      },
      {
        "key": "B",
        "text": "Số lượng nhóm có thể chưa biết trước"
      },
      {
        "key": "C",
        "text": "Cả (A) và (B)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "Sách Wiley in nhầm đáp án D, nhưng đúng định nghĩa học không giám sát thì cả A (chưa rõ đặc trưng nhóm) và B (chưa chắc số nhóm) đều đúng (C).",
    "explain": "Trong học không giám sát, ta chỉ đưa dữ liệu thô chưa gắn nhãn vào máy.<br>Do đó ta <b>không nêu rõ đặc trưng từng nhóm trước (A)</b> và <b>có thể chưa biết trước số nhóm (B)</b>.",
    "memoryTip": "Không giám sát = chưa rõ nhãn nhóm lẫn số nhóm (Cả A, B)."
  },
  {
    "id": "wiley-6-2",
    "source": "wiley",
    "label": "Wiley 6.2",
    "topicId": 2,
    "isCalc": false,
    "question": "Sự truyền tín hiệu tại khớp thần kinh (<em>synapse</em>) trong nơ-ron sinh học là một:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Quá trình vật lý (<em>Physical process</em>)"
      },
      {
        "key": "B",
        "text": "Quá trình hóa học (<em>Chemical process</em>)"
      },
      {
        "key": "C",
        "text": "Cả (A) và (B)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Ở khe khớp thần kinh (<em>synapse</em>), nơ-ron giải phóng các <b>chất dẫn truyền thần kinh</b> để truyền tín hiệu sang nơ-ron kế tiếp — đây là một <b>quá trình hóa học</b>.",
    "memoryTip": "Truyền qua khe synapse = dùng chất dẫn truyền → quá trình hóa học."
  },
  {
    "id": "wiley-6-3",
    "source": "wiley",
    "label": "Wiley 6.3",
    "topicId": 2,
    "isCalc": false,
    "question": "Chức năng của sợi nhánh (<em>dendrite</em>) trong nơ-ron là đóng vai trò như một:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Bộ thu nhận (<em>Receptor</em>)"
      },
      {
        "key": "B",
        "text": "Bộ phát (<em>Transmitter</em>)"
      },
      {
        "key": "C",
        "text": "Cả (A) và (B)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Các sợi nhánh (<em>dendrites</em>) giống như \"ăng-ten đầu vào\" của nơ-ron, làm nhiệm vụ <b>thu nhận tín hiệu</b> từ các nơ-ron khác đưa về thân tế bào (còn sợi trục <em>axon</em> mới là dây phát đi).",
    "memoryTip": "Dendrite (sợi nhánh) = đầu thu nhận; Axon (sợi trục) = dây phát đi."
  },
  {
    "id": "wiley-6-4",
    "source": "wiley",
    "label": "Wiley 6.4",
    "topicId": 2,
    "isCalc": false,
    "question": "Quá trình học (<em>learning</em>) trong mạng nơ-ron là một:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Quá trình chậm (<em>Slow process</em>)"
      },
      {
        "key": "B",
        "text": "Quá trình nhanh (<em>Fast process</em>)"
      },
      {
        "key": "C",
        "text": "Quá trình trung bình (<em>Moderate process</em>)"
      },
      {
        "key": "D",
        "text": "Có thể nhanh hoặc chậm"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Mạng nơ-ron phải chạy qua <b>hàng trăm, hàng nghìn vòng lặp</b>, mỗi vòng chỉ nhích trọng số một chút để giảm dần sai số.<br>Vì vậy quá trình học (huấn luyện) là một <b>quá trình chậm (Slow process)</b>.",
    "memoryTip": "Mạng nơ-ron: huấn luyện (học) CHẬM, nhưng lúc dự đoán lại NHANH."
  },
  {
    "id": "wiley-6-5",
    "source": "wiley",
    "label": "Wiley 6.5",
    "topicId": 2,
    "isCalc": false,
    "question": "Sự thay đổi của vector trọng số (<em>weight vector</em>) phụ thuộc vào tham số nào?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Hệ số học (<em>Learning constant / rate</em>)"
      },
      {
        "key": "B",
        "text": "Vector đầu vào (<em>Input vector</em>)"
      },
      {
        "key": "C",
        "text": "Tín hiệu học (<em>Learning signal</em>)"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Công thức cập nhật trọng số của mạng nơ-ron là <code>Δw = c · r · x</code>.<br>Nó phụ thuộc đủ cả 3: <b>hệ số học (c)</b>, <b>tín hiệu học (r)</b> và <b>vector đầu vào (x)</b>.",
    "memoryTip": "Nhớ Δw = c·r·x → phụ thuộc cả 3 yếu tố!"
  },
  {
    "id": "wiley-6-6",
    "source": "wiley",
    "label": "Wiley 6.6",
    "topicId": 2,
    "isCalc": false,
    "question": "Những phát biểu nào sau đây là ưu điểm của mạng nơ-ron so với máy tính truyền thống?",
    "extraHtml": "<ul><li><strong>(i)</strong> Mạng nơ-ron có khả năng học từ ví dụ (<em>learn by example</em>).</li><li><strong>(ii)</strong> Mạng nơ-ron có khả năng chịu lỗi tốt hơn (<em>more fault tolerant</em>).</li><li><strong>(iii)</strong> Mạng nơ-ron phù hợp hơn cho hoạt động thời gian thực nhờ tốc độ tính toán song song cao.</li></ul>",
    "options": [
      {
        "key": "A",
        "text": "(i) và (ii)"
      },
      {
        "key": "B",
        "text": "(i) và (iii)"
      },
      {
        "key": "C",
        "text": "Cả ba phát biểu đều đúng"
      },
      {
        "key": "D",
        "text": "Không có phát biểu nào đúng"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Mạng nơ-ron vượt trội máy tính lập trình cứng ở cả 3 điểm: <b>tự học từ ví dụ</b>, <b>chịu lỗi tốt</b> (nhiễu nhẹ không làm sập mạng), và <b>tính song song nhanh</b> hợp thời gian thực.",
    "memoryTip": "3 ưu điểm ANN: Học ví dụ, chịu lỗi tốt, chạy song song nhanh."
  },
  {
    "id": "wiley-7-1",
    "source": "wiley",
    "label": "Wiley 7.1",
    "topicId": 1,
    "isCalc": false,
    "question": "Loại biểu đồ nào phù hợp nhất để kiểm tra mối quan hệ tuyến tính giữa biến phụ thuộc liên tục <code>y</code> và biến độc lập liên tục <code>x</code>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Biểu đồ phân tán (<em>Scatter plot</em>)"
      },
      {
        "key": "B",
        "text": "Biểu đồ cột (<em>Barchart</em>)"
      },
      {
        "key": "C",
        "text": "Biểu đồ tần suất (<em>Histograms</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "<b>Biểu đồ phân tán (Scatter plot)</b> chấm từng cặp tọa độ <code>(x, y)</code> lên mặt phẳng.<br>Nhìn đám mây điểm có xếp thành vệt thẳng hay không là thấy ngay quan hệ tuyến tính giữa 2 biến.",
    "memoryTip": "Soi quan hệ 2 biến số liên tục (x, y) → Scatter plot."
  },
  {
    "id": "wiley-7-2",
    "source": "wiley",
    "label": "Wiley 7.2",
    "topicId": 1,
    "isCalc": false,
    "question": "Hệ số tương quan giữa tuổi và sức khỏe của một người được tính ra là <code>-1.09</code>. Dựa trên kết quả này, bạn sẽ nói gì với bác sĩ?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Tuổi là biến dự báo tốt cho sức khỏe và có tương quan dương."
      },
      {
        "key": "B",
        "text": "Tuổi là biến dự báo kém cho sức khỏe và có tương quan âm."
      },
      {
        "key": "C",
        "text": "Tuổi là biến dự báo tốt cho sức khỏe và có tương quan âm."
      },
      {
        "key": "D",
        "text": "Tuổi là biến dự báo kém cho sức khỏe và có tương quan dương."
      }
    ],
    "answer": "C",
    "bookAnswerNote": "Lỗi toán học sách Wiley: hệ số tương quan r luôn nằm trong [-1, +1] nên -1.09 là tính sai, nhưng đề không có đáp án báo sai và sách chấm C.",
    "explain": "Chuẩn toán học: <code>-1 ≤ r ≤ +1</code> nên <code>-1.09</code> là tính sai (gặp đề có câu \"không hợp lệ\" thì chọn ngay).<br>Trong 4 lựa chọn của sách, dấu âm là <b>tương quan âm</b> và độ lớn cao là <b>dự báo tốt</b>.",
    "memoryTip": "Chuẩn -1 ≤ r ≤ 1; gặp đề Wiley ép chọn → C."
  },
  {
    "id": "wiley-7-3",
    "source": "wiley",
    "label": "Wiley 7.3",
    "topicId": 1,
    "isCalc": false,
    "question": "Bạn cần ước lượng bao nhiêu hệ số (<em>coefficients</em>) cho một mô hình hồi quy tuyến tính đơn giản (một biến độc lập)?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "3"
      },
      {
        "key": "D",
        "text": "4"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Phương trình đường thẳng 1 biến là <code>y = β<sub>0</sub> + β<sub>1</sub>x</code>.<br>Ta cần ước lượng đúng <b>2 hệ số</b>: hệ số chặn <code>β<sub>0</sub></code> (cắt trục tung) và hệ số góc <code>β<sub>1</sub></code> (độ dốc).",
    "memoryTip": "y = β₀ + β₁x → luôn cần 2 hệ số (chặn + dốc)."
  },
  {
    "id": "wiley-7-4",
    "source": "wiley",
    "label": "Wiley 7.4",
    "topicId": 1,
    "isCalc": true,
    "question": "Đồ thị đường hồi quy dự đoán <code>Y</code> từ <code>X</code> tại <code>x = 1, 2, 3, 4, 5</code> có các phần dư (<em>residuals</em>) lần lượt là <code>-0.2</code>, <code>0.4</code>, <code>-0.8</code>, <code>1.3</code>, <code>-0.7</code>. Tính tổng bình phương sai số (<strong>SSE</strong> — <em>Sum of Squared Errors</em>).",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "3.02"
      },
      {
        "key": "B",
        "text": "0.75"
      },
      {
        "key": "C",
        "text": "1.01"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "• Công thức: <code>SSE = Σ(phần dư)<sup>2</sup></code> (bình phương từng số rồi cộng tổng)<br>• Tính: <code>(-0.2)<sup>2</sup> + 0.4<sup>2</sup> + (-0.8)<sup>2</sup> + 1.3<sup>2</sup> + (-0.7)<sup>2</sup></code><br>• Kết quả: <code>0.04 + 0.16 + 0.64 + 1.69 + 0.49</code> = <b>3.02</b>",
    "memoryTip": "SSE = bình phương từng phần dư rồi cộng tổng (không chia n)."
  },
  {
    "id": "wiley-7-5",
    "source": "wiley",
    "label": "Wiley 7.5",
    "topicId": 1,
    "isCalc": false,
    "question": "Trên biểu đồ phân tán dữ liệu kèm đường hồi quy nét đứt, có 4 điểm in đậm: <code>a</code> gần <code>(-3, -2)</code> sát đường hồi quy, <code>b</code> gần <code>(0, 3)</code> trong cụm trung tâm, <code>c</code> gần <code>(5, 6)</code> sát đường hồi quy, và <code>d</code> tại <code>(8, 0)</code> nằm tách biệt rất xa đường hồi quy (ngoại lệ có đòn bẩy cao). Loại bỏ điểm nào sẽ ảnh hưởng lớn nhất đến đường hồi quy?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "a"
      },
      {
        "key": "B",
        "text": "b"
      },
      {
        "key": "C",
        "text": "c"
      },
      {
        "key": "D",
        "text": "d"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Hồi quy tuyến tính tối thiểu hóa bình phương khoảng cách nên rất sợ <b>điểm lạc loài (outlier)</b> nằm xa rìa trục X.<br>Điểm <b>d(8, 0)</b> vừa xa đầu mút vừa lệch hẳn xu hướng, nên bỏ nó đường thẳng đổi mạnh nhất.",
    "memoryTip": "Điểm lạc loài xa rìa có đòn bẩy kéo lệch đường thẳng mạnh nhất."
  },
  {
    "id": "wiley-8-1",
    "source": "wiley",
    "label": "Wiley 8.1",
    "topicId": 5,
    "isCalc": false,
    "question": "Chúng ta sử dụng phương pháp nào sau đây để khớp dữ liệu tốt nhất trong hồi quy logistic?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Bình phương sai số tối thiểu (<em>Least square error</em>)"
      },
      {
        "key": "B",
        "text": "Ước lượng hợp lý cực đại (<em>Maximum likelihood</em>)"
      },
      {
        "key": "C",
        "text": "Khoảng cách Jaccard (<em>Jaccard distance</em>)"
      },
      {
        "key": "D",
        "text": "Cả (A) và (B)"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Hồi quy logistic dự đoán xác suất (0 đến 1) nên không dùng bình phương sai số (MSE) như hồi quy tuyến tính.<br>Nó dùng <b>Ước lượng hợp lý cực đại (Maximum likelihood)</b> để xác suất khớp nhãn thật cao nhất.",
    "memoryTip": "Tuyến tính dùng Least Squares; Logistic dùng Maximum Likelihood (MLE)."
  },
  {
    "id": "wiley-8-2",
    "source": "wiley",
    "label": "Wiley 8.2",
    "topicId": 5,
    "isCalc": false,
    "question": "Phát biểu nào sau đây đúng về hàm logistic đối với mọi giá trị <code>x</code>, biết <code>Logistic(x)</code> là hàm logistic, <code>Logit(x)</code> là hàm logit, và <code>Logit_inv(x)</code> là hàm ngược logit?",
    "extraHtml": "<table><thead><tr><th>Hàm</th><th>Ý nghĩa ánh xạ</th></tr></thead><tbody><tr><td><code>Logit(p) = ln(p / (1 − p))</code></td><td>Đổi xác suất <code>p ∈ (0, 1)</code> → số thực <code>(-∞, +∞)</code></td></tr><tr><td><code>Logistic(x) = 1 / (1 + e<sup>−x</sup>)</code></td><td>Đổi số thực <code>x ∈ (-∞, +∞)</code> → xác suất <code>p ∈ (0, 1)</code></td></tr></tbody></table>",
    "options": [
      {
        "key": "A",
        "text": "<code>Logistic(x) = Logit(x)</code>"
      },
      {
        "key": "B",
        "text": "<code>Logistic(x) = Logit_inv(x)</code>"
      },
      {
        "key": "C",
        "text": "<code>Logit_inv(x) = Logit(x)</code>"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "Sách Wiley in nhầm đáp án A, nhưng đúng toán học hàm Logistic (Sigmoid) là hàm ngược của Logit nên phải là B.",
    "explain": "<b>Logit</b> đổi xác suất <code>(0, 1)</code> thành số thực <code>(-∞, +∞)</code>.<br><b>Logistic (Sigmoid)</b> làm đúng chiều ngược lại: ép số thực về lại xác suất <code>(0, 1)</code> → nên <code>Logistic(x) = Logit_inv(x)</code>.",
    "memoryTip": "Logistic và Logit đi ngược chiều nhau → Logistic = Logit_inv."
  },
  {
    "id": "wiley-8-3",
    "source": "wiley",
    "label": "Wiley 8.3",
    "topicId": 5,
    "isCalc": false,
    "question": "Giả sử bạn áp dụng hồi quy logistic lên tập dữ liệu và thu được độ chính xác huấn luyện là <code>X</code> và độ chính xác kiểm tra là <code>Y</code>. Bây giờ bạn thêm vài đặc trưng mới vào cùng tập dữ liệu đó. Chọn phương án chính xác nhất:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Độ chính xác huấn luyện tăng lên"
      },
      {
        "key": "B",
        "text": "Độ chính xác huấn luyện tăng lên hoặc giữ nguyên"
      },
      {
        "key": "C",
        "text": "Độ chính xác kiểm tra giảm đi"
      },
      {
        "key": "D",
        "text": "Độ chính xác kiểm tra tăng lên hoặc giữ nguyên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "Sách Wiley ghi cả A và B, nhưng chính xác nhất là B ('tăng hoặc giữ nguyên') vì đặc trưng vô dụng có thể nhận trọng số 0.",
    "explain": "Trên <b>tập huấn luyện</b>, thêm đặc trưng có ích thì độ chính xác <b>tăng</b>; nếu đặc trưng vô dụng thì máy gán trọng số 0 nên độ chính xác <b>giữ nguyên</b>.<br>Còn trên tập kiểm tra thì chưa chắc (có thể giảm vì quá khớp).",
    "memoryTip": "Thêm đặc trưng → điểm Train tăng hoặc giữ nguyên; Test hên xui."
  },
  {
    "id": "wiley-8-4",
    "source": "wiley",
    "label": "Wiley 8.4",
    "topicId": 5,
    "isCalc": false,
    "question": "Cho đồ thị hai mô hình logistic ứng với phần tuyến tính <code>β<sub>0</sub> + β<sub>1</sub>X</code>: <strong>đường nét liền</strong> tăng dần từ <code>0</code> lên <code>1</code> khi <code>X</code> tăng, còn <strong>đường nét đứt</strong> giảm dần từ <code>1</code> về <code>0</code> khi <code>X</code> tăng. Phát biểu nào đúng về hệ số <code>β<sub>1</sub></code>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "β<sub>1</sub> của đường nét liền lớn hơn đường nét đứt"
      },
      {
        "key": "B",
        "text": "β<sub>1</sub> của đường nét liền nhỏ hơn đường nét đứt"
      },
      {
        "key": "C",
        "text": "β<sub>1</sub> của cả hai mô hình bằng nhau"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "Sách Wiley in nhầm đáp án B; thực tế đường nét liền đi lên có β₁ > 0, đường nét đứt đi xuống có β₁ < 0, nên nét liền lớn hơn (A).",
    "explain": "Đường nét liền <b>đi lên (0 → 1)</b> khi X tăng nên hệ số góc <b><code>β<sub>1</sub> &gt; 0</code></b> (dương).<br>Đường nét đứt <b>đi xuống (1 → 0)</b> nên <b><code>β<sub>1</sub> &lt; 0</code></b> (âm). Số dương luôn lớn hơn số âm!",
    "memoryTip": "Đường chữ S đi lên → β₁ dương; đi xuống → β₁ âm."
  },
  {
    "id": "wiley-8-5",
    "source": "wiley",
    "label": "Wiley 8.5",
    "topicId": 5,
    "isCalc": false,
    "question": "Cho 3 biểu đồ phân tán kèm ranh giới quyết định của hồi quy logistic: <strong>Hình A</strong> là đường thẳng đơn giản; <strong>Hình B</strong> là đường cong mượt; <strong>Hình C</strong> là đường cong uốn lượn phức tạp bao quanh từng điểm ngoại lệ. Hình nào biểu thị ranh giới quyết định bị <strong>quá khớp (<em>overfitting</em>)</strong>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "A"
      },
      {
        "key": "B",
        "text": "B"
      },
      {
        "key": "C",
        "text": "C"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "<b>Quá khớp (Overfitting)</b> giống như học vẹt: ranh giới vẽ ngoằn ngoèo cố ôm từng <b>điểm lạc loài (ngoại lệ)</b>.<br><b>Hình C</b> uốn lượn quá phức tạp để khớp mọi điểm nhiễu nên đoán kém trên dữ liệu mới.",
    "memoryTip": "Ranh giới ngoằn ngoèo ôm từng điểm lạc loài = Overfitting."
  },
  {
    "id": "wiley-8-6",
    "source": "wiley",
    "label": "Wiley 8.6",
    "topicId": 5,
    "isCalc": false,
    "question": "Giả sử một đồ thị hàm chi phí có 4 đáy thung lũng (gồm 1 cực tiểu toàn cục thấp nhất và 3 cực tiểu cục bộ cao hơn). Có bao nhiêu cực tiểu cục bộ (<em>local minima</em>) trên đồ thị?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "3"
      },
      {
        "key": "D",
        "text": "4"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Trong 4 đáy thung lũng, có <b>1 đáy sâu nhất</b> là cực tiểu toàn cục (global minimum).<br><b>3 đáy cao hơn còn lại</b> là các \"hố bẫy\" <b>cực tiểu cục bộ (local minima)</b>.",
    "memoryTip": "Tổng số đáy trừ 1 đáy sâu nhất = 3 cực tiểu cục bộ."
  },
  {
    "id": "wiley-8-7",
    "source": "wiley",
    "label": "Wiley 8.7",
    "topicId": 5,
    "isCalc": false,
    "question": "Hồi quy logistic thuộc loại thuật toán nào?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Hồi quy có giám sát (<em>Supervised regression</em>)"
      },
      {
        "key": "B",
        "text": "Phân loại có giám sát (<em>Supervised classification</em>)"
      },
      {
        "key": "C",
        "text": "Học không giám sát (<em>Unsupervised learning</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Đừng bị cái tên \"Hồi quy\" đánh lừa! Logistic tính ra xác suất rồi so ngưỡng (như 0.5) để chia vào các <b>nhãn lớp rời rạc</b> (Có/Không).<br>Vì vậy nó là thuật toán <b>Phân loại có giám sát</b>.",
    "memoryTip": "Tên 'Hồi quy Logistic' nhưng thực chất là PHÂN LOẠI có giám sát!"
  },
  {
    "id": "wiley-8-8",
    "source": "wiley",
    "label": "Wiley 8.8",
    "topicId": 5,
    "isCalc": false,
    "question": "Một bộ phân loại hồi quy logistic chỉ dùng hai biến nhị phân <code>x<sub>1</sub>, x<sub>2</sub> ∈ {0, 1}</code> có thể phân loại hoàn hảo tập dữ liệu dạng <strong>XNOR</strong> sau đây không?",
    "extraHtml": "<table><thead><tr><th>x<sub>1</sub></th><th>x<sub>2</sub></th><th>Nhãn lớp</th></tr></thead><tbody><tr><td><code>0</code></td><td><code>0</code></td><td><strong>+</strong></td></tr><tr><td><code>1</code></td><td><code>1</code></td><td><strong>+</strong></td></tr><tr><td><code>0</code></td><td><code>1</code></td><td><strong>−</strong></td></tr><tr><td><code>1</code></td><td><code>0</code></td><td><strong>−</strong></td></tr></tbody></table>",
    "options": [
      {
        "key": "A",
        "text": "Không. Các mẫu không khả tách tuyến tính (<em>not linearly separable</em>)"
      },
      {
        "key": "B",
        "text": "Có. Không cần khái niệm khả tách tuyến tính ở đây"
      },
      {
        "key": "C",
        "text": "Không thể dùng hồi quy logistic trong tình huống này"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "Sách Wiley in đáp án C, nhưng chính xác hơn là A vì lý do trực tiếp là dữ liệu XNOR không khả tách tuyến tính (thêm đặc trưng x₁·x₂ vẫn giải được).",
    "explain": "Trên hình vuông 4 góc, hai dấu <b>+</b> nằm chéo nhau và hai dấu <b>−</b> cũng nằm chéo nhau.<br>Hồi quy logistic gốc chỉ kẻ được <b>1 đường thẳng duy nhất</b> nên không tách nổi → <b>không khả tách tuyến tính</b>.",
    "memoryTip": "XOR/XNOR có nhãn nằm chéo → 1 đường thẳng không tách được!"
  },
  {
    "id": "wiley-9-1",
    "source": "wiley",
    "label": "Wiley 9.1",
    "topicId": 6,
    "isCalc": false,
    "question": "Cây quyết định (<em>decision tree</em>) là gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Một lưu đồ (<em>Flowchart</em>)"
      },
      {
        "key": "B",
        "text": "Cấu trúc mà nút trong (<em>internal node</em>) biểu diễn phép kiểm tra trên một thuộc tính, mỗi nhánh biểu diễn kết quả kiểm tra, và mỗi nút lá (<em>leaf node</em>) biểu diễn nhãn lớp"
      },
      {
        "key": "C",
        "text": "Là lưu đồ và có cấu trúc mà nút trong biểu diễn phép kiểm tra trên một thuộc tính, mỗi nhánh biểu diễn kết quả kiểm tra, và mỗi nút lá biểu diễn nhãn lớp"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Cây quyết định giống một <b>lưu đồ hỏi–đáp (flowchart)</b> gồm đủ 3 phần: <b>nút trong</b> đặt câu hỏi thuộc tính, <b>nhánh</b> là kết quả kiểm tra, và <b>nút lá</b> chốt nhãn lớp.<br>Phương án C mô tả đầy đủ nhất.",
    "memoryTip": "Cây quyết định = Lưu đồ: Nút hỏi, nhánh kết quả, lá chốt nhãn."
  },
  {
    "id": "wiley-9-2",
    "source": "wiley",
    "label": "Wiley 9.2",
    "topicId": 6,
    "isCalc": false,
    "question": "Những ý nào sau đây là ưu điểm của cây quyết định?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Có thể thêm các kịch bản có thể xảy ra"
      },
      {
        "key": "B",
        "text": "Là mô hình hộp trắng (<em>white box model</em>), dễ giải thích"
      },
      {
        "key": "C",
        "text": "Có thể xác định giá trị xấu nhất, tốt nhất và kỳ vọng cho các kịch bản khác nhau"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Cây quyết định là <b>mô hình hộp trắng (white box)</b> rất dễ đọc luật <code>Nếu... thì...</code>, dễ <b>thêm kịch bản mới</b>, và lần theo nhánh tính ngay được <b>kịch bản tốt nhất, xấu nhất, kỳ vọng</b>.",
    "memoryTip": "Cây quyết định = Hộp trắng dễ hiểu, dễ thêm và tính kịch bản."
  },
  {
    "id": "wiley-9-3",
    "source": "wiley",
    "label": "Wiley 9.3",
    "topicId": 6,
    "isCalc": false,
    "question": "Nút quyết định (<em>decision node</em>) trong cây quyết định minh họa điều gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Mô tả quy trình dữ liệu"
      },
      {
        "key": "B",
        "text": "Điều kiện kiểm tra (<em>Test specification</em>)"
      },
      {
        "key": "C",
        "text": "Lớp của mẫu dữ liệu"
      },
      {
        "key": "D",
        "text": "Mô tả giá trị dữ liệu"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "<b>Nút quyết định</b> là nơi đặt <b>điều kiện kiểm tra (test specification)</b> trên một thuộc tính (ví dụ <code>Tuổi &lt; 30?</code>) để rẽ nhánh.<br>Còn nơi ghi nhãn lớp là <b>nút lá</b>.",
    "memoryTip": "Nút quyết định = đặt điều kiện kiểm tra; Nút lá = chốt lớp."
  },
  {
    "id": "wiley-9-4",
    "source": "wiley",
    "label": "Wiley 9.4",
    "topicId": 6,
    "isCalc": false,
    "question": "Trong hình dữ liệu 2 chiều <code>(x<sub>1</sub>, x<sub>2</sub>)</code> có 3 điểm <code>+1</code> và 3 điểm <code>-1</code>, đường chia đứng <code>x<sub>1</sub> = x<sub>11</sub></code> gán bên trái là <code>+1</code> và bên phải là <code>-1</code>. Bên trái có 3 điểm <code>+1</code> và <strong>1 điểm <code>-1</code></strong>; bên phải có 2 điểm <code>-1</code>. Có bao nhiêu điểm bị phân loại sai?",
    "extraHtml": "<table><thead><tr><th>Vùng chia</th><th>Nhãn dự đoán</th><th>Thực tế trong vùng</th><th>Số điểm sai</th></tr></thead><tbody><tr><td>Bên trái (<code>x<sub>1</sub> &lt; x<sub>11</sub></code>)</td><td><code>+1</code></td><td>3 điểm <code>+1</code>, <strong>1 điểm <code>-1</code></strong></td><td><strong>1</strong></td></tr><tr><td>Bên phải (<code>x<sub>1</sub> &gt; x<sub>11</sub></code>)</td><td><code>-1</code></td><td>2 điểm <code>-1</code></td><td><strong>0</strong></td></tr></tbody></table>",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "3"
      },
      {
        "key": "D",
        "text": "4"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Đếm số điểm \"lạc màu\" ở hai bên vạch chia:<br>• Bên phải (gán <code>-1</code>): 2 điểm <code>-1</code> → <b>0 sai</b>.<br>• Bên trái (gán <code>+1</code>): 3 điểm <code>+1</code> và <b>1 điểm <code>-1</code></b> → <b>1 sai</b>.",
    "memoryTip": "Đếm điểm khác nhãn vùng đó: trái sai 1, phải sai 0."
  },
  {
    "id": "wiley-9-5",
    "source": "wiley",
    "label": "Wiley 9.5",
    "topicId": 6,
    "isCalc": false,
    "question": "Tiếp tục Câu 9.4 (điểm <code>-1</code> bị gán sai có hoành độ <code>x<sub>1</sub></code> nằm kẹp giữa hai điểm <code>+1</code>), điểm chia nào trên đặc trưng <code>x<sub>1</sub></code> sẽ phân loại đúng toàn bộ dữ liệu chỉ bằng một lát cắt đứng?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Lớn hơn x<sub>11</sub>"
      },
      {
        "key": "B",
        "text": "Nhỏ hơn x<sub>11</sub>"
      },
      {
        "key": "C",
        "text": "Bằng x<sub>11</sub>"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "Trên trục <code>x<sub>1</sub></code>, điểm <code>-1</code> nằm kẹp giữa hai điểm <code>+1</code>: <code>[ +1 ] — [ -1 ] — [ +1 ]</code>.<br>Dù kéo vạch cắt đứng sang trái hay phải, <b>một nhát cắt đứng duy nhất không thể</b> tách sạch cả 3 điểm.",
    "memoryTip": "Điểm (-1) kẹp giữa hai (+1) → 1 nhát cắt đứng không tách được!"
  },
  {
    "id": "wiley-9-6",
    "source": "wiley",
    "label": "Wiley 9.6",
    "topicId": 6,
    "isCalc": false,
    "question": "Trong tình huống nào <strong>tỷ số thu lợi thông tin (<em>gain ratio</em>)</strong> được ưu tiên hơn <strong>độ lợi thông tin (<em>information gain</em>)</strong>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Khi biến phân loại có rất nhiều giá trị/nhóm (<em>very large number of categories</em>)"
      },
      {
        "key": "B",
        "text": "Khi biến phân loại có rất ít giá trị/nhóm"
      },
      {
        "key": "C",
        "text": "Cả (A) và (B)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "<b>Information Gain</b> thiên vị các cột có <b>rất nhiều giá trị khác nhau</b> (như Mã SV, CCCD) vì chia vụn ra vô số nhánh gây học vẹt.<br><b>Gain Ratio</b> phạt lỗi chia quá nhiều nhánh nên khắc phục tốt tình huống này.",
    "memoryTip": "Cột quá nhiều giá trị (như ID) → dùng Gain Ratio thay Information Gain."
  },
  {
    "id": "wiley-10-1",
    "source": "wiley",
    "label": "Wiley 10.1",
    "topicId": 5,
    "isCalc": false,
    "question": "Sai số tổng quát hóa (<em>generalization error</em>) đối với SVM có nghĩa là gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Thước đo khoảng cách từ siêu phẳng đến các vector hỗ trợ"
      },
      {
        "key": "B",
        "text": "Thước đo mức độ chính xác của SVM khi dự đoán trên dữ liệu chưa từng thấy (<em>unseen data</em>)"
      },
      {
        "key": "C",
        "text": "Tổng lượng sai số"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "\"Tổng quát hóa\" là khả năng làm tốt bài thi thật trên dữ liệu chưa từng gặp.<br>Do đó <b>sai số tổng quát hóa</b> đo mức độ dự đoán chính xác của SVM trên <b>dữ liệu mới chưa từng thấy (unseen data)</b>.",
    "memoryTip": "Generalization = khả năng đoán đúng trên dữ liệu mới (unseen data)."
  },
  {
    "id": "wiley-10-2",
    "source": "wiley",
    "label": "Wiley 10.2",
    "topicId": 5,
    "isCalc": false,
    "question": "Lề cứng (<em>hard margin</em>) trong SVM có nghĩa là gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "SVM cho phép rất ít (hoặc không) sai số trong phân loại"
      },
      {
        "key": "B",
        "text": "SVM cho phép lượng sai số phân loại lớn"
      },
      {
        "key": "C",
        "text": "Cả hai ý trên"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "<b>Lề cứng (Hard margin)</b> đặt \"luật thép\" cho mặt phẳng ngăn cách: <b>tuyệt đối không cho phép (hoặc rất ít)</b> điểm nào lấn lề hay bị xếp sai lớp trên tập huấn luyện.",
    "memoryTip": "Hard margin = luật cứng, gần như KHÔNG tha thứ sai số nào."
  },
  {
    "id": "wiley-10-3",
    "source": "wiley",
    "label": "Wiley 10.3",
    "topicId": 5,
    "isCalc": false,
    "question": "Độ phức tạp thời gian tối thiểu để huấn luyện SVM là <code>O(n<sup>2</sup>)</code>. Theo thực tế này, kích thước tập dữ liệu nào <strong>không phù hợp nhất</strong> với SVM?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Tập dữ liệu lớn (<em>Large datasets</em>)"
      },
      {
        "key": "B",
        "text": "Tập dữ liệu nhỏ (<em>Small datasets</em>)"
      },
      {
        "key": "C",
        "text": "Tập dữ liệu cỡ trung bình (<em>Medium sized datasets</em>)"
      },
      {
        "key": "D",
        "text": "Kích thước không quan trọng"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Độ phức tạp <code>O(n<sup>2</sup>)</code> nghĩa là số mẫu tăng 10 lần thì thời gian chạy tăng <b>100 lần</b>.<br>Vì vậy SVM chạy rất chậm và tốn RAM với <b>tập dữ liệu lớn (Large datasets)</b>.",
    "memoryTip": "Thời gian tăng theo O(n²) → SVM rất ngại tập dữ liệu LỚN."
  },
  {
    "id": "wiley-10-4",
    "source": "wiley",
    "label": "Wiley 10.4",
    "topicId": 5,
    "isCalc": false,
    "question": "SVM kém hiệu quả hơn khi:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Dữ liệu khả tách tuyến tính"
      },
      {
        "key": "B",
        "text": "Dữ liệu sạch và sẵn sàng sử dụng"
      },
      {
        "key": "C",
        "text": "Dữ liệu có nhiều nhiễu và chứa các điểm chồng lấn giữa các lớp (<em>noisy and overlapping points</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "SVM cần một \"hành lang trống\" rõ ràng giữa hai lớp để đặt mặt phẳng ngăn cách.<br>Khi dữ liệu <b>nhiều nhiễu và các lớp chồng lấn nhau</b>, SVM rất khó vẽ lề đẹp nên hiệu quả giảm mạnh.",
    "memoryTip": "SVM thích dữ liệu sạch tách rõ; kém nhất khi NHIỄU và CHỒNG LẤN."
  },
  {
    "id": "wiley-10-5",
    "source": "wiley",
    "label": "Wiley 10.5",
    "topicId": 5,
    "isCalc": false,
    "question": "Những ứng dụng nào sau đây là ứng dụng thực tế của SVM?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Phân loại văn bản và siêu văn bản"
      },
      {
        "key": "B",
        "text": "Phân loại ảnh"
      },
      {
        "key": "C",
        "text": "Phân nhóm các bài báo"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "SVM rất mạnh với dữ liệu nhiều đặc trưng (nhiều chiều), nên ứng dụng rộng rãi ở cả 3 mảng: <b>phân loại văn bản/web</b>, <b>phân loại ảnh</b> và <b>phân nhóm bài báo</b>.",
    "memoryTip": "SVM mạnh nhiều chiều → cân tốt Văn bản + Ảnh + Bài báo."
  },
  {
    "id": "wiley-11-1",
    "source": "wiley",
    "label": "Wiley 11.1",
    "topicId": 10,
    "isCalc": false,
    "question": "Các xác suất trong định lý Bayes được cập nhật dựa trên thông tin mới có được gọi là:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Xác suất độc lập (<em>Independent probabilities</em>)"
      },
      {
        "key": "B",
        "text": "Xác suất hậu nghiệm (<em>Posterior probabilities</em>)"
      },
      {
        "key": "C",
        "text": "Xác suất nội (<em>Interior probabilities</em>)"
      },
      {
        "key": "D",
        "text": "Xác suất phụ thuộc (<em>Dependent probabilities</em>)"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Trong định lý Bayes: niềm tin ban đầu trước khi có dữ liệu là <em>tiên nghiệm (prior)</em>; còn xác suất đã được <b>cập nhật sau khi có thông tin/bằng chứng mới</b> gọi là <b>xác suất hậu nghiệm (posterior)</b>.",
    "memoryTip": "Cập nhật sau khi có thông tin mới = Hậu nghiệm (Posterior)."
  },
  {
    "id": "wiley-11-2",
    "source": "wiley",
    "label": "Wiley 11.2",
    "topicId": 3,
    "isCalc": false,
    "question": "Độ đo khoảng cách nào sau đây <strong>không thể</strong> sử dụng trong k-NN?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Manhattan"
      },
      {
        "key": "B",
        "text": "Minkowski"
      },
      {
        "key": "C",
        "text": "Jaccard"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "Lỗi biên tập sách Wiley: cả Manhattan, Minkowski và Jaccard đều DÙNG ĐƯỢC trong k-NN; sách in nhầm D thành 'All' thay vì 'None'.",
    "explain": "k-NN dùng được đủ loại thước đo khoảng cách: <b>Manhattan</b> và <b>Minkowski</b> cho dữ liệu số, còn <b>Jaccard</b> cho dữ liệu tập hợp/nhị phân.<br>Cả A, B, C đều dùng được nên câu gốc bị lỗi gõ nhầm đáp án D.",
    "memoryTip": "k-NN dùng được tuốt: Euclid, Manhattan, Minkowski lẫn Jaccard!"
  },
  {
    "id": "wiley-11-3",
    "source": "wiley",
    "label": "Wiley 11.3",
    "topicId": 3,
    "isCalc": false,
    "question": "Phát biểu nào sau đây đúng về thuật toán <strong>k-NN</strong>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Có thể dùng cho bài toán phân loại (<em>classification</em>)"
      },
      {
        "key": "B",
        "text": "Có thể dùng cho bài toán hồi quy (<em>regression</em>)"
      },
      {
        "key": "C",
        "text": "Cả (A) và (B)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "k-NN tìm <code>k</code> hàng xóm gần nhất để đoán nên làm được <b>cả 2 bài toán</b>:<br><b>Phân loại</b> thì cho hàng xóm bỏ phiếu đa số; <b>Hồi quy</b> thì lấy trung bình giá trị của họ.",
    "memoryTip": "k-NN đa năng: Phân loại (bỏ phiếu) + Hồi quy (trung bình)."
  },
  {
    "id": "wiley-11-4",
    "source": "wiley",
    "label": "Wiley 11.4",
    "topicId": 3,
    "isCalc": true,
    "question": "Khoảng cách Euclid giữa hai điểm dữ liệu <code>A(1, 3)</code> và <code>B(2, 3)</code> là bao nhiêu?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "8"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "• Công thức Euclid: <code>d = √((x<sub>2</sub> − x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> − y<sub>1</sub>)<sup>2</sup>)</code><br>• Tính: <code>d = √((2 − 1)<sup>2</sup> + (3 − 3)<sup>2</sup>) = √(1 + 0)</code> = <b>1</b>",
    "memoryTip": "Euclid = Pytago: căn bậc hai tổng bình phương hiệu tọa độ."
  },
  {
    "id": "wiley-11-5",
    "source": "wiley",
    "label": "Wiley 11.5",
    "topicId": 3,
    "isCalc": true,
    "question": "Cho tập điểm dữ liệu 2 chiều ở bảng dưới đây. Hãy dự đoán nhãn lớp cho điểm dữ liệu mới <code>(x = 1, y = 1)</code> bằng thuật toán <strong>k-NN</strong> với khoảng cách Euclid và <code>k = 3</code>:",
    "extraHtml": "<table><thead><tr><th>Nhãn lớp</th><th>Các điểm tọa độ (x, y)</th></tr></thead><tbody><tr><td><strong>Lớp +</strong></td><td><code>(0, 1)</code>, <code>(1, 0)</code>, <code>(1, 2)</code>, <code>(2, 3)</code></td></tr><tr><td><strong>Lớp ○</strong></td><td><code>(-1, 1)</code>, <code>(0, 2)</code>, <code>(1, -1)</code>, <code>(2, 2)</code></td></tr></tbody></table>",
    "options": [
      {
        "key": "A",
        "text": "Lớp +"
      },
      {
        "key": "B",
        "text": "Lớp ○"
      },
      {
        "key": "C",
        "text": "Cần thêm dữ liệu để tính toán"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "• Tới <b>Lớp +</b>: <code>(0,1), (1,0), (1,2)</code> đều cách đúng <b>d = 1</b><br>• Tới <b>Lớp ○</b>: gần nhất là <code>(0,2), (2,2)</code> cách <code>√2 ≈ 1.41</code><br>• Chọn <code>k = 3</code> hàng xóm gần nhất: cả 3/3 đều thuộc <b>Lớp +</b>",
    "memoryTip": "Lệch 1 ô ngang/dọc (d = 1) gần hơn lệch chéo (√2 ≈ 1.41)."
  },
  {
    "id": "wiley-12-1",
    "source": "wiley",
    "label": "Wiley 12.1",
    "topicId": 10,
    "isCalc": false,
    "question": "Thuật toán nào được dùng để giải bài toán suy luận xác suất theo chuỗi thời gian (<em>temporal probabilistic reasoning</em>)?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Leo đồi (<em>Hill-climbing</em>)"
      },
      {
        "key": "B",
        "text": "Mô hình Markov ẩn (<em>Hidden Markov model — HMM</em>)"
      },
      {
        "key": "C",
        "text": "Tìm kiếm theo chiều sâu (<em>Depth-first search</em>)"
      },
      {
        "key": "D",
        "text": "Tìm kiếm theo chiều rộng (<em>Breadth-first search</em>)"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "<b>Hidden Markov Model (HMM)</b> là mô hình xác suất chuyên xử lý dữ liệu diễn biến theo <b>chuỗi thời gian</b> (như giọng nói, chuỗi ký tự, chuỗi thời tiết).",
    "memoryTip": "Xác suất theo chuỗi thời gian → chốt ngay Hidden Markov Model (HMM)."
  },
  {
    "id": "wiley-12-2",
    "source": "wiley",
    "label": "Wiley 12.2",
    "topicId": 10,
    "isCalc": false,
    "question": "Trạng thái của quá trình trong HMM được mô tả bởi thành phần nào sau đây?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Biến ngẫu nhiên (<em>Random variable</em>)"
      },
      {
        "key": "B",
        "text": "Hằng ký tự (<em>Literal</em>)"
      },
      {
        "key": "C",
        "text": "Một biến ngẫu nhiên rời rạc đơn (<em>Single discrete random variable</em>)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Tại mỗi mốc thời gian trong HMM, hệ thống chỉ ở đúng một trong số hữu hạn các trạng thái rời rạc (vd: Nắng / Mưa), nên trạng thái được biểu diễn bằng <b>một biến ngẫu nhiên rời rạc đơn</b>.",
    "memoryTip": "Trạng thái trong HMM = 1 biến ngẫu nhiên rời rạc đơn."
  },
  {
    "id": "wiley-12-3",
    "source": "wiley",
    "label": "Wiley 12.3",
    "topicId": 10,
    "isCalc": false,
    "question": "Mô hình Markov ẩn (HMM) được ứng dụng ở đâu?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Nhận dạng giọng nói (<em>Speech recognition</em>)"
      },
      {
        "key": "B",
        "text": "Tin sinh học / Sinh học tính toán (<em>Computational Biology</em>)"
      },
      {
        "key": "C",
        "text": "Cả (A) và (B)"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Cả <b>nhận dạng giọng nói</b> (chuỗi âm vị theo thời gian) lẫn <b>tin sinh học</b> (phân tích chuỗi gen DNA/protein) đều là dữ liệu dạng chuỗi — hai ứng dụng kinh điển nhất của HMM.",
    "memoryTip": "HMM chuyên trị dữ liệu chuỗi: giọng nói + chuỗi gen DNA → Cả A và B."
  },
  {
    "id": "wiley-12-4",
    "source": "wiley",
    "label": "Wiley 12.4",
    "topicId": 10,
    "isCalc": false,
    "question": "Huấn luyện mô hình HMM (<em>training of HMM</em>) có nghĩa là làm gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Tính xác suất của các trạng thái"
      },
      {
        "key": "B",
        "text": "Tính xác suất trạng thái khi biết mô hình"
      },
      {
        "key": "C",
        "text": "Ước lượng các xác suất phát xạ và xác suất chuyển trạng thái"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "Mô hình HMM được quyết định bởi 2 bảng xác suất cốt lõi: <b>xác suất chuyển trạng thái</b> (từ trạng thái này nhảy sang trạng thái kia) và <b>xác suất phát xạ</b> (tạo ra quan sát nhìn thấy được). Huấn luyện HMM chính là ước lượng 2 bảng này.",
    "memoryTip": "Train HMM = ước lượng 2 thứ: xác suất chuyển trạng thái + xác suất phát xạ."
  },
  {
    "id": "wiley-13-1",
    "source": "wiley",
    "label": "Wiley 13.1",
    "topicId": 8,
    "isCalc": false,
    "question": "Phát biểu nào sau đây là đúng?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Việc gán các quan sát vào các cụm không thay đổi giữa các vòng lặp liên tiếp trong k-means."
      },
      {
        "key": "B",
        "text": "Việc gán các quan sát vào các cụm thay đổi giữa các vòng lặp liên tiếp trong k-means."
      },
      {
        "key": "C",
        "text": "Việc gán các quan sát vào các cụm luôn giảm giữa các vòng lặp liên tiếp trong k-means."
      },
      {
        "key": "D",
        "text": "Việc gán các quan sát vào các cụm luôn tăng giữa các vòng lặp liên tiếp trong k-means."
      }
    ],
    "answer": "B",
    "bookAnswerNote": "Sách Wiley in đáp án A (trạng thái đã hội tụ để dừng), nhưng trong quá trình chạy lặp trước khi hội tụ thì việc gán cụm CÓ THAY ĐỔI (B).",
    "explain": "Sau mỗi vòng lặp K-means, tâm cụm dịch chuyển về trung bình mới nên các điểm gần ranh giới sẽ <b>đổi sang cụm gần hơn</b>.<br>Chỉ tới vòng cuối khi hết đổi mới dừng (hội tụ).",
    "memoryTip": "Đang lặp K-means → điểm đổi cụm liên tục; hết đổi thì dừng!"
  },
  {
    "id": "wiley-13-2",
    "source": "wiley",
    "label": "Wiley 13.2",
    "topicId": 8,
    "isCalc": false,
    "question": "Những điều kiện nào sau đây có thể dùng làm điều kiện dừng (<em>termination conditions</em>) trong thuật toán <strong>k-means</strong>?",
    "extraHtml": "<ul><li><strong>(i)</strong> Đạt số vòng lặp cố định (<code>max_iter</code>).</li><li><strong>(ii)</strong> Việc gán quan sát vào cụm không thay đổi giữa các vòng lặp.</li><li><strong>(iii)</strong> Các tâm cụm (<em>centroids</em>) không thay đổi giữa các vòng lặp liên tiếp.</li><li><strong>(iv)</strong> Dừng khi tổng bình phương sai số phần dư (<em>RSS / WCSS</em>) giảm xuống dưới một ngưỡng cho trước.</li></ul>",
    "options": [
      {
        "key": "A",
        "text": "i, iii và iv"
      },
      {
        "key": "B",
        "text": "i, ii và iii"
      },
      {
        "key": "C",
        "text": "i, ii và iv"
      },
      {
        "key": "D",
        "text": "Tất cả các ý trên"
      }
    ],
    "answer": "D",
    "bookAnswerNote": "",
    "explain": "K-means dừng hợp lệ khi thỏa bất kỳ điều kiện nào trong 4 ý: <b>hết số vòng tối đa</b>, <b>điểm hết đổi cụm</b>, <b>tâm cụm đứng yên</b>, hoặc <b>sai số RSS/WCSS đủ nhỏ</b>.",
    "memoryTip": "4 nút dừng K-means: Hết vòng, hết đổi cụm, tâm đứng yên, RSS nhỏ."
  },
  {
    "id": "wiley-13-3",
    "source": "wiley",
    "label": "Wiley 13.3",
    "topicId": 8,
    "isCalc": false,
    "question": "Thuật toán phân cụm nào sau đây <strong>nhạy cảm nhất với ngoại lệ (<em>outliers</em>)</strong>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Thuật toán phân cụm k-means"
      },
      {
        "key": "B",
        "text": "Thuật toán phân cụm k-medians"
      },
      {
        "key": "C",
        "text": "Thuật toán phân cụm k-modes"
      },
      {
        "key": "D",
        "text": "Thuật toán phân cụm k-medoids"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "<b>K-means</b> đặt tâm cụm bằng <b>trung bình cộng (mean)</b>, mà trung bình cộng rất dễ bị kéo lệch chỉ vì một <b>điểm lạc loài (outlier)</b> quá lớn.<br>K-medians hay K-medoids dùng trung vị/điểm thật nên chống nhiễu tốt hơn.",
    "memoryTip": "Trung bình cộng (mean) cực sợ điểm lạc loài → K-means nhạy nhất."
  },
  {
    "id": "wiley-13-4",
    "source": "wiley",
    "label": "Wiley 13.4",
    "topicId": 8,
    "isCalc": false,
    "question": "Đầu ra cuối cùng được tạo ra bởi thuật toán <b>phân cụm phân cấp</b> (<em>hierarchical clustering</em>) là gì?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Ước lượng cuối cùng của các tâm cụm"
      },
      {
        "key": "B",
        "text": "Một biểu đồ cây (<em>dendrogram</em>) thể hiện mức độ gần nhau giữa các đối tượng"
      },
      {
        "key": "C",
        "text": "Việc gán mỗi điểm vào các cụm cố định"
      },
      {
        "key": "D",
        "text": "Tất cả các đáp án trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Khác với K-means chỉ xuất ra các tâm cụm, phân cụm phân cấp gộp dần từng cặp gần nhất từ dưới lên tạo thành một <b>cây phân cấp (dendrogram)</b> cho thấy độ gần gũi giữa mọi điểm.",
    "memoryTip": "Phân cụm phân cấp (Hierarchical) → kết quả là biểu đồ cây (Dendrogram)."
  },
  {
    "id": "wiley-13-5",
    "source": "wiley",
    "label": "Wiley 13.5",
    "topicId": 8,
    "isCalc": false,
    "question": "Dựa trên biểu đồ khuỷu tay (<em>Elbow plot</em>) có tổng bình phương sai số trong cụm (WCSS) giảm dốc mạnh từ <code>K = 1</code> đến <code>K = 6</code> rồi gần như đi ngang từ <code>K = 6</code> đến <code>K = 15</code>, số cụm tối ưu nên chọn là bao nhiêu?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "5"
      },
      {
        "key": "B",
        "text": "6"
      },
      {
        "key": "C",
        "text": "14"
      },
      {
        "key": "D",
        "text": "Không có đáp án nào ở trên"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "Phương pháp <b>Khuỷu tay (Elbow)</b> chọn đúng điểm gấp khúc như cùi chỏ.<br>Sai số WCSS giảm mạnh tới <b><code>K = 6</code></b> rồi đi ngang (thêm cụm không giảm đáng kể) → chốt <b>K = 6</b>.",
    "memoryTip": "Biểu đồ Elbow: chỗ đường WCSS ngừng lao dốc, bẻ ngang → chốt K!"
  },
  {
    "id": "wiley-14-1",
    "source": "wiley",
    "label": "Wiley 14.1",
    "topicId": 2,
    "isCalc": false,
    "question": "Điều nào sau đây <b>không cần thiết</b> khi sử dụng phương pháp Newton (<em>Newton's method</em>) để tối ưu hóa?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Cận dưới của miền tìm kiếm (<em>The lower bound for search region</em>)"
      },
      {
        "key": "B",
        "text": "Hàm mục tiêu khả vi hai lần"
      },
      {
        "key": "C",
        "text": "Hàm cần tối ưu hóa"
      },
      {
        "key": "D",
        "text": "Một điểm khởi tạo ban đầu đủ gần điểm tối ưu"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "Phương pháp Newton cập nhật theo công thức <code>x<sub>mới</sub> = x − f'(x)/f''(x)</code> nên cần hàm <code>f</code> khả vi 2 lần và điểm xuất phát đủ gần cực trị — <b>không cần biết trước cận dưới miền tìm kiếm</b>.",
    "memoryTip": "Newton cần f, f', f'' và điểm khởi tạo tốt — không cần cận dưới miền tìm kiếm."
  },
  {
    "id": "wiley-14-2",
    "source": "wiley",
    "label": "Wiley 14.2",
    "topicId": 2,
    "isCalc": false,
    "question": "Phát biểu nào sau đây là <strong>KHÔNG ĐÚNG</strong>?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Nếu đạo hàm cấp hai tại x<sub>i</sub> âm, thì x<sub>i</sub> là điểm cực đại (giả sử f'(x<sub>i</sub>) = 0)."
      },
      {
        "key": "B",
        "text": "Nếu đạo hàm cấp một tại x<sub>i</sub> bằng 0, thì x<sub>i</sub> là một điểm tối ưu (cực trị)."
      },
      {
        "key": "C",
        "text": "Nếu x<sub>i</sub> là một điểm cực tiểu, thì đạo hàm cấp hai tại x<sub>i</sub> dương."
      },
      {
        "key": "D",
        "text": "Giá trị của hàm số tại điểm cực trị có thể dương hoặc âm."
      }
    ],
    "answer": "B",
    "bookAnswerNote": "Sách Wiley in đáp án C (vì x⁴ có cực tiểu mà f''(0) = 0), nhưng B là lỗi sai kinh điển nhất vì f'(x) = 0 có thể chỉ là điểm uốn (như x³).",
    "explain": "<code>f'(x<sub>i</sub>) = 0</code> mới chỉ là điều kiện cần, <b>chưa chắc là cực trị</b>.<br>Ví dụ <code>f(x) = x<sup>3</sup></code> tại <code>x = 0</code> có <code>f'(0) = 0</code> nhưng chỉ là <b>điểm uốn</b> lưng chừng, không phải đỉnh hay đáy.",
    "memoryTip": "f'(x) = 0 chưa chắc là cực trị — coi chừng điểm uốn (x³)!"
  },
  {
    "id": "wiley-14-3",
    "source": "wiley",
    "label": "Wiley 14.3",
    "topicId": 2,
    "isCalc": true,
    "question": "Hàm số <code>f(x) = x<sup>2</sup> − 2x − 6</code> đạt giá trị nhỏ nhất tại <code>x</code> bằng bao nhiêu?",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "0"
      },
      {
        "key": "B",
        "text": "1"
      },
      {
        "key": "C",
        "text": "5"
      },
      {
        "key": "D",
        "text": "3"
      }
    ],
    "answer": "B",
    "bookAnswerNote": "",
    "explain": "• Công thức tìm đáy parabol: cho đạo hàm bằng 0 (<code>f'(x) = 0</code>)<br>• Tính: <code>f'(x) = 2x − 2 = 0</code> ⇒ <b>x = 1</b> (có <code>f''(x) = 2 &gt; 0</code> nên đúng là cực tiểu)",
    "memoryTip": "Tìm đáy bậc 2: cho đạo hàm = 0, hoặc x = -b/2a."
  },
  {
    "id": "wiley-14-4",
    "source": "wiley",
    "label": "Wiley 14.4",
    "topicId": 2,
    "isCalc": true,
    "question": "Cần rào một khu đất hình chữ nhật (dài <code>x</code>, rộng <code>y</code>) bằng <code>500 ft</code> hàng rào; một cạnh <code>y</code> giáp tòa nhà không cần rào (tức <code>2x + y = 500</code>). Tìm kích thước để diện tích lớn nhất:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "x = 125 ft; y = 250 ft"
      },
      {
        "key": "B",
        "text": "x = 150 ft; y = 200 ft"
      },
      {
        "key": "C",
        "text": "x = 125 ft; y = 100 ft"
      },
      {
        "key": "D",
        "text": "x = 200 ft; y = 150 ft"
      }
    ],
    "answer": "A",
    "bookAnswerNote": "",
    "explain": "• Rút <code>y = 500 − 2x</code> → Diện tích <code>A(x) = x(500 − 2x) = 500x − 2x<sup>2</sup></code>.<br>• Lấy đạo hàm bằng 0: <code>A'(x) = 500 − 4x = 0</code> → <b><code>x = 125 ft</code></b>.<br>• Thay ngược lại: <code>y = 500 − 2×125 =</code> <b><code>250 ft</code></b>.",
    "memoryTip": "Rào 3 cạnh 2x + y = 500: chia đôi hàng rào → 2x = 250 (x = 125), y = 250."
  },
  {
    "id": "wiley-14-5",
    "source": "wiley",
    "label": "Wiley 14.5",
    "topicId": 2,
    "isCalc": true,
    "question": "Một hộp chữ nhật đáy vuông cạnh <code>l</code>, chiều cao <code>h</code>, không nắp có diện tích bề mặt <code>108 ft<sup>2</sup></code>. Tìm kích thước để thể tích lớn nhất:",
    "extraHtml": "",
    "options": [
      {
        "key": "A",
        "text": "Cạnh đáy 4.15 ft và chiều cao 4.85 ft"
      },
      {
        "key": "B",
        "text": "Cạnh đáy 6.15 ft và chiều cao 2.85 ft"
      },
      {
        "key": "C",
        "text": "Cạnh đáy 6.00 ft và chiều cao 3.00 ft"
      },
      {
        "key": "D",
        "text": "Cạnh đáy 3.85 ft và chiều cao 6.15 ft"
      }
    ],
    "answer": "C",
    "bookAnswerNote": "",
    "explain": "• Diện tích không nắp: <code>l<sup>2</sup> + 4lh = 108</code> → <code>h = (108 − l<sup>2</sup>) / (4l)</code>.<br>• Thể tích: <code>V = l<sup>2</sup>h = 27l − l<sup>3</sup>/4</code> → đạo hàm <code>V' = 27 − (3/4)l<sup>2</sup> = 0</code> → <code>l<sup>2</sup> = 36</code> → <b><code>l = 6 ft</code></b>.<br>• Chiều cao: <code>h = (108 − 36) / 24 =</code> <b><code>3 ft</code></b>.",
    "memoryTip": "Hộp đáy vuông không nắp S = 108 → tối ưu luôn có h = l/2: l = 6 ft, h = 3 ft."
  }
];
