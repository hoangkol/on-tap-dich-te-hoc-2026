// Bài 1 & Bài 2 (250 câu) - Ôn tập Dịch tễ học 2026 (250 câu)
export const QUESTIONS_PART_1 = [
  {
    "id": "b1-01",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Thuật ngữ \"Epidemiology\" (Dịch tễ học) có nguồn gốc từ tiếng Hy Lạp gồm ba thành tố Epi – Demos – Logos, trong đó \"Demos\" có nghĩa là gì?",
    "options": [
      "Phương pháp thống kê",
      "Bệnh truyền nhiễm",
      "Môi trường tự nhiên",
      "Con người / Dân chúng"
    ],
    "answer": 3,
    "explanation": "Epi = về/trên; Demos = người; Logos = môn học. Dịch tễ học là môn học nghiên cứu những gì xảy ra trên quần thể người."
  },
  {
    "id": "b1-02",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Theo định nghĩa của John Last (1988), Dịch tễ học nghiên cứu ba nội dung cốt lõi nào trong những dân số xác định?",
    "options": [
      "Chẩn đoán, điều trị và tiên lượng bệnh nhân nội trú",
      "Sự phân bố, yếu tố quyết định của các biến cố sức khỏe và sự ứng dụng để kiểm soát vấn đề sức khỏe",
      "Cơ chế sinh bệnh học phân tử, giải phẫu bệnh và thử nghiệm thuốc mới",
      "Tỷ lệ tử vong, chi phí y tế và quản lý hành chính bệnh viện"
    ],
    "answer": 1,
    "explanation": "Định nghĩa John Last (1988): Dịch tễ học nghiên cứu sự phân bố (DTH mô tả), yếu tố quyết định (DTH phân tích) các biến cố/tình trạng liên quan sức khỏe và ứng dụng nghiên cứu này để kiểm soát vấn đề sức khỏe (DTH can thiệp)."
  },
  {
    "id": "b1-03",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Nhà sáng lập nào đã lần đầu tiên sử dụng \"giấy chứng tử\" để phát hiện chênh lệch tử vong nam nữ, tử vong cao ở nhóm dưới 1 tuổi và biến động tử vong theo mùa?",
    "options": [
      "John Snow (1813–1858)",
      "William Farr (1807–1883)",
      "John Graunt (1620–1674)",
      "Hippocrates (460 TCN)"
    ],
    "answer": 2,
    "explanation": "John Graunt (1620–1674) dựa vào giấy chứng tử ở Luân Đôn phát hiện 3 quy luật kinh điển: chênh lệch nam–nữ, tử vong cao dưới 1 tuổi và thay đổi số tử vong theo mùa."
  },
  {
    "id": "b1-04",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Đóng góp nổi bật của William Farr (1807–1883) trong lịch sử Dịch tễ học là gì?",
    "options": [
      "Xác định nước ô nhiễm là nguồn lây trong trận dịch tả Luân Đôn 1854",
      "Mô tả mô hình bệnh tật và tử vong theo tình trạng hôn nhân, nghề nghiệp và cao độ",
      "Thực hiện nghiên cứu thuần tập Framingham về bệnh tim mạch",
      "Viết tác phẩm \"Về không khí, nước và nơi chốn\""
    ],
    "answer": 1,
    "explanation": "William Farr (1807–1883) nghiên cứu mô hình bệnh và chết theo tình trạng hôn nhân, nghề nghiệp và cao độ. John Snow điều tra dịch tả 1854; Hippocrates viết \"Về không khí, nước và nơi chốn\"."
  },
  {
    "id": "b1-05",
    "lesson": 1,
    "source": "slide",
    "type": "calc",
    "question": "Trong điều tra dịch tả năm 1854 tại Luân Đôn, John Snow ghi nhận các hộ gia đình dùng nước của công ty Southwark & Vauxhall (98.862 dân) có 419 ca tử vong, còn công ty Lambeth (154.615 dân) có 80 ca tử vong. Tỷ suất chết/1.000 dân của hai công ty lần lượt là bao nhiêu?",
    "table": {
      "caption": "Số liệu điều tra nhà được cung cấp nước bởi công ty (John Snow, 1854)",
      "headers": [
        "Công ty cấp nước",
        "Dân số",
        "Số chết",
        "Chết / 1.000"
      ],
      "rows": [
        [
          "Southwark & Vauxhall",
          "98.862",
          "419",
          "?"
        ],
        [
          "Lambeth",
          "154.615",
          "80",
          "?"
        ]
      ]
    },
    "options": [
      "2,4 và 1,9",
      "4,2 và 2,2",
      "4,2 và 0,5",
      "5,0 và 0,9"
    ],
    "answer": 2,
    "explanation": "Southwark & Vauxhall: (419 / 98.862) × 1.000 = 4,24 ≈ 4,2/1.000. Lambeth: (80 / 154.615) × 1.000 = 0,517 ≈ 0,5/1.000 (số liệu 5,0 và 0,9 là bảng theo quận chứ không phải theo từng hộ gia đình)."
  },
  {
    "id": "b1-06",
    "lesson": 1,
    "source": "slide",
    "type": "method",
    "question": "Trong quá trình điều tra dịch tả thực địa của John Snow, trình tự logic các bước nghiên cứu dịch tễ học được thể hiện như thế nào?",
    "options": [
      "Giả thuyết → Thử nghiệm lâm sàng → DTH mô tả",
      "DTH mô tả → Giả thuyết → DTH phân tích",
      "DTH can thiệp → Giả thuyết → DTH mô tả",
      "DTH phân tích → DTH mô tả → Giả thuyết"
    ],
    "answer": 1,
    "explanation": "John Snow bắt đầu bằng DTH mô tả (vẽ bản đồ điểm quanh Bơm A), từ đó hình thành giả thuyết nguồn lây từ nước, rồi kiểm định giả thuyết bằng DTH phân tích (so sánh tỷ suất chết giữa hai công ty cấp nước)."
  },
  {
    "id": "b1-07",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Sự chuyển dịch từ Dịch tễ học bệnh lây sang Dịch tễ học bệnh không lây diễn ra mạnh mẽ từ mốc thời gian nào với hai nghiên cứu kinh điển nào?",
    "options": [
      "Từ 1979 sau khi thanh toán bệnh đậu mùa toàn cầu",
      "Từ 1988 với định nghĩa John Last và nghiên cứu EVALI",
      "Từ 1854 với nghiên cứu dịch tả của John Snow và bảng tử vong của John Graunt",
      "Từ 1900 trở đi với nghiên cứu của Doll & Hill (thuốc lá – K phổi) và nghiên cứu Framingham (tim mạch)"
    ],
    "answer": 3,
    "explanation": "DTH bệnh lây phát triển ở Châu Âu và Hoa Kỳ cuối thế kỷ 19 (cuối 1800). DTH bệnh không lây phát triển từ sau 1900, tiêu biểu là nghiên cứu của Doll & Hill và nghiên cứu Framingham."
  },
  {
    "id": "b1-08",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Điểm khác biệt cơ bản về đối tượng và cách tiếp cận của nhà Dịch tễ học so với Bác sĩ lâm sàng là gì?",
    "options": [
      "Chỉ nghiên cứu người đang mắc bệnh và không xếp nhóm đối tượng",
      "Không cần quan tâm đến yếu tố nguy cơ môi trường và hành vi",
      "Chỉ nghiên cứu cơ chế sinh bệnh học phân tử ở từng cá thể tìm đến khám",
      "Nghiên cứu cả người bệnh lẫn người khỏe, xếp nhóm để so sánh và kiểm định giả thuyết"
    ],
    "answer": 3,
    "explanation": "Bác sĩ lâm sàng tiếp cận từng người bệnh tìm đến khám, không xếp nhóm và đi sâu cơ chế sinh bệnh. Nhà DTH nghiên cứu cả người bệnh và người khỏe trong quần thể, xếp nhóm so sánh và kiểm định giả thuyết."
  },
  {
    "id": "b1-09",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Cặp \"Mục đích – Chiến lược – Nội dung\" nào sau đây phù hợp hoàn toàn với cấu trúc cơ bản của Dịch tễ học?",
    "options": [
      "Xác định hiệu lực can thiệp – So sánh – DTH can thiệp",
      "Mô tả bệnh trạng – So sánh – DTH phân tích",
      "Xác định nguyên nhân – So sánh – DTH can thiệp",
      "Xác định nguyên nhân – Mô tả – DTH mô tả"
    ],
    "answer": 0,
    "explanation": "3 cặp chuẩn: (1) Mô tả bệnh trạng – Mô tả – DTH mô tả; (2) Xác định nguyên nhân – So sánh – DTH phân tích; (3) Xác định hiệu lực can thiệp – So sánh – DTH can thiệp."
  },
  {
    "id": "b1-10",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"So sánh tiền sử ăn uống giữa những người bị ngộ độc thực phẩm do Staphylococcus và những người không bị ngộ độc thực phẩm\" thuộc thành tố nào trong định nghĩa Dịch tễ học?",
    "options": [
      "Ứng dụng kiểm soát vấn đề sức khỏe",
      "Yếu tố quyết định (DTH phân tích)",
      "Không thuộc phạm vi Dịch tễ học",
      "Sự phân bố (DTH mô tả)"
    ],
    "answer": 1,
    "explanation": "Có sự so sánh phơi nhiễm (tiền sử ăn uống) giữa nhóm bệnh và nhóm không bệnh để tìm nguyên nhân → thuộc về nghiên cứu yếu tố quyết định."
  },
  {
    "id": "b1-11",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"So sánh tỷ lệ ung thư não giữa các nhà giải phẫu học với tỷ lệ ung thư não trong dân số nói chung\" minh họa cho thành tố nào?",
    "options": [
      "Lập kế hoạch chăm sóc sức khỏe",
      "Ứng dụng",
      "Yếu tố quyết định",
      "Phân bố"
    ],
    "answer": 2,
    "explanation": "Việc so sánh tỷ lệ bệnh giữa nhóm nghề nghiệp có phơi nhiễm (nhà giải phẫu học tiếp xúc hóa chất/formalin) với dân số chung nhằm tìm hiểu yếu tố quyết định gây ung thư não."
  },
  {
    "id": "b1-12",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"Đánh dấu trên bản đồ những nơi cư trú của tất cả trẻ em sinh ra bị dị tật bẩm sinh trong vòng 3 km quanh nhà máy có chất thải nguy hại\" thuộc nội dung nào?",
    "options": [
      "Kiểm định giả thuyết bằng phân bổ ngẫu nhiên",
      "Yếu tố quyết định (thử nghiệm lâm sàng)",
      "Phân bố (nơi chốn)",
      "Ứng dụng (biện pháp can thiệp)"
    ],
    "answer": 2,
    "explanation": "Vẽ bản đồ nơi cư trú các ca bệnh mô tả đặc trưng \"Ở đâu\" (nơi chốn) của bệnh → thuộc về sự phân bố."
  },
  {
    "id": "b1-13",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"Biểu thị số ca mắc bệnh giang mai bẩm sinh theo năm ở một quốc gia\" thuộc thành tố nào trong định nghĩa Dịch tễ học?",
    "options": [
      "Phân bố (theo thời gian)",
      "Yếu tố quyết định",
      "Nghiên cứu can thiệp cộng đồng",
      "Ứng dụng"
    ],
    "answer": 0,
    "explanation": "Trình bày diễn biến số ca mắc theo năm mô tả đặc trưng \"Khi nào\" (thời gian) → thuộc về sự phân bố."
  },
  {
    "id": "b1-14",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"Đề nghị những người tiếp xúc gần với đứa trẻ mới được báo cáo viêm màng não cầu khuẩn nhận được Rifampin\" là ví dụ của thành tố nào?",
    "options": [
      "Phân bố",
      "Yếu tố quyết định",
      "Thuần tập hồi cứu",
      "Ứng dụng (kiểm soát vấn đề sức khỏe)"
    ],
    "answer": 3,
    "explanation": "Áp dụng kiến thức dịch tễ về lây truyền não mô cầu để điều trị dự phòng cho người tiếp xúc gần là hoạt động ứng dụng nhằm kiểm soát bệnh."
  },
  {
    "id": "b1-15",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"Ghi lại tần số các dấu hiệu lâm sàng, triệu chứng và kết quả xét nghiệm ở trẻ em bị thủy đậu ở Buôn Ma Thuột\" thuộc thành tố nào?",
    "options": [
      "Nghiên cứu can thiệp",
      "Ứng dụng",
      "Yếu tố quyết định",
      "Phân bố"
    ],
    "answer": 3,
    "explanation": "Ghi nhận tần số xuất hiện triệu chứng và đặc điểm ca bệnh ở một địa điểm xác định là mô tả sự phân bố."
  },
  {
    "id": "b1-16",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"Sử dụng dữ liệu 10 năm để phân tích xu hướng thay đổi tỷ lệ béo phì ở thanh thiếu niên theo giới tính và khu vực đô thị/nông thôn\" minh họa thành tố nào?",
    "options": [
      "Ứng dụng",
      "Phân bố (theo thời gian, con người, nơi chốn)",
      "Yếu tố quyết định",
      "Thử nghiệm thực địa"
    ],
    "answer": 1,
    "explanation": "Phân tích xu hướng 10 năm (thời gian) theo giới (con người) và đô thị/nông thôn (nơi chốn) là mô tả đầy đủ 3 đặc trưng của sự phân bố."
  },
  {
    "id": "b1-17",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"Đánh giá mối liên quan giữa việc tiếp xúc thuốc trừ sâu và bệnh Parkinson ở nông dân\" và \"Người uống rượu > 30 g/ngày có nguy cơ xơ gan cao gấp 4 lần người không uống\" cùng thuộc nhóm nào?",
    "options": [
      "Phân bố",
      "Ứng dụng",
      "Yếu tố quyết định",
      "Giám sát thụ động"
    ],
    "answer": 2,
    "explanation": "Cả hai đều khảo sát/lượng giá mối liên quan nhân quả giữa yếu tố phơi nhiễm (thuốc trừ sâu, rượu) và bệnh (Parkinson, xơ gan) → Yếu tố quyết định."
  },
  {
    "id": "b1-18",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"Bệnh viện A triển khai chương trình tiêm vaccine bắt buộc cho nhân viên mới\" và \"Chính quyền ban hành quy định bắt buộc đội mũ bảo hiểm và tăng cường kiểm tra nồng độ cồn\" thuộc nhóm nào?",
    "options": [
      "Ứng dụng (kiểm soát & chính sách y tế)",
      "Nghiên cứu tương quan",
      "Phân bố",
      "Yếu tố quyết định"
    ],
    "answer": 0,
    "explanation": "Triển khai tiêm chủng và ban hành chính sách pháp luật dựa trên bằng chứng dịch tễ là sự ứng dụng DTH vào kiểm soát vấn đề sức khỏe."
  },
  {
    "id": "b1-19",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: \"Sử dụng hệ thống GIS để phát hiện cụm ca ung thư tuyến giáp quanh khu vực khai thác khoáng sản\" minh họa nội dung nào?",
    "options": [
      "Phân bố",
      "Can thiệp ngẫu nhiên",
      "Ứng dụng",
      "Yếu tố quyết định"
    ],
    "answer": 0,
    "explanation": "Lập bản đồ GIS xác định sự tập trung ca bệnh theo không gian địa lý thuộc về nghiên cứu sự phân bố."
  },
  {
    "id": "b1-20",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: Nghiên cứu mô tả \"Những đặc tính dân số học của các phụ nữ đã được triệt sản tại TP. Buôn Ma Thuột trong năm 2024\" thuộc nội dung nào của Dịch tễ học?",
    "options": [
      "DTH thực nghiệm",
      "DTH phân tích",
      "DTH can thiệp",
      "DTH mô tả"
    ],
    "answer": 3,
    "explanation": "Chỉ mô tả đặc tính con người, nơi chốn (TP. BMT) và thời gian (2024) của một nhóm đối tượng, không có nhóm so sánh hay tác động can thiệp → DTH mô tả."
  },
  {
    "id": "b1-21",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: Một nghiên cứu chia đối tượng thành hai nhóm có và không có viêm nhiễm vùng chậu, rồi phỏng vấn tiền sử sử dụng vòng xoắn trong một năm trước. Đây thuộc nội dung nào?",
    "options": [
      "DTH phân tích (nghiên cứu bệnh chứng)",
      "DTH can thiệp (thử nghiệm lâm sàng)",
      "Báo cáo loạt ca bệnh",
      "DTH mô tả (cắt ngang)"
    ],
    "answer": 0,
    "explanation": "Nghiên cứu so sánh tiền sử phơi nhiễm (vòng xoắn) giữa nhóm có bệnh và nhóm không bệnh nhằm tìm nguyên nhân → DTH phân tích (thiết kế bệnh chứng)."
  },
  {
    "id": "b1-22",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: Để xem thắt ống dẫn trứng qua ổ bụng an toàn hơn khi do nữ hộ sinh hay bác sĩ thực hiện, các phụ nữ yêu cầu triệt sản được phân chia ngẫu nhiên vào 2 nhóm do nữ hộ sinh hoặc bác sĩ mổ và theo dõi biến chứng trong 42 ngày. Đây thuộc nội dung nào?",
    "options": [
      "DTH mô tả",
      "DTH phân tích (thuần tập)",
      "DTH phân tích (bệnh chứng)",
      "DTH can thiệp"
    ],
    "answer": 3,
    "explanation": "Nhà nghiên cứu chủ động phân bổ ngẫu nhiên đối tượng vào hai quy trình can thiệp khác nhau rồi theo dõi kết cuộc biến chứng → DTH can thiệp."
  },
  {
    "id": "b1-23",
    "lesson": 1,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng: Trong vòng 24 giờ sau tiệc cưới có 25 người bị ói, tiêu chảy; để tìm nguyên nhân vụ dịch, điều tra viên thu thập tiền sử ăn uống của tất cả người tham dự tiệc cưới (có hoặc không có tiêu chảy). Đây thuộc nội dung nào?",
    "options": [
      "DTH mô tả",
      "Nghiên cứu tương quan",
      "DTH phân tích",
      "DTH can thiệp"
    ],
    "answer": 2,
    "explanation": "Thu thập và so sánh tiền sử phơi nhiễm (thức ăn, đồ uống) giữa người bị bệnh và người không bị bệnh trong vụ dịch nhằm xác định nguyên nhân → DTH phân tích."
  },
  {
    "id": "b1-24",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Khi bắt đầu điều tra tại thời điểm t₁ trên dân số nghiên cứu bằng cách chọn nhóm K(+) và nhóm K(−), sau đó truy ngược về t₀ để tìm tiền sử phơi nhiễm (HT+/HT−), đây là hướng tiếp cận nào?",
    "options": [
      "Tiếp cận bệnh chứng",
      "Tiếp cận can thiệp ngẫu nhiên",
      "Tiếp cận thuần tập",
      "Tiếp cận mô tả loạt ca"
    ],
    "answer": 0,
    "explanation": "Xuất phát tại t₁ theo tình trạng bệnh (K+/K−) và truy ngược về quá khứ t₀ để tìm nguyên nhân/phơi nhiễm là bản chất của tiếp cận bệnh chứng."
  },
  {
    "id": "b1-25",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Trong sơ đồ tiếp cận thuần tập (t₀ → t₁), dân số ban đầu tại thời điểm t₀ bắt buộc phải thỏa mãn điều kiện nào?",
    "options": [
      "Chưa mắc bệnh nghiên cứu tại thời điểm bắt đầu t₀",
      "Phải được phân bổ ngẫu nhiên bởi nhà nghiên cứu",
      "Tất cả đều đang mắc bệnh nghiên cứu",
      "Chỉ gồm những người có phơi nhiễm yếu tố nguy cơ"
    ],
    "answer": 0,
    "explanation": "Trong tiếp cận thuần tập, ta bắt đầu từ dân số chưa bị bệnh K tại t₀, phân nhóm phơi nhiễm (HT+/HT−) rồi theo dõi đến t₁ để phát hiện ca mới mắc bệnh K."
  },
  {
    "id": "b1-26",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Năm vai trò cốt lõi của Dịch tễ học được giảng dạy trong bài mở đầu KHÔNG bao gồm nội dung nào sau đây?",
    "options": [
      "Mô tả tình trạng sức khỏe quần thể",
      "Tìm hiểu lịch sử tự nhiên của bệnh và hình thành chính sách",
      "Tìm hiểu nguyên nhân và đánh giá can thiệp",
      "Thay thế hoàn toàn vai trò khám chữa bệnh cá thể của bác sĩ lâm sàng"
    ],
    "answer": 3,
    "explanation": "5 vai trò của DTH: (1) Mô tả tình trạng SK quần thể, (2) Tìm hiểu nguyên nhân, (3) Đánh giá can thiệp, (4) Lịch sử tự nhiên của bệnh, (5) Hình thành chính sách. DTH bổ trợ chứ không thay thế bác sĩ lâm sàng."
  },
  {
    "id": "b1-27",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong bảng xếp nhóm nghiên cứu theo tuổi ở slide bài giảng (0–5 tuổi mới mắc 6/1.000, thời gian bệnh TB 4,8 năm; 45–64 tuổi mới mắc 1/1.000, thời gian bệnh TB 33,0 năm), việc xếp nhóm theo độ tuổi minh họa đặc điểm nào của DTH?",
    "options": [
      "Bệnh chỉ xảy ra ở trẻ dưới 5 tuổi",
      "DTH tiếp cận bằng cách xếp nhóm người bệnh và người khỏe để tìm quy luật phân bố theo quần thể",
      "Bác sĩ lâm sàng chỉ điều trị người già",
      "Không cần quan tâm đến thời gian bệnh trung bình"
    ],
    "answer": 1,
    "explanation": "Khác với lâm sàng tập trung từng cá thể riêng lẻ, DTH xếp đối tượng vào các nhóm tuổi xác định để so sánh số mới mắc và thời gian bệnh trung bình giữa các nhóm."
  },
  {
    "id": "b1-28",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong ba câu hỏi nền tảng của Dịch tễ học đối với một hiện tượng sức khỏe, câu hỏi \"Nếu được can thiệp, mức độ tình trạng sức khỏe được cải thiện là bao nhiêu?\" tương ứng với chiến lược và nhánh DTH nào?",
    "options": [
      "Chiến lược sinh thái – DTH tương quan",
      "Chiến lược so sánh – DTH phân tích",
      "Chiến lược so sánh – DTH can thiệp",
      "Chiến lược mô tả – DTH mô tả"
    ],
    "answer": 2,
    "explanation": "Đánh giá mức độ cải thiện khi can thiệp đòi hỏi so sánh giữa nhóm can thiệp và nhóm đối chứng → Chiến lược so sánh thuộc DTH can thiệp."
  },
  {
    "id": "b1-29",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một nhóm nghiên cứu theo dõi người nhiễm virus HPV và người không nhiễm HPV trong 10 năm để xem tỷ lệ phát triển ung thư cổ tử cung giữa hai nhóm có khác nhau không. Nghiên cứu này phục vụ mục đích nào của Dịch tễ học?",
    "options": [
      "Mô tả sự phân bố bệnh theo mùa",
      "Lập bản đồ điểm ổ dịch cấp tính",
      "Xác định yếu tố nguy cơ / nguyên nhân của bệnh",
      "Đánh giá hiệu lực phác đồ điều trị"
    ],
    "answer": 2,
    "explanation": "Theo dõi so sánh hai nhóm phơi nhiễm (HPV+) và không phơi nhiễm (HPV−) giúp xác định yếu tố nguy cơ / nguyên nhân gây ung thư cổ tử cung."
  },
  {
    "id": "b1-30",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Khi phân biệt 3 nội dung của Dịch tễ học, dấu hiệu nhận biết chắc chắn nhất của \"Dịch tễ học can thiệp\" so với \"Dịch tễ học phân tích\" là gì?",
    "options": [
      "Có sự so sánh giữa hai nhóm dân số khác nhau",
      "Có sử dụng bảng câu hỏi phỏng vấn đối tượng",
      "Nhà nghiên cứu chủ động phân bổ hoặc áp đặt yếu tố tác động (thuốc, vaccine, chương trình) lên nhóm nghiên cứu",
      "Có tính toán tỷ lệ hiện mắc tại một thời điểm"
    ],
    "answer": 2,
    "explanation": "Cả DTH phân tích và DTH can thiệp đều dùng chiến lược so sánh, nhưng DTH phân tích chỉ quan sát phơi nhiễm tự nhiên, còn DTH can thiệp có sự chủ động tác động/phân bổ biện pháp can thiệp của nhà nghiên cứu."
  },
  {
    "id": "b1-31",
    "lesson": 1,
    "source": "slide",
    "type": "calc",
    "question": "Theo bảng điều tra dịch tả năm 1854 tại Luân Đôn theo QUẬN (Trang 3): Quận cấp nước bởi Southwark & Vauxhall (167.654 dân, 844 chết); Quận Lambeth (19.133 dân, 18 chết); Quận cấp bởi Cả hai công ty (300.149 dân, 652 chết). Tỷ suất chết/1.000 dân của 3 khu vực lần lượt là:",
    "options": [
      "8,4 ; 1,9 và 3,0",
      "5,0 ; 0,9 và 2,2",
      "5,0 ; 1,8 và 6,5",
      "4,2 ; 0,5 và 2,2"
    ],
    "answer": 1,
    "explanation": "Trang 3: Southwark & Vauxhall = 844/167.654×1000 = 5,0; Lambeth = 18/19.133×1000 = 0,9; Cả hai = 652/300.149×1000 = 2,2/1.000 dân."
  },
  {
    "id": "b1-32",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Tác phẩm kinh điển \"Về không khí, nước và nơi chốn\" (On Airs, Waters, and Places) đặt nền móng cho tư duy dịch tễ học môi trường là của ai?",
    "options": [
      "Hippocrates (460 TCN)",
      "John Snow (1813–1858)",
      "John Graunt (1620–1674)",
      "William Farr (1807–1883)"
    ],
    "answer": 0,
    "explanation": "Trang 2: Hippocrates (460 TCN) với tác phẩm \"Về không khí, nước và nơi chốn\" lần đầu tiên liên hệ sự xuất hiện bệnh tật với các yếu tố môi trường và địa lý."
  },
  {
    "id": "b1-33",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Trong định nghĩa Dịch tễ học của John Last (1988), cặp ví dụ nào sau đây minh họa cho \"Yếu tố quyết định\" đối với bệnh Lao được nêu trong slide trang 5?",
    "options": [
      "Bảng điểm ca bệnh và giấy chứng tử",
      "Chỉ duy nhất tuổi tác và giới tính của người bệnh",
      "Chi phí giường bệnh và thuốc kháng sinh",
      "Trực khuẩn M. tuberculosis, môi trường, dinh dưỡng, miễn dịch"
    ],
    "answer": 3,
    "explanation": "Slide trang 5: Với Bệnh Lao, \"Yếu tố quyết định\" bao gồm tác nhân sinh học (M. tuberculosis) và các yếu tố môi trường, dinh dưỡng, miễn dịch."
  },
  {
    "id": "b1-34",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Trong bảng so sánh Bác sĩ lâm sàng và nhà Dịch tễ học (Trang 5), điểm khác biệt về việc tìm hiểu cơ chế bệnh sinh là gì?",
    "options": [
      "Nhà Dịch tễ học chỉ khám từng cá thể không xếp nhóm",
      "Bác sĩ lâm sàng đi sâu tìm hiểu cơ chế sinh bệnh học đầy đủ ở từng ca; nhà Dịch tễ học chỉ cần hiểu một phần cơ chế sinh bệnh để xây dựng và kiểm định giả thuyết phòng ngừa ở quần thể",
      "Bác sĩ lâm sàng chỉ nghiên cứu người khỏe mạnh",
      "Nhà Dịch tễ học không cần biết bất kỳ yếu tố nào liên quan đến bệnh"
    ],
    "answer": 1,
    "explanation": "Trang 5: Bác sĩ lâm sàng: từng người bệnh, tìm đến BS, không xếp nhóm, cơ chế sinh bệnh; Dịch tễ học: người bệnh & khỏe, xếp nhóm, một phần cơ chế sinh bệnh, giả thuyết."
  },
  {
    "id": "b1-35",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Trong slide \"Ba mục đích của Dịch tễ học\" (Trang 7), ba ví dụ tương ứng cho (1) Mô tả phân bố, (2) Xác định yếu tố nguy cơ, và (3) Đánh giá hiệu quả can thiệp lần lượt là:",
    "options": [
      "(1) Tiểu đường type 2 tăng nhanh ở người lớn tuổi đô thị VN; (2) Nhiễm HPV là YTNC hàng đầu ung thư cổ tử cung; (3) Thử nghiệm lâm sàng ngẫu nhiên đánh giá vaccine mới",
      "(1) Vaccine mới; (2) Tiểu đường type 2; (3) Bệnh Lao",
      "(1) Thử nghiệm lâm sàng; (2) Bản đồ Bơm A; (3) Giấy chứng tử",
      "(1) HPV; (2) Thử nghiệm lâm sàng; (3) Cao độ của William Farr"
    ],
    "answer": 0,
    "explanation": "Trang 7 trích đúng 3 ví dụ cho 3 mục đích: tiểu đường type 2 đô thị VN (mô tả phân bố), HPV – K cổ tử cung (xác định yếu tố nguy cơ) và thử nghiệm lâm sàng ngẫu nhiên vaccine mới (đánh giá can thiệp)."
  },
  {
    "id": "b1-36",
    "lesson": 1,
    "source": "slide",
    "type": "method",
    "question": "Nhìn vào 3 sơ đồ \"Những nội dung cơ bản của DTH\" (Trang 7–8), sơ đồ \"Xác định hiệu lực – Nghiên cứu can thiệp\" xuất phát từ bệnh nhân chưa điều trị (t₀) bằng thao tác cốt lõi nào?",
    "options": [
      "Chỉ cho toàn bộ bệnh nhân uống thuốc mới mà không cần nhóm thuốc cũ",
      "Phân bổ ngẫu nhiên vào nhóm Thuốc mới và nhóm Thuốc cũ rồi theo dõi đến t₁ để so sánh hiệu quả (HQ+/HQ−)",
      "Chờ bệnh nhân tự chọn thuốc theo sở thích",
      "Phỏng vấn ngược về quá khứ xem bệnh nhân đã uống thuốc gì"
    ],
    "answer": 1,
    "explanation": "Sơ đồ trang 8: BN chưa điều trị → Phân bổ ngẫu nhiên → Thuốc mới vs Thuốc cũ → Theo dõi từ t₀ đến t₁ để phát hiện hiệu quả."
  },
  {
    "id": "b1-37",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một nhóm điều tra dịch tễ ghi nhận số ca sốt xuất huyết tại 12 xã của huyện X theo từng tuần trong 3 tháng đầu năm 2026 và vẽ biểu đồ theo nhóm tuổi. Hoạt động này trả lời nhóm câu hỏi nào và thuộc nội dung nào của DTH?",
    "options": [
      "Trả lời Hiệu lực thuốc diệt muỗi; thuộc DTH can thiệp",
      "Không thuộc DTH vì không có nhóm chứng",
      "Trả lời Ai – Ở đâu – Khi nào; thuộc DTH mô tả (phân bố)",
      "Trả lời Nguyên nhân gây bệnh; thuộc DTH phân tích"
    ],
    "answer": 2,
    "explanation": "Xác định phân bố ca bệnh theo tuần (Khi nào), theo 12 xã (Ở đâu) và theo nhóm tuổi (Ai) là điển hình của Dịch tễ học mô tả."
  },
  {
    "id": "b1-38",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Sau trận lũ lụt, trạm y tế xã tổ chức cấp phát Cloramin B khử khuẩn giếng nước sinh hoạt và hướng dẫn người dân ăn chín uống sôi nhằm dập dịch tiêu chảy cấp. Hoạt động này thể hiện thành tố nào trong định nghĩa của John Last?",
    "options": [
      "Mô tả phân bố bệnh theo mùa",
      "Kiểm định giả thuyết bằng thử nghiệm lâm sàng mù ba",
      "Xây dựng cơ chế sinh bệnh học phân tử",
      "Ứng dụng nghiên cứu DTH vào kiểm soát vấn đề sức khỏe"
    ],
    "answer": 3,
    "explanation": "Triển khai các biện pháp vệ sinh phòng chống dịch dựa trên hiểu biết đường lây thuộc thành tố Ứng dụng để kiểm soát vấn đề sức khỏe."
  },
  {
    "id": "b1-39",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Để kiểm tra giả thuyết liệu bụi mịn PM2.5 tại khu công nghiệp có làm tăng tỷ suất mới mắc bệnh phổi tắc nghẽn mạn tính (COPD) hay không, các nhà nghiên cứu theo dõi 2 nhóm công nhân sống ở vùng có nồng độ PM2.5 cao và vùng không ô nhiễm trong 5 năm. Đây thuộc nội dung nào?",
    "options": [
      "DTH can thiệp (RCT)",
      "DTH phân tích (tiếp cận thuần tập)",
      "DTH mô tả (cắt ngang)",
      "Báo cáo loạt ca bệnh"
    ],
    "answer": 1,
    "explanation": "Không chủ động tạo ra bụi mịn (quan sát tự nhiên), so sánh 2 nhóm có và không phơi nhiễm theo thời gian để tìm nguyên nhân → DTH phân tích."
  },
  {
    "id": "b1-40",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một thử nghiệm tại bệnh viện chia ngẫu nhiên 200 trẻ tiêu chảy cấp thành 2 nhóm: 100 trẻ uống kẽm kết hợp Oresol và 100 trẻ chỉ uống Oresol, sau đó so sánh thời gian hết tiêu chảy ở 2 nhóm. Đây thuộc nội dung nào?",
    "options": [
      "DTH can thiệp",
      "DTH mô tả",
      "Nghiên cứu tương quan",
      "DTH phân tích (bệnh chứng)"
    ],
    "answer": 0,
    "explanation": "Có phân bổ ngẫu nhiên phác đồ bổ sung kẽm và so sánh hiệu lực cải thiện bệnh với nhóm chứng → DTH can thiệp."
  },
  {
    "id": "b1-41",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong lịch sử phát triển, Dịch tễ học bệnh lây nhiễm phát triển mạnh mẽ ở Châu Âu và Hoa Kỳ vào giai đoạn nào?",
    "options": [
      "Đầu thế kỷ 17 cùng thời John Graunt",
      "Từ những năm 1990 đến nay",
      "Cuối thế kỷ 19 (cuối những năm 1800)",
      "Thời kỳ Hy Lạp cổ đại (460 TCN)"
    ],
    "answer": 2,
    "explanation": "Trang 4: DTH bệnh lây phát triển ở Châu Âu và Hoa Kỳ vào cuối những năm 1800; sau 1900 chuyển mạnh sang DTH bệnh không lây."
  },
  {
    "id": "b1-42",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Chiến lược nghiên cứu chính được áp dụng trong cả Dịch tễ học phân tích lẫn Dịch tễ học can thiệp là gì? (Trang 6)",
    "options": [
      "Chiến lược so sánh giữa các nhóm đối tượng",
      "Chỉ mô tả đơn thuần một nhóm bệnh nhân",
      "Chỉ nghiên cứu trong phòng thí nghiệm vi sinh",
      "Không cần sử dụng nhóm đối chứng"
    ],
    "answer": 0,
    "explanation": "Bảng trang 6: DTH mô tả dùng chiến lược Mô tả; cả DTH phân tích và DTH can thiệp đều dùng chiến lược So sánh."
  },
  {
    "id": "b1-43",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Khi khám cho một bệnh nhân nam 55 tuổi đau ngực trái, bác sĩ lâm sàng tập trung vào chẩn đoán nhồi máu cơ tim, tìm cơ chế tắc động mạch vành và kê đơn thuốc cho riêng người đó. Trong khi đó, nhà dịch tễ học khi tiếp cận vấn đề bệnh mạch vành sẽ làm gì trước tiên?",
    "options": [
      "Xếp cả người bệnh và người khỏe vào các nhóm (theo tuổi, giới, hút thuốc, tăng huyết áp...) để so sánh tần số và kiểm định giả thuyết yếu tố nguy cơ",
      "Bỏ qua hoàn toàn nhóm người khỏe mạnh trong cộng đồng",
      "Chỉ tập trung vào giải phẫu bệnh cơ tim ở từng cá thể",
      "Chỉ phỏng vấn duy nhất bệnh nhân 55 tuổi đó để viết đơn thuốc"
    ],
    "answer": 0,
    "explanation": "Đặc trưng của DTH là nghiên cứu quần thể gồm cả người bệnh và người khỏe, xếp nhóm so sánh để rút ra quy luật phân bố và nguyên nhân."
  },
  {
    "id": "b1-44",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Một nhà nghiên cứu nhận thấy tỷ lệ sâu răng ở vùng A cao bất thường so với vùng B (mô tả). Bước hợp lý tiếp theo trong tư duy dịch tễ học thực địa giống như John Snow đã làm là:",
    "options": [
      "Chỉ điều trị trám răng cho từng cá thể mà không tìm nguyên nhân",
      "Đề xuất giả thuyết (ví dụ liên quan nồng độ Fluor trong nước uống) rồi thiết kế nghiên cứu DTH phân tích để kiểm định giả thuyết",
      "Ban hành lệnh cấm người dân vùng A uống nước giếng khi chưa kiểm chứng",
      "Ngừng nghiên cứu ngay vì đã có con số mô tả"
    ],
    "answer": 1,
    "explanation": "Chu trình kinh điển trang 4: DTH mô tả → Hình thành giả thuyết → DTH phân tích kiểm định giả thuyết."
  },
  {
    "id": "b1-45",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu mô tả diễn biến số ca mắc và tử vong của đại dịch COVID-19 theo từng tháng từ năm 2020 đến 2023 thuộc vai trò nào trong 5 vai trò của Dịch tễ học? (Trang 8)",
    "options": [
      "Đánh giá hiệu lực phác đồ thuốc mới bằng mù đôi",
      "Định lượng kháng thể trong ống nghiệm",
      "Mô tả tình trạng sức khỏe quần thể và lịch sử tự nhiên/xu hướng bệnh trên cộng đồng",
      "Phân bổ ngẫu nhiên bệnh nhân vào hai nhóm thuốc"
    ],
    "answer": 2,
    "explanation": "5 vai trò (Trang 8): mô tả tình trạng SK quần thể, tìm hiểu nguyên nhân, đánh giá can thiệp, lịch sử tự nhiên của bệnh, hình thành chính sách."
  },
  {
    "id": "b1-46",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Dựa vào bằng chứng dịch tễ học cho thấy 90% ca ung thư cổ tử cung liên quan nhiễm HPV và vaccine HPV đạt hiệu lực bảo vệ cao, Bộ Y tế quyết định đưa vaccine HPV vào chương trình tiêm chủng mở rộng quốc gia. Đây minh họa vai trò nào của DTH?",
    "options": [
      "Chỉ là giả thuyết chưa kiểm định",
      "Sai lệch do chọn mẫu bệnh viện",
      "Chỉ là mô tả ca bệnh hiếm",
      "Hình thành chính sách y tế (và Ứng dụng kiểm soát vấn đề sức khỏe)"
    ],
    "answer": 3,
    "explanation": "Sử dụng bằng chứng dịch tễ học để ban hành chương trình/luật y tế công cộng là vai trò \"Hình thành chính sách\" (Trang 8–9)."
  },
  {
    "id": "b1-47",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong sơ đồ kiểm định giả thuyết (Trang 6): nếu nhóm hút thuốc có bệnh mạch vành mức độ (++) và nhóm không hút thuốc chỉ ở mức (+), bước kiểm định thống kê giả thuyết tiếp theo nhằm xác định điều gì?",
    "options": [
      "Tính giá trị trung bình chiều cao của hai nhóm",
      "Chứng minh mọi người hút thuốc đều chết vì bệnh mạch vành",
      "Xác định nhóm không hút thuốc bị bệnh nặng hơn",
      "Xem sự chênh lệch bệnh mạch vành giữa nhóm hút thuốc và không hút thuốc có thật sự tồn tại hay chỉ là ngẫu nhiên/cơ hội"
    ],
    "answer": 3,
    "explanation": "Kiểm định giả thuyết trong DTH so sánh tần suất bệnh giữa nhóm có và không có yếu tố nguy cơ để xem mối kết hợp có ý nghĩa hay không."
  },
  {
    "id": "b1-48",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại tình huống sau theo 3 nội dung DTH: \"So sánh tỷ lệ tăng huyết áp giữa nhóm người ăn mặn (> 10 g muối/ngày) và nhóm người ăn nhạt (< 5 g muối/ngày) thu thập trong cuộc điều tra sức khỏe cùng thời điểm\":",
    "options": [
      "Báo cáo 1 ca bệnh",
      "DTH phân tích (nghiên cứu cắt ngang phân tích / tìm mối liên quan)",
      "Thử nghiệm lâm sàng có nhóm chứng",
      "DTH can thiệp cộng đồng"
    ],
    "answer": 1,
    "explanation": "Không có sự can thiệp áp đặt chế độ ăn từ nhà nghiên cứu, chỉ quan sát và so sánh 2 nhóm phơi nhiễm để tìm yếu tố quyết định → DTH phân tích."
  },
  {
    "id": "b1-49",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong các câu sau, câu nào KHÔNG phản ánh đúng đối tượng quan tâm của Dịch tễ học hiện đại?",
    "options": [
      "Nghiên cứu hiệu quả của các chương trình sàng lọc, tiêm chủng và phác đồ điều trị",
      "Nghiên cứu cả các hành vi sức khỏe, yếu tố môi trường, di truyền và xã hội",
      "Bao gồm cả bệnh không lây nhiễm như ung thư, tim mạch, tiểu đường, tai nạn thương tích",
      "Chỉ giới hạn ở các vụ dịch bệnh truyền nhiễm cấp tính"
    ],
    "answer": 3,
    "explanation": "Dịch tễ học hiện đại nghiên cứu mọi \"biến cố và tình trạng liên quan đến sức khỏe\" (cả bệnh lây, bệnh không lây, tai nạn, hành vi, can thiệp...), không chỉ bệnh truyền nhiễm."
  },
  {
    "id": "b1-50",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Khi đối chiếu kết quả của John Snow năm 1854 (Southwark & Vauxhall: 4,2 chết/1.000 nhà vs Lambeth: 0,5 chết/1.000 nhà), vì sao số liệu \"theo từng ngôi nhà được cấp nước\" (Trang 4) có giá trị thuyết phục hơn bảng \"theo quận\" (Trang 3)?",
    "options": [
      "Vì bảng theo quận không tính được tỷ số",
      "Vì tại các quận có cả hai công ty cấp nước đan xen nhau, việc xác định chính xác từng ngôi nhà dùng nước công ty nào giúp loại trừ nhầm lẫn phơi nhiễm và chứng minh sự chênh lệch tử vong rõ rệt gấp ~8 lần",
      "Vì công ty Lambeth không cung cấp nước cho quận nào",
      "Vì bảng theo từng ngôi nhà có tổng dân số lớn hơn"
    ],
    "answer": 1,
    "explanation": "Ở các quận dùng chung 2 nguồn nước, hàng xóm cạnh nhau dùng 2 loại nước khác nhau; xác định phơi nhiễm đến từng hộ gia đình (4,2 vs 0,5/1.000) là bằng chứng phân tích sắc bén bác bỏ thuyết \"chướng khí\"."
  },
  {
    "id": "b1-51",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong từ nguyên học của Dịch tễ học (Epidemiology), tiền tố \"Epi\" có nghĩa là gì?",
    "options": [
      "Thống kê (statistics)",
      "Truyền nhiễm (contagious)",
      "Bệnh tật (disease)",
      "Về / trên (upon)"
    ],
    "answer": 3,
    "explanation": "Trang 1: Epi = về/trên; Demos = người; Logos = môn học."
  },
  {
    "id": "b1-52",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Thành tố \"Logos\" trong thuật ngữ Epidemiology biểu thị ý nghĩa nào?",
    "options": [
      "Khoa học / Môn học",
      "Phơi nhiễm môi trường",
      "Can thiệp cộng đồng",
      "Quần thể dân cư"
    ],
    "answer": 0,
    "explanation": "Epi (về/trên), Demos (người), Logos (môn học/khoa học)."
  },
  {
    "id": "b1-53",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Ai là người đầu tiên nhận thấy mối liên hệ giữa nơi ở (cao độ), tình trạng hôn nhân, nghề nghiệp với mô hình bệnh tật và tử vong vào thế kỷ 19?",
    "options": [
      "Hippocrates (460 TCN)",
      "John Last (1988)",
      "William Farr (1807–1883)",
      "John Graunt (1620–1674)"
    ],
    "answer": 2,
    "explanation": "Trang 2: William Farr mô tả mô hình bệnh, chết theo tình trạng hôn nhân, nghề và cao độ."
  },
  {
    "id": "b1-54",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong ba phát hiện nổi tiếng từ giấy chứng tử của John Graunt (1620–1674), phát hiện nào phản ánh sự biến thiên bệnh tật theo đặc trưng THỜI GIAN?",
    "options": [
      "Tử vong cao ở nhóm dưới 1 tuổi",
      "Chênh lệch số tử vong nam nữ",
      "Chênh lệch tử vong theo tình trạng hôn nhân",
      "Thay đổi số tử vong theo mùa"
    ],
    "answer": 3,
    "explanation": "Thay đổi số tử vong theo mùa gắn với thời gian; nam nữ và tuổi < 1 thuộc con người; hôn nhân là phát hiện của William Farr."
  },
  {
    "id": "b1-55",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong vụ dịch tả Luân Đôn 1854, khi John Snow vẽ bản đồ đánh dấu từng ca mắc và tử vong quanh các máy bơm nước (Bơm A, B, C), thao tác đó minh họa đặc trưng nào của Dịch tễ học?",
    "options": [
      "Dịch tễ học mô tả theo nơi chốn (Ở đâu)",
      "Chuẩn hóa gián tiếp theo tuổi",
      "Thử nghiệm lâm sàng ngẫu nhiên",
      "Nghiên cứu bệnh chứng ghép cặp"
    ],
    "answer": 0,
    "explanation": "Bản đồ điểm xác định ca bệnh tập trung quanh Bơm A là công cụ của DTH mô tả theo không gian/nơi chốn."
  },
  {
    "id": "b1-56",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong bảng so sánh \"Biến cố và tình trạng liên quan đến sức khỏe\" và \"Yếu tố quyết định\" (Trang 5), cặp nào thuộc ví dụ về \"Biến cố sức khỏe – yếu tố liên quan\" được nêu trực tiếp trên slide?",
    "options": [
      "K phổi – thuốc lá; HIV – ma túy; Tiêu chảy – hành vi",
      "Chỉ duy nhất nhóm máu – chiều cao",
      "Chỉ duy nhất huyết áp – cân nặng",
      "Chỉ duy nhất chấn thương – tuổi"
    ],
    "answer": 0,
    "explanation": "Slide trang 5 liệt kê: Bệnh/tử vong, K phổi – thuốc lá, HIV – ma túy, Tiêu chảy – hành vi."
  },
  {
    "id": "b1-57",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Cụm từ \"trong những dân số xác định\" trong định nghĩa Dịch tễ học của John Last (1988) nhấn mạnh yêu cầu nào khi nghiên cứu?",
    "options": [
      "Phải xác định rõ quần thể/nhóm người nghiên cứu cụ thể (có mẫu số dân số rõ ràng chứ không chỉ đếm ca bệnh rời rạc)",
      "Không cần biết cỡ dân số",
      "Chỉ được nghiên cứu trên toàn bộ dân số thế giới",
      "Chỉ nghiên cứu bệnh nhân nội trú một khoa"
    ],
    "answer": 0,
    "explanation": "Dịch tễ học luôn đặt các biến cố sức khỏe vào trong một dân số xác định (cả người bệnh và người khỏe) để tính tần số và so sánh."
  },
  {
    "id": "b1-58",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Một bác sĩ lâm sàng điều trị thành công cho 5 bệnh nhân viêm màng phổi, còn một nhà dịch tễ học muốn kiểm soát bệnh lao phổi cho cả huyện. Điểm khác biệt về \"đơn vị quan tâm\" và \"mục tiêu cuối cùng\" giữa hai người là:",
    "options": [
      "Nhà DTH chỉ khám từng người bệnh nặng đến phòng khám",
      "Cả hai có đối tượng và cách tiếp cận hoàn toàn giống nhau",
      "Bác sĩ lâm sàng tập trung vào từng cá thể bệnh nhân tìm đến khám để chẩn đoán/chữa khỏi; nhà DTH quan tâm cả quần thể (người bệnh và khỏe) để tìm phân bố, nguyên nhân và kiểm soát bệnh cộng đồng",
      "Bác sĩ lâm sàng xếp nhóm người khỏe để làm nghiên cứu thuần tập trước khi kê đơn"
    ],
    "answer": 2,
    "explanation": "Trang 5: Lâm sàng = từng người bệnh, tìm đến BS, không xếp nhóm; DTH = người bệnh & khỏe, xếp nhóm, kiểm định giả thuyết."
  },
  {
    "id": "b1-59",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại hoạt động sau theo 3 thành tố của định nghĩa John Last: \"Thống kê tỷ lệ trẻ em dưới 5 tuổi suy dinh dưỡng thể thấp còi theo 4 huyện miền núi tỉnh X năm 2025\":",
    "options": [
      "Yếu tố quyết định (DTH phân tích)",
      "Phân bố (DTH mô tả)",
      "Ứng dụng kiểm soát bệnh",
      "Thử nghiệm thực địa"
    ],
    "answer": 1,
    "explanation": "Mô tả tỷ lệ hiện mắc suy dinh dưỡng theo lứa tuổi, địa phương và năm là sự phân bố."
  },
  {
    "id": "b1-60",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại hoạt động sau theo 3 thành tố của định nghĩa John Last: \"Triển khai chiến dịch phun hóa chất diệt muỗi chủ động và vận động người dân lật úp dụng cụ chứa nước tại các xã có nguy cơ bùng phát sốt xuất huyết\":",
    "options": [
      "Phân tích hồi cứu",
      "Phân bố theo thời gian",
      "Ứng dụng kiểm soát vấn đề sức khỏe",
      "Yếu tố quyết định"
    ],
    "answer": 2,
    "explanation": "Hành động can thiệp thực tế nhằm kiểm soát dịch bệnh là thành tố Ứng dụng."
  },
  {
    "id": "b1-61",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại hoạt động sau theo 3 thành tố của định nghĩa John Last: \"Khảo sát xem thói quen ăn gỏi cá sống có làm tăng nguy cơ nhiễm sán lá gan nhỏ ở cư dân ven sông hay không\":",
    "options": [
      "Ứng dụng",
      "Phân bố (DTH mô tả)",
      "Yếu tố quyết định (DTH phân tích)",
      "Lập kế hoạch nhân sự"
    ],
    "answer": 2,
    "explanation": "Tìm mối liên quan giữa yếu tố hành vi (ăn gỏi cá sống) và bệnh (sán lá gan) thuộc Yếu tố quyết định."
  },
  {
    "id": "b1-62",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại nội dung DTH: \"Ghi nhận mô tả triệu chứng lâm sàng, kết quả chụp CT ngực và đặc điểm tuổi, giới của 45 bệnh nhân nhiễm cúm gia cầm nhập viện từ năm 2020–2025\":",
    "options": [
      "DTH phân tích",
      "DTH mô tả",
      "DTH can thiệp",
      "Nghiên cứu tương quan sinh thái"
    ],
    "answer": 1,
    "explanation": "Mô tả đặc điểm lâm sàng, cận lâm sàng và nhân khẩu học trên một loạt ca bệnh mà không so sánh nhóm chứng là DTH mô tả."
  },
  {
    "id": "b1-63",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại nội dung DTH: \"Chia ngẫu nhiên 120 bệnh nhân loét dạ dày HP(+) thành hai nhóm dùng phác đồ 4 thuốc có Bismuth mới và phác đồ chuẩn cũ, đánh giá tỷ lệ tiệt trừ HP sau 4 tuần\":",
    "options": [
      "DTH can thiệp",
      "DTH phân tích (bệnh chứng)",
      "DTH phân tích (thuần tập)",
      "DTH mô tả"
    ],
    "answer": 0,
    "explanation": "Có phân bổ ngẫu nhiên hai phác đồ điều trị và theo dõi đánh giá hiệu lực là DTH can thiệp."
  },
  {
    "id": "b1-64",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại nội dung DTH: \"Chọn 100 bệnh nhân ung thư thực quản và 100 người khỏe mạnh cùng tuổi giới, phỏng vấn thói quen uống rượu mạnh và ăn đồ quá nóng trong 10 năm qua\":",
    "options": [
      "DTH phân tích (tiếp cận bệnh chứng)",
      "DTH mô tả (cắt ngang)",
      "Báo cáo loạt ca",
      "DTH can thiệp"
    ],
    "answer": 0,
    "explanation": "Xuất phát từ nhóm bệnh (K thực quản) và nhóm không bệnh để truy tìm tiền sử yếu tố nguy cơ là DTH phân tích (bệnh chứng)."
  },
  {
    "id": "b1-65",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại nội dung DTH: \"Theo dõi 2.000 nhân viên y tế (1.000 người làm việc thường xuyên tại khoa X-quang và 1.000 người làm ở khối hành chính) trong 15 năm để so sánh tỷ suất mắc bệnh lý tuyến giáp\":",
    "options": [
      "Báo cáo một ca",
      "DTH can thiệp",
      "DTH mô tả",
      "DTH phân tích (tiếp cận thuần tập)"
    ],
    "answer": 3,
    "explanation": "Quan sát hai nhóm có và không phơi nhiễm bức xạ theo thời gian để xác định nguyên nhân là DTH phân tích (thuần tập)."
  },
  {
    "id": "b1-66",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại thành tố John Last: \"Bệnh viện xây dựng quy trình rửa tay 6 bước bắt buộc trước khi tiếp xúc người bệnh nhằm giảm nhiễm khuẩn bệnh viện\":",
    "options": [
      "Ứng dụng (kiểm soát vấn đề sức khỏe)",
      "Phân bố",
      "Yếu tố quyết định",
      "Giám sát tử vong"
    ],
    "answer": 0,
    "explanation": "Áp dụng quy trình phòng ngừa nhiễm khuẩn tại bệnh viện là hoạt động Ứng dụng để kiểm soát vấn đề sức khỏe."
  },
  {
    "id": "b1-67",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại thành tố John Last: \"Nghiên cứu cho thấy những người ngủ ít hơn 5 giờ/đêm có nguy cơ mắc tăng huyết áp cao hơn 1,8 lần người ngủ đủ 7–8 giờ\":",
    "options": [
      "Phân bố",
      "Yếu tố quyết định",
      "Ứng dụng",
      "Mô tả nơi chốn"
    ],
    "answer": 1,
    "explanation": "Xác định độ mạnh mối liên quan giữa yếu tố nguy cơ (thiếu ngủ) và bệnh (tăng huyết áp) thuộc Yếu tố quyết định."
  },
  {
    "id": "b1-68",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân loại thành tố John Last: \"Vẽ biểu đồ cột biểu diễn tỷ lệ tử vong do tai nạn giao thông ở 63 tỉnh thành Việt Nam năm 2024\":",
    "options": [
      "Ứng dụng",
      "Yếu tố quyết định",
      "Phân bố (nơi chốn và thời gian)",
      "DTH can thiệp"
    ],
    "answer": 2,
    "explanation": "Trình bày tỷ lệ tai nạn theo địa dư 63 tỉnh thành và năm 2024 là mô tả sự phân bố."
  },
  {
    "id": "b1-69",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong điều tra vụ ngộ độc thức ăn tập thể tại nhà ăn công ty có 60 công nhân nhập viện: việc lập danh sách triệu chứng, thời gian khởi phát của 60 ca bệnh và vẽ đường cong dịch theo giờ thuộc bước nào; còn việc phỏng vấn toàn bộ công nhân ăn trưa hôm đó (cả người bệnh và người không bệnh) để tìm món ăn nghi ngờ thuộc bước nào?",
    "options": [
      "Cả hai đều là DTH can thiệp",
      "Lập danh sách triệu chứng là DTH phân tích; phỏng vấn thức ăn là DTH can thiệp",
      "Cả hai đều là thử nghiệm lâm sàng",
      "Lập danh sách & đường cong dịch là DTH mô tả; so sánh tiền sử ăn giữa người bệnh và không bệnh là DTH phân tích"
    ],
    "answer": 3,
    "explanation": "Trong điều tra dịch thực địa luôn đi từ DTH mô tả (mô tả ca bệnh theo Ai–Ở đâu–Khi nào) để hình thành giả thuyết, rồi DTH phân tích (so sánh người ăn bệnh vs không bệnh) để tìm nguyên nhân."
  },
  {
    "id": "b1-70",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong 5 vai trò của Dịch tễ học (Trang 8), vai trò \"Lịch sử tự nhiên của bệnh\" có nghĩa là gì?",
    "options": [
      "Nghiên cứu lịch sử cuộc đời của các nhà sáng lập Dịch tễ học",
      "Nghiên cứu diễn tiến tự nhiên của bệnh từ giai đoạn cảm thụ, tiền lâm sàng, lâm sàng cho đến hồi phục, di chứng hoặc tử vong khi có hoặc không có can thiệp",
      "Nghiên cứu địa chất và khí hậu thời cổ đại",
      "Chỉ ghi nhận tên vi khuẩn gây bệnh"
    ],
    "answer": 1,
    "explanation": "DTH theo dõi quần thể qua thời gian giúp làm sáng tỏ tiến trình phát triển tự nhiên và tiên lượng của bệnh."
  },
  {
    "id": "b1-71",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Khi bắt đầu tiếp cận một vấn đề sức khỏe hoàn toàn mới chưa rõ nguyên nhân trong cộng đồng, chiến lược khởi đầu hợp lý nhất của nhà dịch tễ học là:",
    "options": [
      "Tiến hành ngay thử nghiệm lâm sàng mù ba",
      "Bắt đầu bằng DTH mô tả (thu thập dữ liệu về Con người, Nơi chốn, Thời gian) để phát hiện manh mối và hình thành giả thuyết",
      "Chọn ngẫu nhiên một loại thuốc để điều trị đại trà",
      "Chỉ xét nghiệm gen cho một bệnh nhân"
    ],
    "answer": 1,
    "explanation": "DTH mô tả luôn là bước đầu tiên giúp phác họa bức tranh phân bố và gợi ý giả thuyết cho DTH phân tích."
  },
  {
    "id": "b1-72",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một sinh viên đọc sơ đồ tiếp cận thuần tập (Trang 7) và sơ đồ tiếp cận bệnh chứng (Trang 8): Điểm khác nhau căn bản về ký hiệu thời gian t₀ và t₁ giữa hai sơ đồ này là gì?",
    "options": [
      "Trong thuần tập: nghiên cứu BẮT ĐẦU ở t₀ (xếp nhóm HT+/HT− chưa bị K) và theo dõi tới t₁ để phát hiện bệnh K; Trong bệnh chứng: nghiên cứu BẮT ĐẦU ở t₁ (chọn K+/K−) và truy ngược về t₀ để tìm nguyên nhân HT+/HT−",
      "Trong bệnh chứng không cần tìm yếu tố phơi nhiễm ở t₀",
      "Cả hai đều bắt đầu từ t₀ và tiến tới tương lai",
      "Trong thuần tập, mọi người ở t₀ đều đã bị bệnh K"
    ],
    "answer": 0,
    "explanation": "Xem kỹ trục thời gian ở trang 7–8: Thuần tập (t₀ Bắt đầu → t₁ Phát hiện bệnh); Bệnh chứng (t₁ Bắt đầu → truy ngược t₀ Tìm nguyên nhân)."
  },
  {
    "id": "b1-73",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu của Doll & Hill (1950/1951) và nghiên cứu Framingham (1948) đánh dấu bước ngoặt nào của Dịch tễ học hiện đại? (Trang 4)",
    "options": [
      "Mở rộng phương pháp Dịch tễ học từ bệnh truyền nhiễm cấp tính sang nghiên cứu căn nguyên và yếu tố nguy cơ của các bệnh mạn tính không lây (ung thư phổi, bệnh tim mạch)",
      "Chấm dứt hoàn toàn việc nghiên cứu bệnh truyền nhiễm",
      "Khởi đầu sử dụng giấy chứng tử ở Anh thế kỷ 17",
      "Chứng minh bệnh không lây chỉ do vi khuẩn"
    ],
    "answer": 0,
    "explanation": "Trang 4: Từ 1900 trở đi, DTH bệnh không lây phát triển mạnh với hai cột mốc tiêu biểu là nghiên cứu Doll & Hill và nghiên cứu Framingham."
  },
  {
    "id": "b1-74",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một trạm y tế xã ghi nhận trong tuần qua có 18 ca tiêu chảy cấp cùng ở xóm ven kênh. Nếu cán bộ y tế chỉ cấp thuốc kháng sinh cho 18 người đến trạm mà không điều tra xem họ dùng nguồn nước nào hay có ăn chung đám giỗ nào không, người đó đang làm việc thuần túy theo góc độ nào?",
    "options": [
      "Góc độ Dịch tễ học can thiệp ngẫu nhiên",
      "Góc độ bác sĩ lâm sàng điều trị cá thể, chưa vận dụng tư duy Dịch tễ học cộng đồng",
      "Góc độ chuẩn hóa tỷ suất tử vong",
      "Góc độ Dịch tễ học phân tích bệnh chứng"
    ],
    "answer": 1,
    "explanation": "Chỉ khám chữa từng cá thể tìm đến mà không khảo sát phân bố, xếp nhóm so sánh và tìm nguyên nhân trong cộng đồng là tiếp cận lâm sàng đơn thuần."
  },
  {
    "id": "b1-75",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu về mối liên quan giữa làm việc ca đêm kéo dài và rối loạn giấc ngủ ở điều dưỡng: Nhóm điều dưỡng tự nguyện chọn hoặc phân công theo lịch trực ca đêm (E+) và trực hành chính (E−), rồi được theo dõi sức khỏe trong 3 năm. Vì sao đây là \"DTH phân tích\" chứ KHÔNG phải \"DTH can thiệp\"?",
    "options": [
      "Vì thời gian theo dõi kéo dài 3 năm",
      "Vì nhà nghiên cứu không chủ động phân bổ ngẫu nhiên lịch trực ca đêm nhằm mục đích thử nghiệm mà chỉ quan sát sự phân chia sẵn có trong thực tế",
      "Vì nghiên cứu liên quan đến nhân viên y tế",
      "Vì có so sánh hai nhóm đối tượng"
    ],
    "answer": 1,
    "explanation": "Ranh giới giữa DTH phân tích và DTH can thiệp là nhà nghiên cứu có chủ động tác động/áp đặt yếu tố phơi nhiễm lên đối tượng hay chỉ quan sát tự nhiên."
  },
  {
    "id": "b1-76",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Khi phân loại các vấn đề sức khỏe: \"Đánh giá tỷ lệ tiêm đủ 3 mũi vắc-xin viêm gan B sơ sinh tại 10 bệnh viện huyện năm 2025\" thuộc loại nào?",
    "options": [
      "DTH can thiệp ngẫu nhiên",
      "DTH mô tả (phân bố độ bao phủ can thiệp/tình trạng sức khỏe)",
      "Nghiên cứu thực nghiệm súc vật",
      "DTH phân tích bệnh chứng"
    ],
    "answer": 1,
    "explanation": "Đo lường mô tả tỷ lệ hiện trạng bao phủ tiêm chủng theo địa điểm và thời gian mà không so sánh thử nghiệm hay tìm nguyên nhân → DTH mô tả."
  },
  {
    "id": "b1-77",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Khi phân loại các vấn đề sức khỏe: \"Hai nhóm cộng đồng xã A và xã B được chọn ngẫu nhiên: xã A được bổ sung i-ốt vào nguồn muối phân phối và truyền thông dinh dưỡng, xã B giữ nguyên thực hành thường quy; sau 5 năm đo lại tỷ lệ bướu cổ ở học sinh 2 xã\". Đây là nội dung nào?",
    "options": [
      "Báo cáo ca bệnh",
      "DTH can thiệp (can thiệp cộng đồng)",
      "DTH phân tích bệnh chứng",
      "DTH mô tả"
    ],
    "answer": 1,
    "explanation": "Chủ động áp đặt biện pháp bổ sung i-ốt lên xã can thiệp và so sánh với xã chứng → DTH can thiệp."
  },
  {
    "id": "b1-78",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Mục tiêu thứ 2 trong 3 mục tiêu cơ bản của Dịch tễ học (Trang 1 & 6) là \"Xác định nguyên nhân\". Để đạt mục tiêu này, chiến lược bắt buộc phải có là gì?",
    "options": [
      "Chiến lược mô tả một ca bệnh đơn lẻ",
      "Chỉ cần đếm số lượng thuốc bán ra",
      "Không cần nhóm đối chứng",
      "Chiến lược so sánh (so sánh nhóm có/không bệnh hoặc có/không phơi nhiễm)"
    ],
    "answer": 3,
    "explanation": "Trang 6: Để xác định nguyên nhân (DTH phân tích) hay xác định hiệu lực can thiệp (DTH can thiệp) đều phải sử dụng chiến lược So sánh."
  },
  {
    "id": "b1-79",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong bảng xếp nhóm nghiên cứu theo tuổi ở trang 6: Nhóm 0–5 tuổi có số mới mắc 6/1.000 và thời gian bệnh trung bình 4,8 năm; Nhóm 17–44 tuổi có số mới mắc 2/1.000 và thời gian bệnh trung bình 13,0 năm; Chung toàn dân số là 3/1.000 và 10,0 năm. Ý nghĩa của bảng này là:",
    "options": [
      "Minh họa cách DTH xếp nhóm quần thể theo tuổi để phát hiện nhóm nguy cơ cao khởi phát mới (trẻ nhỏ 0–5 tuổi) và sự khác biệt về thời gian kéo dài bệnh giữa các lứa tuổi",
      "Chứng minh người già không cần điều trị",
      "Đây là bảng kết quả thử nghiệm thuốc mới",
      "Chứng minh số mới mắc không thay đổi theo tuổi"
    ],
    "answer": 0,
    "explanation": "Trang 6 minh họa đặc điểm \"Xếp nhóm nghiên cứu\" của DTH so với cách tiếp cận cá thể đơn lẻ của bác sĩ lâm sàng."
  },
  {
    "id": "b1-80",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu tại khoa Ngoại chia 80 bệnh nhân phẫu thuật ruột thừa thành 2 nhóm ngẫu nhiên: nhóm 1 dùng kháng sinh dự phòng 1 liều trước mổ, nhóm 2 dùng kháng sinh 5 ngày sau mổ, rồi so sánh tỷ lệ nhiễm trùng vết mổ. Câu hỏi nghiên cứu này trả lời cho câu hỏi nào trong 3 câu hỏi \"Hiện tượng sức khỏe?\" (Trang 9)?",
    "options": [
      "Không trả lời câu hỏi nào",
      "Câu hỏi 1: Xảy ra phổ biến như thế nào, với ai, ở đâu, khi nào?",
      "Câu hỏi 3: Nếu được can thiệp, mức độ tình trạng sức khỏe được cải thiện là bao nhiêu?",
      "Câu hỏi 2: Nguyên nhân nào gây ra bệnh?"
    ],
    "answer": 2,
    "explanation": "Trang 9 nêu 3 câu hỏi: (1) Phổ biến thế nào, ai, ở đâu, khi nào? → Mô tả; (2) Nguyên nhân nào? → Phân tích; (3) Nếu can thiệp, cải thiện bao nhiêu? → Can thiệp."
  },
  {
    "id": "b1-81",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một công ty bảo hiểm y tế sử dụng báo cáo dịch tễ học về gánh nặng bệnh đái tháo đường và biến chứng thận mạn trong dân số để dự trù ngân sách lọc máu chu kỳ năm tới. Đây là ứng dụng của vai trò nào?",
    "options": [
      "Mô tả tình trạng sức khỏe quần thể và hình thành chính sách/lập kế hoạch y tế",
      "Định đề Koch",
      "Thử nghiệm lâm sàng pha 1",
      "Phân bổ ngẫu nhiên block"
    ],
    "answer": 0,
    "explanation": "Số liệu mô tả sức khỏe quần thể là cơ sở trực tiếp để hoạch định chính sách, phân bổ nguồn lực và ngân sách y tế."
  },
  {
    "id": "b1-82",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Phân biệt nhanh: \"Điều tra tỷ lệ hút thuốc lá điện tử ở học sinh THPT tại TP. BMT năm 2026\" vs \"Tìm hiểu xem sử dụng thuốc lá điện tử có liên quan đến khởi phát cơn hen phế quản cấp ở học sinh hay không\". Hai nghiên cứu này lần lượt thuộc nhánh nào?",
    "options": [
      "DTH can thiệp và DTH mô tả",
      "DTH mô tả và DTH phân tích",
      "DTH phân tích và DTH can thiệp",
      "Cả hai đều là DTH can thiệp"
    ],
    "answer": 1,
    "explanation": "Đo tỷ lệ hiện hành theo con người/nơi chốn/thời gian là DTH mô tả; kiểm định mối liên quan yếu tố nguy cơ–bệnh là DTH phân tích."
  },
  {
    "id": "b1-83",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Cụm từ \"và sự ứng dụng nghiên cứu này trong việc kiểm soát những vấn đề sức khỏe\" ở cuối định nghĩa John Last (1988) nhấn mạnh tính chất nào của Dịch tễ học?",
    "options": [
      "Dịch tễ học chỉ dành cho bệnh viện tư nhân",
      "Dịch tễ học chỉ nghiên cứu trong phòng thí nghiệm",
      "Dịch tễ học không cần thu thập dữ liệu dân số",
      "Dịch tễ học là khoa học ứng dụng phục vụ hành động y tế công cộng thực tiễn (phòng bệnh, khống chế dịch, nâng cao sức khỏe), không chỉ nghiên cứu lý thuyết thuần túy"
    ],
    "answer": 3,
    "explanation": "Định nghĩa John Last gắn kết chặt chẽ nghiên cứu khoa học (Phân bố + Yếu tố quyết định) với hành động thực tiễn (Ứng dụng kiểm soát vấn đề sức khỏe)."
  },
  {
    "id": "b1-84",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong điều tra ngộ độc thực phẩm tiệc cưới (Trang 10), tại sao điều tra viên KHÔNG chỉ hỏi tiền sử ăn uống của 25 người bị ói, tiêu chảy mà bắt buộc phải hỏi cả những người tham dự tiệc cưới KHÔNG bị tiêu chảy?",
    "options": [
      "Vì đây là nghiên cứu can thiệp bắt buộc có giả dược",
      "Vì người bị bệnh không nhớ được thời điểm ăn",
      "Để có nhóm so sánh (không bệnh) giúp xác định tỷ lệ mắc bệnh ở người ăn vs không ăn từng món ăn, từ đó quy kết đúng món ăn nguyên nhân",
      "Để tính tỷ suất chết trẻ em IMR"
    ],
    "answer": 2,
    "explanation": "Nếu chỉ hỏi 25 người bệnh thấy 20 người ăn bánh kem, ta không biết 20/25 là cao hay do ai dự tiệc cũng ăn bánh kem; phải so sánh với nhóm không bệnh mới tìm được nguồn lây."
  },
  {
    "id": "b1-85",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một bác sĩ ghi nhận ca đầu tiên bệnh nhân nhiễm nấm đen mucormycosis hậu COVID-19 tại khoa và viết bài mô tả bệnh án chi tiết. Đây thuộc bước nào trong tiến trình nghiên cứu dịch tễ?",
    "options": [
      "Mô tả ca bệnh (DTH mô tả – gợi ý giả thuyết ban đầu)",
      "Thử nghiệm lâm sàng ngẫu nhiên",
      "Kiểm định giả thuyết bằng thuần tập",
      "Chuẩn hóa trực tiếp"
    ],
    "answer": 0,
    "explanation": "Ghi nhận và mô tả chi tiết ca bệnh mới lạ thuộc DTH mô tả, giúp hình thành giả thuyết cho các nghiên cứu phân tích sau."
  },
  {
    "id": "b1-86",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong sơ đồ \"Hiện tượng sức khỏe?\" (Trang 9), ba câu hỏi nền tảng tương ứng với ba nội dung lớn của Dịch tễ học theo thứ tự nào?",
    "options": [
      "Cả 3 câu hỏi đều thuộc DTH mô tả",
      "(1) DTH phân tích → (2) DTH can thiệp → (3) DTH mô tả",
      "(1) DTH can thiệp → (2) DTH mô tả → (3) DTH phân tích",
      "(1) DTH mô tả → (2) DTH phân tích → (3) DTH can thiệp"
    ],
    "answer": 3,
    "explanation": "Câu 1 (phổ biến như thế nào, ai, ở đâu, khi nào) = Mô tả; Câu 2 (nguyên nhân nào) = Phân tích; Câu 3 (nếu can thiệp cải thiện bao nhiêu) = Can thiệp."
  },
  {
    "id": "b1-87",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "John Snow đã tháo tay cầm máy bơm nước trên phố Broad (Broad Street pump) dựa vào phát hiện bản đồ điểm dịch tả 1854. Hành động tháo tay cầm bơm nước này minh họa phần nào trong định nghĩa Dịch tễ học?",
    "options": [
      "Nghiên cứu bệnh chứng",
      "Sai lệch hồi tưởng",
      "Sự ứng dụng nghiên cứu dịch tễ để kiểm soát ngay vấn đề sức khỏe cộng đồng",
      "Sự phân bố theo tuổi"
    ],
    "answer": 2,
    "explanation": "Loại bỏ nguồn nước nghi ngờ gây dịch tả là ứng dụng thực tế vào kiểm soát dịch bệnh."
  },
  {
    "id": "b1-88",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu so sánh tỷ lệ tật khúc xạ học đường giữa học sinh tiểu học nội thành và ngoại thành cùng tỉnh năm 2026 thuộc thành tố nào của Dịch tễ học?",
    "options": [
      "Can thiệp ngẫu nhiên",
      "Thử nghiệm thực địa",
      "Phân bố (so sánh theo nơi chốn trong DTH mô tả)",
      "Chuẩn hóa gián tiếp"
    ],
    "answer": 2,
    "explanation": "Mô tả sự khác biệt tỷ lệ bệnh giữa khu vực nội thành và ngoại thành theo địa lý thuộc về nghiên cứu sự phân bố."
  },
  {
    "id": "b1-89",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Nếu một luận văn có mục tiêu: \"Xác định một số yếu tố liên quan đến tuân thủ điều trị tăng huyết áp ở người cao tuổi tại huyện X\", nội dung nghiên cứu chủ yếu thuộc nhánh nào?",
    "options": [
      "Chỉ thuần túy là báo cáo 1 ca bệnh",
      "Dịch tễ học can thiệp ngẫu nhiên",
      "Dịch tễ học phân tích (kết hợp mô tả tỷ lệ tuân thủ)",
      "Nghiên cứu thực nghiệm trên động vật"
    ],
    "answer": 2,
    "explanation": "Tìm các yếu tố liên quan/quyết định đến một tình trạng sức khỏe bằng cách so sánh giữa nhóm tuân thủ và không tuân thủ thuộc DTH phân tích."
  },
  {
    "id": "b1-90",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong lịch sử Dịch tễ học, ai là người được mệnh danh là cha đẻ của Dịch tễ học thực địa nhờ điều tra trận dịch tả 1854 tại Luân Đôn?",
    "options": [
      "Hippocrates",
      "William Farr",
      "John Graunt",
      "John Snow"
    ],
    "answer": 3,
    "explanation": "Trang 3–4: \"Snow và DTH thực địa\" gắn với trận dịch tả Luân Đôn 1854."
  },
  {
    "id": "b1-91",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Trong thuật ngữ Hy Lạp cấu tạo nên từ \"Epidemiology\", thành phần \"Logos\" mang ý nghĩa nào?",
    "options": [
      "Xảy ra trên, bên trên",
      "Khoa học, môn học, nghiên cứu",
      "Nhân dân, quần thể",
      "Bệnh tật, tác nhân gây bệnh"
    ],
    "answer": 1,
    "explanation": "Epi (trên/xảy ra trên) + Demos (quần thể/nhân dân) + Logos (khoa học/môn học) → Dịch tễ học là khoa học nghiên cứu những gì xảy ra trên quần thể."
  },
  {
    "id": "b1-92",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Tác phẩm kinh điển \"Airs, Waters, and Places\" (Khí, Nước và Địa điểm) bàn về mối liên quan giữa môi trường tự nhiên và bệnh tật là của ai?",
    "options": [
      "William Farr",
      "John Graunt",
      "Hippocrates",
      "John Snow"
    ],
    "answer": 2,
    "explanation": "Hippocrates (thế kỷ V TCN) lần đầu tiên tách bệnh tật khỏi yếu tố siêu nhiên và gắn với yếu tố môi trường, mùa và địa điểm."
  },
  {
    "id": "b1-93",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Ai là người đầu tiên phân tích \"Bảng thống kê tử vong\" (Bills of Mortality) tại London vào thế kỷ XVII để mô tả quy luật sinh – tử và sai biệt giới tính?",
    "options": [
      "Edward Jenner",
      "John Snow",
      "William Farr",
      "John Graunt"
    ],
    "answer": 3,
    "explanation": "John Graunt (1662) đặt nền móng cho thống kê sinh tử và dịch tễ học mô tả qua phân tích Bills of Mortality ở London."
  },
  {
    "id": "b1-94",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Trong nghiên cứu dịch tả London năm 1854, John Snow đã làm gì với dữ liệu hai công ty cấp nước Southwark & Vauxhall và Lambeth?",
    "options": [
      "So sánh tỷ suất tử vong do tả theo từng nguồn nước cung cấp cho hộ gia đình",
      "Cách ly toàn bộ bệnh nhân tại khu công nghiệp phía Nam sông Thames",
      "Xét nghiệm phân lập phẩy khuẩn tả dưới kính hiển vi điện tử",
      "Thử nghiệm tiêm vắc-xin phòng tả ngẫu nhiên cho cư dân khu Soho"
    ],
    "answer": 0,
    "explanation": "John Snow thực hiện \"thí nghiệm tự nhiên\" so sánh tỷ suất chết do tả trên 10.000 hộ theo nguồn nước cấp, chứng minh nước ô nhiễm là nguồn truyền bệnh (trước khi tìm ra vi khuẩn)."
  },
  {
    "id": "b1-95",
    "lesson": 1,
    "source": "slide",
    "type": "calc",
    "question": "Trong bảng số liệu kinh điển của John Snow về dịch tả ở London (1854), công ty Southwark & Vauxhall ghi nhận 1.263 ca tử vong trên 40.046 hộ (≈ 315/10.000 hộ), còn công ty Lambeth ghi nhận 98 ca tử vong trên 26.107 hộ (≈ 37/10.000 hộ). Tỷ số nguy cơ tử vong giữa hộ dùng nước S&V so với Lambeth xấp xỉ bao nhiêu lần?",
    "options": [
      "Khoảng 8,5 lần",
      "Khoảng 15,0 lần",
      "Khoảng 3,2 lần",
      "Khoảng 2,1 lần"
    ],
    "answer": 0,
    "explanation": "315 / 37 ≈ 8,5 lần — chứng minh nguồn nước sông Thames bị ô nhiễm phân là con đường truyền tả chủ yếu."
  },
  {
    "id": "b1-96",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Bác sĩ điều trị tại khoa Nội khám cho một bệnh nhân nam 58 tuổi bị tăng huyết áp, làm điện tim và kê đơn thuốc hạ áp phù hợp cho riêng bệnh nhân này. Hoạt động này thuộc phạm vi nào?",
    "options": [
      "Dịch tễ học phân tích (xác định yếu tố nguy cơ)",
      "Giám sát dịch tễ học chủ động",
      "Y học lâm sàng (chẩn đoán và điều trị cá thể)",
      "Dịch tễ học can thiệp cộng đồng"
    ],
    "answer": 2,
    "explanation": "Đơn vị quan tâm là cá thể người bệnh, mục tiêu chẩn đoán xác định và điều trị cho từng người thuộc về y học lâm sàng (khác với đơn vị quần thể của dịch tễ học)."
  },
  {
    "id": "b1-97",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trung tâm Y tế huyện thống kê tỷ lệ mắc tăng huyết áp ở người ≥ 40 tuổi tại 12 xã theo giới, nhóm tuổi và khu vực miền núi/đồng bằng để đề xuất chương trình sàng lọc. Đây là ứng dụng vai trò nào của dịch tễ học?",
    "options": [
      "Xây dựng phác đồ thuốc mới điều trị cơn tăng huyết áp cấp cứu",
      "Mô tả tình trạng sức khỏe cộng đồng và phân bố bệnh theo Con người – Nơi chốn – Thời gian",
      "Thay thế hoàn toàn vai trò khám chữa bệnh của bác sĩ gia đình",
      "Xác định cấu trúc phân tử thụ thể ACE2 tại tuyến cơ sở"
    ],
    "answer": 1,
    "explanation": "Khảo sát mô tả tỷ lệ bệnh phân theo con người (tuổi, giới), nơi chốn (miền núi/đồng bằng) nhằm chẩn đoán cộng đồng và lập kế hoạch can thiệp."
  },
  {
    "id": "b1-98",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong định nghĩa Dịch tễ học của John Last (1988), cụm từ \"Determinants\" (Các yếu tố quyết định) bao gồm những yếu tố nào?",
    "options": [
      "Mọi yếu tố sinh học, vật lý, hóa học, hành vi, xã hội ảnh hưởng đến sức khỏe",
      "Chỉ duy nhất vi sinh vật gây bệnh truyền nhiễm cấp tính",
      "Chỉ các yếu tố di truyền đơn gen bẩm sinh",
      "Chỉ các chỉ số xét nghiệm sinh hóa máu trong bệnh viện"
    ],
    "answer": 0,
    "explanation": "Yếu tố quyết định (determinants) bao quát toàn bộ nguyên nhân, yếu tố nguy cơ, yếu tố bảo vệ thuộc sinh học, môi trường, hành vi và dịch vụ y tế."
  },
  {
    "id": "b1-99",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Đối tượng nghiên cứu của dịch tễ học hiện đại so với thời kỳ cổ điển thế kỷ XIX đã mở rộng như thế nào?",
    "options": [
      "Từ các vụ dịch bệnh truyền nhiễm sang cả bệnh mạn tính không lây, chấn thương, hành vi và dịch vụ y tế",
      "Chỉ tập trung nghiên cứu bệnh nghề nghiệp ở công nhân nhà máy",
      "Loại bỏ hoàn toàn nghiên cứu về bệnh truyền nhiễm",
      "Thu hẹp lại chỉ nghiên cứu bệnh nhiễm trùng lây qua đường hô hấp"
    ],
    "answer": 0,
    "explanation": "Dịch tễ học hiện đại mở rộng từ bệnh truyền nhiễm sang toàn bộ các trạng thái/sự kiện liên quan sức khỏe: tim mạch, ung thư, tai nạn, tâm thần, đánh giá dịch vụ y tế..."
  },
  {
    "id": "b1-100",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu nhận thấy tỷ lệ mắc đái tháo đường type 2 tại quận A tăng từ 4% (2015) lên 8,5% (2025), đồng thời đánh giá hiệu quả của gói can thiệp thay đổi lối sống tại quận này sau 3 năm. Hai hoạt động trên lần lượt gắn với cặp khái niệm nào trong định nghĩa Last (1988)?",
    "options": [
      "Chẩn đoán cá thể và Phục hồi chức năng",
      "Phân bố (Distribution) và Ứng dụng vào kiểm soát vấn đề sức khỏe (Application)",
      "Căn nguyên (Determinants) và Tần số lâm sàng",
      "Điều trị đặc hiệu và Giám định pháp y"
    ],
    "answer": 1,
    "explanation": "Theo dõi xu hướng tỷ lệ bệnh theo thời gian/địa điểm là \"Distribution\"; dùng bằng chứng triển khai và lượng giá chương trình can thiệp là \"Application\"."
  },
  {
    "id": "b1-101",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Trong 3 nội dung chính của phương pháp dịch tễ học, thứ tự logic kinh điển từ quan sát đến thực nghiệm là gì?",
    "options": [
      "Dịch tễ học can thiệp → Dịch tễ học mô tả → Dịch tễ học phân tích",
      "Dịch tễ học mô tả → Dịch tễ học phân tích → Dịch tễ học can thiệp",
      "Nghiên cứu thực nghiệm động vật → Điều trị lâm sàng → Báo cáo ca bệnh",
      "Dịch tễ học phân tích → Dịch tễ học can thiệp → Dịch tễ học mô tả"
    ],
    "answer": 1,
    "explanation": "Mô tả giúp phát hiện phân bố và hình thành giả thuyết; Phân tích kiểm định giả thuyết nguyên nhân bằng quan sát; Can thiệp xác nhận hiệu quả giải pháp trong thực nghiệm."
  },
  {
    "id": "b1-102",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Khi muốn xác định lịch sử tự nhiên và tiên lượng sống còn của bệnh nhân sau nhồi máu cơ tim cấp được xuất viện, vai trò nào của dịch tễ học đang được sử dụng?",
    "options": [
      "Điều tra vụ dịch nguồn điểm chung",
      "Tính toán chi phí bảo hiểm y tế hộ gia đình",
      "Nghiên cứu diễn biến tự nhiên và tiên lượng của bệnh trong quần thể",
      "Đo lường độ nhạy của máy đo điện tim mới"
    ],
    "answer": 2,
    "explanation": "Một trong 5 vai trò kinh điển của dịch tễ học là hoàn thiện bức tranh lâm sàng và nghiên cứu lịch sử tự nhiên/tiên lượng của bệnh (kể cả ca nhẹ/không triệu chứng ngoài bệnh viện)."
  },
  {
    "id": "b1-103",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Giáo sư Doll và Hill (1950s) khảo sát tiền sử hút thuốc lá ở bệnh nhân ung thư phổi và bệnh nhân không mắc ung thư phổi tại các bệnh viện ở Anh. Đây là bước chuyển sang nhánh nào của dịch tễ học?",
    "options": [
      "Dịch tễ học mô tả thuần túy (chỉ đếm số ca theo thời gian)",
      "Dịch tễ học phân tích (kiểm định giả thuyết căn nguyên)",
      "Can thiệp cộng đồng ngẫu nhiên hóa theo cụm",
      "Thống kê y tế hành chính thường quy"
    ],
    "answer": 1,
    "explanation": "Có nhóm đối chứng để so sánh phơi nhiễm nhằm kiểm định giả thuyết thuốc lá gây ung thư phổi là bước cốt lõi của dịch tễ học phân tích."
  },
  {
    "id": "b1-104",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Khái niệm \"Tảng băng trôi của bệnh tật\" (Epidemiological Iceberg) trong dịch tễ học nhắc nhở nhà nghiên cứu điều gì?",
    "options": [
      "Số ca nặng đến bệnh viện chỉ là phần nổi; còn nhiều ca nhẹ, không triệu chứng hoặc chưa được chẩn đoán trong cộng đồng",
      "Số liệu bệnh viện luôn phản ánh đầy đủ 100% gánh nặng bệnh tật cộng đồng",
      "Tất cả người nhiễm mầm bệnh đều nhập viện và tử vong ngay",
      "Các vụ dịch chỉ xảy ra vào mùa đông khi nhiệt độ giảm sâu"
    ],
    "answer": 0,
    "explanation": "Phần chìm dưới mặt nước gồm ca không triệu chứng, ca nhẹ tự khỏi, ca chưa tiếp cận y tế; nếu chỉ nhìn số liệu bệnh viện sẽ đánh giá sai quy mô và tiên lượng thật của bệnh."
  },
  {
    "id": "b1-105",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Để đánh giá tác động của chính sách bắt buộc đội mũ bảo hiểm đối với tử vong do chấn thương sọ não toàn quốc, phương pháp tiếp cận đặc trưng của dịch tễ học yêu cầu dữ liệu nào?",
    "options": [
      "Chỉ ghi nhận những bệnh nhân tự nguyện vào khoa hồi sức ngoại",
      "Đo độ bền vỏ nhựa mũ bảo hiểm trong phòng thí nghiệm vật lý",
      "So sánh tỷ suất chấn thương sọ não/tử vong trong quần thể trước–sau hoặc giữa vùng có và không áp dụng chính sách",
      "Phỏng vấn sâu 5 bác sĩ phẫu thuật thần kinh ở một bệnh viện trung ương"
    ],
    "answer": 2,
    "explanation": "Dịch tễ học đánh giá hiệu quả biện pháp/chính sách y tế bằng cách so sánh các chỉ số tần số bệnh/tử vong có mẫu số quần thể rõ ràng."
  },
  {
    "id": "b1-106",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Ai là người sáng lập hệ thống thống kê y tế Anh Quốc, thiết lập phân loại nguyên nhân tử vong và phát hiện mối liên hệ giữa độ cao địa hình với bệnh tả ở London?",
    "options": [
      "Ignaz Semmelweis",
      "Louis Pasteur",
      "John Snow",
      "William Farr"
    ],
    "answer": 3,
    "explanation": "William Farr (1839–1880 tại General Register Office) chuẩn hóa thống kê tử vong, định nghĩa quần thể nguy cơ và nhận thấy tử vong tả giảm tỷ lệ thuận theo độ cao so với mực nước sông Thames."
  },
  {
    "id": "b1-107",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong cuộc điều tra bệnh sốt hậu sản ở Vienna (1847), Ignaz Semmelweis nhận thấy khoa có sinh viên y khoa khám (đi từ phòng xác) có tỷ lệ tử vong mẹ cao hơn hẳn khoa do nữ hộ sinh phụ trách, nên yêu cầu rửa tay bằng dung dịch clo vôi và tỷ lệ tử vong giảm mạnh. Trình tự tư duy của Semmelweis phản ánh điều gì?",
    "options": [
      "Chờ phát hiện vi khuẩn dưới kính hiển vi rồi mới tiến hành bất kỳ biện pháp vệ sinh nào",
      "Chỉ điều trị kháng sinh cho từng sản phụ bị sốt mà không xem lại quy trình khoa phòng",
      "Từ quan sát mô tả → hình thành và kiểm chứng giả thuyết nguyên nhân → áp dụng can thiệp dự phòng dựa trên bằng chứng quần thể",
      "Phân tích tổng hợp các nghiên cứu bệnh–chứng đa trung tâm"
    ],
    "answer": 2,
    "explanation": "Semmelweis đi qua đầy đủ chuỗi mô tả (so sánh tỷ lệ tử vong giữa 2 khoa) → giả thuyết chất độc từ xác → can thiệp rửa tay clo vôi và đo hiệu quả giảm tử vong."
  },
  {
    "id": "b1-108",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Sự khác biệt cơ bản nhất về câu hỏi cốt lõi giữa bác sĩ lâm sàng và nhà dịch tễ học khi đứng trước một bệnh nhân mắc bệnh lạ là gì?",
    "options": [
      "Lâm sàng hỏi \"Bệnh nhân này mắc bệnh gì và điều trị ra sao?\"; Dịch tễ học hỏi \"Ai mắc bệnh này, ở đâu, khi nào và vì sao?\"",
      "Không có sự khác biệt nào về đối tượng và mục tiêu hành nghề",
      "Lâm sàng chỉ làm việc ở phòng lab, còn dịch tễ học chỉ làm việc ở bệnh viện",
      "Lâm sàng không bao giờ hỏi tiền sử tiếp xúc, còn dịch tễ học không bao giờ quan tâm chẩn đoán"
    ],
    "answer": 0,
    "explanation": "Bác sĩ lâm sàng tối ưu chăm sóc cá thể; nhà dịch tễ học tìm phân bố và căn nguyên trên nhóm người/quần thể để kiểm soát và dự phòng chung."
  },
  {
    "id": "b1-109",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Sở Y tế cần dự báo nhu cầu giường bệnh hồi sức nhi, vắc-xin và nhân lực trong 5 năm tới cho một tỉnh có tốc độ đô thị hóa nhanh. Bước thu thập số liệu dịch tễ học nào là nền tảng trực tiếp nhất?",
    "options": [
      "Đo lường gánh nặng bệnh tật hiện mắc, mới mắc và cơ cấu nguyên nhân nhập viện theo nhóm tuổi và khu vực",
      "Thực hiện thử nghiệm lâm sàng ngẫu nhiên có đối chứng thuốc mới trên chuột",
      "Chỉ thống kê số thuốc bán ra tại một nhà thuốc tư nhân trung tâm",
      "Giải trình tự toàn bộ hệ gen của tất cả trẻ sơ sinh trong tỉnh"
    ],
    "answer": 0,
    "explanation": "Đánh giá nhu cầu dịch vụ y tế và lập kế hoạch nguồn lực dựa trực tiếp vào dịch tễ học mô tả về gánh nặng bệnh tật, xu hướng dân số và phân bố vùng miền."
  },
  {
    "id": "b1-110",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Joseph Goldberger (1914–1915) điều tra bệnh Pellagra tại các trại trẻ mồ côi và bệnh viện tâm thần miền Nam nước Mỹ nhận thấy nhân viên y tế không bị lây từ bệnh nhân, còn cải thiện khẩu phần sữa – thịt – trứng giúp bệnh nhân hồi phục và phòng bệnh mới. Kết luận dịch tễ học quan trọng nhất lúc đó là gì?",
    "options": [
      "Pellagra không phải bệnh truyền nhiễm mà liên quan tới thiếu hụt dinh dưỡng (sau này biết là vitamin B3/niacin)",
      "Pellagra lây qua muỗi Anopheles vào mùa hè",
      "Nhân viên y tế miễn dịch bẩm sinh hoàn toàn với mọi bệnh mạn tính",
      "Chỉ có thể điều trị Pellagra bằng vắc-xin sống giảm độc lực"
    ],
    "answer": 0,
    "explanation": "Qua quan sát phân bố (bệnh nhân mắc, nhân viên không mắc) và can thiệp khẩu phần ăn, Goldberger bác bỏ thuyết lây nhiễm và chứng minh căn nguyên dinh dưỡng."
  },
  {
    "id": "b1-111",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Trong câu nói \"Dịch tễ học là khoa học cơ bản của Y tế công cộng\", cụm từ \"quần thể xác định\" (specified populations) nhấn mạnh yêu cầu kỹ thuật nào?",
    "options": [
      "Mỗi nghiên cứu dịch tễ học bắt buộc phải khảo sát toàn bộ dân số cả nước",
      "Quần thể chỉ bao gồm người khỏe mạnh không có bệnh nền",
      "Chỉ cần đếm số ca bệnh nhập viện là đủ kết luận nguy cơ",
      "Phải luôn xác định rõ mẫu số quần thể (ai, ở đâu, thời gian nào) khi tính tỷ lệ, không chỉ báo cáo tử số thô"
    ],
    "answer": 3,
    "explanation": "Số ca tuyệt đối (tử số) có thể gây hiểu lầm nếu không đặt trên mẫu số quần thể xác định theo không gian và thời gian."
  },
  {
    "id": "b1-112",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Hai bệnh viện X và Y báo cáo số ca tử vong do nhồi máu cơ tim năm 2025 lần lượt là 90 ca và 30 ca. Vì sao KHÔNG thể vội kết luận bệnh viện X điều trị kém hơn bệnh viện Y?",
    "options": [
      "Vì mẫu số không ảnh hưởng đến việc so sánh nguy cơ giữa hai nơi",
      "Vì nhồi máu cơ tim không thể gây tử vong trong vòng 48 giờ",
      "Chưa có mẫu số (tổng số ca nhập viện do NMCT) và chưa xét mức độ nặng/tuổi bệnh nhân chuyển tuyến tại mỗi nơi",
      "Vì bệnh viện X chắc chắn dùng phác đồ cũ kỹ hơn bệnh viện Y"
    ],
    "answer": 2,
    "explanation": "Đếm số lượng tuyệt đối bỏ qua mẫu số quần thể bệnh nhân (tỷ suất tử vong/mắc) và khác biệt về cơ cấu nặng nhẹ, tuổi tác giữa các cơ sở."
  },
  {
    "id": "b1-113",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Ba \"mục đích\" tổng quát của dịch tễ học thường được giảng dạy trong bài mở đầu gồm những điểm nào?",
    "options": [
      "Kê đơn thuốc nội trú; Phẫu thuật ngoại khoa; Quản lý tài chính bệnh viện",
      "Bào chế dược liệu; Xét nghiệm miễn dịch; Giảng dạy sinh lý bệnh",
      "Mô tả phân bố & quy mô bệnh; Xác định nguyên nhân/yếu tố nguy cơ; Cung cấp cơ sở cho dự phòng & đánh giá can thiệp",
      "Phân tích tài chính vĩ mô; Cải cách bảo hiểm; Đầu tư trang thiết bị"
    ],
    "answer": 2,
    "explanation": "3 mục đích trụ cột của dịch tễ học: (1) Mô tả phân bố & độ lớn vấn đề sức khỏe; (2) Giải thích căn nguyên/yếu tố nguy cơ; (3) Đề xuất và đánh giá biện pháp kiểm soát/dự phòng."
  },
  {
    "id": "b1-114",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một tỉnh triển khai hệ thống giám sát trong đó 5 phòng khám đa khoa khu vực được chọn lọc báo cáo đầy đủ hàng tuần số ca mắc hội chứng cúm và xét nghiệm mẫu bệnh phẩm xác định chủng virus. Hình thức giám sát này gọi là gì?",
    "options": [
      "Nghiên cứu thử nghiệm lâm sàng ngẫu nhiên pha III",
      "Giám sát trọng điểm (Sentinel surveillance)",
      "Tổng điều tra dân số 10 năm một lần",
      "Giám sát thụ động thông thường toàn quốc"
    ],
    "answer": 1,
    "explanation": "Giám sát trọng điểm chọn một số cơ sở đại diện có năng lực xét nghiệm tốt để thu thập dữ liệu chất lượng cao về xu hướng bệnh và tác nhân lưu hành."
  },
  {
    "id": "b1-115",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Khi số liệu hệ thống giám sát thụ động báo cáo tỷ lệ sốt xuất huyết đột ngột giảm mạnh vào tháng nghỉ Tết Nguyên đán, nguyên nhân sai lệch đầu tiên nhà dịch tễ học cần nghĩ đến là gì?",
    "options": [
      "Virus Dengue tự biến mất hoàn toàn vào mùa xuân",
      "Giảm tỷ lệ đi khám và báo cáo từ cơ sở y tế trong kỳ nghỉ lễ (hiện tượng báo cáo giả giảm)",
      "Muỗi vằn tự động ngừng đốt người trong 10 ngày nghỉ lễ",
      "Quần thể bỗng dưng đạt miễn dịch cộng đồng 100% đúng mùng 1 Tết"
    ],
    "answer": 1,
    "explanation": "Biến động hành vi tìm kiếm chăm sóc y tế và báo cáo hành chính trong dịp lễ có thể tạo \"giảm giả\" trong dữ liệu giám sát thụ động."
  },
  {
    "id": "b1-116",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Phân biệt đúng giữa biến định tính (Qualitative/Categorical) và biến định lượng (Quantitative) trong thu thập dữ liệu dịch tễ học?",
    "options": [
      "Giới tính là biến định lượng liên tục; cân nặng là biến định danh",
      "Nhóm máu (A/B/AB/O) và phân loại bệnh nhẹ/vừa/nặng là biến định tính; tuổi (năm), BMI (kg/m²), huyết áp (mmHg) là biến định lượng",
      "Số con sinh sống là biến định danh không thứ tự",
      "Nhiệt độ cơ thể đo bằng °C là biến định tính nhị giá"
    ],
    "answer": 1,
    "explanation": "Biến định tính phản ánh thuộc tính/nhóm phân loại (định danh hoặc thứ bậc); biến định lượng đo bằng con số có đơn vị và thực hiện được phép toán số học."
  },
  {
    "id": "b1-117",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Nhà nghiên cứu sử dụng bệnh án điện tử có sẵn của bệnh viện tỉnh giai đoạn 2020–2024 để thống kê tỷ lệ biến chứng thận ở bệnh nhân đái tháo đường. Dữ liệu này thuộc loại nào?",
    "options": [
      "Dữ liệu sơ cấp thu thập qua thử nghiệm can thiệp",
      "Dữ liệu thứ cấp (Secondary data)",
      "Dữ liệu thực nghiệm trong phòng thí nghiệm",
      "Dữ liệu phỏng vấn sâu định tính cộng đồng"
    ],
    "answer": 1,
    "explanation": "Dữ liệu sẵn có được ghi nhận ban đầu cho mục đích khác (khám chữa bệnh/hành chính) rồi sử dụng lại cho nghiên cứu gọi là dữ liệu thứ cấp."
  },
  {
    "id": "b1-118",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "So với dữ liệu thứ cấp từ sổ sách thường quy, ưu điểm lớn nhất của việc tự thu thập dữ liệu sơ cấp theo bộ câu hỏi chuẩn hóa là gì?",
    "options": [
      "Không cần huấn luyện điều tra viên hay thử nghiệm bộ câu hỏi",
      "Luôn rẻ hơn và hoàn thành nhanh hơn mọi nguồn dữ liệu sẵn có",
      "Đảm bảo đúng định nghĩa ca bệnh, đo lường chính xác các biến phơi nhiễm và giảm thiếu sót thông tin theo đúng mục tiêu nghiên cứu",
      "Hoàn toàn miễn nhiễm với mọi sai lệch nhớ lại hoặc từ chối tham gia"
    ],
    "answer": 2,
    "explanation": "Dữ liệu sơ cấp được thiết kế riêng cho nghiên cứu nên nhất quán định nghĩa và đo lường đủ biến quan tâm, dù tốn thời gian và kinh phí hơn."
  },
  {
    "id": "b1-119",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Một nhóm sinh viên y khoa khảo sát tỷ lệ thừa cân béo phì của học sinh THCS bằng cách cân đo trực tiếp với cân điện tử hiệu chuẩn và thước đo chiều cao tiêu chuẩn. Phương pháp thu thập dữ liệu này là gì?",
    "options": [
      "Phỏng vấn qua điện thoại gián tiếp phụ huynh",
      "Thu thập dữ liệu thứ cấp từ sổ tiêm chủng mở rộng",
      "Nghiên cứu bệnh–chứng ghép cặp theo nhóm tuổi",
      "Thu thập dữ liệu sơ cấp bằng đo lường/khám thực thể trực tiếp"
    ],
    "answer": 3,
    "explanation": "Tự đo trực tiếp trên đối tượng bằng công cụ chuẩn hóa tại thời điểm nghiên cứu là dữ liệu sơ cấp thực địa, hạn chế sai số tự báo cáo."
  },
  {
    "id": "b1-120",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Thuật ngữ \"Mối liên quan dịch tễ học\" khác với \"Quan hệ nhân–quả\" ở điểm cốt lõi nào?",
    "options": [
      "Quan hệ nhân–quả không cần đến mối liên quan thống kê hay trình tự thời gian",
      "Mối liên quan luôn luôn đồng nghĩa 100% là quan hệ nhân–quả",
      "Mối liên quan chỉ tồn tại trong thử nghiệm lâm sàng ngẫu nhiên",
      "Mối liên quan chỉ phản ánh hai sự kiện biến thiên cùng nhau về mặt thống kê, chưa đủ khẳng định cái này trực tiếp gây ra cái kia nếu chưa loại sai lệch, nhiễu và đánh giá tiêu chuẩn nhân quả"
    ],
    "answer": 3,
    "explanation": "Statistical association có thể do tình cờ, sai lệch chọn/đo lường hoặc yếu tố nhiễu gây ra; cần quy trình đánh giá chặt chẽ mới suy luận sang nhân–quả."
  },
  {
    "id": "b1-121",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Tại một nhà máy dệt, bác sĩ y tế cơ quan nhận thấy 18 công nhân ở phân xưởng nhuộm xuất hiện viêm da tiếp xúc dị ứng trong 2 tuần qua, trong khi các phân xưởng khác không có ca nào. Hành động đầu tiên mang tính dịch tễ học chuẩn mực là gì?",
    "options": [
      "Chờ 5 năm nữa để xem có ca nào chuyển thành ung thư da không",
      "Thay đổi toàn bộ khẩu phần ăn trưa của ban giám đốc",
      "Đóng cửa vĩnh viễn toàn bộ nhà máy mà chưa thu thập thông tin tiếp xúc",
      "Lập danh sách ca bệnh theo định nghĩa ca chuẩn, mô tả theo thời gian phát bệnh, vị trí dây chuyền và hóa chất mới tiếp xúc"
    ],
    "answer": 3,
    "explanation": "Bước đầu của điều tra dịch/cụm bệnh nghề nghiệp luôn là xác định định nghĩa ca, đếm và mô tả phân bố theo con người – nơi chốn (dây chuyền) – thời gian để tạo giả thuyết nguồn gây bệnh."
  },
  {
    "id": "b1-122",
    "lesson": 1,
    "source": "exam",
    "type": "recall",
    "question": "Khi phân loại các trạng thái sức khỏe nghiên cứu trong dịch tễ học, nhóm hiện tượng nào sau đây KHÔNG nằm ngoài phạm vi của dịch tễ học?",
    "options": [
      "Tỷ lệ hài lòng người bệnh, tình trạng tiêm chủng đầy đủ, tai nạn giao thông, suy dinh dưỡng và sức khỏe tâm thần",
      "Chỉ duy nhất các bệnh có vi khuẩn gây bệnh nhìn thấy trên nhuộm Gram",
      "Chỉ bệnh truyền nhiễm nhóm A phải khai báo quốc tế",
      "Chỉ tử vong nội viện tại các bệnh viện tuyến tỉnh trở lên"
    ],
    "answer": 0,
    "explanation": "John Last dùng cụm từ \"health-related states or events\" – bao hàm bệnh tật, tử vong, hành vi sức khỏe, miễn dịch, chấn thương và tiếp cận/chất lượng dịch vụ y tế."
  },
  {
    "id": "b1-123",
    "lesson": 1,
    "source": "slide",
    "type": "recall",
    "question": "Yếu tố nào sau đây KHÔNG thuộc 3 câu hỏi kinh điển của Dịch tễ học mô tả (Descriptive epidemiology)?",
    "options": [
      "Mắc bệnh khi nào? (When – Thời gian)",
      "Ai mắc bệnh? (Who – Con người)",
      "Mắc bệnh ở đâu? (Where – Nơi chốn)",
      "Tại sao tác nhân A làm tăng biểu hiện gen X ở chuột nhắt? (Why/Mechanism in animal model)"
    ],
    "answer": 3,
    "explanation": "Dịch tễ học mô tả trả lời 3 W: Who (Con người), Where (Nơi chốn), When (Thời gian). Câu hỏi Why/How thuộc phân tích căn nguyên."
  },
  {
    "id": "b1-124",
    "lesson": 1,
    "source": "exam",
    "type": "method",
    "question": "Một tạp chí đăng tin số ca tử vong do ung thư gan ở tỉnh A gấp đôi tỉnh B nên kết luận môi trường tỉnh A độc hại gấp đôi. Lập luận này thiếu thông tin nền tảng tối thiểu nào của dịch tễ học?",
    "options": [
      "Tên giám đốc bệnh viện ung bướu của hai tỉnh",
      "Quy mô dân số và cơ cấu tuổi của tỉnh A so với tỉnh B (chưa chuẩn hóa và chưa chia mẫu số thành tỷ suất)",
      "Chi phí quảng cáo y tế trên truyền hình địa phương",
      "Số lượng máy siêu âm sản khoa của hai tỉnh"
    ],
    "answer": 1,
    "explanation": "Tỉnh A có thể có dân số đông gấp đôi hoặc dân số già hơn tỉnh B; không có mẫu số dân số và hiệu chỉnh tuổi thì so sánh số ca tuyệt đối là vô giá trị về nguy cơ."
  },
  {
    "id": "b1-125",
    "lesson": 1,
    "source": "exam",
    "type": "case",
    "question": "Trong vụ dịch tả năm 1854 quanh máy bơm phố Broad (London), vì sao trường hợp một bà góa ở tận vùng Hampstead (xa Soho) vẫn mắc tả rồi tử vong lại trở thành bằng chứng thuyết phục bậc nhất cho giả thuyết của John Snow?",
    "options": [
      "Bà mắc bệnh lây từ không khí ô nhiễm ở khu nghĩa trang bên cạnh",
      "Bà thường xuyên đi dạo qua bãi biển vùng Liverpool",
      "Bà sống chung nhà với 10 công nhân của công ty Lambeth",
      "Điều tra phát hiện bà thích vị nước máy bơm Broad nên cho người lấy nước chở đến nhà uống hàng ngày"
    ],
    "answer": 3,
    "explanation": "Ca \"ngoại lệ không gian\" ở Hampstead cho thấy bà và cháu gái đều uống nước chở từ máy bơm Broad — xác nhận mạnh mẽ nguồn truyền là nước từ máy bơm này chứ không phải \"khí độc\" khu Soho."
  },
  {
    "id": "b2-01",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Năm 2024 tại TP. X có 600 ca chết do giao thông đường bộ (trên 700 triệu lượt vận chuyển) và 4 ca chết do giao thông đường thủy (trên 1 triệu lượt vận chuyển). Vì sao đứng trên phương diện Y tế công cộng, số tương đối thích hợp hơn số tuyệt đối?",
    "options": [
      "Vì Y tế công cộng không bao giờ sử dụng số tuyệt đối để lập kế hoạch giường bệnh",
      "Vì đường thủy có nhiều ca tử vong hơn đường bộ",
      "Vì số tuyệt đối cho thấy đường thủy nguy hiểm hơn",
      "Vì số tương đối đặt số biến cố vào mẫu số dân số/lượt nguy cơ, cho thấy nguy cơ thực trên mỗi lượt ở đường thủy (4/1 triệu) cao hơn đường bộ (0,86/1 triệu)"
    ],
    "answer": 3,
    "explanation": "Số tuyệt đối 600 > 4 dễ gây hiểu nhầm đường bộ nguy hiểm hơn trên mỗi lượt đi; khi quy về số tương đối theo lượt vận chuyển, đường thủy có 4 chết/1 triệu lượt so với đường bộ 600/700 triệu ≈ 0,86 chết/1 triệu lượt."
  },
  {
    "id": "b2-02",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng: Cộng đồng A có 100 ca ung thư vú trên 50.000 dân theo dõi trong 1 năm; Cộng đồng B có 75 ca trên 5.000 dân theo dõi trong 3 năm. Tỷ suất mắc ung thư vú (/100.000/năm) của A và B lần lượt là:",
    "table": {
      "caption": "Tỷ lệ mắc ung thư vú ở hai cộng đồng A và B",
      "headers": [
        "Loại dữ liệu",
        "Cộng đồng A",
        "Cộng đồng B"
      ],
      "rows": [
        [
          "Số ca bệnh",
          "100",
          "75"
        ],
        [
          "Dân số",
          "50.000",
          "5.000"
        ],
        [
          "Thời gian theo dõi",
          "1 năm",
          "3 năm"
        ]
      ]
    },
    "options": [
      "A = 200/100.000/năm và B = 500/100.000/năm",
      "A = 100/100.000/năm và B = 500/100.000/năm",
      "A = 250/100.000/năm và B = 750/100.000/năm",
      "A = 200/100.000/năm và B = 1.500/100.000/năm"
    ],
    "answer": 0,
    "explanation": "Cộng đồng A: 100 / (50.000 × 1) = 200 / 100.000 người-năm. Cộng đồng B: 75 / (5.000 × 3) = 75 / 15.000 = 500 / 100.000 người-năm."
  },
  {
    "id": "b2-03",
    "lesson": 2,
    "source": "slide",
    "type": "formula",
    "question": "Phân biệt 3 dạng phân số trong Dịch tễ học: Tỉ số (Ratio), Tỉ lệ (Proportion) và Tỉ suất (Rate) theo đúng định nghĩa bài giảng:",
    "options": [
      "Cả ba khái niệm đều yêu cầu tử số phải nằm trong mẫu số",
      "Tỉ số: a:(a+b); Tỉ lệ: a:b; Tỉ suất: a:(a+b) không gắn thời gian",
      "Tỉ số: a:b; Tỉ lệ: a:(a+b); Tỉ suất: a:(a+b) ~ thời gian",
      "Tỉ số: a:(a+b) ~ thời gian; Tỉ lệ: a:b; Tỉ suất: a:(a+b)"
    ],
    "answer": 2,
    "explanation": "Tỉ số (Ratio) = a : b; Tỉ lệ (Proportion) = a : (a + b) (tử số thuộc mẫu số); Tỉ suất (Rate) = a : (a + b) ~ thời gian."
  },
  {
    "id": "b2-04",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Số hiện mắc): Trong năm 2023 (từ 01/01 đến 31/12), dân số đầu năm là 120 người (có 3 ca đang bệnh: Ca 1, Ca 2, Ca 7), dân số cuối năm là 100 người (có 4 ca đang bệnh: Ca 3, Ca 5, Ca 6, Ca 8), và trong năm có tổng cộng 7 ca hiện mắc (tính cả Ca 4 xuất hiện rồi khỏi trong năm). Tỷ lệ hiện mắc thời khoảng P(2023) là bao nhiêu?",
    "options": [
      "40 / 1.000",
      "25 / 1.000",
      "63,6 / 1.000 (≈ 63 / 1.000)",
      "70 / 1.000"
    ],
    "answer": 2,
    "explanation": "Hiện mắc thời khoảng = Số ca hiện có trong thời khoảng / Dân số trung bình giữa thời khoảng. Dân số trung bình = (120 + 100)/2 = 110 người → P(2023) = 7 / 110 ≈ 0,0636 (63/1.000 như trên slide)."
  },
  {
    "id": "b2-05",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng: Theo dõi 12 người ban đầu chưa mắc bệnh trong 6 năm. Có 5 người mắc bệnh mới vào các thời điểm khác nhau (các người còn lại theo dõi đủ hoặc mất dấu với tổng thời gian nguy cơ toàn nhóm là 26 người-năm). Nguy cơ (mới mắc tích lũy) và Mật độ mới mắc lần lượt là:",
    "options": [
      "Nguy cơ = 26% trong 6 năm; Mật độ mới mắc = 192 / 1.000 người-năm",
      "Nguy cơ = 19,2% trong 6 năm; Mật độ mới mắc = 420 / 1.000 người-năm",
      "Nguy cơ = 42% trong 6 năm; Mật độ mới mắc = 192 / 1.000 người-năm",
      "Nguy cơ = 42% trong 6 năm; Mật độ mới mắc = 50 / 1.000 người-năm"
    ],
    "answer": 2,
    "explanation": "Mới mắc tích lũy (Nguy cơ) = 5 / 12 ≈ 41,7% (42% trong 6 năm). Mật độ mới mắc (Tỷ suất) = 5 / 26 người-năm ≈ 0,1923 = 192 / 1.000 người-năm."
  },
  {
    "id": "b2-06",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Tỷ suất mắc K vú): Theo dõi 4 nhóm phụ nữ khỏe mạnh trong 10 năm: 40 người mắc bệnh sau trung bình 7 năm; 31 người tử vong do nguyên nhân khác sau 5 năm; 97 người mất dấu sau 8 năm; 1.247 người khỏe mạnh đủ 10 năm. Tỷ suất mắc K vú tính theo người-năm là bao nhiêu?",
    "options": [
      "40 / 13.681 = 0,0029 (≈ 3 / 1.000 người-năm)",
      "71 / 13.681 = 5,2 / 1.000 người-năm",
      "40 / 14.150 = 2,8 / 1.000 người-năm",
      "40 / 1.415 = 28,3 / 1.000 người-năm"
    ],
    "answer": 0,
    "explanation": "Tổng người-năm nguy cơ = (40×7) + (31×5) + (97×8) + (1247×10) = 280 + 155 + 776 + 12.470 = 13.681 người-năm. Tỷ suất = 40 / 13.681 ≈ 0,00292 (3/1.000 người-năm)."
  },
  {
    "id": "b2-07",
    "lesson": 2,
    "source": "slide",
    "type": "formula",
    "question": "Khi tình trạng bệnh trong cộng đồng ổn định, mối liên hệ giữa Số hiện mắc (P), Số mới mắc (I) và thời gian trung bình của bệnh (d) được biểu diễn bằng công thức nào?",
    "options": [
      "I ≈ P × d",
      "P ≈ I × d",
      "P ≈ I / d",
      "d ≈ P × I"
    ],
    "answer": 1,
    "explanation": "Số hiện mắc tỷ lệ thuận với số mới mắc và thời gian kéo dài trung bình của bệnh: P ≈ I × d (hình minh họa bình nước vào là I, lượng nước trong bình là P, thoát ra là khỏi/chết)."
  },
  {
    "id": "b2-08",
    "lesson": 2,
    "source": "slide",
    "type": "method",
    "question": "Khi cần lập kế hoạch kinh phí, nhân lực và giường bệnh điều trị bệnh mãn tính tại một địa phương trong năm tới, số đo nào thích hợp nhất?",
    "options": [
      "Mật độ mới mắc (Incidence Density)",
      "Tỷ suất chết ác tính (CFR)",
      "Số mới mắc tích lũy (Cumulative Incidence)",
      "Số hiện mắc (Prevalence)"
    ],
    "answer": 3,
    "explanation": "Số hiện mắc (Prevalence) phản ánh quy mô/gánh nặng bệnh hiện có ở quần thể, phục vụ trực tiếp việc lập kế hoạch chăm sóc sức khỏe (kinh phí, nhân sự) và tính cỡ mẫu."
  },
  {
    "id": "b2-09",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 1): Phân số \"number of women in State A who died from heart disease in 2004 / number of women in State A who died in 2004\" thuộc loại số đo nào?",
    "options": [
      "Ratio (Tỉ số)",
      "Proportion (Tỉ lệ)",
      "Rate (Tỉ suất)",
      "None of the above"
    ],
    "answer": 1,
    "explanation": "Tử số (phụ nữ chết do bệnh tim năm 2004) là một tập con nằm hoàn toàn trong mẫu số (tất cả phụ nữ chết năm 2004), không chia cho dân số nguy cơ theo thời gian → Đây là Proportion (tỷ lệ tử vong tương ứng)."
  },
  {
    "id": "b2-10",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 1): Phân số \"number of women in State A who died from heart disease in 2004 / number of women in State A who died from cancer in 2004\" thuộc loại nào?",
    "options": [
      "Ratio (Tỉ số)",
      "Rate (Tỉ suất)",
      "Prevalence",
      "Proportion (Tỉ lệ)"
    ],
    "answer": 0,
    "explanation": "Tử số (chết do bệnh tim) và mẫu số (chết do ung thư) là hai nhóm loại trừ lẫn nhau, tử số không thuộc mẫu số → Ratio (Tỉ số, dạng a:b)."
  },
  {
    "id": "b2-11",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 2): Phân số \"number of women in Framingham Study who have died through last year from heart disease / number of person-years contributed through last year by women initially enrolled in Framingham Study\" là gì?",
    "options": [
      "Incidence proportion (Mới mắc tích lũy)",
      "Incidence rate (Tỷ suất mới mắc / mật độ)",
      "Prevalence (Số hiện mắc)",
      "None of the above"
    ],
    "answer": 1,
    "explanation": "Tử số là các biến cố mới (tử vong do bệnh tim) và mẫu số là tổng thời gian-người (person-years) đóng góp bởi đoàn hệ → Incidence rate (Tỷ suất mới mắc)."
  },
  {
    "id": "b2-12",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 2 & 3): Phân số \"number of women in Framingham Study newly diagnosed with heart disease last year / number of women in Framingham Study without heart disease at beginning of same year\" là gì?",
    "options": [
      "Incidence proportion (Mới mắc tích lũy)",
      "Incidence rate (Mật độ mới mắc)",
      "Prevalence (Hiện mắc)",
      "None of the above"
    ],
    "answer": 0,
    "explanation": "Tử số là ca mới chẩn đoán trong năm và mẫu số là dân số nguy cơ (chưa mắc bệnh tim) tại thời điểm đầu năm → Incidence proportion (Số mới mắc tích lũy / Risk)."
  },
  {
    "id": "b2-13",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 3): Phân số \"number of women in State A who reported having heart disease in 2004 health survey / estimated number of women smokers in State A according to 2004 Behavioral Risk Factor Survey\" thuộc loại nào?",
    "options": [
      "Incidence proportion",
      "Incidence rate",
      "Prevalence",
      "None of the above"
    ],
    "answer": 3,
    "explanation": "Tử số gồm tất cả phụ nữ báo cáo mắc bệnh tim (cả người hút thuốc và không hút thuốc), không phải tập con của mẫu số (phụ nữ hút thuốc) → Đây là Ratio, nên đáp án là \"None of the above\"."
  },
  {
    "id": "b2-14",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập tiếng Anh (Trang 22 - Câu 4): Năm 2001 có 15.555 ca tử vong do án mạng ở nam (dân số giữa năm 139.813.000) và 4.753 ca ở nữ (dân số giữa năm 144.984.000). Tỷ suất chết do án mạng (/100.000 dân) và tỷ số nam/nữ lần lượt là:",
    "options": [
      "Nam = 1,11/100.000; Nữ = 0,33/100.000; Tỷ số nam/nữ ≈ 2,40 lần",
      "Nam = 111,3/100.000; Nữ = 32,8/100.000; Tỷ số nam/nữ ≈ 3,27 lần",
      "Nam = 11,13/100.000; Nữ = 3,28/100.000; Tỷ số nam/nữ ≈ 3,39 lần",
      "Nam = 3,28/100.000; Nữ = 11,13/100.000; Tỷ số nam/nữ ≈ 0,29 lần"
    ],
    "answer": 2,
    "explanation": "Nam: (15.555 / 139.813.000) × 100.000 = 11,13/100.000. Nữ: (4.753 / 144.984.000) × 100.000 = 3,28/100.000. Tỷ số nam/nữ = 11,13 / 3,28 = 3,39 lần."
  },
  {
    "id": "b2-15",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 22 - Câu 5, Doll & Hill 1951–1961): Tỷ suất chết do ung thư phổi (/1.000 người-năm) ở người đang hút thuốc là 1,30; người bỏ thuốc ≥ 20 năm là 0,19; người không hút thuốc là 0,07. Tỷ số tỷ suất (Rate Ratio) của người đang hút và người bỏ ≥ 20 năm so với người không hút lần lượt là:",
    "options": [
      "1,23 và 0,12",
      "18,6 và 2,7",
      "13,3 và 1,9",
      "6,8 và 0,37"
    ],
    "answer": 1,
    "explanation": "Rate Ratio (đang hút vs không hút) = 1,30 / 0,07 = 18,57 ≈ 18,6. Rate Ratio (bỏ ≥ 20 năm vs không hút) = 0,19 / 0,07 = 2,71 ≈ 2,7."
  },
  {
    "id": "b2-16",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Khoa A vs Khoa B, Trang 22): Khoa A có 5 bệnh nhân nhập viện (số ngày nằm viện: 10, 15, 5, 30, 2) xảy ra 2 ca nhiễm trùng bệnh viện. Khoa B có 5 bệnh nhân nhập viện (số ngày nằm viện: 2, 3, 2, 1, 2) xảy ra 1 ca nhiễm trùng bệnh viện. Khoa nào có nhiễm trùng bệnh viện xảy ra thường xuyên hơn?",
    "options": [
      "Không thể so sánh được vì khác số ca nhiễm trùng",
      "Hai khoa có tần suất xảy ra bằng nhau vì cùng có 5 bệnh nhân nhập viện",
      "Khoa B thường xuyên hơn (mật độ 1/10 = 0,10 ca/người-ngày so với Khoa A là 2/62 = 0,032 ca/người-ngày)",
      "Khoa A thường xuyên hơn (tỷ lệ tích lũy 2/5 = 40% so với 1/5 = 20%)"
    ],
    "answer": 2,
    "explanation": "Thời gian nằm viện (thời gian phơi nhiễm nguy cơ) giữa hai khoa rất khác nhau, nên phải dùng Mật độ mới mắc (người-ngày). Khoa A: 2 / (10+15+5+30+2) = 2/62 ≈ 0,032 ca/người-ngày; Khoa B: 1 / (2+3+2+1+2) = 1/10 = 0,10 ca/người-ngày. Khoa B cao gấp ~3,1 lần Khoa A!"
  },
  {
    "id": "b2-17",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 23): Ngày 01/01/2020 khám 1.000 phụ nữ > 40 tuổi phát hiện 50 ca tiểu đường. Nửa năm sau có 5 bệnh nhân chết, 5 người bình thường chuyển đi, 5 bệnh nhân khỏi bệnh và phát hiện thêm 20 ca mới. Tỷ lệ hiện mắc ngày 31/12/2020 và nguy cơ mắc mới trong năm 2020 lần lượt là:",
    "options": [
      "Hiện mắc 31/12 = 60/1.000 (6,00%); Nguy cơ mắc mới = 70/950 (7,37%)",
      "Hiện mắc 31/12 = 70/1.000 (7,00%); Nguy cơ mắc mới = 20/1.000 (2,00%)",
      "Hiện mắc 31/12 = 55/990 (5,56%); Nguy cơ mắc mới = 20/990 (2,02%)",
      "Hiện mắc 31/12 = 60/990 (6,06%); Nguy cơ mắc mới = 20/950 (2,11%)"
    ],
    "answer": 3,
    "explanation": "Cuối năm 31/12: số ca còn bệnh = 50 − 5 (chết) − 5 (khỏi) + 20 (mới) = 60 ca; dân số còn lại = 1.000 − 5 (chết) − 5 (chuyển đi) = 990 → P(31/12) = 60/990 ≈ 6,06%. Nguy cơ mắc mới trong năm (CI) = Ca mới / Dân số nguy cơ đầu kỳ = 20 / (1.000 − 50) = 20/950 ≈ 2,11%."
  },
  {
    "id": "b2-18",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 23): Trong 4 năm tại một nông trại đã có 532 người bị tai nạn lao động. Số người làm việc ban đầu là 520 và cuối kỳ là 680. Số đo thích hợp nhất và giá trị cụ thể tính được là:",
    "options": [
      "Tỷ lệ hiện mắc thời điểm = 532 / 680 = 78,2%",
      "Mật độ mới mắc (Tỷ suất) = 532 / [(520 + 680)/2 × 4] = 221,7 / 1.000 người-năm",
      "Tỷ lệ mới mắc tích lũy = 532 / 520 = 102,3%",
      "Tỷ suất chết ác tính = 532 / 1.200 = 44,3%"
    ],
    "answer": 1,
    "explanation": "Vì dân số nông trại biến động (dân số mở từ 520 lên 680 trong 4 năm), phải tính Mật độ mới mắc. Dân số trung bình = (520 + 680)/2 = 600 người → Tổng thời gian-người = 600 × 4 = 2.400 người-năm → Tỷ suất = 532 / 2.400 ≈ 0,2217 = 221,7 / 1.000 người-năm."
  },
  {
    "id": "b2-19",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 23): Nghiên cứu theo dõi 6 năm trên 1.329 nam giới 40–59 tuổi chưa mắc nhồi máu cơ tim (NMCT). Nhóm Cholesterol < 220 & HA tâm thu < 147 có 431 người (10 ca NMCT); nhóm Cholesterol ≥ 260 & HA tâm thu > 166 có 49 người (11 ca NMCT). Số đo nguy cơ mắc NMCT 6 năm ở hai nhóm lần lượt là:",
    "options": [
      "0,75% và 0,83%",
      "2,32% và 22,45%",
      "4,31% và 4,90%",
      "10,0% và 11,0%"
    ],
    "answer": 1,
    "explanation": "Đây là nghiên cứu đoàn hệ (chưa mắc bệnh lúc đầu, theo dõi 6 năm) nên tính Nguy cơ mới mắc tích lũy trong 6 năm: nhóm thấp nhất = 10/431 = 2,32%; nhóm cao nhất = 11/49 = 22,45% (gấp gần 10 lần)."
  },
  {
    "id": "b2-20",
    "lesson": 2,
    "source": "slide",
    "type": "recall",
    "question": "Đặc điểm nào sau đây KHÔNG đúng về Tỷ suất chết đặc trưng theo tuổi (ASDR)?",
    "options": [
      "Thấp nhất ở lứa tuổi 8–12 tuổi và tỷ suất chết ở tuổi 60 xấp xỉ tuổi 0",
      "Ở tình trạng sức khỏe bình thường, biểu đồ ASDR theo tuổi có dạng hình chữ U",
      "Nữ có tỷ suất chết cao hơn nam ở hầu hết mọi lứa tuổi",
      "Khi tình trạng sức khỏe cộng đồng tốt lên (tử vong trẻ nhỏ giảm), đường cong chuyển sang hình chữ J"
    ],
    "answer": 2,
    "explanation": "Theo slide bài giảng (Trang 25): Nam chết cao hơn nữ ở mọi độ tuổi, mọi dân tộc, mọi quốc gia. Đường cong bình thường chữ U, sức khỏe tốt chuyển chữ J, thấp nhất 8–12 tuổi, 60 tuổi ≈ 0 tuổi."
  },
  {
    "id": "b2-21",
    "lesson": 2,
    "source": "slide",
    "type": "formula",
    "question": "Công thức nào sau đây đúng cho Tỷ suất chết trẻ em (IMR - Infant Mortality Rate)?",
    "options": [
      "IMR = (Số trẻ sơ sinh < 28 ngày chết / Số trẻ sinh ra) × 100.000",
      "IMR = (Số trẻ < 1 tuổi chết trong năm / Số trẻ sinh sống trong năm đó) × 1.000",
      "IMR = (Số trẻ < 1 tuổi chết trong năm / Tổng số người chết trong năm) × 1.000",
      "IMR = (Số trẻ < 5 tuổi chết trong năm / Tổng dân số trung bình) × 1.000"
    ],
    "answer": 1,
    "explanation": "IMR = (D₀ / P₀) × 1.000, với D₀ là số trẻ chưa được 1 tuổi chết trong năm lịch và P₀ là số trẻ sinh sống trong năm đó. IMR rất nhạy với ô nhiễm môi trường, dinh dưỡng, mạng lưới y tế và phát triển."
  },
  {
    "id": "b2-22",
    "lesson": 2,
    "source": "slide",
    "type": "recall",
    "question": "Sự khác biệt cơ bản về ý nghĩa giữa Tỷ suất chết theo nguyên nhân (CSMR) và Tỷ suất chết ác tính (CFR) là gì?",
    "options": [
      "Cả hai đều có mẫu số là số trẻ sinh sống trong năm",
      "CSMR chỉ quan trọng với bác sĩ lâm sàng; CFR chỉ dùng cho hoạch định chính sách",
      "CSMR chia cho tổng dân số trung bình (phản ánh tầm quan trọng của bệnh trong cộng đồng); CFR chia cho số ca mắc bệnh đó (phản ánh tính chất ác tính của bệnh)",
      "CSMR tính theo 100 ca mắc; CFR tính theo 100.000 dân"
    ],
    "answer": 2,
    "explanation": "CSMR = (Dₐ/P) × 100.000 dùng xác định tầm quan trọng của bệnh trong cộng đồng. CFR = (Dₐ/Cₐ) × 100 nói lên tính chất ác tính của bệnh trong cơ chế gây chết, liên quan mật thiết lâm sàng/labo."
  },
  {
    "id": "b2-23",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Tình huống bài giảng (Trang 27): Bảng phân bố theo tuổi bệnh X tại bệnh viện Y năm 2020 ghi nhận tổng 1.350 ca mắc, trong đó < 20 tuổi có 810 ca (60%), 20–40 tuổi có 405 ca (30%), > 40 tuổi có 135 ca (10%). Nếu kết luận \"người < 20 tuổi có nguy cơ mắc bệnh X cao nhất\" thì mắc sai lầm gì?",
    "options": [
      "Sai lầm do sử dụng tử số không thống nhất",
      "Sai lầm do không tính tỷ suất chết ác tính",
      "Sai lầm do khác biệt về thời gian khảo sát",
      "Sai lầm do sử dụng mẫu số không đúng (chia cho tổng số ca bệnh thay vì dân số từng nhóm tuổi)"
    ],
    "answer": 3,
    "explanation": "Để kết luận nhóm tuổi nào có nguy cơ cao hơn, phải chia số ca mắc của từng nhóm tuổi cho dân số của chính nhóm tuổi đó; chia cho tổng 1.350 ca chỉ cho thấy tỷ trọng ca bệnh chứ không phải nguy cơ."
  },
  {
    "id": "b2-24",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Tình huống bài giảng (Trang 28): Một bác sĩ sản khoa muốn biết tỷ lệ phụ nữ tuổi sinh đẻ trong vùng mắc bệnh phụ khoa là bao nhiêu. Ông khảo sát 1.000 phụ nữ đến khám tại khoa phụ sản nơi ông làm việc trong một năm và phát hiện 400 ca (40%). Kết luận tỷ lệ bệnh trong vùng là 40% mắc sai lầm nào?",
    "options": [
      "Sai lầm do khác biệt về thời điểm thu thập",
      "Sai lầm do không chuẩn hóa theo tuổi",
      "Sai lầm do mẫu số tính theo năm-người",
      "Sai lầm do chọn mẫu không đúng (chọn mẫu bệnh viện không đại diện cho cộng đồng)"
    ],
    "answer": 3,
    "explanation": "Những phụ nữ chủ động đến khám tại khoa phụ sản thường đã có triệu chứng/bệnh lý nên không đại diện cho toàn thể phụ nữ tuổi sinh đẻ trong cộng đồng → Sai lầm do chọn mẫu không đúng."
  },
  {
    "id": "b2-25",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Tình huống bài giảng (Trang 28): So sánh tỷ suất chấn thương năm 2020 giữa Thành phố A (90/1.000) và Thành phố B (40/1.000) có thể mắc sai lầm gì nếu định nghĩa ca chấn thương của hai nơi khác nhau (ví dụ nơi tính cả vết xước nhẹ, nơi chỉ tính nhập viện)? Và so sánh tỷ lệ viêm đường hô hấp trẻ < 5 tuổi giữa Địa phương A (15%) và B (10%) dễ mắc sai lầm gì nếu khảo sát hai mùa khác nhau?",
    "options": [
      "Lần lượt là: (1) Không chuẩn hóa và (2) Chọn mẫu không đúng",
      "Cả hai đều là sai lầm do không dùng người-năm",
      "Lần lượt là: (1) Mẫu số sai và (2) Tử số không thống nhất",
      "Lần lượt là: (1) Tử số không thống nhất và (2) Khác biệt về thời gian"
    ],
    "answer": 3,
    "explanation": "Khác tiêu chí định nghĩa ca bệnh giữa TP A và B là \"sai lầm do sử dụng tử số không thống nhất\"; khảo sát viêm hô hấp ở hai địa phương vào hai mùa/thời điểm khác nhau là \"sai lầm khi có khác biệt về thời gian\"."
  },
  {
    "id": "b2-26",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Năm 1962, Tỷ suất chết thô (CDR) của Thụy Điển là 9,8/1.000, cao hơn Panama (7,7/1.000), dù ở mọi nhóm tuổi (0–29, 30–59, 60+) tỷ suất chết đặc hiệu của Thụy Điển đều THẤP hơn Panama. Vì sao có nghịch lý này?",
    "options": [
      "Do Thụy Điển tính sai tử số ca tử vong",
      "Do phương pháp chuẩn hóa trực tiếp bị sai lệch",
      "Do Panama có tỷ suất chết trẻ em bằng 0",
      "Do cấu trúc dân số Thụy Điển già hơn Panama nhiều (tỷ trọng người 60+ cao), làm kéo CDR lên → Sai lầm do không chuẩn hóa"
    ],
    "answer": 3,
    "explanation": "So sánh 2 CDR chưa chuẩn hóa giữa hai dân số có cấu trúc tuổi khác nhau dễ dẫn tới kết luận sai lầm. Khi chuẩn hóa trực tiếp (TĐ 9,1‰ < PNM 12,3‰) hoặc gián tiếp (SMR TĐ 0,79 < PNM 1,26), nguy cơ chết thực tế ở Panama cao hơn."
  },
  {
    "id": "b2-27",
    "lesson": 2,
    "source": "slide",
    "type": "method",
    "question": "Sự khác biệt về quy trình thực hiện giữa Chuẩn hóa trực tiếp và Chuẩn hóa gián tiếp là gì?",
    "options": [
      "Trực tiếp: áp đặt cấu trúc dân số chuẩn lên tỷ suất đặc hiệu theo tuổi của 2 quần thể; Gián tiếp: áp đặt tỷ suất chết đặc hiệu theo tuổi chuẩn lên dân số từng nhóm tuổi của quần thể để tính SMR = QS/KV",
      "Hai phương pháp cho ra cùng một con số SMR giống hệt nhau",
      "Trực tiếp tính SMR = QS/KV; Gián tiếp tính tỷ lệ điều chỉnh trên dân số chung",
      "Trực tiếp không cần biết số chết từng nhóm tuổi; Gián tiếp bắt buộc phải biết tỷ suất chết từng nhóm tuổi của quần thể nghiên cứu"
    ],
    "answer": 0,
    "explanation": "Chuẩn hóa trực tiếp áp đặt cấu trúc dân số chuẩn để tính số chết kỳ vọng và tỷ lệ điều chỉnh; chuẩn hóa gián tiếp (dùng khi thiếu ASDR của quần thể NC hoặc cỡ nhóm nhỏ) áp đặt ASDR chuẩn để tính KV rồi lập SMR = Quan sát / Kỳ vọng."
  },
  {
    "id": "b2-28",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 30 - Số liệu 2022, dân số ×1.000): Tại USA, Texas và California, số chết do chấn thương nhóm 5–44 tuổi lần lượt là 55.000 (dân số 160.000 nghìn), 2.500 (4.000 nghìn) và 3.000 (7.000 nghìn). Tỷ suất tử vong do chấn thương (/100.000 dân) ở nhóm 5–44 tuổi tại USA, Texas, California lần lượt là:",
    "table": {
      "caption": "Trích số liệu nhóm tuổi 5–44 và tổng dân số (Trang 30, Pop ×1.000)",
      "headers": [
        "Nhóm / Tổng",
        "USA (Pop / K / Inj)",
        "Texas (Pop / K / Inj)",
        "California (Pop / K / Inj)"
      ],
      "rows": [
        [
          "5–44 tuổi",
          "160.000 / 18.000 / 55.000",
          "4.000 / 600 / 2.500",
          "7.000 / 1.200 / 3.000"
        ],
        [
          "65+ tuổi",
          "35.000 / 250.000 / 30.000",
          "500 / 2.500 / 400",
          "2.500 / 25.000 / 1.800"
        ],
        [
          "Tổng cộng",
          "265.000 / 388.500 / 105.000",
          "6.500 / 5.110 / 3.800",
          "13.500 / 34.230 / 6.100"
        ]
      ]
    },
    "options": [
      "39,6 ; 58,5 và 45,2 / 100.000 dân",
      "34,4 ; 62,5 và 42,9 / 100.000 dân",
      "146,6 ; 78,6 và 253,6 / 100.000 dân",
      "343,8 ; 625,0 và 428,6 / 100.000 dân"
    ],
    "answer": 1,
    "explanation": "USA: 55.000 / 160.000.000 × 100.000 = 34,38 ≈ 34,4. Texas: 2.500 / 4.000.000 × 100.000 = 62,5. California: 3.000 / 7.000.000 × 100.000 = 42,86 ≈ 42,9 / 100.000 dân."
  },
  {
    "id": "b2-29",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Tiếp tục bài tập Trang 30 (lấy cơ cấu tuổi USA làm chuẩn): Tỷ suất chết thô do ung thư chưa chuẩn hóa ở Texas là 78,6/100.000 và California là 253,6/100.000 (gấp 3,2 lần). Khi chuẩn hóa trực tiếp theo tuổi bằng dân số USA (<5: 20M; 5–44: 160M; 45–64: 50M; 65+: 35M; tổng 265M), tỷ suất tử vong do ung thư điều chỉnh theo tuổi của Texas và California lần lượt là:",
    "table": {
      "caption": "Số liệu đầy đủ ung thư theo nhóm tuổi (Trang 30, Pop ×1.000)",
      "headers": [
        "Tuổi",
        "USA Pop",
        "Texas Pop / K",
        "California Pop / K"
      ],
      "rows": [
        [
          "< 5",
          "20.000",
          "800 / 10",
          "1.000 / 30"
        ],
        [
          "5–44",
          "160.000",
          "4.000 / 600",
          "7.000 / 1.200"
        ],
        [
          "45–64",
          "50.000",
          "1.200 / 2.000",
          "3.000 / 8.000"
        ],
        [
          "65+",
          "35.000",
          "500 / 2.500",
          "2.500 / 25.000"
        ]
      ]
    },
    "options": [
      "Texas = 106,6 / 100.000 và California = 193,0 / 100.000",
      "Texas = 193,0 / 100.000 và California = 106,6 / 100.000",
      "Texas = 146,6 / 100.000 và California = 106,6 / 100.000",
      "Texas = 78,6 / 100.000 và California = 253,6 / 100.000"
    ],
    "answer": 0,
    "explanation": "Tính ASDR từng nhóm tuổi (× dân số chuẩn USA): Texas kỳ vọng = (10/800)×20.000 + (600/4000)×160.000 + (2000/1200)×50.000 + (2500/500)×35.000 = 250 + 24.000 + 83.333 + 175.000 = 282.583 ca / 265M = 106,6/100.000. California kỳ vọng = 600 + 27.429 + 133.333 + 350.000 = 511.362 ca / 265M = 193,0/100.000. Chênh lệch thực tế thu hẹp từ 3,2 lần xuống còn 1,8 lần!"
  },
  {
    "id": "b2-30",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Tiếp tục bài tập Trang 30 (chấn thương tại USA: <5 có 4.000/20M; 5–44 có 55.000/160M; 45–64 có 16.000/50M; 65+ có 30.000/35M): Dùng phương pháp chuẩn hóa gián tiếp (lấy tỷ suất đặc hiệu tuổi của USA làm chuẩn), SMR do chấn thương của Texas (3.800 ca quan sát) và California (6.100 ca quan sát) lần lượt xấp xỉ:",
    "options": [
      "Texas SMR = 0,79 và California SMR = 1,26",
      "Texas SMR = 1,62 (cao hơn chuẩn 62%) và California SMR = 1,07 (xấp xỉ chuẩn)",
      "Texas SMR = 0,62 và California SMR = 0,94",
      "Texas SMR = 1,07 và California SMR = 1,62"
    ],
    "answer": 1,
    "explanation": "Số chết kỳ vọng theo tỷ suất USA: Texas = 800×(4/20) + 4000×(55/160) + 1200×(16/50) + 500×(30/35) = 160 + 1375 + 384 + 428,6 = 2.347,6 → SMR = 3.800 / 2.347,6 = 1,62. California = 1000×0,2 + 7000×0,34375 + 3000×0,32 + 2500×0,8571 = 200 + 2406,25 + 960 + 2142,86 = 5.709,1 → SMR = 6.100 / 5.709,1 = 1,07."
  },
  {
    "id": "b2-31",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 1): Phân số \"number of women in State A who died from heart disease in 2004 / estimated number of women living in State A on July 1, 2004\" thuộc loại số đo nào?",
    "options": [
      "Rate (Tỉ suất – cụ thể là Cause-specific mortality rate)",
      "Proportion (Tỉ lệ)",
      "Ratio (Tỉ số)",
      "Incidence proportion"
    ],
    "answer": 0,
    "explanation": "Tử số là số ca tử vong mới xảy ra trong năm 2004, mẫu số là dân số giữa năm (1/7/2004) gắn với khoảng thời gian 1 năm → Rate (Tỉ suất chết theo nguyên nhân ở nữ)."
  },
  {
    "id": "b2-32",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 1): Phân số \"number of women in State A who died from lung cancer in 2004 / estimated revenue (in dollars) in State A from cigarette sales in 2004\" thuộc loại nào?",
    "options": [
      "Prevalence",
      "Ratio (Tỉ số)",
      "Proportion (Tỉ lệ)",
      "Rate (Tỉ suất)"
    ],
    "answer": 1,
    "explanation": "Tử số (số người chết vì ung thư phổi) và mẫu số (doanh thu bán thuốc lá bằng USD) hoàn toàn khác bản chất, tử số không nằm trong mẫu số → Ratio (Tỉ số)."
  },
  {
    "id": "b2-33",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 2): Phân số \"number of women in town of Framingham who reported having heart disease in recent health survey / estimated number of women residents of Framingham during same period\" thuộc loại nào?",
    "options": [
      "Incidence proportion (Mới mắc tích lũy)",
      "None of the above",
      "Prevalence (Số hiện mắc)",
      "Incidence rate (Mật độ mới mắc)"
    ],
    "answer": 2,
    "explanation": "Khảo sát sức khỏe đo những người đang có bệnh tim tại cùng thời kỳ chia cho dân số cư dân nữ cùng kỳ → Prevalence (Tỷ lệ hiện mắc)."
  },
  {
    "id": "b2-34",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 3): Phân số \"number of women in State A newly diagnosed with heart disease in 2004 / estimated number of women living in State A on July 1, 2004\" thuộc loại nào?",
    "options": [
      "None of the above",
      "Incidence proportion",
      "Prevalence",
      "Incidence rate (Tỷ suất mới mắc)"
    ],
    "answer": 3,
    "explanation": "Tử số là ca mới chẩn đoán trong năm 2004, mẫu số là dân số ước tính giữa năm (July 1, 2004) trong dân số mở cấp bang → Incidence rate."
  },
  {
    "id": "b2-35",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Bài tập tiếng Anh (Trang 21 - Câu 3): Phân số \"estimated number of women smokers in State A according to 2004 Behavioral Risk Factor Survey / estimated number of women living in State A on July 1, 2004\" là số đo nào?",
    "options": [
      "Prevalence (Tỷ lệ hiện mắc / hiện hành thói quen hút thuốc)",
      "Incidence proportion",
      "Incidence rate",
      "None of the above"
    ],
    "answer": 0,
    "explanation": "Số người đang hút thuốc (tình trạng hiện có từ điều tra cắt ngang 2004) chia cho toàn bộ dân số nữ cùng kỳ → Prevalence (Prevalence không chỉ dùng cho bệnh mà dùng cho cả hành vi/yếu tố nguy cơ)."
  },
  {
    "id": "b2-36",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Từ sơ đồ số hiện mắc tại 2 thời điểm 01/01/2023 và 31/12/2023 (Trang 16): Ngày 01/01 có 3 ca đang bệnh (Ca 1, Ca 2, Ca 7) trên 120 người; Ngày 31/12 có 4 ca đang bệnh (Ca 3, Ca 5, Ca 6, Ca 8) trên 100 người. Tỷ lệ hiện mắc thời điểm P(01.01) và P(31.12) lần lượt là:",
    "options": [
      "12 / 1.000 và 10 / 1.000",
      "25 / 1.000 và 40 / 1.000",
      "25 / 1.000 và 63 / 1.000",
      "30 / 1.000 và 40 / 1.000"
    ],
    "answer": 1,
    "explanation": "Trang 16: P(01.01) = 3/120 = 25/1.000; P(31.12) = 4/100 = 40/1.000."
  },
  {
    "id": "b2-37",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Từ bài tập tiểu đường Trang 23 (01/01/2020 có 50 ca bệnh trong 1.000 phụ nữ; trong năm 5 BN chết, 5 người chuyển đi, 5 người khỏi bệnh, 20 ca mới mắc): Tỷ lệ hiện mắc trong năm 2020 (Period prevalence) tính trên dân số trung bình (1.000 + 990)/2 = 995 người là bao nhiêu?",
    "options": [
      "70 / 995 ≈ 7,04%",
      "20 / 950 ≈ 2,11%",
      "50 / 1.000 = 5,00%",
      "60 / 990 ≈ 6,06%"
    ],
    "answer": 0,
    "explanation": "Hiện mắc thời khoảng 2020 = (Số ca hiện có đầu năm + Số ca mới mắc trong năm) / Dân số trung bình = (50 + 20) / 995 = 70 / 995 ≈ 7,04%."
  },
  {
    "id": "b2-38",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Nhìn bảng số mới mắc và hiện mắc bệnh hen phế quản (Trang 20): Ở tuổi 0–5, số mới mắc hàng năm rất cao (6/1.000) nhưng hiện mắc P chỉ là 29/1.000; ngược lại ở tuổi 65+, số mới mắc bằng 0 nhưng hiện mắc P vẫn rất cao (36/1.000). Vì sao?",
    "options": [
      "Vì số liệu ở tuổi 0–5 không phải số mới mắc",
      "Vì ở tuổi 65+ bệnh hen có tỷ suất chết ác tính 100%",
      "Vì người trên 65 tuổi không bao giờ có tiền sử hen",
      "Vì ở tuổi 65+ thời gian bệnh trung bình d rất dài (33 năm so với 4,8 năm ở trẻ 0–5 tuổi), các ca bệnh tích lũy từ các lứa tuổi trước vẫn còn sống và mang bệnh (P ≈ I × d)"
    ],
    "answer": 3,
    "explanation": "Bảng trang 20 chứng minh công thức P ≈ I × d: bệnh mạn tính kéo dài (d tăng lên 33 năm ở nhóm 65+) khiến số hiện mắc tích lũy cao dù số ca khởi phát mới ở tuổi già bằng 0."
  },
  {
    "id": "b2-39",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Theo bài tập Trang 30 (USA, Texas, California 2022, Pop ×1.000): Số chết do ung thư nhóm tuổi 65+ lần lượt là 250.000 (dân số 35.000 nghìn), 2.500 (500 nghìn) và 25.000 (2.500 nghìn). Tỷ suất tử vong do ung thư ở nhóm 65+ (/100.000 dân) tại USA, Texas, California lần lượt là:",
    "options": [
      "146,6 ; 78,6 và 253,6 / 100.000 dân",
      "714,3 ; 500,0 và 1.000,0 / 100.000 dân",
      "34,4 ; 62,5 và 42,9 / 100.000 dân",
      "71,4 ; 50,0 và 100,0 / 100.000 dân"
    ],
    "answer": 1,
    "explanation": "USA: 250.000/35.000.000×100.000 = 714,3; Texas: 2.500/500.000×100.000 = 500,0; California: 25.000/2.500.000×100.000 = 1.000,0/100.000."
  },
  {
    "id": "b2-40",
    "lesson": 2,
    "source": "slide",
    "type": "calc",
    "question": "Theo bảng chuẩn hóa trực tiếp Thụy Điển và Panama năm 1962 (Trang 30): Dân số chung nhóm 60+ là 1.353.000; tỷ suất chết nhóm 60+ của Thụy Điển là 45,7/1.000 và Panama là 50,1/1.000. Số chết kỳ vọng ở nhóm 60+ của hai nước và tỷ lệ điều chỉnh toàn dân số chung (8.571.000) là:",
    "options": [
      "Tỷ lệ điều chỉnh: TĐ = 0,79 và PNM = 1,26",
      "Kỳ vọng 60+: TĐ = 67.785, PNM = 61.832 ; Tỷ lệ điều chỉnh: TĐ = 12,3‰ > PNM = 9,1‰",
      "Kỳ vọng 60+: TĐ = 59.104, PNM = 2.956 ; Tỷ lệ điều chỉnh: TĐ = 9,8‰ > PNM = 7,7‰",
      "Kỳ vọng 60+: TĐ = 61.832, PNM = 67.785 ; Tỷ lệ điều chỉnh: TĐ = 9,1‰ < PNM = 12,3‰"
    ],
    "answer": 3,
    "explanation": "Trang 30: Số chết kỳ vọng 60+ = 1.353 × 45,7 = 61.832 (TĐ) và 1.353 × 50,1 = 67.785 (PNM). Tổng kỳ vọng chia 8.571.000 cho tỷ lệ đã điều chỉnh TĐ = 9,1‰ < PNM = 12,3‰."
  },
  {
    "id": "b2-41",
    "lesson": 2,
    "source": "slide",
    "type": "recall",
    "question": "Theo bảng IMR ở Việt Nam và thế giới (Trang 26), xu hướng IMR của Việt Nam từ năm 1990 đến năm 2020 thay đổi thế nào và khu vực nào ở Việt Nam có IMR cao nhất trong giai đoạn 2006–2008?",
    "options": [
      "Việt Nam giảm từ 38‰ (1990) xuống 13,9‰ (2020); khu vực Tây Bắc cao nhất (29–30‰) và Đông Nam Bộ thấp nhất (8–10‰)",
      "Việt Nam thấp hơn Nhật Bản (1,7‰)",
      "Việt Nam giữ nguyên 23‰ suốt 30 năm; Thành thị cao hơn Nông thôn",
      "Việt Nam tăng từ 13,9‰ lên 38‰; khu vực Đồng bằng Sông Hồng cao nhất"
    ],
    "answer": 0,
    "explanation": "Bảng trang 26: IMR Việt Nam 1990 (38) → 2000 (23) → 2015 (18) → 2020 (13,9). Trong nước 2006–2008: Tây Bắc cao nhất (30; 29), tiếp theo là Tây Nguyên (28; 27; 23), Đông Nam Bộ thấp nhất (8; 10; 8)."
  },
  {
    "id": "b2-42",
    "lesson": 2,
    "source": "slide",
    "type": "recall",
    "question": "Tỷ suất chết thô (CDR) của Việt Nam năm 2012 (Trang 24) với dân số giữa năm 88,78 triệu và số chết 621.460 người là bao nhiêu, và nhược điểm chính của CDR là gì?",
    "options": [
      "CDR = 70 / 1.000 dân; không bị ảnh hưởng bởi cấu trúc tuổi",
      "CDR = 7,0 / 1.000 dân; bị ảnh hưởng bởi cấu trúc tuổi của quần thể khi so sánh giữa các vùng/quốc gia",
      "CDR = 7,0%; đo tính chất ác tính của bệnh",
      "CDR = 0,7 / 100.000 dân; chỉ dùng cho trẻ < 1 tuổi"
    ],
    "answer": 1,
    "explanation": "Trang 24: CDR = 621.460 / 88.780.000 × 1.000 = 7,0‰. CDR phản ánh nguy cơ chết chung nhưng bị chi phối mạnh bởi cấu trúc tuổi."
  },
  {
    "id": "b2-43",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một bệnh mạn tính có tỷ suất mới mắc ổn định I = 4 ca / 1.000 người-năm (0,004) và thời gian sống mang bệnh trung bình d = 5 năm. Ước tính tỷ lệ hiện mắc P của bệnh trong cộng đồng:",
    "options": [
      "0,8 / 1.000 dân (0,08%)",
      "20 / 1.000 dân (2%)",
      "4 / 1.000 dân (0,4%)",
      "12,5 / 1.000 dân (1,25%)"
    ],
    "answer": 1,
    "explanation": "P ≈ I × d = 0,004 × 5 = 0,02 = 2% = 20 / 1.000 dân."
  },
  {
    "id": "b2-44",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Trong một đợt bùng phát dịch, có 200 bệnh nhân được chẩn đoán mắc bệnh X, trong đó 15 người tử vong do bệnh X. Tính Tỷ suất chết ác tính (CFR) của bệnh X:",
    "options": [
      "15,0%",
      "7,5%",
      "13,3%",
      "0,75%"
    ],
    "answer": 1,
    "explanation": "CFR = (Dₐ / Cₐ) × 100 = (15 / 200) × 100 = 7,5%."
  },
  {
    "id": "b2-45",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Năm 2025, huyện Y có 2.400 trẻ sinh sống và ghi nhận 36 trường hợp trẻ dưới 1 tuổi tử vong (trong đó 20 trẻ tử vong trong 28 ngày đầu sau sinh). Tỷ suất chết trẻ em (IMR) của huyện Y năm 2025 là:",
    "options": [
      "1,5 / 1.000 trẻ sinh sống",
      "23,3 / 1.000 trẻ sinh sống",
      "8,3 / 1.000 trẻ sinh sống",
      "15,0 / 1.000 trẻ sinh sống"
    ],
    "answer": 3,
    "explanation": "IMR = (Số trẻ < 1 tuổi chết / Số trẻ sinh sống) × 1.000 = (36 / 2.400) × 1.000 = 15,0‰ (20 trẻ sơ sinh nằm trong tổng 36 trẻ < 1 tuổi)."
  },
  {
    "id": "b2-46",
    "lesson": 2,
    "source": "exam",
    "type": "method",
    "question": "Khi muốn so sánh mức tử vong của một nhóm nhỏ công nhân nhà máy hóa chất (chưa có đủ cỡ mẫu để tính tỷ suất chết riêng theo từng nhóm tuổi ổn định) với dân số chuẩn quốc gia, nên chọn phương pháp chuẩn hóa nào?",
    "options": [
      "So sánh trực tiếp CDR chưa điều chỉnh",
      "Chuẩn hóa gián tiếp (tính số chết kỳ vọng bằng cách áp ASDR chuẩn lên dân số từng nhóm tuổi của công nhân, rồi tính SMR = QS / KV)",
      "Chỉ tính CFR",
      "Chuẩn hóa trực tiếp (áp dân số chuẩn lên ASDR bấp bênh của từng nhóm tuổi nhỏ)"
    ],
    "answer": 1,
    "explanation": "Chuẩn hóa gián tiếp (SMR) rất phù hợp khi quần thể nghiên cứu nhỏ hoặc không có/không ổn định ASDR từng nhóm tuổi (áp đặt tỷ suất chuẩn lên cơ cấu dân số nghiên cứu)."
  },
  {
    "id": "b2-47",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Nếu một loại thuốc mới giúp bệnh nhân suy tim sống kéo dài thêm 6 năm nhưng không chữa khỏi hẳn và tỷ suất mới mắc bệnh không đổi, tỷ lệ hiện mắc (P) và tỷ suất mới mắc (I) trong cộng đồng sẽ thay đổi ra sao?",
    "options": [
      "Cả P và I đều giảm mạnh",
      "I không đổi nhưng P TĂNG lên (do d tăng trong P ≈ I × d)",
      "I tăng gấp đôi còn P không đổi",
      "P giảm đi vì bệnh nhân được điều trị tốt hơn"
    ],
    "answer": 1,
    "explanation": "Cải tiến điều trị giúp kéo dài thời gian sống (d tăng) làm số người đang mang bệnh tích lũy tăng lên → P tăng, dù I không thay đổi."
  },
  {
    "id": "b2-48",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Khi so sánh tỷ suất chết đặc trưng theo tuổi ở nhóm 45–54 tuổi giữa thành phố A và thành phố B, có cần thực hiện chuẩn hóa theo tuổi nữa không và vì sao? (Trang 25)",
    "options": [
      "Bắt buộc phải tính CDR trước rồi mới chia lại",
      "Bắt buộc phải chuẩn hóa trực tiếp",
      "Không thể so sánh được nếu chưa biết IMR",
      "Không cần chuẩn hóa vì đang so sánh trên CÙNG một lứa tuổi cụ thể (ASDR khi so sánh không cần chuẩn hóa)"
    ],
    "answer": 3,
    "explanation": "Slide trang 25 (ASDR): \"Cho biết mức chết của từng lứa tuổi. Khi so sánh không cần chuẩn hóa\" (vì bản thân đã tách riêng theo cùng nhóm tuổi)."
  },
  {
    "id": "b2-49",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Tại một khu vực có dân số trung bình năm là 200.000 người, trong năm ghi nhận 1.600 ca tử vong do mọi nguyên nhân, trong đó có 320 ca tử vong do đột quỵ não. Tính Tỷ suất chết thô (CDR) và Tỷ suất chết theo nguyên nhân đột quỵ (CSMR):",
    "options": [
      "CDR = 20,0 / 1.000 dân ; CSMR đột quỵ = 160 / 100.000 dân",
      "CDR = 16,0 / 1.000 dân ; CSMR đột quỵ = 320 / 100.000 dân",
      "CDR = 8,0 / 1.000 dân ; CSMR đột quỵ = 160 / 100.000 dân",
      "CDR = 8,0 / 1.000 dân ; CSMR đột quỵ = 20,0 / 100.000 dân"
    ],
    "answer": 2,
    "explanation": "CDR = (1.600 / 200.000) × 1.000 = 8,0‰. CSMR = (320 / 200.000) × 100.000 = 160 / 100.000 dân."
  },
  {
    "id": "b2-50",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Năm loại sai lầm thường gặp khi so sánh các tỷ lệ trong Dịch tễ học (Trang 27–29) gồm những sai lầm nào?",
    "options": [
      "Mẫu số không đúng; Tử số không thống nhất; Chọn mẫu không đúng; Khác biệt về thời gian; Không chuẩn hóa",
      "Tỉ số; Tỉ lệ; Tỉ suất; Mật độ; Hiện mắc thời khoảng",
      "Sai lệch hồi tưởng; Sai lệch Hawthorne; Sai lệch Rosenthal; Mất dấu; Nhiễu tuổi",
      "Cắt ngang; Bệnh chứng; Thuần tập; Can thiệp; Tương quan"
    ],
    "answer": 0,
    "explanation": "Trang 27 & 29 liệt kê đúng 5 sai lầm: (1) sử dụng mẫu số không đúng, (2) sử dụng tử số không thống nhất, (3) chọn mẫu không đúng, (4) khác biệt về thời gian, (5) không chuẩn hóa."
  },
  {
    "id": "b2-51",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Ba nhóm số đo lường chính trong Dịch tễ học được giới thiệu ở đầu Bài 2 (Trang 11) là gì?",
    "options": [
      "Số đo chiều cao; Số đo cân nặng; Số đo huyết áp",
      "Tỉ số; Trung vị; Độ lệch chuẩn",
      "Cắt ngang; Bệnh chứng; Thuần tập",
      "Số đo lường về Tần số; Số đo lường về Sự kết hợp; Số đo lường về Sự tác động"
    ],
    "answer": 3,
    "explanation": "Trang 11: (1) Tần số (đo xuất hiện bệnh, tật, tử vong); (2) Kết hợp (độ mạnh kết hợp thống kê); (3) Tác động (góp phần của nguyên nhân vào tần số bệnh dân số)."
  },
  {
    "id": "b2-52",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Khác biệt toán học quan trọng nhất giữa \"Tỉ lệ\" (Proportion) và \"Tỉ suất\" (Rate) là gì?",
    "options": [
      "Tỉ lệ có tử số thuộc mẫu số và KHÔNG gắn với thời gian (giá trị từ 0 đến 1 hay 0–100%); Tỉ suất có gắn chặt với yếu tố THỜI GIAN trong mẫu số (thời gian theo dõi / người-thời gian)",
      "Tỉ lệ dùng trong nghiên cứu dọc; Tỉ suất dùng trong cắt ngang",
      "Tỉ lệ luôn lớn hơn 1; Tỉ suất luôn nhỏ hơn 0",
      "Tỉ số và Tỉ suất giống hệt nhau"
    ],
    "answer": 0,
    "explanation": "Trang 12: Tỉ lệ = a:(a+b); Tỉ suất = a:(a+b) ~ thời gian (phản ánh tốc độ xuất hiện biến cố theo thời gian)."
  },
  {
    "id": "b2-53",
    "lesson": 2,
    "source": "exam",
    "type": "method",
    "question": "Trong những tình huống sau, khi nào nhà y tế công cộng bắt buộc vẫn phải quan tâm đến SỐ TUYỆT ĐỐI bên cạnh số tương đối?",
    "options": [
      "Khi xác định đường thủy hay đường bộ nguy hiểm hơn trên mỗi lượt đi",
      "Khi lập kế hoạch số giường bệnh, số liều vắc-xin hoặc số bác sĩ cần bố trí cụ thể cho một địa phương đông dân",
      "Khi so sánh nguy cơ mắc bệnh giữa hai cộng đồng có quy mô dân số chênh lệch nhau 10 lần",
      "Khi so sánh tỷ suất chết giữa hai nước có cấu trúc tuổi khác nhau"
    ],
    "answer": 1,
    "explanation": "Số tuyệt đối đếm số ca thực tế giúp tính toán trực tiếp vật tư, thuốc men, giường bệnh; còn để so sánh mức độ nguy cơ giữa các quần thể phải dùng số tương đối."
  },
  {
    "id": "b2-54",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Trong bản tin sức khỏe: \"Tại Việt Nam hiện nay, cứ 5 người có 1 người bị nhiễm virus viêm gan B\" (Trang 14). Con số 1/5 (20%) này là số đo gì và có giúp trả lời câu hỏi \"Trong 1 năm tới có thêm bao nhiêu người lành bị nhiễm mới?\" không?",
    "options": [
      "Là Tỷ suất chết ác tính CFR",
      "Là Số mới mắc tích lũy; trả lời trực tiếp nguy cơ mắc mới hàng năm",
      "Là Mật độ mới mắc theo người-năm",
      "Là Số hiện mắc (Prevalence); KHÔNG cho biết nguy cơ mắc mới theo thời gian (muốn biết phải đo Số mới mắc Incidence)"
    ],
    "answer": 3,
    "explanation": "Trang 14: \"Hiện nay cứ 5 người có 1 người nhiễm\" mô tả HIỆN TRẠNG (Prevalence), không đo khả năng/nguy cơ người lành chuyển từ không bệnh sang có bệnh."
  },
  {
    "id": "b2-55",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Tại sao mẫu số của \"Số mới mắc tích lũy\" (Cumulative Incidence) chỉ tính \"Dân số nguy cơ đầu thời khoảng\" (loại bỏ những người đã mắc bệnh từ trước)?",
    "options": [
      "Vì người đang bệnh không đóng góp vào số hiện mắc",
      "Để làm cho tử số bằng mẫu số",
      "Vì những người đang bệnh không sống ở địa phương đó",
      "Vì những người đã mắc bệnh rồi không còn nguy cơ \"mắc mới\" bệnh đó nữa (và không thể chuyển từ Không bệnh → Có bệnh)"
    ],
    "answer": 3,
    "explanation": "Trang 15–17: Mới mắc đo sự chuyển đổi Không bệnh → Có bệnh; dân số nguy cơ chỉ bao gồm những người đầu kỳ chưa mắc bệnh và có khả năng mắc."
  },
  {
    "id": "b2-56",
    "lesson": 2,
    "source": "exam",
    "type": "method",
    "question": "Khi nào nên dùng \"Số mới mắc tích lũy (Nguy cơ – CI)\" và khi nào bắt buộc dùng \"Mật độ mới mắc (Tỷ suất – ID)\"? (Trang 20)",
    "options": [
      "CI dùng trong nghiên cứu bệnh chứng; ID dùng trong cắt ngang",
      "CI dùng cho dân số ĐÓNG (theo dõi cùng khoảng thời gian, ít mất dấu); ID dùng cho dân số MỞ (có người mới vào, chuyển đi, mất dấu, tử vong ở các thời điểm khác nhau)",
      "Hai số đo dùng thay thế tùy ý trong mọi trường hợp",
      "CI dùng cho dân số mở; ID dùng cho dân số đóng"
    ],
    "answer": 1,
    "explanation": "Trang 20 (Kết luận): Mới mắc tích lũy = NGUY CƠ (Dân số đóng – Khoảng thời gian); Mật độ mới mắc = TỶ SUẤT (Dân số mở – Thời gian-người)."
  },
  {
    "id": "b2-57",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu cắt ngang, yếu tố nào sau đây KHÔNG làm thay đổi Số mới mắc (I) nhưng lại làm TĂNG Số hiện mắc (P)?",
    "options": [
      "Cải tiến chăm sóc điều trị giúp bệnh nhân mạn tính sống lâu hơn nhưng không chữa khỏi dứt điểm",
      "Tiêm vắc-xin phòng ngừa làm giảm ca mắc mới",
      "Tăng tỷ lệ tử vong cấp tính ngay khi vừa phát bệnh",
      "Tìm ra phương pháp điều trị chữa khỏi hoàn toàn bệnh trong 3 ngày"
    ],
    "answer": 0,
    "explanation": "Theo P ≈ I × d: sống lâu hơn (d tăng) → P tăng; chữa khỏi nhanh hoặc chết nhanh (d giảm) → P giảm."
  },
  {
    "id": "b2-58",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Nếu một loại thuốc mới chữa KHỎI NHANH HƠN gấp đôi cho bệnh nhân lao phổi (rút ngắn thời gian mang bệnh d) trong khi số ca nhiễm mới hàng năm I chưa kịp giảm, số hiện mắc P sẽ biến động ra sao?",
    "options": [
      "Số hiện mắc P GIẢM xuống (vì d giảm trong P ≈ I × d)",
      "Số hiện mắc P không bao giờ thay đổi",
      "Tỷ suất chết ác tính tăng lên 100%",
      "Số hiện mắc P tăng gấp đôi"
    ],
    "answer": 0,
    "explanation": "Khi bệnh nhân khỏi bệnh nhanh hơn, thời gian bệnh trung bình d giảm → lượng ca bệnh tồn tại ở một thời điểm (P) giảm xuống."
  },
  {
    "id": "b2-59",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Trong các ý nghĩa của Số hiện mắc (P) và Số mới mắc (I) ở trang 19–20, công việc nào sau đây là ứng dụng đặc trưng của Số mới mắc (I)?",
    "options": [
      "Tính kinh phí thuốc men và giường bệnh hàng năm cho bệnh viện",
      "Thay thế cho biểu đồ điểm của John Snow",
      "Đo quy mô bệnh hiện tại trong nghiên cứu cắt ngang",
      "Đánh giá hiệu quả của một biện pháp dự phòng, nghiên cứu tìm nguyên nhân bệnh (nghiên cứu dọc), và dự đoán nguy cơ mắc bệnh của 1 cá thể"
    ],
    "answer": 3,
    "explanation": "Trang 20: Ý nghĩa của Số mới mắc = Đánh giá hiệu quả dự phòng, nghiên cứu tìm nguyên nhân bệnh, dự đoán nguy cơ mắc bệnh cá thể."
  },
  {
    "id": "b2-60",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Phân số \"Số bệnh nhân sốt xuất huyết nhập viện tại Bệnh viện X năm 2025 / Tổng số bệnh nhân nhập viện tại Bệnh viện X năm 2025\" thuộc loại số đo nào?",
    "options": [
      "Incidence rate (Tỉ suất mới mắc trong cộng đồng)",
      "Prevalence của toàn tỉnh",
      "Ratio (vì tử số không nằm trong mẫu số)",
      "Proportion (Tỉ lệ – tỷ trọng bệnh nhân sốt xuất huyết trong tổng nhập viện)"
    ],
    "answer": 3,
    "explanation": "Tử số là tập con của mẫu số và không chia cho dân số nguy cơ hay thời gian → Proportion (tỷ lệ bệnh viện, không đại diện nguy cơ cộng đồng)."
  },
  {
    "id": "b2-61",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Phân số \"Số phụ nữ bị ung thư vú / Số nam giới bị ung thư vú\" trong cùng một năm thuộc loại số đo nào?",
    "options": [
      "Rate (Tỉ suất)",
      "Proportion (Tỉ lệ)",
      "Prevalence",
      "Ratio (Tỉ số)"
    ],
    "answer": 3,
    "explanation": "Nữ mắc K vú và Nam mắc K vú là hai nhóm loại trừ nhau, tử số không thuộc mẫu số → Ratio (Tỉ số)."
  },
  {
    "id": "b2-62",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Bốn yếu tố vĩ mô quan trọng mà Tỷ suất chết trẻ em dưới 1 tuổi (IMR) phản ánh rất nhạy cảm (Trang 25) là:",
    "options": [
      "(1) Ô nhiễm môi trường; (2) Dinh dưỡng; (3) Mạng lưới y tế; (4) Sự thành công của chiến lược phát triển",
      "Chỉ phản ánh trình độ phẫu thuật tim mạch",
      "Chỉ phản ánh tỷ lệ hút thuốc lá ở người già",
      "Không liên quan đến điều kiện vệ sinh và dinh dưỡng"
    ],
    "answer": 0,
    "explanation": "Slide trang 25 liệt kê đúng 4 yếu tố IMR phản ánh: ô nhiễm môi trường, dinh dưỡng, mạng lưới y tế, và sự thành công của chiến lược phát triển."
  },
  {
    "id": "b2-63",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Vì sao đường cong Tỷ suất chết đặc trưng theo tuổi (ASDR) ở các quốc gia phát triển có tình trạng sức khỏe cộng đồng rất tốt lại chuyển từ hình chữ U sang hình chữ J? (Trang 25)",
    "options": [
      "Vì trẻ em 8–12 tuổi có tỷ suất tử vong cao nhất",
      "Vì tỷ suất chết ở nữ cao hơn nam ở mọi tuổi",
      "Vì người trên 60 tuổi không còn tử vong",
      "Vì tỷ suất tử vong ở nhóm 0 tuổi (trẻ dưới 1 tuổi) giảm xuống rất thấp, trong khi tử vong ở tuổi cao (60+) vẫn tăng cao"
    ],
    "answer": 3,
    "explanation": "Chữ U có hai đỉnh cao là 0 tuổi và tuổi già; khi chăm sóc mẹ và trẻ em tốt làm đỉnh 0 tuổi hạ thấp hẳn xuống → đồ thị chuyển sang dạng chữ J."
  },
  {
    "id": "b2-64",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Nếu so sánh mức độ nguy hiểm gây tử vong trực tiếp của virus Ebola (gần 70–90% ca mắc tử vong) với bệnh cảm lạnh thông thường (gần 0% tử vong), số đo nào phản ánh trực tiếp sự khác biệt này?",
    "options": [
      "Tỷ lệ hiện mắc thời khoảng",
      "Tỷ suất chết thô (CDR)",
      "Tỷ suất chết trẻ em (IMR)",
      "Tỷ suất chết ác tính (CFR – Case Fatality Rate)"
    ],
    "answer": 3,
    "explanation": "CFR = (Số chết vì bệnh / Số mắc bệnh) × 100 đo tính chất ác tính của bệnh (độc lực)."
  },
  {
    "id": "b2-65",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Trong một quốc gia, bệnh tăng huyết áp có tỷ suất tử vong theo nguyên nhân (CSMR) đứng hàng đầu trong cộng đồng (200/100.000 dân), dù tỷ suất chết ác tính (CFR) của một lần lên cơn tăng huyết áp cấp không cao bằng bệnh dại (CFR ~100%). Vì sao CSMR phản ánh tầm quan trọng cộng đồng tốt hơn CFR?",
    "options": [
      "Vì CFR luôn lớn hơn 100%",
      "Vì CSMR chia cho tổng dân số nên tính đến cả độ phổ biến rất rộng của bệnh trong cộng đồng; bệnh rất phổ biến dù CFR thấp vẫn gây tổng số chết khổng lồ trong dân số",
      "Vì CSMR không cần biết số người chết",
      "Vì bệnh dại có CSMR cao nhất ở Việt Nam"
    ],
    "answer": 1,
    "explanation": "Trang 26–27: CSMR dùng để xác định tầm quan trọng của một bệnh trong cộng đồng; CFR nói lên tính chất ác tính đối với người đã mắc bệnh."
  },
  {
    "id": "b2-66",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Trong phần bài tập về các sai lầm thường gặp: Một báo cáo so sánh tỷ suất mắc chấn thương sọ não giữa hai tỉnh A (150/100.000) và B (45/100.000), sau kiểm tra phát hiện tỉnh A thống kê cả các ca chấn thương đầu nhẹ điều trị ngoại trú tại trạm y tế, còn tỉnh B chỉ tính ca nhập viện khoa Ngoại thần kinh. Đây là sai lầm gì?",
    "options": [
      "Sai lầm do khác biệt thời điểm thu thập",
      "Sai lầm do không chuẩn hóa theo tuổi",
      "Sai lầm do sử dụng tử số không thống nhất (khác tiêu chí định nghĩa ca bệnh)",
      "Sai lầm do mẫu số người-năm"
    ],
    "answer": 2,
    "explanation": "Tiêu chí ghi nhận ca bệnh (tử số) không đồng nhất giữa hai địa phương làm chênh lệch giả tạo."
  },
  {
    "id": "b2-67",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Một cuộc khảo sát thực hiện tại Bệnh viện A vào tháng 1 (mùa đông lạnh) cho thấy tỷ lệ trẻ khám bị viêm tiểu phế quản là 22%; một khảo sát tương tự tại Bệnh viện B ở cùng miền nhưng làm vào tháng 7 (mùa hè) cho kết quả 6%. Nếu kết luận trẻ vùng B ít mắc bệnh hơn trẻ vùng A thì mắc sai lầm nào?",
    "options": [
      "Sai lầm do không tính SMR",
      "Sai lầm do mẫu số tính bằng trẻ sinh sống",
      "Sai lầm khi có khác biệt về thời gian (khảo sát ở hai mùa dịch khác nhau)",
      "Sai lầm do tỷ số số chênh ghép cặp"
    ],
    "answer": 2,
    "explanation": "Các bệnh hô hấp có tính mùa rõ rệt; khảo sát hai nơi ở hai mùa/thời điểm khác nhau là sai lầm khác biệt thời gian (Trang 28)."
  },
  {
    "id": "b2-68",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "So sánh dân số năm 2022 ở trang 30: Tại sao tỷ suất chết thô do ung thư của bang California (253,6/100.000) cao hơn gấp 3,2 lần bang Texas (78,6/100.000), nhưng sau khi chuẩn hóa trực tiếp theo tuổi chỉ còn gấp 1,8 lần (193,0 vs 106,6/100.000)?",
    "options": [
      "Vì ung thư chỉ xảy ra ở người dưới 5 tuổi",
      "Vì cơ cấu dân số bang California già hơn bang Texas (tỷ trọng người 65+ ở CA là 2.500/13.500 = 18,5% so với TX chỉ 500/6.500 = 7,7%), làm tỷ suất chết thô của CA bị kéo lên bởi cấu trúc tuổi",
      "Vì chuẩn hóa trực tiếp làm giảm số chết thật của bang California",
      "Vì bang Texas không có người trên 65 tuổi"
    ],
    "answer": 1,
    "explanation": "Ung thư tập trung rất cao ở người cao tuổi (65+), nên dân số già hơn như California sẽ có tỷ suất chết thô cao hơn hẳn nếu không điều chỉnh tuổi."
  },
  {
    "id": "b2-69",
    "lesson": 2,
    "source": "exam",
    "type": "formula",
    "question": "Khi tính Tỷ số tử vong chuẩn hóa (SMR = QS / KV) trong chuẩn hóa gián tiếp, kết quả SMR = 1,26 ở Panama (Trang 30) có nghĩa là gì?",
    "options": [
      "Panama có tỷ suất chết thấp hơn chuẩn 26%",
      "Panama có cấu trúc dân số già hơn Thụy Điển",
      "Mỗi năm tại Panama có 1,26% dân số tử vong",
      "Số ca tử vong quan sát thực tế ở Panama cao hơn 26% so với số ca tử vong kỳ vọng nếu Panama có cùng mức tử vong đặc hiệu theo tuổi của quần thể chuẩn"
    ],
    "answer": 3,
    "explanation": "SMR > 1 (1,26) nghĩa là tử vong thực tế cao hơn kỳ vọng 26%; còn Thụy Điển SMR = 0,79 < 1 tức thấp hơn kỳ vọng 21%."
  },
  {
    "id": "b2-70",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Trong chuẩn hóa trực tiếp, giá trị tỷ lệ đã điều chỉnh theo tuổi (ví dụ 9,1‰ ở Thụy Điển và 12,3‰ ở Panama) có phải là tỷ suất tử vong thật dùng để dự trù số ca chết thực tế của hai nước đó không?",
    "options": [
      "Có, 9,1‰ chính là CDR thật sự của Thụy Điển năm 1962",
      "Không phụ thuộc gì vào cấu trúc dân số chuẩn",
      "Chỉ dùng để tính số giường bệnh cấp cứu",
      "Không, đây là tỷ lệ giả định (tổng hợp) phụ thuộc vào dân số chuẩn được chọn, chỉ có giá trị để SO SÁNH công bằng mức tử vong giữa hai quần thể sau khi đã loại bỏ ảnh hưởng khác biệt cấu trúc tuổi"
    ],
    "answer": 3,
    "explanation": "Tỷ lệ điều chỉnh theo tuổi là con số giả định phụ thuộc vào bộ trọng số của dân số chuẩn, dùng chuyên biệt để so sánh giữa các quần thể."
  },
  {
    "id": "b2-71",
    "lesson": 2,
    "source": "exam",
    "type": "method",
    "question": "Khi muốn biết gánh nặng bệnh đái tháo đường hiện tại đang tồn tại trong một thành phố để phân bổ thuốc insulin và phòng khám ngoại trú, nhà quản lý y tế cần số đo nào?",
    "options": [
      "Tỷ suất mới mắc tích lũy 5 năm",
      "Tỷ suất chết ác tính (CFR)",
      "Tỷ số tử vong chuẩn hóa (SMR)",
      "Tỷ lệ hiện mắc (Prevalence)"
    ],
    "answer": 3,
    "explanation": "Trang 20: Số hiện mắc xác định tình trạng bệnh hiện tại và phục vụ lập kế hoạch chăm sóc sức khỏe (kinh phí, nhân sự, thuốc)."
  },
  {
    "id": "b2-72",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu theo dõi 12 người (Trang 17–18), nếu 2 người rút lui/chuyển đi ngay sau 6 tháng đầu (tức chỉ đóng góp 0,5 người-năm mỗi người rồi mất dấu) thì khi tính \"Mật độ mới mắc\" cần xử lý mẫu số ra sao?",
    "options": [
      "Cộng đúng số thời gian thực tế mỗi người còn khỏe mạnh và còn đang theo dõi (0,5 người-năm cho mỗi người mất dấu đó) vào tổng thời gian-người nguy cơ ở mẫu số",
      "Tính cả 6 năm cho 2 người đó dù họ đã chuyển đi",
      "Tính người mất dấu vào tử số như ca mắc bệnh",
      "Loại bỏ toàn bộ nghiên cứu vì không đủ 12 người theo dõi đủ 6 năm"
    ],
    "answer": 0,
    "explanation": "Ưu điểm của Mật độ mới mắc là tính chính xác khoảng thời gian thực tế mỗi đối tượng còn trong diện nguy cơ và còn theo dõi được."
  },
  {
    "id": "b2-73",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Trong câu hỏi về số đo mới mắc: Nếu một người đã bị bệnh thủy đậu một lần và khỏi hẳn (có miễn dịch suốt đời), khi thực hiện nghiên cứu theo dõi số mới mắc thủy đậu ở một trường tiểu học trong năm học mới, trẻ này có được đưa vào \"Dân số nguy cơ\" ở mẫu số không?",
    "options": [
      "Đưa vào tử số như một ca bệnh mới",
      "Không, vì trẻ đó đã miễn dịch vĩnh viễn không còn nguy cơ mắc mới thủy đậu nữa (không thuộc dân số nguy cơ)",
      "Chỉ đưa vào nếu trẻ đó nghỉ học > 5 ngày",
      "Có, tất cả học sinh đều đưa vào mẫu số bất kể đã miễn dịch hay chưa"
    ],
    "answer": 1,
    "explanation": "Dân số nguy cơ (population at risk) chỉ bao gồm những người chưa mắc và còn khả năng cảm thụ mắc bệnh nghiên cứu (ví dụ nghiên cứu ung thư tử cung thì loại trừ phụ nữ đã cắt tử cung)."
  },
  {
    "id": "b2-74",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "So sánh hai địa phương: Địa phương X có tỷ lệ trẻ sinh sống nhẹ cân là 5% trên 2.000 ca đẻ/năm; Địa phương Y có tỷ lệ 8% trên 500 ca đẻ/năm. Nếu một sinh viên kết luận \"Địa phương X có tình trạng sinh nhẹ cân nghiêm trọng hơn Y vì X có 100 ca còn Y chỉ có 40 ca\", sinh viên này đã nhầm lẫn gì?",
    "options": [
      "Dùng sai công thức của CFR",
      "Dùng sai công thức của mật độ người-năm",
      "Nhầm lẫn giữa hiện mắc thời điểm và hiện mắc thời khoảng",
      "Dùng số tuyệt đối (100 vs 40) thay cho số tương đối (5% vs 8%) để đánh giá mức độ nguy cơ giữa hai quần thể khác quy mô"
    ],
    "answer": 3,
    "explanation": "Để so sánh mức độ phổ biến/nguy cơ giữa hai quần thể có quy mô khác nhau (2.000 vs 500), bắt buộc phải dùng số tương đối (tỷ lệ 8% > 5%)."
  },
  {
    "id": "b2-75",
    "lesson": 2,
    "source": "exam",
    "type": "formula",
    "question": "Điền đúng các thành phần của công thức Tỷ suất chết theo nguyên nhân (CSMR – Trang 26):",
    "options": [
      "CSMR = (D₀ / P₀) × 1.000",
      "CSMR = (Dₐ / P) × 100.000 (với Dₐ là số người chết do bệnh a trong năm, P là dân số trung bình năm đó)",
      "CSMR = (D / P) × 1.000",
      "CSMR = (Dₐ / Cₐ) × 100"
    ],
    "answer": 1,
    "explanation": "Trang 26: CSMR (CSDR) = (Dₐ / P) × 100.000."
  },
  {
    "id": "b2-76",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Vì sao khi so sánh nguy cơ tử vong chung giữa thành phố trẻ có nhiều sinh viên/công nhân trẻ tuổi với một vùng nông thôn có nhiều người cao tuổi, tỷ suất chết thô (CDR) thường làm người đọc hiểu nhầm vùng nông thôn có dịch vụ y tế tệ hơn nhiều so với thực tế?",
    "options": [
      "Do tỷ trọng người cao tuổi lớn ở nông thôn tự nhiên kéo CDR tăng cao dù tỷ suất chết từng nhóm tuổi không hề cao hơn → cần chuẩn hóa theo tuổi",
      "Do dân số thành phố không có trẻ sơ sinh",
      "Do thành phố có nhiều bệnh nhân ung thư hơn",
      "Do CDR luôn bỏ sót người trên 60 tuổi"
    ],
    "answer": 0,
    "explanation": "Đây chính là lý do cơ bản phải sử dụng chuẩn hóa theo tuổi (như ví dụ Thụy Điển 1962 vs Panama hoặc California vs Texas)."
  },
  {
    "id": "b2-77",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu về bệnh cúm theo mùa (bệnh có thể mắc lại nhiều lần trong cùng một năm), nếu một người bị mắc cúm 2 lần trong năm 2025, có hai cách tính số mới mắc khác nhau tùy định nghĩa: (1) tính số ĐỢT bệnh mới trên dân số nguy cơ và (2) tính số NGƯỜI mới mắc ít nhất 1 lần. Lưu ý quan trọng khi báo cáo số liệu là gì?",
    "options": [
      "Luôn nhân đôi kết quả ở cả hai cách",
      "Không bao giờ được tính bệnh cúm theo năm",
      "Chuyển mẫu số sang số trẻ sinh sống",
      "Phải định nghĩa thống nhất và công bố rõ tử số đang đếm \"số đợt mắc mới\" hay \"số người mắc mới lần đầu\" để tránh sai lầm tử số không thống nhất"
    ],
    "answer": 3,
    "explanation": "Định nghĩa tử số rõ ràng và thống nhất giúp tránh sai lầm tử số khi đo lường bệnh tái mắc nhiều lần."
  },
  {
    "id": "b2-78",
    "lesson": 2,
    "source": "exam",
    "type": "method",
    "question": "Để đo lường tiến bộ của công tác chăm sóc sức khỏe bà mẹ – trẻ em, dinh dưỡng, vệ sinh môi trường và mạng lưới y tế cơ sở tại một tỉnh qua 10 năm, chỉ số tử vong nào nhạy và có giá trị nhất?",
    "options": [
      "Tỷ suất chết thô toàn dân số (CDR)",
      "Tỷ suất chết trẻ em dưới 1 tuổi (IMR)",
      "Tỷ suất chết ác tính của ung thư phổi (CFR)",
      "Tỷ suất chết đặc trưng tuổi 65+"
    ],
    "answer": 1,
    "explanation": "Trang 25: IMR cực kỳ nhạy với tình trạng sức khỏe cộng đồng (ô nhiễm, dinh dưỡng, mạng lưới y tế, phát triển)."
  },
  {
    "id": "b2-79",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Khi đọc biểu đồ ASDR theo tuổi ở trang 25: Ở lứa tuổi nào tỷ suất chết giảm xuống mức THẤP NHẤT trong suốt vòng đời, và đến tuổi nào thì tỷ suất chết tăng trở lại xấp xỉ bằng mức lúc 0 tuổi?",
    "options": [
      "Thấp nhất ở 8–12 tuổi ; tăng lên xấp xỉ 0 tuổi ở mốc 60 tuổi",
      "Thấp nhất ở 60 tuổi",
      "Thấp nhất ở 30–40 tuổi ; bằng nhau ở 80 tuổi",
      "Thấp nhất ở 0 tuổi ; bằng nhau ở 20 tuổi"
    ],
    "answer": 0,
    "explanation": "Trang 25: \"0 tuổi chết cao; Thấp nhất 8–12 tuổi; 60 tuổi = 0 tuổi; bình thường hình chữ U\"."
  },
  {
    "id": "b2-80",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu về Tỷ lệ hiện mắc thời khoảng của bệnh trầm cảm trong năm 2025 tại một phường có dân số đầu năm 10.200 người và cuối năm 9.800 người, mẫu số chuẩn để tính Hiện mắc thời khoảng (Trang 16–17) là bao nhiêu?",
    "options": [
      "Dân số trung bình giữa thời khoảng = (10.200 + 9.800) / 2 = 10.000 người",
      "Cộng cả đầu năm và cuối năm = 20.000",
      "Chỉ lấy dân số đầu năm 10.200",
      "Lấy tổng số bệnh nhân đang khám"
    ],
    "answer": 0,
    "explanation": "Trang 16: Hiện mắc thời khoảng = Số hiện mắc có trong thời khoảng / Dân số trung bình (giữa thời khoảng)."
  },
  {
    "id": "b2-81",
    "lesson": 2,
    "source": "slide",
    "type": "recall",
    "question": "Điểm khác biệt toán học cốt lõi giữa Tỷ lệ (Proportion) và Tỷ số (Ratio) là gì?",
    "options": [
      "Ở Tỷ lệ, tử số bắt buộc là tập con của mẫu số (giá trị từ 0 đến 1 hay 0–100%); còn Tỷ số thì tử số không nằm trong mẫu số",
      "Tỷ số luôn nhỏ hơn hoặc bằng 1, còn tỷ lệ có thể lớn hơn 100%",
      "Ở Tỷ số, tử số luôn nằm trong mẫu số còn tỷ lệ thì không",
      "Tỷ lệ bắt buộc phải có đơn vị thời gian (ví dụ /năm-người) còn tỷ số thì không"
    ],
    "answer": 0,
    "explanation": "Proportion = a / (a + b), tử số thuộc mẫu số (không thứ nguyên, 0–100%). Ratio = a / b, hai tập riêng biệt (như tỷ số nam/nữ)."
  },
  {
    "id": "b2-82",
    "lesson": 2,
    "source": "slide",
    "type": "recall",
    "question": "Tỷ suất mật độ mới mắc (Incidence Density / Incidence Rate – ID) khác Tỷ lệ mới mắc tích lũy (Cumulative Incidence – CI) ở điểm nào?",
    "options": [
      "CI dùng tổng năm-người ở mẫu số, còn ID chỉ dùng tại một thời điểm duy nhất",
      "ID chỉ dùng cho nghiên cứu cắt ngang, CI chỉ dùng cho nghiên cứu bệnh chứng",
      "ID có giá trị nằm giữa 0 và 1 không có đơn vị; CI có thể vượt quá 1",
      "ID dùng tổng thời gian-người (person-time) nguy cơ ở mẫu số và có đơn vị là nghịch đảo thời gian; CI dùng số người nguy cơ ban đầu trong khoảng thời gian cố định"
    ],
    "answer": 3,
    "explanation": "ID = Số ca mới mắc / Tổng thời gian-người theo dõi (đơn vị: ca/năm-người). CI = Số ca mới mắc / Quần thể nguy cơ lúc đầu (0 ≤ CI ≤ 1)."
  },
  {
    "id": "b2-83",
    "lesson": 2,
    "source": "exam",
    "type": "formula",
    "question": "Công thức liên hệ giữa tỷ lệ hiện mắc điểm (P), tỷ suất mới mắc (I) và thời gian mắc bệnh trung bình (d) trong quần thể ổn định, bệnh hiếm (P < 10%) là gì?",
    "options": [
      "I ≈ P × d",
      "P ≈ I × d (tổng quát hơn: P / (1 − P) = I × d)",
      "P ≈ I / d",
      "d ≈ I × P"
    ],
    "answer": 1,
    "explanation": "Trong trạng thái ổn định (steady state), hiện mắc tỷ lệ thuận với tốc độ sinh ca mới và thời gian tồn tại bệnh: P ≈ I × d."
  },
  {
    "id": "b2-84",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Nhờ tiến bộ thuốc kháng virus (ARV) và quản lý tốt bệnh nhân HIV giúp kéo dài thời gian sống thêm nhiều thập kỷ, trong khi tỷ suất nhiễm HIV mới hàng năm hầu như không tăng. Điều gì sẽ xảy ra với tỷ lệ hiện mắc (Prevalence) HIV trong cộng đồng?",
    "options": [
      "Tỷ suất mới mắc (I) tự động tăng gấp đôi theo P",
      "Tỷ lệ hiện mắc (P) giảm về 0 ngay lập tức",
      "Tỷ lệ hiện mắc (P) tăng lên do thời gian tồn tại bệnh (d) kéo dài dù mới mắc (I) ổn định",
      "Cả P và I đều giảm tỷ lệ thuận với tuổi thọ bệnh nhân"
    ],
    "answer": 2,
    "explanation": "Theo P ≈ I × d, khi bệnh nhân sống lâu hơn (d tăng) và số ca mới giữ nguyên, tổng số người đang sống chung với bệnh (hiện mắc) sẽ tăng lên."
  },
  {
    "id": "b2-85",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Ngược lại, với một bệnh nhiễm trùng cấp tính rất nặng có tỷ lệ tử vong nhanh trong vòng 24 giờ sau khởi phát (d rất ngắn), dù số ca mới mắc (I) khá cao, khảo sát cắt ngang thường thấy đặc điểm gì?",
    "options": [
      "Hiện mắc luôn lớn gấp 10 lần tổng dân số",
      "Không thể đo được cả mới mắc lẫn tử vong",
      "Tỷ lệ hiện mắc (P) thấp hơn nhiều so với cảm nhận từ tỷ suất mới mắc (I)",
      "Tỷ lệ hiện mắc (P) gần bằng 100%"
    ],
    "answer": 2,
    "explanation": "Bệnh diễn tiến quá nhanh (d rất nhỏ, nhanh khỏi hoặc nhanh chết) khiến P ≈ I × d ở bất kỳ lát cắt thời gian nào cũng khá nhỏ."
  },
  {
    "id": "b2-86",
    "lesson": 2,
    "source": "exam",
    "type": "formula",
    "question": "Mẫu số chuẩn xác nhất để tính Tỷ suất tử vong trẻ em dưới 1 tuổi (IMR) trong một năm tại địa phương là gì?",
    "options": [
      "Tổng dân số giữa năm của toàn bộ địa phương",
      "Tổng số trẻ đẻ sống (live births) trong cùng năm và cùng địa phương đó",
      "Tổng số trẻ em từ 0 đến 14 tuổi",
      "Tổng số ca tử vong chung mọi lứa tuổi trong năm"
    ],
    "answer": 1,
    "explanation": "IMR = (Số trẻ < 1 tuổi chết trong năm / Tổng số trẻ đẻ sống cùng năm) × 1.000."
  },
  {
    "id": "b2-87",
    "lesson": 2,
    "source": "exam",
    "type": "formula",
    "question": "Tỷ suất tử vong mẹ (MMR – Maternal Mortality Ratio) thường được biểu thị trên đơn vị mẫu số nào?",
    "options": [
      "Số ca tử vong mẹ trên 10.000 dân số giữa năm",
      "Số ca tử vong mẹ trên 100 phụ nữ tuổi 15–49",
      "Số ca tử vong mẹ trên 1.000 phụ nữ mọi lứa tuổi",
      "Số ca tử vong mẹ trên 100.000 trẻ đẻ sống"
    ],
    "answer": 3,
    "explanation": "MMR = (Số bà mẹ tử vong liên quan thai nghén/sinh đẻ đến hết 42 ngày sau sinh / Tổng số trẻ đẻ sống trong năm) × 100.000."
  },
  {
    "id": "b2-88",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Sự khác biệt giữa \"Tỷ suất tử vong đặc hiệu theo nguyên nhân\" (CSMR) và \"Tỷ lệ tử vong tương ứng\" (Proportional Mortality Rate – PMR) do bệnh X là gì?",
    "options": [
      "CSMR chia cho dân số giữa năm (đo nguy cơ chết do X trong quần thể); PMR chia cho tổng số ca tử vong mọi nguyên nhân (phản ánh tỷ trọng của X trong bức tranh tử vong)",
      "PMR đo nguy cơ mắc bệnh mới, CSMR đo tỷ lệ khỏi bệnh",
      "Hai chỉ số hoàn toàn giống nhau cả tử số lẫn mẫu số",
      "CSMR luôn có giá trị lớn hơn PMR trong cùng một dân số"
    ],
    "answer": 0,
    "explanation": "CSMR = Tử vong do X / Dân số giữa năm; PMR = Tử vong do X / Tổng tử vong chung (lưu ý PMR tăng không chắc nguy cơ chết do X tăng nếu các nguyên nhân khác giảm)."
  },
  {
    "id": "b2-89",
    "lesson": 2,
    "source": "exam",
    "type": "case",
    "question": "Khi muốn đánh giá mức độ nguy hiểm/nghiêm trọng của một bệnh truyền nhiễm cấp tính (ví dụ Ebola so với cúm mùa) cho bệnh nhân đã mắc bệnh, nhà dịch tễ học ưu tiên chỉ số nào?",
    "options": [
      "Tỷ lệ chết/mắc (Case Fatality Rate – CFR)",
      "Tỷ suất tử vong thô (CDR)",
      "Tỷ lệ hiện mắc thời kỳ",
      "Tỷ số giới tính lúc sinh"
    ],
    "answer": 0,
    "explanation": "CFR = (Số chết do bệnh X / Tổng số ca mắc bệnh X) × 100%, đo xác suất tử vong khi đã mắc bệnh (phản ánh độc lực và chất lượng điều trị)."
  },
  {
    "id": "b2-90",
    "lesson": 2,
    "source": "exam",
    "type": "method",
    "question": "Khi so sánh tình hình tử vong giữa Thụy Điển (dân số già) và Panama (dân số trẻ), vì sao dùng Tỷ suất tử vong thô (CDR) dẫn đến nhận định sai lệch và cần chọn phương pháp gì?",
    "options": [
      "Dân số già luôn có hệ miễn dịch mạnh hơn nên CDR thấp giả; không cần chuẩn hóa",
      "Chỉ cần đổi đơn vị từ /1.000 sang /100.000 dân là hết sai lệch cơ cấu tuổi",
      "Cần chuyển sang dùng Tỷ lệ tử vong tương ứng (PMR) để thay thế chuẩn hóa tuổi",
      "Cơ cấu tuổi khác nhau làm tăng CDR ở nước dân số già; cần dùng Chuẩn hóa tỷ suất theo tuổi (trực tiếp hoặc gián tiếp)"
    ],
    "answer": 3,
    "explanation": "CDR phụ thuộc mạnh vào cơ cấu tuổi. Muốn so sánh công bằng hai quần thể khác cấu trúc tuổi phải chuẩn hóa trực tiếp (hoặc gián tiếp)."
  },
  {
    "id": "b2-91",
    "lesson": 2,
    "source": "slide",
    "type": "method",
    "question": "Khi nào BẮT BUỘC phải dùng \"Chuẩn hóa gián tiếp\" (tính SMR) thay vì chuẩn hóa trực tiếp?",
    "options": [
      "Khi không có số liệu tỷ suất chết đặc hiệu theo từng nhóm tuổi của quần thể nghiên cứu, hoặc cỡ mẫu từng tầng quá nhỏ dễ dao động ngẫu nhiên",
      "Khi biến phơi nhiễm là biến liên tục chưa phân nhóm",
      "Khi đã biết đầy đủ tỷ suất chết theo từng nhóm tuổi và cỡ mẫu ở mọi tầng đều rất lớn",
      "Khi muốn so sánh trực tiếp 3 quốc gia trên cùng một bộ tỷ suất chuẩn"
    ],
    "answer": 0,
    "explanation": "Chuẩn hóa gián tiếp áp tỷ suất đặc hiệu tuổi của quần thể chuẩn lên cấu trúc tuổi của quần thể nghiên cứu để tính số tử vong mong đợi (E), rồi lập tỷ số SMR = O / E."
  },
  {
    "id": "b2-92",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Trong nghiên cứu tính được Tỷ số tử vong chuẩn hóa gián tiếp SMR = 135% (KTC 95%: 118% – 154%) ở công nhân mỏ so với dân số chung. Diễn giải đúng là gì?",
    "options": [
      "135% công nhân mỏ đã tử vong trong năm nghiên cứu",
      "Số ca tử vong quan sát được ở công nhân mỏ cao hơn 35% so với mức mong đợi nếu họ có cùng tỷ suất tử vong theo tuổi của dân số chuẩn",
      "Công nhân mỏ sống thọ hơn dân số chung 35%",
      "Không có sự khác biệt nào về nguy cơ tử vong vì SMR > 100%"
    ],
    "answer": 1,
    "explanation": "SMR = (Quan sát / Mong đợi) × 100% = 135% nghĩa là tử vong thực tế vượt mức mong đợi 35% (có ý nghĩa thống kê vì KTC 95% không chứa 100%)."
  },
  {
    "id": "b2-93",
    "lesson": 2,
    "source": "slide",
    "type": "case",
    "question": "Một sinh viên tính tỷ lệ mắc ung thư nội mạc tử cung trong cộng đồng bằng cách lấy số ca ung thư mới chia cho tổng số phụ nữ trưởng thành, trong đó có 15% phụ nữ đã cắt tử cung toàn phần trước đó. Sinh viên này mắc lỗi tính số đo nào?",
    "options": [
      "Mẫu số bao gồm cả những người không còn nguy cơ mắc bệnh (đã cắt tử cung)",
      "Tử số dùng ca hiện mắc thay vì ca mới mắc",
      "Quên nhân với tỷ lệ người cao tuổi trong quần thể",
      "Nhầm lẫn giữa tỷ lệ hiện mắc điểm và hiện mắc kỳ"
    ],
    "answer": 0,
    "explanation": "Nguyên tắc mẫu số: chỉ đưa những cá thể thực sự có nguy cơ phát triển bệnh (có tử cung) vào mẫu số quần thể nguy cơ."
  },
  {
    "id": "b2-94",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Mối quan hệ về giá trị giữa Tỷ suất tử vong sơ sinh (< 28 ngày tuổi) và Tỷ suất tử vong trẻ dưới 1 tuổi (IMR) là gì?",
    "options": [
      "Tỷ suất tử vong sơ sinh luôn lớn hơn IMR",
      "Tử vong sơ sinh chia cho số phụ nữ mang thai, còn IMR chia cho dân số chung",
      "Hai chỉ số hoàn toàn tách rời nhau không giao nhau",
      "Số tử vong sơ sinh là một phần (thường chiếm đa số) nằm trong tử số của IMR, và cả hai đều chia cho tổng số trẻ đẻ sống"
    ],
    "answer": 3,
    "explanation": "IMR (< 1 tuổi) = Tử vong sơ sinh (0–27 ngày) + Tử vong sau sơ sinh (28–364 ngày), cùng chia cho tổng số trẻ đẻ sống."
  },
  {
    "id": "b2-95",
    "lesson": 2,
    "source": "exam",
    "type": "recall",
    "question": "Một bài báo ghi: \"Tỷ lệ tấn công (Attack Rate) của vụ ngộ độc thức ăn tại tiệc cưới là 42%\". Về bản chất dịch tễ học, Tỷ lệ tấn công thuộc loại số đo nào?",
    "options": [
      "Một trường hợp đặc biệt của Tỷ lệ mới mắc tích lũy (CI) áp dụng trong thời gian ngắn của vụ dịch",
      "Một tỷ số tương ứng với PMR",
      "Một dạng tỷ suất mật độ theo năm-người",
      "Tỷ lệ hiện mắc điểm của bệnh mạn tính"
    ],
    "answer": 0,
    "explanation": "Attack Rate = (Số người mắc bệnh / Tổng số người phơi nhiễm có nguy cơ) × 100% trong giai đoạn dịch ngắn — chính là tỷ lệ mới mắc tích lũy trong vụ dịch."
  },
  {
    "id": "b2-96",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một phường có 12.000 dân. Ngày 01/07/2026 ghi nhận có 660 người đang mắc bệnh tăng huyết áp. Tỷ lệ hiện mắc điểm (Point Prevalence) ngày 01/07/2026 là bao nhiêu?",
    "options": [
      "0,6 %",
      "18,2 %",
      "6,6 %",
      "5,5 %"
    ],
    "answer": 3,
    "explanation": "P = 660 / 12.000 = 0,055 = 5,5%."
  },
  {
    "id": "b2-97",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Đầu năm 2025 có 400 người mắc đái tháo đường trong xã 8.000 dân. Trong năm 2025 phát hiện thêm 120 ca mới mắc (giả sử không có người chết hay chuyển đi/đến). Tỷ lệ hiện mắc thời kỳ (Period Prevalence) năm 2025 là bao nhiêu?",
    "options": [
      "1,5 %",
      "5 %",
      "6,8 %",
      "6,5 %"
    ],
    "answer": 3,
    "explanation": "Hiện mắc thời kỳ gồm ca có sẵn đầu kỳ (400) + ca mới phát sinh trong kỳ (120) = 520. P_period = 520 / 8.000 = 6,5%."
  },
  {
    "id": "b2-98",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Theo bài trên (đầu năm có 400 người đã mắc trong 8.000 dân; trong năm có 120 ca mới mắc). Tỷ lệ mới mắc tích lũy (CI) năm 2025 trên quần thể có nguy cơ là bao nhiêu?",
    "options": [
      "1,43 %",
      "1,58 %",
      "1,5 %",
      "6,5 %"
    ],
    "answer": 1,
    "explanation": "Quần thể CÓ NGUY CƠ lúc đầu năm = 8.000 − 400 = 7.600 (loại trừ 400 người đã mắc). CI = 120 / 7.600 = 1,58%."
  },
  {
    "id": "b2-99",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Theo dõi một quần thể công nhân tổng cộng được 4.500 năm-người, ghi nhận 27 ca mắc mới bệnh đau thắt ngực. Tỷ suất mật độ mới mắc (ID) là bao nhiêu?",
    "options": [
      "0,6 ca / 1.000 năm-người",
      "16,7 ca / 1.000 năm-người",
      "6 ca / 1.000 năm-người",
      "2,7 ca / 1.000 năm-người"
    ],
    "answer": 2,
    "explanation": "ID = (27 / 4.500) × 1.000 = 6,0 ca / 1.000 năm-người."
  },
  {
    "id": "b2-100",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu theo dõi 4 người từ đầu đến khi mắc bệnh hoặc hết 5 năm: người A mắc sau 2 năm, người B mắc sau 3 năm, người C bỏ theo dõi sau 3 năm (chưa mắc), người D hết 5 năm vẫn khỏe. Tính mật độ mới mắc (ID) trên 100 năm-người?",
    "options": [
      "15,4 ca / 100 năm-người",
      "12,5 ca / 100 năm-người",
      "10 ca / 100 năm-người",
      "50 ca / 100 năm-người"
    ],
    "answer": 0,
    "explanation": "Số ca mới mắc = 2 (A và B). Tổng thời gian nguy cơ = 2 + 3 + 3 + 5 = 13 năm-người. ID = (2 / 13) × 100 = 15,4 ca / 100 năm-người."
  },
  {
    "id": "b2-101",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Trong điều kiện quần thể ổn định, một bệnh có tỷ suất mới mắc hàng năm I = 4/1.000 dân/năm và thời gian mắc trung bình d = 8 năm. Tỷ lệ hiện mắc điểm ước lượng theo công thức P ≈ I × d là bao nhiêu?",
    "options": [
      "3,2 %",
      "32 %",
      "0,3 %",
      "0,5 %"
    ],
    "answer": 0,
    "explanation": "P ≈ I × d = 0,004 × 8 = 0,032 = 3,2%."
  },
  {
    "id": "b2-102",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Biết tỷ lệ hiện mắc điểm của bệnh X ổn định là P = 4,5% và tỷ suất mới mắc I = 9/1.000/năm. Thời gian mắc bệnh trung bình d xấp xỉ bao nhiêu năm?",
    "options": [
      "0,5 năm",
      "2 năm",
      "5 năm",
      "40,5 năm"
    ],
    "answer": 2,
    "explanation": "Từ P ≈ I × d suy ra d ≈ P / I = 0,045 / 0,009 = 5,0 năm."
  },
  {
    "id": "b2-103",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Tỷ lệ hiện mắc điểm bệnh Y là 2,4% và thời gian mắc trung bình đến khi khỏi là 6 tháng (0,5 năm). Ước lượng tỷ suất mới mắc hàng năm (I) bằng công thức đơn giản P ≈ I × d?",
    "options": [
      "4 ca / 1.000 dân/năm",
      "4,8 ca / 1.000 dân/năm",
      "48 ca / 1.000 dân/năm",
      "12 ca / 1.000 dân/năm"
    ],
    "answer": 2,
    "explanation": "6 tháng = 0,5 năm. I ≈ P / d = 0,024 / 0,5 = 0,048/năm = 48,0 ca / 1.000 dân/năm."
  },
  {
    "id": "b2-104",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Huyện M có dân số giữa năm là 160.000 người. Trong năm 2025 có tổng cộng 1.040 ca tử vong do mọi nguyên nhân. Tỷ suất tử vong thô (CDR) của huyện M là bao nhiêu?",
    "options": [
      "10,4 ‰",
      "15,4 ‰",
      "0,7 ‰",
      "6,5 ‰"
    ],
    "answer": 3,
    "explanation": "CDR = (1.040 / 160.000) × 1.000 = 6,5‰ (6,5 ca trên 1.000 dân)."
  },
  {
    "id": "b2-105",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Tỉnh N năm 2025 có 20.000 trẻ đẻ sống, trong đó có 240 trẻ tử vong trước 1 tuổi (gồm 150 trẻ tử vong trước 28 ngày tuổi). Tính tỷ suất tử vong trẻ dưới 1 tuổi (IMR)?",
    "options": [
      "7,5 ‰ trẻ đẻ sống",
      "12 ‰ trẻ đẻ sống",
      "19,5 ‰ trẻ đẻ sống",
      "4,5 ‰ trẻ đẻ sống"
    ],
    "answer": 1,
    "explanation": "IMR tính toàn bộ trẻ < 1 tuổi chết (đã gồm cả sơ sinh 150 và sau sơ sinh 90): 240 / 20.000 × 1.000 = 12,0‰ trẻ đẻ sống."
  },
  {
    "id": "b2-106",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Từ số liệu tỉnh N (20.000 trẻ đẻ sống, 240 trẻ chết < 1 tuổi, trong đó 150 trẻ chết < 28 ngày). Tính tỷ suất tử vong hậu sơ sinh (Post-neonatal Mortality Rate: từ 28 ngày đến < 1 tuổi)?",
    "options": [
      "7,5 ‰ trẻ đẻ sống",
      "12 ‰ trẻ đẻ sống",
      "4,5 ‰ trẻ đẻ sống",
      "1,2 ‰ trẻ đẻ sống"
    ],
    "answer": 2,
    "explanation": "Số trẻ chết hậu sơ sinh = 240 − 150 = 90. Tỷ suất = 90 / 20.000 × 1.000 = 4,5‰ trẻ đẻ sống."
  },
  {
    "id": "b2-107",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một tỉnh trong năm ghi nhận 40.000 trẻ đẻ sống và 18 trường hợp tử vong mẹ liên quan đến thai sản. Tỷ suất tử vong mẹ (MMR) của tỉnh là bao nhiêu?",
    "options": [
      "0,5 trên 100.000 trẻ đẻ sống",
      "4,5 trên 100.000 trẻ đẻ sống",
      "18 trên 100.000 trẻ đẻ sống",
      "45 trên 100.000 trẻ đẻ sống"
    ],
    "answer": 3,
    "explanation": "MMR = (18 / 40.000) × 100.000 = 45,0 ca trên 100.000 trẻ đẻ sống."
  },
  {
    "id": "b2-108",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Trong một đợt dịch sởi có biến chứng viêm phổi nặng tại bệnh viện dã chiến, trong 320 bệnh nhân mắc sởi nhập viện có 16 bệnh nhân tử vong do bệnh sởi. Tính tỷ lệ chết/mắc (CFR)?",
    "options": [
      "5 %",
      "20 %",
      "3,2 %",
      "0,5 %"
    ],
    "answer": 0,
    "explanation": "CFR = (16 / 320) × 100% = 5,0%."
  },
  {
    "id": "b2-109",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Thành phố K năm 2025 ghi nhận tổng cộng 2.500 ca tử vong do mọi nguyên nhân, trong đó có 650 ca tử vong do bệnh tim mạch. Tính Tỷ lệ tử vong tương ứng (PMR) do bệnh tim mạch?",
    "options": [
      "26 %",
      "3,8 %",
      "38,5 %",
      "13 %"
    ],
    "answer": 0,
    "explanation": "PMR = (650 / 2.500) × 100% = 26,0% tổng số tử vong."
  },
  {
    "id": "b2-110",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Cũng tại Thành phố K (dân số giữa năm 500.000 người, tổng tử vong 2.500 ca, tử vong tim mạch 650 ca). Tỷ suất tử vong đặc hiệu theo nguyên nhân (CSMR) do bệnh tim mạch là bao nhiêu?",
    "options": [
      "26 trên 100.000 dân",
      "500 trên 100.000 dân",
      "130 trên 100.000 dân",
      "13 trên 100.000 dân"
    ],
    "answer": 2,
    "explanation": "CSMR chia cho dân số giữa năm: (650 / 500.000) × 100.000 = 130,0 ca / 100.000 dân."
  },
  {
    "id": "b2-111",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Dựa vào bảng trên, tính Tỷ suất tử vong chuẩn hóa trực tiếp theo tuổi (per 1.000) của vùng A trên quần thể chuẩn (100.000 người)?",
    "options": [
      "22 ‰",
      "14 ‰",
      "5,6 ‰",
      "11 ‰"
    ],
    "answer": 3,
    "explanation": "Số chết mong đợi trên dân số chuẩn = (50.000 × 2‰) + (50.000 × 20‰) = 100 + 1.000 = 1.100 ca trên 100.000 dân chuẩn = 11,0‰ (trong khi CDR thô vùng A chỉ là (160 + 400)/100.000 = 5,6‰).",
    "table": {
      "caption": "Số liệu dân số và tử vong theo nhóm tuổi tại vùng A",
      "headers": [
        "Nhóm tuổi",
        "Dân số vùng A",
        "Tỷ suất chết vùng A (‰)",
        "Dân số chuẩn (người)"
      ],
      "rows": [
        [
          "Trẻ (< 50 tuổi)",
          "80.000",
          "2,0",
          "50.000"
        ],
        [
          "Già (≥ 50 tuổi)",
          "20.000",
          "20,0",
          "50.000"
        ]
      ]
    }
  },
  {
    "id": "b2-112",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Trong một nghiên cứu chuẩn hóa gián tiếp trên công nhân hóa chất, số ca tử vong do ung thư quan sát thực tế (O) là 66 ca, trong khi số ca mong đợi (E) tính theo tỷ suất dân số chuẩn là 44 ca. Tính SMR (%)?",
    "options": [
      "150 %",
      "66,7 %",
      "22 %",
      "120 %"
    ],
    "answer": 0,
    "explanation": "SMR = (O / E) × 100% = (66 / 44) × 100% = 150,0% (nguy cơ tử vong cao gấp 1,5 lần dân số chuẩn)."
  },
  {
    "id": "b2-113",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Tổng số ca tử vong MONG ĐỢI (E) nếu nhóm đối tượng trên có tỷ suất tử vong như dân số chuẩn là bao nhiêu ca?",
    "options": [
      "55 ca",
      "25 ca",
      "40 ca",
      "35 ca"
    ],
    "answer": 2,
    "explanation": "E = (2.000 × 5/1.000) + (1.000 × 30/1.000) = 10 + 30 = 40 ca mong đợi.",
    "table": {
      "caption": "Chuẩn hóa gián tiếp cho một nhóm bệnh nhân theo dõi 2 tầng tuổi",
      "headers": [
        "Nhóm tuổi",
        "Năm-người theo dõi",
        "Tỷ suất tử vong dân số chuẩn"
      ],
      "rows": [
        [
          "Dưới 60 tuổi",
          "2.000 năm-người",
          "5 ca / 1.000 năm-người"
        ],
        [
          "Từ 60 tuổi trở lên",
          "1.000 năm-người",
          "30 ca / 1.000 năm-người"
        ]
      ]
    }
  },
  {
    "id": "b2-114",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một huyện có 150.000 dân, cơ cấu nam:nữ là 1:1. Số ca mới mắc ung thư tuyến tiền liệt trong năm là 45 ca. Tính tỷ lệ mới mắc trên 100.000 nam giới (đơn vị: /100.000 nam)?",
    "options": [
      "30 ca / 100.000 nam",
      "75 ca / 100.000 nam",
      "60 ca / 100.000 nam",
      "45 ca / 100.000 nam"
    ],
    "answer": 2,
    "explanation": "Chỉ nam giới có nguy cơ mắc ung thư tuyến tiền liệt (75.000 nam). Tỷ suất đúng = (45 / 75.000) × 100.000 = 60,0 ca / 100.000 nam (không chia cho 150.000 dân)."
  },
  {
    "id": "b2-115",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một bữa tiệc công ty có 120 người tham dự, trong đó có 80 người ăn món gỏi tôm và 40 người không ăn. Sau bữa tiệc ghi nhận 32 người ăn gỏi tôm và 2 người không ăn gỏi tôm bị tiêu chảy cấp. Tính Tỷ lệ tấn công ở nhóm ăn gỏi tôm?",
    "options": [
      "40 %",
      "26,7 %",
      "5 %",
      "28,3 %"
    ],
    "answer": 0,
    "explanation": "Attack Rate ở nhóm ăn gỏi = (32 / 80) × 100% = 40,0%."
  },
  {
    "id": "b2-116",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Tiếp tục dữ liệu bữa tiệc (120 người, tổng số ca tiêu chảy cấp: 32 + 2 = 34 ca). Tỷ lệ tấn công chung toàn bữa tiệc là bao nhiêu?",
    "options": [
      "5 %",
      "40 %",
      "28,3 %",
      "26,7 %"
    ],
    "answer": 2,
    "explanation": "Tỷ lệ tấn công chung = (34 / 120) × 100% = 28,3%."
  },
  {
    "id": "b2-117",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Trong một gia đình có 5 người: bố đi làm về bị sởi (ca chỉ điểm). Trong 4 người nhà còn lại, người mẹ đã từng mắc sởi lúc nhỏ nên có miễn dịch, 3 đứa con đều chưa tiêm phòng và chưa từng mắc; sau đó có 2 đứa con bị lây sởi từ bố. Tính Tỷ lệ tấn công thứ phát (SAR) trên những người cảm thụ?",
    "options": [
      "50 %",
      "66,7 %",
      "60 %",
      "40 %"
    ],
    "answer": 1,
    "explanation": "Loại trừ ca chỉ điểm (bố) và người đã có miễn dịch (mẹ). Số người còn cảm thụ = 3; số mắc mới = 2 → SAR = 2/3 = 66,7%."
  },
  {
    "id": "b2-118",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Khảo sát 2.000 học sinh tiểu học: phát hiện 80 em bị sâu răng đang tồn tại và 20 em bị sâu răng mới trong học kỳ. Nếu bỏ qua mất mẫu, tổng gánh nặng (tỷ lệ hiện mắc thời kỳ học kỳ) là bao nhiêu?",
    "options": [
      "5,2 %",
      "5 %",
      "1 %",
      "4 %"
    ],
    "answer": 1,
    "explanation": "(80 hiện mắc đầu kỳ + 20 mới mắc trong kỳ) / 2.000 = 100 / 2.000 = 5,0%."
  },
  {
    "id": "b2-119",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Xã X năm nay có 1.200 phụ nữ trong độ tuổi sinh đẻ (15–49 tuổi) và sinh được 108 trẻ em trong năm. Tỷ suất sinh chung (General Fertility Rate – GFR) của xã X là bao nhiêu?",
    "options": [
      "12 ‰",
      "9 ‰",
      "90 ‰",
      "108 ‰"
    ],
    "answer": 2,
    "explanation": "GFR = (Số trẻ đẻ sống trong năm / Số phụ nữ tuổi 15–49 giữa năm) × 1.000 = (108 / 1.200) × 1.000 = 90,0‰."
  },
  {
    "id": "b2-120",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Cộng đồng dân cư có tỷ suất sinh thô (CBR) = 18‰ và tỷ suất tử vong thô (CDR) = 6‰ (giả sử di cư bằng 0). Tỷ suất tăng dân số tự nhiên hàng năm là bao nhiêu?",
    "options": [
      "3 ‰",
      "24 ‰",
      "15 ‰",
      "12 ‰"
    ],
    "answer": 3,
    "explanation": "Tăng dân số tự nhiên = CBR − CDR = 18‰ − 6‰ = 12,0‰ (tức 1,2%/năm)."
  },
  {
    "id": "b2-121",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một phòng khám tiếp nhận 250 bệnh nhân nam và 350 bệnh nhân nữ trong tuần. Tỷ lệ phần trăm bệnh nhân nam trong tổng số người đến khám là bao nhiêu? (chú ý phân biệt Proportion với Ratio 250/350 ≈ 0,71)",
    "options": [
      "71,4 %",
      "40 %",
      "58,3 %",
      "41,7 %"
    ],
    "answer": 3,
    "explanation": "Tỷ lệ nam = 250 / (250 + 350) = 250 / 600 = 41,7% (còn 250/350 = 0,71 là tỷ số nam/nữ)."
  },
  {
    "id": "b2-122",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một khoa sản ghi nhận 535 bé trai và 500 bé gái sinh ra trong năm. Tính Tỷ số giới tính khi sinh (bé trai trên 1 bé gái)?",
    "options": [
      "1,07 (tỷ số)",
      "1,35 (tỷ số)",
      "0,52 (tỷ số)",
      "0,93 (tỷ số)"
    ],
    "answer": 0,
    "explanation": "Tỷ số giới tính khi sinh = 535 / 500 = 1,07 (tức 107 bé trai trên 100 bé gái — đây là Ratio vì tử và mẫu không chồng lấn)."
  },
  {
    "id": "b2-123",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Một quần thể có 50.000 người lớn tuổi, tỷ suất tử vong đặc hiệu theo tuổi trong năm là 16 ca/1.000 người/năm. Dự báo có khoảng bao nhiêu ca tử vong trong nhóm tuổi này mỗi năm?",
    "options": [
      "160 ca",
      "80 ca",
      "800 ca",
      "1.600 ca"
    ],
    "answer": 2,
    "explanation": "Số ca tử vong dự kiến = 50.000 × (16 / 1.000) = 800 ca."
  },
  {
    "id": "b2-124",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Theo dõi một đoàn hệ 500 người khỏe mạnh lúc đầu: 300 người được theo dõi trọn 4 năm không mắc bệnh; 100 người mắc bệnh ở đúng mốc 2 năm; 100 người chuyển đi nơi khác ở đúng mốc 1 năm (chưa mắc). Tính mật độ mới mắc (ID) trên 1.000 năm-người?",
    "options": [
      "200 ca / 1.000 năm-người",
      "50 ca / 1.000 năm-người",
      "80 ca / 1.000 năm-người",
      "66,7 ca / 1.000 năm-người"
    ],
    "answer": 3,
    "explanation": "Tổng thời gian-người = (300×4) + (100×2) + (100×1) = 1.200 + 200 + 100 = 1.500 năm-người. Số ca mới = 100 → ID = (100 / 1.500) × 1.000 = 66,7 ca / 1.000 năm-người."
  },
  {
    "id": "b2-125",
    "lesson": 2,
    "source": "exam",
    "type": "calc",
    "question": "Biết ID không đổi = 2 ca / 100 năm-người trong 10 năm theo dõi một nhóm cố định lúc đầu chưa mắc bệnh. Tính Xác suất tích lũy mắc bệnh gần đúng theo công thức liên hệ mũ CI = 1 − e^(−ID × t)? (cho e^(−0,2) ≈ 0,8187)",
    "options": [
      "20 %",
      "81,9 %",
      "2 %",
      "18,1 %"
    ],
    "answer": 3,
    "explanation": "ID × t = 0,02 × 10 = 0,20. Với giá trị > 0,1 cần dùng CI = 1 − e^(−ID × t) = 1 − 0,8187 = 18,1% (nhỏ hơn phép nhân tuyến tính 20% do người mắc bệnh bị loại dần khỏi quần thể nguy cơ)."
  }
];
