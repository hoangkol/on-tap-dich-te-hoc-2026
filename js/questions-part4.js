// Bài 7 & Bài 8 (250 câu) - Ôn tập Dịch tễ học 2026 (250 câu)
export const QUESTIONS_PART_4 = [
  {
    "id": "b7-01",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Ba đặc tính bắt buộc tạo nên một Thử nghiệm lâm sàng ngẫu nhiên có đối chứng (RCT – tiêu chuẩn vàng, Trang 109) là gì?",
    "options": [
      "Đo bệnh & phơi nhiễm đồng thời, Dùng placebo, Không cần y đức",
      "Cỡ mẫu > 10.000 người, Không có nhóm chứng, Phân tích theo đề cương (PP)",
      "Có tác động (can thiệp), Có nhóm chứng (so sánh), Phân bổ ngẫu nhiên",
      "Hồi cứu hồ sơ, Làm mù ba, Ghép cặp 1:1"
    ],
    "answer": 2,
    "explanation": "Trang 109: Nghiên cứu can thiệp chuẩn RCT có 3 đặc tính: Có sự tác động, Có nhóm chứng (so sánh), và Phân bổ ngẫu nhiên."
  },
  {
    "id": "b7-02",
    "lesson": 7,
    "source": "slide",
    "type": "method",
    "question": "Phân biệt ba loại nghiên cứu can thiệp (Trang 97): Nghiên cứu đánh giá một loại vaccine mới trên nhóm NGƯỜI KHỎE MẠNH ngoài cộng đồng để dự phòng bệnh thuộc loại nào?",
    "options": [
      "Thử nghiệm thực địa (Field trial)",
      "Nghiên cứu thuần tập",
      "Can thiệp cộng đồng (Community intervention)",
      "Thử nghiệm lâm sàng (Clinical trial)"
    ],
    "answer": 0,
    "explanation": "Trang 97: Thử nghiệm lâm sàng làm trên BỆNH NHÂN (điều trị/dự phòng biến chứng); Thử nghiệm thực địa làm trên NGƯỜI KHỎE (dự phòng mắc bệnh mới, như thử vaccine); Can thiệp cộng đồng tác động cả cộng đồng (như fluor hóa nước)."
  },
  {
    "id": "b7-03",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Về Y đức trong nghiên cứu can thiệp (Trang 96): Nhóm so sánh chỉ được phép sử dụng giả dược (Placebo) trong điều kiện nào? Và vì sao thử nghiệm \"β-blocker Heart Attack Trial\" phải ngưng trước thời hạn sau 9 tháng (R_β : R_so sánh = 0,29; p = 0,005)?",
    "options": [
      "Dùng placebo bất cứ lúc nào để tiết kiệm chi phí; ngưng vì hết kinh phí",
      "Dùng placebo cho cả bệnh ung thư giai đoạn cuối dù đã có thuốc đặc hiệu",
      "Không bao giờ được phép ngưng nghiên cứu trước thời hạn dù thuốc mới gây hại",
      "Chỉ dùng placebo khi chưa có phác đồ chuẩn nào có hiệu lực và bệnh không quá nguy hiểm; phải ngưng nghiên cứu sớm khi kết quả giữa kỳ cho thấy biện pháp can thiệp \"quá tốt\" (làm giảm rõ rệt tử vong, phi đạo đức nếu tiếp tục giữ nhóm chứng) hoặc \"quá nguy hiểm\""
    ],
    "answer": 3,
    "explanation": "Trang 96: Placebo chỉ dùng khi chưa có phác đồ có hiệu lực & bệnh không quá nguy hiểm. Thử nghiệm phải dừng sớm khi kết quả quá tốt (β-blocker giảm 71% tử vong, p=0,005) hoặc quá nguy hiểm."
  },
  {
    "id": "b7-04",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Năm 1962, Wangensteen điều trị loét dạ dày tá tràng cho 31 bệnh nhân bằng dung dịch lạnh qua ống sonde (không nhóm chứng) thấy giảm đau 100%. Đến năm 1969, Ruffin JM làm thử nghiệm phân bổ ngẫu nhiên 69 ca làm lạnh dạ dày vs 68 ca giả dược thì tỷ lệ giảm đau như nhau ở 2 nhóm. Bài học kinh điển rút ra là gì? (Trang 95 & 105)",
    "options": [
      "Cỡ mẫu 31 người là quá lớn nên bị nhiễu",
      "Dung dịch lạnh là tiêu chuẩn vàng điều trị loét dạ dày",
      "Nghiên cứu không có nhóm chứng chính xác hơn RCT",
      "Không có nhóm chứng (và làm mù) rất dễ diễn dịch sai kết quả do hiệu ứng giả dược (placebo effect) và hiệu ứng Hawthorne"
    ],
    "answer": 3,
    "explanation": "Trang 105: Không có nhóm chứng dẫn đến diễn dịch sai kết quả vì hiệu ứng giả dược (placebo effect) và hiệu ứng Hawthorne."
  },
  {
    "id": "b7-05",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Trong nghiên cứu can thiệp, phân biệt Làm mù đơn – Làm mù đôi – Làm mù ba theo bảng trang 106:",
    "options": [
      "Mù đơn: Bệnh nhân không biết; Mù đôi: Bệnh nhân + Bác sĩ điều trị không biết; Mù ba: Bệnh nhân + Bác sĩ điều trị + Người xử lý số liệu đều không biết",
      "Mù đơn: Bác sĩ không biết; Mù đôi: Bệnh nhân không biết; Mù ba: Giám đốc bệnh viện không biết",
      "Mù đôi: Bệnh nhân + Người xử lý số liệu không biết, còn Bác sĩ biết",
      "Mù ba là không phân bổ ngẫu nhiên"
    ],
    "answer": 0,
    "explanation": "Bảng trang 106: Mù đơn (Bệnh nhân); Mù đôi (Bệnh nhân + BS điều trị); Mù ba (Bệnh nhân + BS điều trị + Người xử lý số liệu)."
  },
  {
    "id": "b7-06",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Vai trò quan trọng nhất của \"Phân bổ ngẫu nhiên\" (Randomization) trong thử nghiệm lâm sàng là gì? (Trang 103 & 128)",
    "options": [
      "Đảm bảo 100% bệnh nhân tuân thủ điều trị suốt thử nghiệm",
      "Thay thế hoàn toàn việc cần nhóm đối chứng",
      "Đảm bảo mọi đối tượng có cơ hội như nhau, không tiên đoán được phác đồ tiếp theo, loại bỏ sai lệch lựa chọn và phân bố đều CẢ những yếu tố nhiễu tiềm ẩn chưa biết giữa các nhóm",
      "Loại bỏ hoàn toàn sai số cơ hội khi cỡ mẫu rất nhỏ (n = 10)"
    ],
    "answer": 2,
    "explanation": "Trang 103 & 128: Phân bổ ngẫu nhiên là cách tốt nhất kiểm soát nhiễu (kể cả nhiễu không nhận ra/không đo lường được) và loại bỏ sai lệch lựa chọn."
  },
  {
    "id": "b7-07",
    "lesson": 7,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 100 - Cỡ mẫu NC can thiệp biến không liên tục): Dùng Ceftriaxon (hiệu lực p₂ = 90%) so với Ciprofloxacin (hiệu lực p₁ = 80%) trong điều trị thương hàn, với α = 0,05 và β = 0,10 (tra bảng F(α,β) = 10,5). Cỡ mẫu cần cho MỖI NHÓM là:",
    "options": [
      "n = 48 cho mỗi nhóm",
      "n = 187 cho mỗi nhóm",
      "n = 585 cho mỗi nhóm",
      "n = 263 cho mỗi nhóm"
    ],
    "answer": 3,
    "explanation": "n = [p₁(1−p₁) + p₂(1−p₂)] / (p₁ − p₂)² × F(α,β) = [0,8×0,2 + 0,9×0,1] / (0,9 − 0,8)² × 10,5 = (0,16 + 0,09) / 0,01 × 10,5 = 25 × 10,5 = 262,5 ≈ 263 bệnh nhân cho mỗi nhóm."
  },
  {
    "id": "b7-08",
    "lesson": 7,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 100 - Vấn đề thuốc A và B): Thuốc A có tỷ lệ khỏi 30% (0,30). Muốn phát hiện sự khác biệt nếu thuốc B đạt tỷ lệ khỏi ≥ 40% (0,40) với α = 0,05 và β = 0,05 (tra bảng F = 13,0), cỡ mẫu cần thiết của mỗi nhóm là bao nhiêu? Và nếu thuốc B chỉ đạt ≥ 35% thì cần bao nhiêu?",
    "options": [
      "Với p_B = 40%: n = 473/nhóm ; Với p_B = 35%: n = 1.840/nhóm",
      "Với p_B = 40%: n = 263/nhóm ; Với p_B = 35%: n = 585/nhóm",
      "Với p_B = 40%: n = 585/nhóm ; Với p_B = 35%: n = 2.275/nhóm",
      "Với p_B = 40%: n = 356/nhóm ; Với p_B = 35%: n = 1.383/nhóm"
    ],
    "answer": 2,
    "explanation": "Với p_B = 0,40: n = (0,3×0,7 + 0,4×0,6) / 0,10² × 13,0 = (0,21 + 0,24)/0,01 × 13 = 45 × 13 = 585. Với p_B = 0,35: n = (0,3×0,7 + 0,35×0,65) / 0,05² × 13,0 = (0,21 + 0,2275)/0,0025 × 13 = 175 × 13 = 2.275."
  },
  {
    "id": "b7-09",
    "lesson": 7,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 101 - Cỡ mẫu biến liên tục): Thuốc hạ áp mới A hạ huyết áp tâm thu mạnh hơn thuốc cũ B là 10 mmHg, độ lệch chuẩn SD = 15 mmHg, α = 0,05 và β = 0,10 (F(α,β) = 10,5). Cỡ mẫu cần cho MỖI NHÓM là:",
    "options": [
      "n = 263",
      "n = 24",
      "n = 48",
      "n = 96"
    ],
    "answer": 2,
    "explanation": "n = 2·SD² / (x̄₁ − x̄₂)² × F(α,β) = 2 × 15² / 10² × 10,5 = 450 / 100 × 10,5 = 4,5 × 10,5 = 47,25 ≈ 48 người cho mỗi nhóm."
  },
  {
    "id": "b7-10",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng (Trang 108 - ITT vs Per-Protocol): Thử nghiệm mù đôi đánh giá nước ép việt quất so với giả dược trong 6 tuần. Phân tích theo chủ định điều trị (ITT) cho thấy nhóm việt quất giảm 8% nhiễm trùng đường tiết niệu (UTIs). Biết mức độ tuân thủ uống thuốc chỉ khoảng 60% ở cả 2 nhóm. Nếu phân tích theo đề cương (Per-Protocol – chỉ tính người tuân thủ), kết quả nào sau đây đúng?",
    "options": [
      "Giảm NHIỀU HƠN 8% UTIs ở những người thực sự tuân thủ uống nước ép việt quất",
      "Giảm ÍT HƠN 8% UTIs ở những người uống nước ép việt quất",
      "Tăng nguy cơ UTIs lên 60%",
      "Vẫn giảm đúng 8% UTIs"
    ],
    "answer": 0,
    "explanation": "Trong phân tích ITT (bao gồm cả 40% người không tuân thủ/không uống đủ), hiệu quả bị pha loãng xuống còn 8%. Nếu chỉ phân tích riêng những người tuân thủ đúng phác đồ (Per-Protocol), tác dụng thực của nước ép việt quất sẽ lớn hơn (> 8%)."
  },
  {
    "id": "b7-11",
    "lesson": 7,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 109): Trong thử nghiệm lâm sàng pha 3 đánh giá Remdesivir điều trị COVID-19: Nhóm điều trị bằng Remdesivir có tỷ lệ tử vong 6,7%; Nhóm dùng giả dược có tỷ lệ tử vong 11,9%. Tính RR, ARR, RRR và NNT:",
    "options": [
      "RR = 0,563 ; ARR = 5,2% (0,052) ; RRR = 43,7% ; NNT ≈ 19,2 (cần điều trị 20 người)",
      "RR = 0,437 ; ARR = 6,7% ; RRR = 11,9% ; NNT = 15",
      "RR = 1,78 ; ARR = 5,2% ; RRR = 56,3% ; NNT = 12,5",
      "RR = 0,563 ; ARR = 43,7% ; RRR = 5,2% ; NNT = 8"
    ],
    "answer": 0,
    "explanation": "RR = R₁/R₀ = 6,7 / 11,9 = 0,563. ARR = R₀ − R₁ = 11,9% − 6,7% = 5,2% (0,052). RRR = 1 − RR = 1 − 0,563 = 43,7%. NNT = 1 / ARR = 1 / 0,052 = 19,23 → cần điều trị ~20 bệnh nhân bằng Remdesivir để giảm được 1 ca tử vong."
  },
  {
    "id": "b7-12",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Trong mô hình \"Bánh nguyên nhân của Rothman\" (Rothman’s Causal Pies – Trang 112–113), phát biểu nào ĐÚNG về Nguyên nhân cần, Nguyên nhân đủ và Nguyên nhân thành phần?",
    "options": [
      "Nguyên nhân đủ giống nhau hoàn toàn ở mọi bệnh nhân mắc cùng một bệnh",
      "Nguyên nhân cần là yếu tố luôn xuất hiện ở TẤT CẢ các ca bệnh (không có nó, bệnh không phát triển, VD trực khuẩn lao, virus dại); Nguyên nhân đủ là 1 hoặc phối hợp yếu tố mà hễ có đủ tập hợp đó thì bệnh CHẮC CHẮN xảy ra",
      "Bắt buộc phải tìm ra hết mọi nguyên nhân thành phần và cơ chế phân tử sâu xa mới được tiến hành phòng ngừa",
      "Nguyên nhân thành phần là yếu tố một mình nó chắc chắn gây ra bệnh"
    ],
    "answer": 1,
    "explanation": "Trang 112–113: Nguyên nhân cần phải có ở mọi ca bệnh (không có nó → không bệnh); Nguyên nhân đủ (gồm nhiều nguyên nhân thành phần) thì chắc chắn gây bệnh; chỉ cần loại bỏ một thành phần quan trọng của bánh nguyên nhân đã có thể phòng ngừa bệnh."
  },
  {
    "id": "b7-13",
    "lesson": 7,
    "source": "slide",
    "type": "method",
    "question": "Trình tự 4 bước chuẩn để đánh giá một mối liên quan thống kê có phải là quan hệ nhân–quả hay không (Trang 114 & 130) là:",
    "options": [
      "Tính giá trị p → Kết luận ngay là nguyên nhân nếu p < 0,05",
      "Tính AR% → Tính PAR% → Kết luận nhân quả",
      "Loại trừ Sai lệch (Bias) → Loại trừ Nhiễu (Confounder) → Loại trừ Cơ hội (Chance) → Phán xét căn nguyên bằng tiêu chí Bradford Hill",
      "Loại trừ Cơ hội → Chạy ngay tiêu chí Bradford Hill → Bỏ qua Sai lệch"
    ],
    "answer": 2,
    "explanation": "Lưu đồ trang 114 & 130: Có thể do Bias? (Không) → Có thể do Confounder? (Không) → Có thể do Chance? (Không) → Mới áp dụng Bradford Hill để phán xét căn nguyên!"
  },
  {
    "id": "b7-14",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "So sánh sự khác biệt cốt lõi giữa Sai số do cơ hội (Chance) và Sai lệch (Bias) (Trang 121–124):",
    "options": [
      "Tăng cỡ mẫu triệt tiêu được cả cơ hội lẫn sai lệch",
      "Sai số cơ hội nghiêm trọng hơn sai lệch vì không áp dụng được thống kê",
      "Sai lệch có thể kiểm soát bằng cách tính giá trị p và khoảng tin cậy",
      "Tăng cỡ mẫu giúp giảm sai số cơ hội, nhưng KHÔNG giảm được sai lệch hệ thống (Bias); Cơ hội làm kết quả kém tin cậy (thiếu precision), còn Sai lệch làm kết quả không đúng (thiếu accuracy)"
    ],
    "answer": 3,
    "explanation": "Trang 121 & 124: Sai số cơ hội là sai số ngẫu nhiên (giảm khi tăng cỡ mẫu, đánh giá bằng KTC 95% và p). Sai lệch là sai số hệ thống, tăng cỡ mẫu không giảm được Bias và làm lệch giá trị thật."
  },
  {
    "id": "b7-15",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Đọc biểu đồ Khoảng tin cậy 95% trên thang lợi ích/tác hại lâm sàng (vùng lợi ích đáng kể RR < 0,9; vùng tác hại đáng kể RR > 1,1 – Trang 117–119): Trong thử nghiệm thuốc mới Glitazone (A) so với Metformin (B) trên kết cục suy tim, 95% CI là [1,1 ; 1,2]; còn trong thử nghiệm Gemcitabine + Cisplatin (A) so với Gemcitabine (B) trên tử vong 5 năm, 95% CI là [0,9 ; 1,3]. Diễn giải nào đúng?",
    "options": [
      "Glitazone tăng nguy cơ suy tim có ý nghĩa thống kê và đáng kể lâm sàng (ít nhất 10%); Gemcitabine+Cisplatin tuy không có ý nghĩa thống kê (chứa 1) nhưng KTC quá rộng vươn tới vùng tăng tử vong 30% nên chưa thể khuyến nghị",
      "Cả hai thuốc đều an toàn vì không vượt quá 1,5",
      "Gemcitabine+Cisplatin tốt hơn rõ rệt vì cận dưới là 0,9",
      "Glitazone không có ý nghĩa thống kê vì khoảng tin cậy hẹp"
    ],
    "answer": 0,
    "explanation": "Trang 118–119: KTC [1,1 ; 1,2] nằm hoàn toàn > 1 và ≥ ngưỡng tác hại 1,1 (p < 0,05, ngừng/hạn chế Glitazone). KTC [0,9 ; 1,3] chứa 1 nên chưa ý nghĩa thống kê, nhưng bao phủ khả năng tăng nguy cơ tử vong 30% nên không khuyến nghị dùng."
  },
  {
    "id": "b7-16",
    "lesson": 7,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 120): Chọn ngẫu nhiên 200 ca đẻ tại thành thị có 20 trẻ đẻ non (10%) và 80 ca đẻ tại nông thôn có 13 trẻ đẻ non (16,3%). Kết quả RR và 95% CI của RR (nông thôn so với thành thị) tính được là:",
    "options": [
      "RR = 0,6 ; 95% CI = 0,3 – 1,2",
      "RR = 1,6 ; 95% CI = 0,8 – 3,1 → Chưa đủ bằng chứng kết luận đẻ non ở nông thôn cao hơn thành thị (vì 95% CI chứa 1)",
      "RR = 1,6 ; 95% CI = 1,1 – 2,3 → Có ý nghĩa thống kê p < 0,05",
      "RR = 2,5 ; 95% CI = 1,4 – 4,5"
    ],
    "answer": 1,
    "explanation": "Trang 120: RR = (13/80)/(20/200) = 0,1625 / 0,10 = 1,625 ≈ 1,6. Áp dụng 95% CI ln(RR) = ln(1,625) ± 1,96√[(1−0,1625)/13 + (1−0,10)/20] → 95% CI RR = 0,8 – 3,1 (chứa 1 → không có ý nghĩa thống kê)."
  },
  {
    "id": "b7-17",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Ba tiêu chuẩn bắt buộc để một biến C được xem là YẾU TỐ GÂY NHIỄU (Confounder – Trang 125) là gì?",
    "options": [
      "(1) Là yếu tố trung gian giữa E và D; (2) Không liên quan đến bệnh; (3) Biến mất khi tăng cỡ mẫu",
      "Bất kỳ biến số nào có mặt trong bảng câu hỏi đều là yếu tố gây nhiễu",
      "(1) Phải là yếu tố nguy cơ của bệnh D; (2) Có liên quan đến phơi nhiễm E nhưng không phụ thuộc E; (3) KHÔNG phải là yếu tố trung gian nằm trên con đường nhân quả giữa E và D",
      "(1) Chỉ xuất hiện ở nhóm chứng; (2) Không liên quan đến phơi nhiễm; (3) Làm sai lệch giảm về 0"
    ],
    "answer": 2,
    "explanation": "Trang 125 & 81: Yếu tố nhiễu C phải liên quan đến cả D (là YTNC của D) và E, nhưng KHÔNG nằm trên đường nhân quả E → C → D (tức không phải biến trung gian)."
  },
  {
    "id": "b7-18",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Ví dụ bài giảng (Trang 126): Một nghiên cứu cho thấy nhóm máu O có liên quan ung thư vú (RR = 2,04). Xét xem \"Giới tính\" có phải là yếu tố gây nhiễu giữa nhóm máu O và ung thư vú không?",
    "options": [
      "Không, vì tuy Giới tính liên quan đến K vú, nhưng KHÔNG có sự khác biệt tỷ lệ nhóm máu O giữa nam và nữ (không liên quan phơi nhiễm)",
      "Không xác định được nếu không phân bổ ngẫu nhiên giới tính",
      "Có, vì nhóm máu O quyết định giới tính",
      "Có, vì ung thư vú chủ yếu gặp ở phụ nữ"
    ],
    "answer": 0,
    "explanation": "Trang 126: Giới nữ là YTNC của K vú (Có), nhưng tỷ lệ nhóm máu O ở nam và nữ không khác nhau (Không liên quan phơi nhiễm) → Giới KHÔNG phải yếu tố nhiễu!"
  },
  {
    "id": "b7-19",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Ví dụ bài giảng (Trang 126–127): Nghiên cứu bệnh chứng giả thuyết \"không sống cùng vợ là yếu tố nguy cơ mất trí nhớ ở nam giới\" cho OR_thô = 2,46 (p < 0,05). Khi phân tầng theo nhóm tuổi (60–69 và 70–79), trong cả hai tầng đều thu được OR = 1,0 và OR_MH ≈ 1,0. Giải thích đúng nhất là:",
    "table": {
      "caption": "Mất trí nhớ và tình trạng sống cùng vợ phân tầng theo tuổi (Trang 127)",
      "headers": [
        "Nhóm",
        "Tất cả (D+ / D−)",
        "Tuổi 60–69 (D+ / D−)",
        "Tuổi 70–79 (D+ / D−)"
      ],
      "rows": [
        [
          "E+ (Không sống cùng vợ)",
          "145 / 90",
          "25 / 50",
          "120 / 40"
        ],
        [
          "E− (Sống cùng vợ)",
          "105 / 60 (160)",
          "75 / 150",
          "30 / 10"
        ]
      ]
    },
    "options": [
      "Do sai lệch hồi tưởng của người vợ",
      "Tuổi cao là yếu tố gây nhiễu hoàn toàn (OR từ 2,46 giảm về 1,0 sau hiệu chỉnh): người càng lớn tuổi càng dễ góa vợ (liên quan E+) và càng dễ mất trí nhớ (OR tuổi 70–79 vs 60–69 = 6,0)",
      "Tuổi là yếu tố bảo vệ mất trí nhớ",
      "Không sống cùng vợ thực sự gây mất trí nhớ gấp 2,46 lần"
    ],
    "answer": 1,
    "explanation": "Trang 127: Khi kiểm soát yếu tố nhiễu Tuổi bằng phân tầng, ở cả tầng 60–69 (OR = 1,0) lẫn 70–79 (OR = 1,0), việc không sống cùng vợ hoàn toàn KHÔNG làm tăng nguy cơ mất trí nhớ (OR_MH ≈ 1,0)."
  },
  {
    "id": "b7-20",
    "lesson": 7,
    "source": "slide",
    "type": "calc",
    "question": "Trong thiết kế ghép cặp (Matched case-control – Trang 129), bảng 2×2 ghép cặp giữa Nhóm bệnh và Nhóm chứng ghi nhận: a = 2 cặp (cả bệnh và chứng đều E+), b = 5 cặp (Bệnh E+, Chứng E−), c = 1 cặp (Bệnh E−, Chứng E+), d = 2 cặp (cả hai đều E−). Tính OR ghép cặp:",
    "options": [
      "OR = b / c = 5 / 1 = 5,0",
      "OR = (2×2)/(5×1) = 0,8",
      "OR = c / b = 1 / 5 = 0,2",
      "OR = (2+5)/(1+2) = 2,33"
    ],
    "answer": 0,
    "explanation": "Trang 129: Trong phân tích ghép cặp, chỉ dùng 2 ô cặp bất đồng (b và c), công thức OR = b / c = 5 / 1 = 5,0 (với b là số cặp Bệnh E+/Chứng E−, c là số cặp Bệnh E−/Chứng E+)."
  },
  {
    "id": "b7-21",
    "lesson": 7,
    "source": "slide",
    "type": "method",
    "question": "Khi muốn kiểm soát ĐỒNG THỜI nhiều biến gây nhiễu (ví dụ giới 2 mức, tuổi 5 mức, hút thuốc 3 mức, BMI 4 mức = 96 tầng làm phân tầng bị mẫu nhỏ), phương pháp phân tích số liệu nào được ưu tiên sử dụng và tương ứng loại biến kết cuộc nào? (Trang 130)",
    "options": [
      "Bắt buộc quay lại làm lại thiết kế ghép cặp cho cả 4 biến",
      "Dùng chuẩn hóa trực tiếp cho cả 96 tầng",
      "Phân tích đa biến: Biến kết cuộc nhị phân dùng Hồi quy logistic (Logistic regression); Biến kết cuộc liên tục dùng Hồi quy tuyến tính (Linear regression)",
      "Chỉ dùng phương pháp hạn chế chọn 1 nhóm duy nhất"
    ],
    "answer": 2,
    "explanation": "Trang 130: Phân tầng bất lợi khi kiểm soát nhiều biến nhiễu (cỡ mẫu mỗi tầng quá nhỏ). Phân tích đa biến khắc phục điểm này: biến kết cuộc nhị phân → Logistic regression; biến kết cuộc liên tục → Linear regression."
  },
  {
    "id": "b7-22",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Trong 9 tiêu chí Bradford Hill để đánh giá mối quan hệ nhân–quả (Trang 131–135), tiêu chí nào là \"ĐIỀU KIỆN TIÊN QUYẾT BẮT BUỘC DUY NHẤT\"?",
    "options": [
      "Mối liên hệ thời gian (Temporality – nguyên nhân phải xảy ra trước hậu quả)",
      "Độ mạnh của sự kết hợp (RR/OR > 2)",
      "Tính đặc hiệu (1 nguyên nhân chỉ gây 1 bệnh)",
      "Tính nhất quán qua nhiều nghiên cứu"
    ],
    "answer": 0,
    "explanation": "Trang 135 (Ghi nhớ mục 3): \"Trong 9 tiêu chí Bradford Hill, Tính thời gian (Temporality) là điều kiện tiên quyết bắt buộc duy nhất. 8 tiêu chí còn lại là các dấu hiệu gợi ý hỗ trợ tư duy.\""
  },
  {
    "id": "b7-23",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Bảng số liệu tỷ lệ giảm thính lực tăng dần theo cả Mức ồn trung bình (từ < 80 dB tăng lên 115 dB) và Thời gian phơi nhiễm (5 năm → 10 năm → 40 năm: ở mức 100 dB là 12% → 29% → 41% – Trang 133) minh họa tiêu chí nào của Bradford Hill?",
    "options": [
      "Mối liên quan liều lượng – đáp ứng (Dose-response relationship)",
      "Tính tương tự",
      "Sự hợp lý về khía cạnh sinh học",
      "Tính đặc hiệu"
    ],
    "answer": 0,
    "explanation": "Trang 133: Nguy cơ giảm thính lực tăng tỷ lệ thuận theo cường độ (dB) và thời gian tiếp xúc (năm) → Tiêu chí số 4: Mối liên quan liều lượng – đáp ứng."
  },
  {
    "id": "b7-24",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Trong 9 tiêu chí Bradford Hill, tiêu chí \"Tính đặc hiệu\" (một nguyên nhân chỉ dẫn đến một kết cục bệnh duy nhất) có giá trị như thế nào đối với các bệnh không lây mạn tính? (Trang 134)",
    "options": [
      "Là tiêu chí bắt buộc phải thỏa mãn để chứng minh thuốc lá gây K phổi",
      "Có giá trị cao với bệnh truyền nhiễm đơn tác nhân, nhưng rất hạn chế đối với bệnh không lây mạn tính đa nguyên nhân (như thuốc lá gây cả K phổi, BMV, COPD...)",
      "Rất hữu ích cho bệnh không lây mạn tính",
      "Chỉ áp dụng trong định đề Koch"
    ],
    "answer": 1,
    "explanation": "Trang 134: Một yếu tố như hút thuốc lá gây nhiều bệnh, và một bệnh mạn tính có nhiều nguyên nhân → Tính đặc hiệu rất hạn chế với bệnh không lây mạn tính."
  },
  {
    "id": "b7-25",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Khi nghiên cứu thuốc lá và ung thư phổi, việc ghi nhận nhiều nghiên cứu thực hiện với các thiết kế khác nhau (bệnh chứng, thuần tập) ở các cộng đồng khác nhau (Anh, Mỹ, Nhật) đều ra kết quả tương đồng thuộc tiêu chí nào; còn việc biết HPV gây ung thư cổ tử cung nên gợi ý HPV có thể gây ung thư vòm họng/hậu môn thuộc tiêu chí nào?",
    "options": [
      "Mối liên hệ thời gian và Liều lượng – đáp ứng",
      "Tính hợp lý sinh học và Bằng chứng thực nghiệm",
      "Độ mạnh kết hợp và Tính đặc hiệu",
      "Tính nhất quán và Tính tương tự"
    ],
    "answer": 3,
    "explanation": "Trang 132 & 135: Lặp lại ở nhiều thiết kế/quần thể khác nhau là Tính nhất quán (Consistency); suy luận tương đồng từ mô hình nhân quả đã biết (HPV → UT CTC gợi ý UT vòm họng) là Tính tương tự (Analogy)."
  },
  {
    "id": "b7-26",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Cấu trúc câu hỏi nghiên cứu can thiệp chuẩn PICO (Trang 98) gồm bốn thành tố nào?",
    "options": [
      "Person – Place – Period – Prevention",
      "Power – Intention – Criteria – Observation",
      "Population/Patient – Intervention – Comparison/Control – Outcome",
      "Prevalence – Incidence – Confounder – Odds"
    ],
    "answer": 2,
    "explanation": "Trang 98: P (Population/Patient/Problem), I (Intervention), C (Comparison/Control), O (Outcome)."
  },
  {
    "id": "b7-27",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Khi ghép cặp để kiểm soát yếu tố gây nhiễu (ví dụ ghép cặp 1:1 theo tuổi và giới trong nghiên cứu bệnh chứng – Trang 129), nhược điểm của phương pháp này là gì?",
    "options": [
      "Tốn kém kinh phí và thời gian, khó đạt cỡ mẫu, và KHÔNG thể đánh giá được tác động của chính yếu tố đã đem ra ghép cặp (vì đã bị loại trừ)",
      "Luôn làm tăng sai số ngẫu nhiên lên gấp đôi",
      "Chỉ áp dụng được cho biến kết cuộc liên tục",
      "Không thể tính được OR bằng công thức b/c"
    ],
    "answer": 0,
    "explanation": "Trang 129: Khi đã ghép cặp theo tuổi/giới thì tỷ lệ tuổi/giới ở nhóm bệnh và chứng giống nhau hoàn toàn, nên không còn đánh giá được vai trò của tuổi/giới đối với bệnh nữa."
  },
  {
    "id": "b7-28",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Trong ví dụ minh họa ở cuối phần Can thiệp (Trang 108): Nhóm can thiệp có nguy cơ tử vong R₁ = 0,12 và Nhóm so sánh có R₀ = 0,20. Hãy tính RR, ARR, RRR (Efficacy) và NNT:",
    "options": [
      "RR = 1,67 ; ARR = 0,08 ; RRR = 0,60 ; NNT = 12,5",
      "RR = 0,40 ; ARR = 0,08 ; RRR = 0,60 ; NNT = 8",
      "RR = 0,60 ; ARR = 0,40 ; RRR = 0,08 ; NNT = 2,5",
      "RR = 0,60 ; ARR = 0,08 ; RRR = 0,40 (40%) ; NNT = 12,5"
    ],
    "answer": 3,
    "explanation": "Slide trang 108: RR = 0,12/0,20 = 0,60; ARR = 0,20 − 0,12 = 0,08; RRR = 1 − 0,60 = 0,40; NNT = 1 / 0,08 = 12,5."
  },
  {
    "id": "b7-29",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Bài tập trang 116 (Ước lượng khoảng): Khảo sát 400 trẻ sơ sinh ở Đắk Lắk thu được cân nặng trung bình x̄ = 3.121 g và độ lệch chuẩn SD = 435 g. Khoảng tin cậy 95% của cân nặng trung bình (95% CI = x̄ ± 1,96·SD/√n) là bao nhiêu?",
    "options": [
      "2.900 – 3.342 g",
      "2.686 – 3.556 g",
      "3.100 – 3.142 g",
      "3.078 – 3.164 g"
    ],
    "answer": 3,
    "explanation": "SE = 435 / √400 = 435 / 20 = 21,75 g. Sai số biên = 1,96 × 21,75 = 42,63 ≈ 43 g. 95% CI = 3.121 ± 43 = [3.078 ; 3.164] g (khớp chính xác slide trang 116)."
  },
  {
    "id": "b7-30",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu kiểm định giả thuyết, nếu nhà nghiên cứu mắc sai lầm loại I (α) và sai lầm loại II (β) thì ý nghĩa tương ứng của chúng là gì? (Trang 99)",
    "options": [
      "Sai lầm α: nói không khi có; Sai lầm β: nói có khi không",
      "Sai lầm α là lỗi nhập liệu; Sai lầm β là mất dấu theo dõi",
      "Sai lầm α: \"nói CÓ khác biệt khi thực tế KHÔNG có\" (ngưỡng thường ≤ 0,05); Sai lầm β: \"nói KHÔNG có khác biệt khi thực tế CÓ\" (ngưỡng thường ≤ 0,20; Power 1−β = nói có khi có)",
      "Power là xác suất chấp nhận H₀ sai"
    ],
    "answer": 2,
    "explanation": "Bảng trang 99: α = nói có khi thực tế không ≠ (dương tính giả); β = nói không khi thực tế có ≠ (âm tính giả); Power (1−β) = nói có khi thực tế có ≠."
  },
  {
    "id": "b7-31",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Kỹ thuật \"Block chuyển vị ngẫu nhiên\" (Random permuted block – Trang 102–103) với cỡ block = 4 có 6 hoán vị (AABB, ABAB, ABBA, BBAA, BABA, BAAB) mang lại lợi ích đặc biệt nào so với tung đồng xu đơn thuần?",
    "options": [
      "Cho phép bác sĩ biết trước bệnh nhân tiếp theo chắc chắn uống thuốc gì ở đầu block",
      "Loại bỏ hoàn toàn nhu cầu dùng giả dược",
      "Đảm bảo số lượng bệnh nhân phân bổ vào hai nhóm A và B luôn cân bằng ở từng chặng 4 người (và tổng cỡ mẫu cuối cùng bằng nhau) mà vẫn giữ tính ngẫu nhiên theo thứ tự bảng số",
      "Không cần kiểm tra sự đồng ý của bệnh nhân"
    ],
    "answer": 2,
    "explanation": "Trang 102–103: Random permuted block giúp cân bằng kích thước 2 nhóm liên tục trong suốt quá trình thu tuyển, đồng thời tránh lệch cỡ mẫu khi dừng thử nghiệm sớm."
  },
  {
    "id": "b7-32",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Nghiên cứu thử nghiệm lâm sàng so sánh điều trị viêm phổi nhẹ trẻ em bằng Amoxicillin 3 ngày và 5 ngày (Trang 106–107) cho kết quả: Khỏi bệnh ngày 5 là 89,5% (3 ngày) vs 89,9% (5 ngày), p > 0,05; Tái phát sau ngày 5 là 5,3% vs 4,4%, p > 0,05. Hai nhóm tương đồng về tuổi, cân nặng, triệu chứng ban đầu. Kết luận lâm sàng rút ra là:",
    "options": [
      "Nghiên cứu thất bại vì các đặc tính mẫu ban đầu giống nhau",
      "Không nên dùng Amoxicillin cho trẻ em",
      "Phác đồ 5 ngày hiệu quả vượt trội hẳn với p < 0,001",
      "Phác đồ Amoxicillin 3 ngày có hiệu quả tương đương phác đồ 5 ngày trong điều trị viêm phổi nhẹ trẻ em (chưa có sự khác biệt có ý nghĩa thống kê)"
    ],
    "answer": 3,
    "explanation": "Các đặc tính nền giống nhau (nhờ phân bổ ngẫu nhiên tốt) và kết quả p > 0,05 ở cả tỷ lệ khỏi lẫn tái phát cho thấy phác đồ 3 ngày tương đương 5 ngày."
  },
  {
    "id": "b7-33",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Trong nghiên cứu Aspirin Myocardial Infarction Study (Trang 105): Tỷ lệ biến cố tác dụng phụ viêm loét dạ dày ở nhóm dùng Aspirin (ASA) là 23,7% và ở nhóm Placebo là 14,9%. Số đo AR = 8,8% nói lên điều gì?",
    "options": [
      "Aspirin làm giảm 8,8% nguy cơ loét dạ dày",
      "Trong số những người dùng Aspirin, có thêm 8,8% (8,8 ca trên 100 người dùng) bị viêm loét dạ dày là thực sự quy kết cho tác dụng phụ của Aspirin so với nhóm giả dược",
      "Đây là số đo độ mạnh RR",
      "8,8% bệnh nhân không uống Aspirin bị loét dạ dày"
    ],
    "answer": 1,
    "explanation": "Trang 105: AR = 23,7% − 14,9% = 8,8% phản ánh nguy cơ tác dụng phụ (biến cố bất lợi) gia tăng quy kết cho thuốc Aspirin (giúp đo lường cả kết quả không mong đợi như trang 104 nêu)."
  },
  {
    "id": "b7-34",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Phân biệt hai hiệu ứng tâm lý–quan sát trong thu thập số liệu nghiên cứu can thiệp (Trang 104): \"Hiệu ứng Rosenthal\" và \"Hiệu ứng Hawthorne\" khác nhau ở đối tượng nào bị tác động?",
    "options": [
      "Làm mù đơn kiểm soát tốt hơn làm mù ba đối với hiệu ứng Rosenthal",
      "Hiệu ứng Rosenthal là kỳ vọng của NGƯỜI NGHIÊN CỨU ảnh hưởng lên kết quả/đánh giá (ví dụ chuột thông minh vs chuột đần độn); Hiệu ứng Hawthorne là ĐỐI TƯỢNG THAM GIA thay đổi hành vi/tâm lý chỉ vì biết mình đang được quan tâm theo dõi (liên quan placebo effect)",
      "Cả hai đều là lỗi sai của máy xét nghiệm",
      "Hiệu ứng Rosenthal xảy ra ở bệnh nhân; Hiệu ứng Hawthorne chỉ xảy ra trên chuột thí nghiệm"
    ],
    "answer": 1,
    "explanation": "Trang 104: Rosenthal (người đánh giá/nghiên cứu kỳ vọng thiên lệch); Hawthorne (người tham gia thay đổi đáp ứng khi được quan tâm theo dõi)."
  },
  {
    "id": "b7-35",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Trong sơ đồ phân tích \"Lưu ý: không tuân thủ\" (Trang 107): Ban đầu phân bổ ngẫu nhiên 100 người vào nhóm thuốc và 100 người vào nhóm chứng; sau đó có 10 người ở nhóm chứng tự ý bỏ/không tuân thủ. Phân tích theo ITT (Intention-To-Treat) và PP (Per-Protocol) sẽ dùng mẫu số hai nhóm lần lượt là:",
    "options": [
      "ITT: 110 và 90 ; PP: 100 và 100",
      "ITT: 100 và 90 ; PP: 100 và 100",
      "ITT: 100 và 100 ; PP: 100 và 90",
      "Cả hai đều dùng 90 và 90"
    ],
    "answer": 2,
    "explanation": "Trang 107: Đáp án A (100 – 100) là ITT (phân tích theo chủ định điều trị ban đầu); Đáp án B (100 – 90) là PP (chỉ tính những người tuân thủ đúng đề cương)."
  },
  {
    "id": "b7-36",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Đọc biểu đồ KTC 95% trang 117–119: Thử nghiệm vaccine HPV so với giả dược ngăn ngừa tiền ung thư cổ tử cung cho 95% CI là [0,75 ; 0,85] (vùng lợi ích lâm sàng < 0,9); còn thử nghiệm kháng sinh mới Cefazoline so với chuẩn Cefuroxime trong phẫu thuật sạch cho 95% CI là [0,98 ; 1,12] (vùng tác hại > 1,1). Diễn giải nào đúng?",
    "options": [
      "Cefazoline tốt hơn Cefuroxime vì cận dưới < 1",
      "Vaccine HPV có bằng chứng mạnh mẽ giảm 15%–25% nguy cơ (p < 0,05, khuyến nghị dùng); Cefazoline không có ý nghĩa thống kê (chứa 1) nhưng KTC vượt ngưỡng tác hại > 1,1 nên thận trọng, không nên thay thế phác đồ chuẩn",
      "Cả hai đều chưa có ý nghĩa thống kê nên không khuyến nghị dùng",
      "Vaccine HPV không có ý nghĩa lâm sàng vì cận trên = 0,85"
    ],
    "answer": 1,
    "explanation": "Trang 117 & 119: HPV [0,75; 0,85] nằm trọn trong vùng lợi ích đáng kể (< 0,9); Cefazoline [0,98; 1,12] vừa chứa 1 vừa vượt qua ngưỡng tác hại > 1,1 nên không loại trừ tăng nhẹ nhiễm trùng."
  },
  {
    "id": "b7-37",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Nghiên cứu so sánh thuốc generic Aspirin với thuốc biệt dược Aspirin (Trang 118) thu được 95% CI của RR là [0,90 ; 1,10] (nằm gọn trong khoảng tương đương giữa vùng lợi ích < 0,9 và tác hại > 1,1). Quyết định hợp lý nhất là gì?",
    "options": [
      "Không có sự khác biệt thống kê hay lâm sàng giữa thuốc biệt dược và generic; yếu tố chi phí là cơ sở quyết định lựa chọn (ưu tiên generic rẻ hơn)",
      "Cần nghiên cứu thêm 100.000 bệnh nhân nữa vì khoảng tin cậy quá rộng",
      "Biệt dược chắc chắn tốt hơn vì có giá thành cao",
      "Loại bỏ cả hai thuốc"
    ],
    "answer": 0,
    "explanation": "Trang 118: KTC hẹp nằm gọn quanh 1 [0,9; 1,1] chứng tỏ hai thuốc tương đương nhau → chi phí là yếu tố quyết định."
  },
  {
    "id": "b7-38",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Ví dụ nghịch lý tử vong do tiểu đường theo mức độ lệ thuộc insulin (Trang 124–125): Số liệu thô cho thấy nhóm KHÔNG lệ thuộc insulin chết 40% (218/544) cao hơn nhóm CÓ lệ thuộc insulin chết 29% (105/358). Nhưng khi phân tầng theo tuổi: nhóm ≤ 40 tuổi chết 0% (không) vs 1% (có); nhóm > 40 tuổi chết 41% (không) vs 46% (có). Hiện tượng này chứng minh điều gì?",
    "options": [
      "Không cần phân tầng theo tuổi khi đánh giá bệnh tiểu đường",
      "Do sai lệch mất dấu theo dõi",
      "Insulin thực sự làm giảm tỷ lệ tử vong ở mọi lứa tuổi",
      "Tuổi là yếu tố gây nhiễu làm ĐẢO CHIỀU kết quả thô: trong cả hai tầng tuổi, nhóm lệ thuộc insulin đều có tỷ lệ chết cao hơn (1% > 0% và 46% > 41%), nhưng vì người trẻ ≤ 40 tuổi chiếm đa số ở nhóm lệ thuộc insulin nên kéo tỷ lệ chết thô xuống"
    ],
    "answer": 3,
    "explanation": "Đây là nghịch lý Simpson kinh điển trên trang 124–125: Tuổi gây nhiễu hoàn toàn đảo ngược chiều kết hợp thô (từ có vẻ bảo vệ thành yếu tố nguy cơ ở từng tầng)."
  },
  {
    "id": "b7-39",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Trên hình bia bắn phân biệt Cơ hội (Precision – độ chụm) và Sai lệch (Accuracy – độ đúng) ở trang 123: Nếu các phát bắn chụm sát vào một điểm nhưng lệch hẳn ra khỏi tâm hồng tâm, trường hợp này tương ứng với tình huống nào?",
    "options": [
      "Chỉ có độ đúng (Accuracy only) – không bias nhưng sai số cơ hội cao",
      "Chỉ có độ chụm (Precision only) – ít sai số cơ hội (cỡ mẫu lớn) nhưng mắc SAI LỆCH hệ thống (Bias) cao",
      "Không có cả sai lệch lẫn cơ hội",
      "Đạt cả độ đúng lẫn độ chụm (Accuracy and Precision)"
    ],
    "answer": 1,
    "explanation": "Trang 123: Hình C (Precision only) các điểm tụ sát nhau (cơ hội thấp, tin cậy cao) nhưng lệch tâm (sai lệch hệ thống cao, kết quả không đúng)."
  },
  {
    "id": "b7-40",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Bốn điều kiện trong \"Định đề Koch\" dùng để xác định nguyên nhân bệnh truyền nhiễm (như bệnh than – Trang 131) bao gồm những yêu cầu nào?",
    "options": [
      "Chỉ cần có RR > 2 và tính tương tự là đủ",
      "Tác nhân có mặt ở mọi ca bệnh; biệt lập/nuôi cấy thuần khiết được khỏi người bệnh; gây lại bệnh đặc hiệu khi tiêm vào súc vật nhạy cảm; và phân lập lại được tác nhân từ súc vật đó",
      "Phải làm mù ba trên bệnh nhân",
      "Chỉ cần phát hiện kháng thể trong máu người khỏe"
    ],
    "answer": 1,
    "explanation": "Trang 131 liệt kê đủ 4 định đề Koch. (Định đề Koch phù hợp bệnh truyền nhiễm đơn tác nhân nhưng không áp dụng được cho bệnh không lây mạn tính đa nguyên nhân)."
  },
  {
    "id": "b7-41",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Tính cỡ mẫu cho nghiên cứu can thiệp biến nhị phân dùng bảng F(α,β) (Trang 99–100): Phác đồ cũ có tỷ lệ khỏi p₁ = 60%, phác đồ mới kỳ vọng p₂ = 80%, chọn α = 0,05 và β = 0,20 (tra bảng F(0,05; 0,20) = 7,9). Cỡ mẫu cần cho MỖI NHÓM là:",
    "options": [
      "n = 130 bệnh nhân mỗi nhóm",
      "n = 105 bệnh nhân mỗi nhóm",
      "n = 79 bệnh nhân mỗi nhóm",
      "n = 64 bệnh nhân mỗi nhóm"
    ],
    "answer": 2,
    "explanation": "n = [0,60×0,40 + 0,80×0,20] / (0,80 − 0,60)² × 7,9 = (0,24 + 0,16) / 0,04 × 7,9 = 10 × 7,9 = 79 bệnh nhân mỗi nhóm."
  },
  {
    "id": "b7-42",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Tính cỡ mẫu cho nghiên cứu can thiệp biến liên tục dùng bảng F(α,β) (Trang 101): Kỳ vọng thuốc mới giảm đường huyết trung bình nhiều hơn thuốc cũ là 6 mg/dL, độ lệch chuẩn SD = 12 mg/dL, α = 0,05 và β = 0,20 (F = 7,9). Cỡ mẫu tối thiểu cho mỗi nhóm là:",
    "options": [
      "n = 48 người mỗi nhóm",
      "n = 64 người mỗi nhóm",
      "n = 79 người mỗi nhóm",
      "n = 32 người mỗi nhóm"
    ],
    "answer": 1,
    "explanation": "n = 2·SD² / (x̄₁ − x̄₂)² × F = 2 × 12² / 6² × 7,9 = 288 / 36 × 7,9 = 8 × 7,9 = 63,2 ≈ 64 người mỗi nhóm."
  },
  {
    "id": "b7-43",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu bệnh chứng ghép cặp 1:1 đánh giá phơi nhiễm E trên 60 cặp (120 người): 20 cặp cả hai cùng E+; 18 cặp Bệnh E+ / Chứng E−; 6 cặp Bệnh E− / Chứng E+; 16 cặp cả hai cùng E−. Tính tỷ số số chênh ghép cặp OR:",
    "options": [
      "OR = 3,0",
      "OR = 2,40",
      "OR = 1,25",
      "OR = 0,33"
    ],
    "answer": 0,
    "explanation": "OR ghép cặp = b / c = 18 / 6 = 3,0."
  },
  {
    "id": "b7-44",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Một thử nghiệm lâm sàng ngẫu nhiên đánh giá thuốc X phòng ngừa đột quỵ tái phát trong 3 năm: nhóm dùng thuốc X có tỷ lệ tái phát R₁ = 8%; nhóm đối chứng có tỷ lệ tái phát R₀ = 12%. Tính RR, ARR, RRR và NNT:",
    "options": [
      "RR = 1,50 ; ARR = 4% ; RRR = 66,7% ; NNT = 25",
      "RR = 0,67 ; ARR = 33,3% ; RRR = 4% ; NNT = 3",
      "RR = 0,67 ; ARR = 4% ; RRR = 33,3% ; NNT = 25",
      "RR = 0,33 ; ARR = 8% ; RRR = 12% ; NNT = 12,5"
    ],
    "answer": 2,
    "explanation": "RR = 8%/12% = 0,667 ≈ 0,67; ARR = 12% − 8% = 4% (0,04); RRR = 1 − 0,667 = 33,3%; NNT = 1/0,04 = 25 bệnh nhân."
  },
  {
    "id": "b7-45",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Từ bảng trị số F(α,β) ở trang 100, nếu tiến hành thử nghiệm lâm sàng với yêu cầu khắt khe hơn: α = 0,01 và β = 0,05 (F = 17,8), cần cỡ mẫu mỗi nhóm là bao nhiêu khi p₁ = 0,50 và p₂ = 0,70?",
    "options": [
      "n = 121 người mỗi nhóm",
      "n = 205 người mỗi nhóm",
      "n = 91 người mỗi nhóm",
      "n = 150 người mỗi nhóm"
    ],
    "answer": 1,
    "explanation": "n = [0,50×0,50 + 0,70×0,30] / (0,70 − 0,50)² × 17,8 = (0,25 + 0,21) / 0,04 × 17,8 = 11,5 × 17,8 = 204,7 ≈ 205 người mỗi nhóm."
  },
  {
    "id": "b7-46",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Trong 5 biện pháp kiểm soát nhiễu (Trang 127–130), những biện pháp nào thực hiện ở giai đoạn THIẾT KẾ NGHIÊN CỨU và những biện pháp nào thực hiện ở giai đoạn PHÂN TÍCH SỐ LIỆU?",
    "options": [
      "Thiết kế: Phân bổ ngẫu nhiên, Hạn chế/giới hạn, Ghép cặp; Phân tích: Phân tầng (Mantel–Haenszel) và Phân tích đa biến (Hồi quy)",
      "Cả 5 biện pháp đều chỉ làm sau khi đã thu thập xong số liệu",
      "Thiết kế: Phân tầng và Hồi quy; Phân tích: Phân bổ ngẫu nhiên và Ghép cặp",
      "Phân bổ ngẫu nhiên áp dụng được trong cả nghiên cứu bệnh chứng"
    ],
    "answer": 0,
    "explanation": "Sơ đồ trang 127: Thiết kế nghiên cứu gồm Phân bổ ngẫu nhiên (chỉ dùng cho can thiệp), Hạn chế, Ghép cặp; Phân tích số liệu gồm Phân tầng và Phân tích đa biến."
  },
  {
    "id": "b7-47",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Phương pháp \"Hạn chế / giới hạn\" (Restriction – Trang 128) trong kiểm soát nhiễu ở nghiên cứu quan sát (ví dụ chỉ tuyển người không hút thuốc vào nghiên cứu để loại nhiễu hút thuốc lá) có hạn chế lớn nhất là gì?",
    "options": [
      "Tốn kém hơn phân bổ ngẫu nhiên vì phải dùng máy tính",
      "Không tính được tỷ suất mới mắc",
      "Khó chọn đủ cỡ mẫu, không loại hết nhiễu nếu giới hạn chưa đủ hẹp và chỉ cho phép đánh giá mối kết hợp E → D trong nhóm đối tượng hẹp đó (hạn chế ngoại suy)",
      "Làm tăng tỷ lệ sai lầm loại I"
    ],
    "answer": 2,
    "explanation": "Trang 128 nêu đủ 3 hạn chế của phương pháp hạn chế: khó đủ cỡ mẫu, chưa hết nhiễu nếu khoảng giới hạn rộng, và chỉ suy luận được ở nhóm hẹp đã chọn."
  },
  {
    "id": "b7-48",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Theo tiêu chí Bradford Hill (Trang 131–135): Khi các chương trình cai thuốc lá giúp giảm tỷ suất ung thư phổi rõ rệt trong những thập kỷ sau đó, bằng chứng này đáp ứng tiêu chí nào; còn việc biết cơ chế sinh học các chất sinh ung trong khói thuốc gây đột biến DNA tế bào phế quản đáp ứng tiêu chí nào?",
    "options": [
      "Bằng chứng thực nghiệm / can thiệp (tiêu chí 7) và Sự hợp lý về khía cạnh sinh học (tiêu chí 5)",
      "Chỉ là sai số cơ hội",
      "Tính đặc hiệu (tiêu chí 8) và Tính tương tự (tiêu chí 9)",
      "Độ mạnh kết hợp (tiêu chí 2) và Tính nhất quán (tiêu chí 3)"
    ],
    "answer": 0,
    "explanation": "Chủ động loại bỏ/giảm phơi nhiễm làm tỷ suất bệnh giảm theo sau là Bằng chứng thực nghiệm/can thiệp (số 7); phù hợp kiến thức cơ chế sinh học là Sự hợp lý sinh học (số 5)."
  },
  {
    "id": "b7-49",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Theo lưu ý ở trang 116–117, giá trị p trong kiểm định thống kê phụ thuộc vào hai yếu tố nào, và tại sao \"Khoảng tin cậy 95% (95% CI)\" cung cấp nhiều thông tin hữu ích hơn giá trị p đơn thuần?",
    "options": [
      "KTC 95% luôn bằng 1 trừ p",
      "Giá trị p > 0,05 chứng minh chắc chắn hai nhóm hoàn toàn bằng nhau",
      "Giá trị p chỉ phụ thuộc vào tuổi tác của đối tượng",
      "Giá trị p phụ thuộc vào mức độ liên quan và cỡ mẫu (cỡ mẫu cực lớn có thể biến liên quan rất nhỏ thành p < 0,05); KTC 95% cho biết đồng thời độ lớn ước lượng, độ chính xác/sai số cơ hội (bề rộng khoảng) và ý nghĩa thống kê/lâm sàng"
    ],
    "answer": 3,
    "explanation": "Trang 116–119: Giá trị p phụ thuộc độ mạnh liên quan và cỡ mẫu; KTC 95% vừa cho thấy có chứa giá trị vô hiệu 1 hay không vừa cho biết độ chụm (rộng/hẹp) và ngưỡng ý nghĩa lâm sàng."
  },
  {
    "id": "b7-50",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Trong nghiên cứu thử nghiệm lâm sàng ngẫu nhiên có đối chứng (RCT), ai là người cần phải đồng ý tham gia (Informed consent) và phân bổ ngẫu nhiên chỉ được thực hiện vào thời điểm nào? (Trang 101)",
    "options": [
      "Bệnh nhân không được phép biết mình đang tham gia nghiên cứu",
      "Phân bổ ngẫu nhiên trước khi hỏi ý kiến bệnh nhân rồi mới chọn bệnh nhân vào",
      "Chỉ cần ý kiến của người xử lý số liệu",
      "Việc phân bổ ngẫu nhiên chỉ được thực hiện SAU KHI đã kiểm tra sự phù hợp (tiêu chuẩn chọn/loại) và ĐÃ ĐƯỢC sự đồng ý tham gia của bệnh nhân"
    ],
    "answer": 3,
    "explanation": "Slide trang 101: \"Việc phân bổ ngẫu nhiên chỉ được thực hiện khi đã kiểm tra sự phù hợp và được sự đồng ý của bệnh nhân\"."
  },
  {
    "id": "b7-51",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Đặt câu hỏi nghiên cứu chuẩn PICO (Trang 98): \"Ở bệnh nhân đái tháo đường type 2 có bệnh thận mạn (P), thuốc ức chế SGLT2 (I) so với giả dược (C) có làm giảm tỷ lệ tiến triển đến lọc máu chu kỳ sau 3 năm (O) không?\". Thành phần \"C\" và \"O\" trong tình huống này là:",
    "options": [
      "C = 3 năm theo dõi ; O = Bệnh thận mạn",
      "C = Giả dược (nhóm chứng) ; O = Tỷ lệ tiến triển đến lọc máu chu kỳ sau 3 năm",
      "C = Lọc máu chu kỳ ; O = Giả dược",
      "C = Bệnh nhân đái tháo đường ; O = Thuốc SGLT2"
    ],
    "answer": 1,
    "explanation": "P = Population/Patient, I = Intervention, C = Comparison/Control, O = Outcome."
  },
  {
    "id": "b7-52",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Một thử nghiệm lâm sàng muốn đánh giá một loại thuốc giảm đau mới cho bệnh nhân đau khớp gối mạn tính đã có thuốc chuẩn paracetamol kiểm soát đau tốt. Về mặt Y đức (Trang 96), có được phép chia một nửa bệnh nhân đau nặng vào nhóm chỉ uống viên giả dược hoàn toàn không có hoạt chất giảm đau không?",
    "options": [
      "Không cần quan tâm y đức nếu cỡ mẫu dưới 100",
      "Được, vì mọi thử nghiệm lâm sàng đều bắt buộc dùng giả dược hoàn toàn",
      "Được, miễn là làm mù ba",
      "Không, vì đã có phác đồ chuẩn hiệu lực; phải so sánh thuốc mới với phác đồ chuẩn đang có (hoặc thêm vào trên nền phác đồ chuẩn), không được bỏ mặc người bệnh chịu đau bằng giả dược"
    ],
    "answer": 3,
    "explanation": "Trang 96: Nhóm so sánh dùng placebo chỉ chấp nhận được khi \"Chưa có phác đồ nào có hiệu lực\" và \"Bệnh không quá nguy hiểm\"."
  },
  {
    "id": "b7-53",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Nghiên cứu so sánh hiệu quả của hai chiến dịch truyền thông giảm ăn mặn trên quy mô toàn tỉnh: Tỉnh A phát sóng truyền hình, dán áp-phích và quy định giảm muối trong suất ăn trường học; Tỉnh B giữ truyền thông thường quy. Thiết kế can thiệp này thuộc loại nào trong 3 loại ở trang 97?",
    "options": [
      "Can thiệp cộng đồng (áp dụng các biện pháp dự phòng ở cấp độ cộng đồng mà khó tác động riêng lẻ từng cá nhân)",
      "Thử nghiệm lâm sàng trên bệnh nhân",
      "Báo cáo loạt ca bệnh",
      "Nghiên cứu bệnh chứng"
    ],
    "answer": 0,
    "explanation": "Trang 97 phân 3 loại can thiệp: Thử nghiệm lâm sàng (bệnh nhân), Thử nghiệm thực địa (người khỏe cá thể), Can thiệp cộng đồng (biện pháp khó áp dụng riêng cho cá nhân, tác động cấp cộng đồng)."
  },
  {
    "id": "b7-54",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Nếu một bác sĩ dùng cách \"bệnh nhân đến khám ngày chẵn cho dùng thuốc mới, ngày lẻ cho dùng thuốc cũ\" để phân nhóm điều trị thay vì dùng bảng số ngẫu nhiên hoặc phần mềm máy tính, nhược điểm lớn nhất vi phạm nguyên tắc phân bổ ngẫu nhiên (Trang 101) là gì?",
    "options": [
      "Số lượng ngày chẵn và ngày lẻ bằng nhau quá mức",
      "Bệnh nhân không thể ký giấy đồng ý",
      "Không thể tính ARR và NNT",
      "Bác sĩ và bệnh nhân CÓ THỂ TIÊN ĐOÁN trước phác đồ tiếp theo là gì, dễ dẫn đến thiên vị sắp xếp lịch hẹn và gây sai lệch lựa chọn (Selection bias)"
    ],
    "answer": 3,
    "explanation": "Trang 101: Phân bổ ngẫu nhiên phải đảm bảo \"Không tiên đoán được phác đồ tiếp theo là gì\". Phân theo ngày chẵn/lẻ hoặc số hồ sơ là bán ngẫu nhiên (quasi-random), dễ bị bác sĩ/nhân viên đoán trước."
  },
  {
    "id": "b7-55",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Trong một thử nghiệm thuốc mới hạ huyết áp, bác sĩ đánh giá kết quả huyết áp bằng máy đo thủy ngân (biết bệnh nhân nào đang uống thuốc mới), vô tình đọc tròn xuống 5 mmHg cho nhóm thuốc mới và đọc tròn lên cho nhóm giả dược. Đây là biểu hiện của:",
    "options": [
      "Hiệu ứng công nhân khỏe mạnh",
      "Sai lệch quan sát / Hiệu ứng Rosenthal (cần khắc phục bằng làm mù đôi/ba và dùng máy đo tự động khách quan)",
      "Mất dấu theo dõi",
      "Sai lệch hồi tưởng"
    ],
    "answer": 1,
    "explanation": "Kỳ vọng của người nghiên cứu ảnh hưởng đến cách đo và lý giải kết quả (Hiệu ứng Rosenthal / Observer bias) được ngăn chặn bằng làm mù đôi và công cụ đo khách quan (Trang 104–106)."
  },
  {
    "id": "b7-56",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Tại sao trong thử nghiệm lâm sàng ngẫu nhiên (RCT), phân tích \"Theo chủ định điều trị\" (Intention-To-Treat – ITT) luôn được coi là phân tích chính bắt buộc trước khi xem xét phân tích Per-Protocol (PP)?",
    "options": [
      "Vì ITT luôn làm tăng hiệu quả thuốc lên gấp đôi",
      "Vì ITT cho phép bỏ bớt những bệnh nhân nặng tử vong sớm",
      "Vì ITT không cần nhóm đối chứng",
      "Vì ITT giữ nguyên kết quả phân bổ ngẫu nhiên ban đầu (mọi người phân vào nhóm nào đều được phân tích trong nhóm đó), bảo toàn sự cân bằng các yếu tố nhiễu đã biết và chưa biết giữa 2 nhóm"
    ],
    "answer": 3,
    "explanation": "Nếu chỉ phân tích Per-Protocol (loại những người bỏ trị hoặc đổi thuốc — thường là người gặp tác dụng phụ hoặc nặng hơn), tính ngẫu nhiên ban đầu bị phá vỡ dẫn tới sai lệch chọn lựa."
  },
  {
    "id": "b7-57",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu kiểm chứng giả thuyết nguyên nhân theo lưu đồ 4 bước (Trang 114 & 130): Nếu một mối liên quan có OR = 3,5 (p = 0,001) nhưng chúng ta phát hiện nghiên cứu mắc \"Sai lệch chọn lựa\" rất nặng không thể cứu vãn, bước hợp lý tiếp theo là:",
    "options": [
      "Chuyển sang báo cáo AR%",
      "Tiếp tục áp dụng ngay 9 tiêu chí Bradford Hill để kết luận nguyên nhân",
      "Tăng cỡ mẫu thêm 10.000 người trên chính thiết kế sai lệch đó",
      "Dừng lại và KHÔNG được kết luận nhân–quả (vì bước 1 \"Có thể do sai lệch?\" trả lời là CÓ; mọi tính toán p nhỏ hay Bradford Hill đều vô nghĩa nếu dữ liệu đã bị Bias làm sai bản chất)"
    ],
    "answer": 3,
    "explanation": "Lưu đồ trang 114 & 130 chỉ đi tiếp xuống bước sau khi câu trả lời là KHÔNG (không do Bias → không do Confounder → không do Chance → mới xét Bradford Hill)."
  },
  {
    "id": "b7-58",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Một biểu đồ KTC 95% của RR có giá trị nằm ở khoảng [0,82 – 1,02] (với vùng lợi ích đáng kể < 0,9 và vùng tác hại đáng kể > 1,1 – Trang 119 dưới cùng). Cách diễn giải đúng nhất là:",
    "options": [
      "Thuốc chắc chắn gây hại cho bệnh nhân",
      "Thuốc hoàn toàn tương đương giả dược về mọi mặt",
      "Thuốc có thể có lợi lâm sàng (vì phần lớn khoảng nằm về phía < 0,9), nhưng CHƯA chắc chắn có ý nghĩa thống kê vì KTC 95% vẫn bao gồm 1; đồng thời thuốc không vượt sang vùng tác hại lâm sàng",
      "Thuốc chắc chắn giảm tử vong với p < 0,001"
    ],
    "answer": 2,
    "explanation": "Slide trang 119 (hình cuối): \"có thể thuốc có lợi lâm sàng, nhưng chưa chắc chắn, vì KTC 95% bao gồm 1. Thuốc không gây tác hại lâm sàng\"."
  },
  {
    "id": "b7-59",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Nếu một biểu đồ KTC 95% rất rộng [0,80 – 1,25], bao phủ cả vùng lợi ích lâm sàng (< 0,9), vùng không tác dụng (1,0) và vùng tác hại đáng kể (> 1,1) (Trang 118 giữa), quyết định lâm sàng đúng đắn là:",
    "options": [
      "Bác bỏ giả thuyết H₀",
      "Đưa vào sử dụng rộng rãi ngay lập tức",
      "Không có ý nghĩa thống kê do biến động quá lớn; KHÔNG sử dụng can thiệp này cho đến khi có nghiên cứu Giai đoạn III cỡ mẫu lớn hơn nhiều để thu hẹp KTC",
      "Kết luận thuốc chắc chắn an toàn"
    ],
    "answer": 2,
    "explanation": "Trang 118: KTC quá rộng phủ cả lợi lẫn hại → không sử dụng can thiệp cho đến khi có nghiên cứu cỡ mẫu lớn hơn thu hẹp KTC."
  },
  {
    "id": "b7-60",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Phân biệt ba nguồn gốc của \"Sai số do cơ hội (ngẫu nhiên)\" được liệt kê ở trang 114–115:",
    "options": [
      "(1) Tỉ số; (2) Tỉ lệ; (3) Tỉ suất",
      "(1) Dao động sinh học (như đo huyết áp nhiều lần cho cùng 1 người); (2) Sai số đo lường (dụng cụ, người đọc); (3) Sai số chọn mẫu (các mẫu ngẫu nhiên khác nhau cho kết quả hơi khác nhau)",
      "(1) Sai lệch lựa chọn; (2) Sai lệch hồi tưởng; (3) Nhiễu tuổi",
      "(1) Hiệu ứng Hawthorne; (2) Hiệu ứng Rosenthal; (3) Placebo"
    ],
    "answer": 1,
    "explanation": "Trang 114–115 chia Chance thành 3 loại: Dao động sinh học, Sai số đo lường (ngẫu nhiên) và Sai số chọn mẫu."
  },
  {
    "id": "b7-61",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Làm thế nào để giảm thiểu phần sai số cơ hội do \"Dao động sinh học\" khi đo huyết áp cho một cá nhân trong nghiên cứu? (Trang 115)",
    "options": [
      "Đo lường nhiều lần trong điều kiện chuẩn hóa và lấy giá trị trung bình của các lần đo",
      "Không cần đo huyết áp nữa",
      "Chỉ đo đúng 1 lần duy nhất khi bệnh nhân vừa chạy bộ vào",
      "Áp dụng chuẩn hóa trực tiếp"
    ],
    "answer": 0,
    "explanation": "Trang 115: \"Giảm thiểu sai số này bằng cách đo lường nhiều lần và sử dụng giá trị trung bình các lần đo\"."
  },
  {
    "id": "b7-62",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Trong 9 sơ đồ mối quan hệ giữa Phơi nhiễm (E), Bệnh (D) và Biến C (Trang 125), trường hợp nào biến C đóng vai trò là YẾU TỐ GÂY NHIỄU (Confounder) đích thực cần kiểm soát?",
    "options": [
      "C có mũi tên tác động đến cả E và D (C → E hoặc liên quan không nhân quả E ↔ C, và C → D), còn E cũng liên quan/không liên quan D nhưng C KHÔNG bị gây ra bởi E",
      "E → D và C chỉ tác động tới D nhưng hoàn toàn độc lập với E",
      "E → C → D (C là biến trung gian trên đường nhân quả)",
      "E → D và C chỉ tác động tới E nhưng hoàn toàn không liên quan D"
    ],
    "answer": 0,
    "explanation": "Khung viền đỏ ở trang 125 khoanh đúng mô hình E ←→ C → D (C là nguyên nhân của D, liên quan với E, và không phải hậu quả trung gian của E)."
  },
  {
    "id": "b7-63",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu cho thấy những người mang bật lửa trong túi áo (E) có tỷ lệ mắc ung thư phổi (D) cao gấp 5 lần người không mang bật lửa. Yếu tố gây nhiễu rõ ràng nhất đứng sau mối liên quan giả tạo này là gì?",
    "options": [
      "Sai lệch hồi tưởng về bật lửa",
      "Thói quen hút thuốc lá (C): người hút thuốc lá vừa hay mang theo bật lửa (C → E) vừa có nguy cơ cao ung thư phổi (C → D)",
      "Sai số ngẫu nhiên do p > 0,05",
      "Chất liệu kim loại của bật lửa"
    ],
    "answer": 1,
    "explanation": "Hút thuốc lá (C) liên quan đồng thời với mang bật lửa (E) và là nguyên nhân thật sự của K phổi (D), không nằm trên đường nhân quả từ bật lửa → K phổi."
  },
  {
    "id": "b7-64",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Trong mô hình Bánh nguyên nhân của Rothman (Trang 112–113): Xét một bệnh truyền nhiễm như Bệnh Lao (có Trực khuẩn lao A là nguyên nhân cần) và 3 tổ hợp yếu tố: Bánh I thiếu A (gồm B,C,D,E → KHÔNG BỆNH); Bánh II (A,B,F,G,H → BỆNH); Bánh III (A,C,F,I,J → BỆNH). Yếu tố B, C, F, G, H, I, J được gọi là gì và ý nghĩa dự phòng thực tế là gì?",
    "options": [
      "Gọi là các nguyên nhân đủ độc lập",
      "Chỉ có thể phòng bệnh khi loại bỏ cùng lúc tất cả A, B, C, F, G, H, I, J",
      "Bánh I vẫn chắc chắn gây bệnh dù không có trực khuẩn lao A",
      "Gọi là các \"Nguyên nhân thành phần\"; chỉ cần loại bỏ một nguyên nhân thành phần trong bánh nguyên nhân đủ là đã có thể phòng ngừa bệnh mà không cần biết hết mọi cơ chế phân tử sâu xa"
    ],
    "answer": 3,
    "explanation": "Trang 112–113: Không cần và không thể nghiên cứu quá sâu hết mọi thành phần trước khi quyết định phòng ngừa; phá vỡ được một mắt xích thành phần là làm bánh nguyên nhân không đủ nữa."
  },
  {
    "id": "b7-65",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Theo bảng đánh giá tiêu chí Bradford Hill số 2 (\"Độ mạnh của sự kết hợp\" – Trang 132), giá trị RR hoặc OR vượt ngưỡng nào được bài giảng coi là \"tương đối mạnh\"?",
    "options": [
      "RR / OR > 10",
      "RR / OR > 2",
      "RR / OR = 1",
      "RR / OR > 1,05"
    ],
    "answer": 1,
    "explanation": "Slide trang 132: \"Sự kết hợp bằng bao nhiêu là mạnh / yếu? RR/OR > 2 được coi là tương đối mạnh\"."
  },
  {
    "id": "b7-66",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Trong 9 tiêu chí Bradford Hill, tiêu chí số 6 (\"Tính phù hợp với các bằng chứng\" – Coherence) có nội dung gì? (Trang 134)",
    "options": [
      "Phải lặp lại trong đúng 15 nghiên cứu bệnh chứng",
      "Mối liên quan được phát hiện KHÔNG mâu thuẫn hay xung đột với lịch sử tự nhiên của bệnh, dữ liệu độc tính trên động vật hoặc xu hướng dịch tễ học chung",
      "Một nguyên nhân chỉ được gây một bệnh duy nhất",
      "Phải làm mù ba trên động vật thí nghiệm"
    ],
    "answer": 1,
    "explanation": "Trang 134: Tiêu chí 6 Coherence = không mâu thuẫn lịch sử tự nhiên, dữ liệu động vật hay xu hướng dịch tễ chung."
  },
  {
    "id": "b7-67",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Trong tiêu chí số 3 (\"Tính nhất quán\") và số 5 (\"Sự hợp lý về khía cạnh sinh học\") của Bradford Hill (Trang 132–133): Nếu một nghiên cứu mới phát hiện mối liên quan nhưng hiện tại sinh học phân tử CHƯA giải thích được cơ chế, ta có được phép lập tức bác bỏ hoàn toàn giả thuyết nhân quả không?",
    "options": [
      "Không, vì \"thiếu tính hợp lý sinh học có thể chỉ đơn giản phản ánh sự thiếu hiểu biết kiến thức y học tại thời điểm hiện tại\" (tương tự thiếu nhất quán không lập tức loại bỏ căn nguyên)",
      "Có, vì tính hợp lý sinh học là điều kiện bắt buộc duy nhất",
      "Có, bắt buộc bác bỏ ngay vì phải hiểu hết 100% cơ chế mới tin được",
      "Không, vì 9 tiêu chí chỉ dùng cho nghiên cứu cắt ngang"
    ],
    "answer": 0,
    "explanation": "Trang 132–133 nhấn mạnh cả hai điểm tinh tế này: thiếu nhất quán không loại bỏ ngay căn nguyên, và thiếu hợp lý sinh học có thể chỉ do hạn chế kiến thức y học đương thời (duy nhất Tính thời gian là tiên quyết bắt buộc)."
  },
  {
    "id": "b7-68",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Trong ví dụ chuẩn hóa tỷ lệ và kiểm soát nhiễu (Trang 128 & 103), kết quả thử nghiệm \"Hypertension Detection and Follow-up Program\" (10.940 người: Can thiệp 5.485 vs So sánh 5.455) cho thấy tỷ lệ người da trắng (34,5% vs 34,1%), hút thuốc (25,6% vs 26,2%), đang dùng thuốc hạ áp (26,3% vs 25,7%), tiền sử NMCT (5,1% vs 5,2%). Bảng số liệu này minh họa tác dụng gì?",
    "options": [
      "Nhóm can thiệp có tiền sử NMCT cao gấp đôi nhóm so sánh",
      "Phân bổ ngẫu nhiên trên cỡ mẫu lớn đã phân bố đồng đều tất cả các yếu tố nền/nhiễu tiềm ẩn giữa nhóm can thiệp và nhóm so sánh",
      "Đây là bảng kết quả của nghiên cứu bệnh chứng",
      "Phân tầng Mantel–Haenszel đã loại bỏ hút thuốc"
    ],
    "answer": 1,
    "explanation": "Trang 103 & 128 dùng đúng bảng này để chứng minh sức mạnh của Phân bổ ngẫu nhiên trong việc cân bằng các yếu tố nhiễu."
  },
  {
    "id": "b7-69",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Tại sao kết luận nhân–quả có giá trị nhất khi dựa trên bằng chứng từ Nghiên cứu can thiệp ngẫu nhiên có đối chứng (RCT), nhưng trong thực tế chúng ta vẫn phải dựa vào Nghiên cứu thuần tập hoặc Bệnh chứng đối với nhiều câu hỏi căn nguyên?",
    "options": [
      "Vì không thể phân bổ ngẫu nhiên con người tiếp xúc với các yếu tố độc hại (thuốc lá, phóng xạ, hóa chất, hành vi nguy cơ) do vi phạm Y đức, hoặc bệnh quá hiếm/thời kỳ tiềm ẩn quá dài",
      "Vì nghiên cứu bệnh chứng có giá trị bằng chứng cao hơn RCT",
      "Vì RCT không tính được RR",
      "Vì RCT chỉ làm được trên súc vật"
    ],
    "answer": 0,
    "explanation": "Ràng buộc Y đức (trang 96) và tính khả thi thực tế khiến các nghiên cứu quan sát phân tích đóng vai trò không thể thiếu trong tìm hiểu căn nguyên."
  },
  {
    "id": "b7-70",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Đọc câu chuyện vui của Ederer ở trang 104 (ông cụ nằm trong bồn tắm khi nhà bị trúng bom ở London nghĩ rằng chính việc mình rút nút bồn tắm đã làm nổ tung cả ngôi nhà). Câu chuyện này nhắc nhở sai lầm tư duy nào trong Dịch tễ học?",
    "options": [
      "Sai lầm do chuẩn hóa trực tiếp",
      "Lỗi do không tính NNT",
      "Nhầm lẫn giữa sự trùng hợp về thời gian (hoặc tương quan ngẫu nhiên) với quan hệ nhân–quả (Ghi nhớ trang 135: \"Mối liên quan thống kê không đồng nghĩa với Quan hệ nhân quả\")",
      "Sai lệch do chọn chứng bệnh viện"
    ],
    "answer": 2,
    "explanation": "Trang 104 & 135 nhắc nhở sự tỉnh táo trước các mối liên quan trùng hợp hoặc chưa loại trừ cơ hội, sai lệch và nhiễu."
  },
  {
    "id": "b7-71",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Ba đặc điểm nền tảng cấu thành một Thử nghiệm lâm sàng ngẫu nhiên có đối chứng (RCT) chuẩn mực là gì?",
    "options": [
      "Hỏi hồi cứu tiền sử, không có nhóm chứng và chọn mẫu thuận tiện",
      "Chỉ mô tả chuỗi 5 ca bệnh hiếm tại bệnh viện",
      "Quan sát thụ động người tự uống thuốc và chia nhóm theo ý bệnh nhân",
      "Có can thiệp/tác động chủ động của nhà nghiên cứu, có nhóm đối chứng so sánh, và phân bổ ngẫu nhiên vào các nhóm"
    ],
    "answer": 3,
    "explanation": "3 trụ cột của RCT: Manipulation (can thiệp chủ động) + Control (nhóm chứng) + Randomization (phân bổ ngẫu nhiên)."
  },
  {
    "id": "b7-72",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Khung cấu trúc PICO khi đặt câu hỏi nghiên cứu can thiệp lâm sàng gồm bốn thành phần nào?",
    "options": [
      "Placebo – Immunity – Chance – Observation",
      "Person – Infection – Cause – Outbreak",
      "Population/Patient (Đối tượng) – Intervention (Can thiệp) – Comparison (Đối chứng) – Outcome (Kết cục)",
      "Prevalence – Incidence – Confounding – Odds Ratio"
    ],
    "answer": 2,
    "explanation": "PICO chuẩn: P (Quần thể/Bệnh nhân mục tiêu), I (Can thiệp mới), C (Chuẩn/Giả dược so sánh), O (Kết cục đo lường)."
  },
  {
    "id": "b7-73",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "So sánh ba loại nghiên cứu can thiệp: Thử nghiệm lâm sàng (Clinical trial), Thử nghiệm thực địa (Field trial) và Thử nghiệm can thiệp cộng đồng (Community trial). Nghiên cứu fluor hóa nguồn nước máy toàn thành phố X rồi theo dõi tỷ lệ sâu răng học sinh so với thành phố Y thuộc loại nào?",
    "options": [
      "Thử nghiệm can thiệp cộng đồng (đơn vị can thiệp là cả cộng đồng/cụm dân cư thay vì từng cá thể)",
      "Thử nghiệm lâm sàng pha II trên bệnh nhân ung thư giai đoạn cuối",
      "Nghiên cứu bệnh–chứng lồng ghép",
      "Nghiên cứu cắt ngang mô tả"
    ],
    "answer": 0,
    "explanation": "Khi can thiệp thực hiện trên cấp độ tập thể/xã/trường/hệ thống nước chứ không phát thuốc cho từng cá nhân riêng lẻ ⇒ Community intervention trial."
  },
  {
    "id": "b7-74",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Trong thiết kế thử nghiệm lâm sàng, tại sao nguyên tắc \"Cân bằng lâm sàng\" (Clinical Equipoise) bắt buộc phải được thỏa mãn về mặt y đức trước khi phân ngẫu nhiên?",
    "options": [
      "Phải có sự không chắc chắn thực sự trong giới chuyên môn về việc liệu phác đồ A hay phác đồ B ưu việt hơn; không được ngẫu nhiên hóa bệnh nhân vào nhánh đã biết chắc kém hơn hoặc gây hại",
      "Giá tiền của thuốc thật và giả dược phải đắt ngang nhau",
      "Nghiên cứu bắt buộc phải dừng lại sau đúng 7 ngày bất kể kết quả",
      "Số lượng nam và nữ trong cả hai nhóm phải bằng nhau tuyệt đối 50–50"
    ],
    "answer": 0,
    "explanation": "Equipoise bảo vệ bệnh nhân: nếu bằng chứng đã khẳng định rõ một phác đồ cứu sống nhiều hơn hẳn (như nghiên cứu β-blocker RR=0,29), không có lý do đạo đức để tiếp tục cho nhóm chứng nhận giả dược."
  },
  {
    "id": "b7-75",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Sự khác biệt giữa \"Giấu phân bổ\" (Allocation concealment) và \"Làm mù\" (Blinding) là gì?",
    "options": [
      "Làm mù chỉ áp dụng trước khi ký phiếu đồng thuận tham gia",
      "Giấu phân bổ ngăn người tuyển chọn biết trước bệnh nhân kế tiếp sẽ vào nhánh nào TẠI THỜI ĐIỂM phân bổ (giảm sai lệch chọn mẫu); Làm mù che giấu danh tính điều trị SAU KHI đã phân nhóm (giảm sai lệch thông tin/hiệu ứng tâm lý)",
      "Hai thuật ngữ là hoàn toàn đồng nghĩa, dùng thay thế nhau 100%",
      "Giấu phân bổ chỉ làm sau khi kết thúc nghiên cứu để phân tích số liệu"
    ],
    "answer": 1,
    "explanation": "Giấu phân bổ (ví dụ phong bì mờ niêm phong đánh số hoặc phân bổ trung tâm từ xa) luôn thực hiện được ở mọi RCT; đôi khi phẫu thuật không làm mù được bệnh nhân/phẫu thuật viên nhưng vẫn phải giấu phân bổ trước khi quyết định tuyển!"
  },
  {
    "id": "b7-76",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Để tránh tình trạng bác sĩ chọn lọc bệnh nhân nhẹ hơn đưa vào nhánh thuốc mới khi có hai nhánh A và B, thiết kế khối hoán vị (Permuted block randomization, ví dụ các block 4 người AABB, ABAB, BAAB...) mang lại lợi ích kỹ thuật chính nào?",
    "options": [
      "Loại bỏ nhu cầu sử dụng nhóm chứng trong thử nghiệm",
      "Đảm bảo mọi bệnh nhân đều nhận được cả hai loại thuốc cùng một ngày",
      "Đảm bảo cỡ mẫu hai nhóm luôn cân bằng nhau tại mọi thời điểm tuyển bệnh (đặc biệt khi mẫu nhỏ hoặc dừng sớm) mà vẫn khó đoán trước trình tự nếu kích thước block thay đổi ngẫu nhiên",
      "Chuyển nghiên cứu sang thiết kế thuần tập hồi cứu"
    ],
    "answer": 2,
    "explanation": "Ngẫu nhiên đơn thuần với mẫu nhỏ dễ lệch 12 vs 20; Block randomization giữ cân bằng liên tục giữa các nhánh điều trị."
  },
  {
    "id": "b7-77",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Vì sao ví dụ Ruffin (1969 — có nhóm chứng làm đông lạnh dạ dày giả) bác bỏ kết quả đầy hứa hẹn trước đó của Wangensteen (1962 — không nhóm chứng)?",
    "options": [
      "Bởi hiệu ứng tâm lý giả dược (Placebo effect) và diễn biến tự hồi phục của loét dạ dày làm tỷ lệ cải thiện trong nhánh chứng giả cũng tương đương nhánh điều trị thật",
      "Vì năm 1969 người ta phát hiện ra kháng sinh H. pylori",
      "Vì bệnh nhân của Ruffin trẻ hơn 40 tuổi",
      "Vì nghiên cứu của Wangensteen dùng cỡ mẫu 100.000 người"
    ],
    "answer": 0,
    "explanation": "Khi thử nghiệm không có nhóm chứng giả (open/uncontrolled), mọi tiến triển tự nhiên hoặc placebo dễ bị quy nhầm cho hiệu quả phẫu thuật/thủ thuật."
  },
  {
    "id": "b7-78",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Nhóm đối tượng tham gia thử nghiệm tăng huyết áp biết mình đang được đội ngũ y tế quốc tế theo dõi sát, hỏi han mỗi tuần nên tự giác ăn nhạt đi và uống thuốc đều hơn ở cả hai nhánh thuốc mới lẫn giả dược. Hiện tượng thay đổi hành vi chỉ vì được quan sát này gọi là gì?",
    "options": [
      "Hiệu ứng Hawthorne (Hawthorne effect)",
      "Hồi quy về giá trị trung bình (Regression toward the mean)",
      "Hiệu ứng Rosenthal / Pygmalion",
      "Hiệu ứng công nhân khỏe mạnh"
    ],
    "answer": 0,
    "explanation": "Hawthorne effect là sự thay đổi hành vi của người tham gia nghiên cứu do nhận thức được mình đang được chú ý quan sát."
  },
  {
    "id": "b7-79",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu đo huyết áp lần 1 chọn 100 người có huyết áp tâm thu ≥ 160 mmHg để thử thuốc bổ thảo dược (không nhóm chứng). Đo lại sau 1 tháng thấy trung bình huyết áp giảm từ 166 xuống còn 154 mmHg. Ngoài hiệu ứng giả dược, nguyên nhân thống kê tự nhiên nào giải thích phần giảm này?",
    "options": [
      "Thiên lệch Berkson bệnh viện",
      "Sai lầm sinh thái cấp quốc gia",
      "Tiêu chuẩn thứ tự thời gian của Bradford Hill",
      "Hồi quy về giá trị trung bình (Regression toward the mean): những người lọt ngưỡng cao cực đoan ở lần đo 1 có xu hướng tự hạ gần hơn về trung bình thật ở lần đo 2"
    ],
    "answer": 3,
    "explanation": "Khi tuyển người theo giá trị đo cực đoan một lần, biến thiên sinh học/sai số đo ngẫu nhiên làm phép đo lặp lại sau đó tự dịch chuyển gần hơn về mức trung bình thực tế."
  },
  {
    "id": "b7-80",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Sự khác nhau cốt lõi giữa phân tích theo dự định điều trị (Intention-to-Treat – ITT) và phân tích theo đề cương (Per-Protocol – PP) trong thử nghiệm lâm sàng là gì?",
    "options": [
      "PP luôn bảo toàn sự tương đương ngẫu nhiên hóa ban đầu tốt hơn ITT",
      "ITT loại bỏ hết những bệnh nhân bỏ cuộc giữa chừng ra khỏi phân tích",
      "PP cho kết quả bảo thủ nhất khi đánh giá hiệu quả cộng đồng",
      "ITT phân tích toàn bộ đối tượng theo ĐÚNG NHÓM ĐƯỢC PHÂN NGẪU NHIÊN BAN ĐẦU bất kể có bỏ thuốc hay đổi thuốc; PP chỉ phân tích những người tuân thủ hoàn toàn quy trình"
    ],
    "answer": 3,
    "explanation": "ITT là tiêu chuẩn vàng chính để tránh phá vỡ cân bằng ngẫu nhiên (vì người bỏ thuốc thường nặng hơn/gặp tác dụng phụ hơn), đo hiệu quả thực tế (effectiveness)."
  },
  {
    "id": "b7-81",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Trong thử nghiệm bắt chéo (Crossover RCT: nhóm 1 dùng thuốc A trước rồi đổi sang B; nhóm 2 dùng B trước rồi sang A), giai đoạn \"rửa trôi\" (Washout period) đặt ở giữa hai kỳ nhằm mục đích gì?",
    "options": [
      "Để loại bỏ toàn bộ bệnh nhân khỏi nghiên cứu",
      "Để tăng sai số ngẫu nhiên giữa hai nhóm",
      "Để thực hiện tiêm vắc-xin phòng bệnh mới cho cả nhóm chứng",
      "Để tác dụng tồn dư của điều trị thứ nhất (Carry-over effect) tan hết hoàn toàn trước khi bước vào điều trị thứ hai"
    ],
    "answer": 3,
    "explanation": "Crossover cần đủ thời gian washout để tránh carry-over effect và chỉ áp dụng cho bệnh mạn tính ổn định, điều trị không làm khỏi hẳn vĩnh viễn hay tử vong."
  },
  {
    "id": "b7-82",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Phân biệt chính xác Sai lầm loại I (α) và Sai lầm loại II (β) trong kiểm định giả thuyết nghiên cứu?",
    "options": [
      "Cả α và β đều không phụ thuộc vào cỡ mẫu nghiên cứu",
      "Loại I (α): bác bỏ H₀ khi H₀ đúng (Dương tính giả — kết luận thuốc có tác dụng trong khi thực chất không); Loại II (β): không bác bỏ được H₀ khi H₀ sai (Âm tính giả — bỏ sót thuốc thực sự có tác dụng)",
      "Loại I (α) là Âm tính giả; Loại II (β) là Dương tính giả",
      "Power của nghiên cứu bằng 1 − α"
    ],
    "answer": 1,
    "explanation": "α = P(bác bỏ H₀ | H₀ đúng), Power = 1 − β = khả năng phát hiện đúng sự khác biệt khi nó thực sự tồn tại."
  },
  {
    "id": "b7-83",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Trong quy trình 4 bước đánh giá mối liên quan quan sát được có phải là quan hệ Nhân–Quả (slide bài 7), trình tự kiểm tra logic trước khi kết luận nhân–quả là gì?",
    "options": [
      "Áp dụng ngay 9 tiêu chuẩn Bradford Hill trước rồi mới kiểm tra sai lệch chọn mẫu",
      "Chỉ cần p < 0,05 là đủ khẳng định nhân–quả ngay lập tức không cần kiểm tra nhiễu",
      "Kiểm tra giá trị chuẩn hóa SMR rồi dừng lại",
      "Loại trừ Sai lệch (Bias) → Loại trừ Yếu tố nhiễu (Confounder) → Loại trừ Tình cờ/May rủi (Chance) → Đánh giá theo Tiêu chuẩn nhân–quả (Bradford Hill)"
    ],
    "answer": 3,
    "explanation": "Một kết quả p < 0,0001 (ít do Chance) vẫn hoàn toàn vô giá trị nếu sinh ra từ Bias nghiêm trọng hoặc Confounding chưa kiểm soát!"
  },
  {
    "id": "b7-84",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Phân biệt cặp khái niệm \"Độ chính xác / Tính xác thực\" (Accuracy / Validity) và \"Độ chụm / Độ lặp lại\" (Precision / Reliability)?",
    "options": [
      "Hai khái niệm hoàn toàn đồng nghĩa như nhau",
      "Accuracy (Validity) phản ánh mức độ ít Sai số hệ thống (ước lượng gần giá trị thật); Precision (Reliability) phản ánh mức độ ít Sai số ngẫu nhiên (khoảng tin cậy hẹp, kết quả lặp lại ổn định)",
      "Tăng cỡ mẫu từ 100 lên 10.000 sẽ sửa triệt để cả Accuracy (sai lệch chọn/đo lường) lẫn Precision",
      "Precision thấp tức là bị yếu tố nhiễu nặng còn Accuracy thấp chỉ do mẫu nhỏ"
    ],
    "answer": 1,
    "explanation": "Tăng cỡ mẫu chỉ cải thiện Precision (giảm sai số ngẫu nhiên, thu hẹp KTC 95%), KHÔNG sửa được Sai số hệ thống (Bias — ví dụ cân hỏng lệch +5 kg dù cân 10.000 người vẫn sai +5 kg!)."
  },
  {
    "id": "b7-85",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Trong 9 tiêu chuẩn đánh giá căn nguyên của Austin Bradford Hill (1965), tiêu chuẩn nào là điều kiện CẦN BẮT BUỘC duy nhất tuyệt đối không được vi phạm để khẳng định E gây ra D?",
    "options": [
      "Tính trình tự thời gian (Temporality): phơi nhiễm E bắt buộc phải xảy ra TRƯỚC khi bệnh D phát sinh",
      "Độ mạnh kết hợp (Strength): RR bắt buộc phải ≥ 10 mới là nguyên nhân",
      "Tương đồng giả thuyết sinh học (Analogy)",
      "Tính đặc hiệu (Specificity): một phơi nhiễm chỉ gây duy nhất một bệnh"
    ],
    "answer": 0,
    "explanation": "Hút thuốc lá gây nhiều bệnh (không đặc hiệu), hay phóng xạ liều thấp RR không quá lớn, nhưng nguyên nhân BẮT BUỘC phải có mặt trước hậu quả (Temporality)."
  },
  {
    "id": "b7-86",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Chương trình tầm soát ung thư tụy phát hiện khối u sớm hơn 6 tháng nhờ CT liều thấp so với khám lâm sàng, nên thời gian sống thêm TÍNH TỪ LÚC CHẨN ĐOÁN kéo dài từ 12 tháng lên 18 tháng, trong khi tuổi tử vong thực tế của bệnh nhân không hề muộn hơn ngày nào. Đây là sai lệch nào trong đánh giá sàng lọc?",
    "options": [
      "Sai lệch thời gian phát hiện sớm (Lead-time bias)",
      "Nghịch lý Simpson",
      "Hiệu ứng Hawthorne",
      "Sai lệch độ dài tiến triển (Length-time bias)"
    ],
    "answer": 0,
    "explanation": "Lead-time bias xảy ra khi đồng hồ đếm sống còn bấm chạy sớm hơn nhờ chẩn đoán sớm dù ngày tử vong không đổi."
  },
  {
    "id": "b7-87",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Tầm soát định kỳ mỗi 2 năm dễ bắt được các khối u tiến triển cực chậm (tiên lượng vốn đã tốt) hơn là các khối u phát triển chớp nhoáng giữa hai kỳ sàng lọc, tạo cảm giác giả rằng nhóm được sàng lọc sống lâu hơn nhiều. Đây là loại sai lệch nào?",
    "options": [
      "Sai lệch phỏng vấn viên",
      "Sai lệch hồi cứu nhớ lại",
      "Sai lệch độ dài tiến triển (Length-time bias)",
      "Sai lệch thời gian phát hiện sớm (Lead-time bias)"
    ],
    "answer": 2,
    "explanation": "Length-time bias phản ánh thực tế u tiến triển chậm có giai đoạn tiền lâm sàng dài hơn nên xác suất bị \"bắt gặp\" trong các đợt sàng lọc định kỳ cao hơn u hung hãn tiến triển nhanh."
  },
  {
    "id": "b7-88",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Trong mô hình Bánh nhân quả Rothman (Sufficient–Component Cause model): Giả sử bệnh X xảy ra qua 3 bánh nguyên nhân đủ khác nhau: Bánh 1 = {A, B, C, D}, Bánh 2 = {A, C, E, F}, Bánh 3 = {A, G, H}. Thành phần A được gọi là gì?",
    "options": [
      "Nguyên nhân ĐỦ một mình (một mình A đủ gây bệnh X)",
      "Nguyên nhân CẦN (Necessary cause — có mặt trong mọi bánh nguyên nhân đủ; vắng A thì bệnh X không thể xảy ra)",
      "Yếu tố nhiễu sinh thái",
      "Yếu tố bảo vệ cộng đồng"
    ],
    "answer": 1,
    "explanation": "Thành phần xuất hiện trong TẤT CẢ các bánh đủ (như *Mycobacterium tuberculosis* trong bệnh lao) là Necessary cause; bản thân một thành phần nhỏ lẻ chỉ là Component cause; cả một chiếc bánh hoàn chỉnh là Sufficient cause."
  },
  {
    "id": "b7-89",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Các Định đề Henle–Koch (1890) cổ điển yêu cầu phải phân lập nuôi cấy thuần khiết vi sinh vật ngoài môi trường nhân tạo và gây lại đúng bệnh trên động vật thí nghiệm. Vì sao định đề này KHÔNG áp dụng cứng nhắc được cho nhiều bệnh hiện đại (ví dụ virus, bệnh mạn tính không lây, hay người lành mang trùng)?",
    "options": [
      "Nhiều virus không mọc trên môi trường nhân tạo không tế bào; nhiều bệnh do đa yếu tố/không phải vi sinh vật; người nhiễm chưa chắc phát bệnh (người lành mang trùng) hoặc động vật không mắc bệnh giống người",
      "Vì vi khuẩn không hề gây bệnh truyền nhiễm ở người",
      "Vì định đề Koch yêu cầu phải tính OR = b/c trước khi nuôi cấy",
      "Vì Robert Koch thực ra chỉ nghiên cứu về bệnh tâm thần"
    ],
    "answer": 0,
    "explanation": "Định đề Koch rất giá trị thời kỳ vi khuẩn học cổ điển nhưng quá cứng nhắc (1 tác nhân – 1 bệnh – nuôi cấy được – gây bệnh 100%) nên mở rộng bằng mô hình đa yếu tố và tiêu chuẩn Bradford Hill."
  },
  {
    "id": "b7-90",
    "lesson": 7,
    "source": "slide",
    "type": "case",
    "question": "Nghịch lý Simpson (Simpson’s paradox — ví dụ dữ liệu Đái tháo đường/Insulin hoặc nhóm máu/ung thư trên slide bài 7) mô tả hiện tượng nghịch lý nào?",
    "options": [
      "Tăng cỡ mẫu làm khoảng tin cậy rộng thêm ra",
      "Tính tỷ số nguy cơ bằng phép trừ thay cho phép chia",
      "Xu hướng kết hợp ở dữ liệu gộp chung (RR_thô > 1) bị ĐẢO NGƯỢC CHIỀU ở tất cả từng tầng con (RR₁ < 1 và RR₂ < 1) do mất cân bằng cỡ mẫu và phân bố yếu tố nhiễu mạnh giữa các tầng",
      "Tất cả thuốc giả dược đều tốt hơn thuốc thật trong mọi nghiên cứu"
    ],
    "answer": 2,
    "explanation": "Nghịch lý Simpson chứng minh nguy cơ cực lớn của việc tin vào số liệu thô chưa phân tầng/hiệu chỉnh khi tồn tại biến nhiễu phân bố lệch mạnh giữa các nhóm."
  },
  {
    "id": "b7-91",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Trong thử nghiệm lâm sàng ngẫu nhiên thuốc mới giảm tái phát đột quỵ: tỷ lệ tái phát ở nhóm thuốc mới (EER) = 4,5%, ở nhóm chứng chuẩn (CER) = 7,5%. Tính Giảm nguy cơ tuyệt đối (ARR)?",
    "options": [
      "33,3 %",
      "12 %",
      "3 %",
      "40 %"
    ],
    "answer": 2,
    "explanation": "ARR = CER − EER = 7,5% − 4,5% = 3,0%."
  },
  {
    "id": "b7-92",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Từ cùng thử nghiệm trên (EER = 4,5%, CER = 7,5%), tính Giảm nguy cơ tương đối (RRR = ARR / CER)?",
    "options": [
      "60 %",
      "66,7 %",
      "40 %",
      "3 %"
    ],
    "answer": 2,
    "explanation": "RRR = (7,5% − 4,5%) / 7,5% = 3,0 / 7,5 = 40,0% (hay 1 − RR = 1 − 0,60 = 40%)."
  },
  {
    "id": "b7-93",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Với ARR = 3,0% (= 0,03) ở trên, Số bệnh nhân cần điều trị (NNT = 1 / ARR) bằng thuốc mới để ngăn chặn được thêm 1 biến cố tái phát đột quỵ là bao nhiêu?",
    "options": [
      "34 bệnh nhân",
      "40 bệnh nhân",
      "3 bệnh nhân",
      "25 bệnh nhân"
    ],
    "answer": 0,
    "explanation": "NNT = 1 / 0,03 = 33,33 → làm tròn lên = 34 bệnh nhân (một số tài liệu làm tròn gần nhất 33; nhưng chuẩn y học chứng cứ làm tròn lên số nguyên tiếp theo để đảm bảo phòng được ít nhất 1 biến cố)."
  },
  {
    "id": "b7-94",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Thử nghiệm một thuốc giảm đau cho thấy tỷ lệ tác dụng phụ loét dạ dày ở nhóm dùng thuốc là 6% so với 1% ở nhóm giả dược. Tính Số bệnh nhân cần điều trị để gây thêm 1 ca tác hại (NNH = 1 / ARI)?",
    "options": [
      "20 bệnh nhân",
      "17 bệnh nhân",
      "100 bệnh nhân",
      "5 bệnh nhân"
    ],
    "answer": 0,
    "explanation": "ARI (Absolute Risk Increase) = 6% − 1% = 5% = 0,05 ⇒ NNH = 1 / 0,05 = 20 bệnh nhân."
  },
  {
    "id": "b7-95",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Áp dụng công thức F(α, β) cho RCT so sánh 2 tỷ lệ: p₁ = 0,50 (thuốc chuẩn) và p₂ = 0,30 (thuốc mới), α = 0,05 hai phía và Power = 80% nên tra bảng được f(α, β) = 7,85 (hay 7,9). Công thức n = [p₁(1−p₁) + p₂(1−p₂)] × f(α, β) / (p₁ − p₂)². Tính cỡ mẫu mỗi nhóm (dùng f = 7,85)?",
    "options": [
      "91 bệnh nhân / nhóm",
      "385 bệnh nhân / nhóm",
      "46 bệnh nhân / nhóm",
      "181 bệnh nhân / nhóm"
    ],
    "answer": 0,
    "explanation": "p₁q₁ + p₂q₂ = 0,25 + 0,21 = 0,46. (p₁−p₂)² = 0,04. n = 0,46 × 7,85 / 0,04 = 90,275 → 91 bệnh nhân / nhóm (nếu dùng f = 7,9: 90,85 → 91 bệnh nhân / nhóm)."
  },
  {
    "id": "b7-96",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Tương tự công thức RCT so sánh hai trung bình liên tục (ví dụ huyết áp tâm thu): độ lệch chuẩn chung σ = 12 mmHg, khác biệt lâm sàng tối thiểu cần phát hiện δ = 6 mmHg, α = 0,05 hai phía và Power = 90% có f(α, β) = 10,5. Áp n = 2 × σ² × f(α, β) / δ². Tính cỡ mẫu mỗi nhóm?",
    "options": [
      "42 bệnh nhân / nhóm",
      "84 bệnh nhân / nhóm",
      "168 bệnh nhân / nhóm",
      "63 bệnh nhân / nhóm"
    ],
    "answer": 1,
    "explanation": "n = 2 × 144 × 10,5 / 36 = 8 × 10,5 = 84 bệnh nhân / nhóm (tổng 2 nhóm = 168 người)."
  },
  {
    "id": "b7-97",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "So sánh Tỷ số nguy cơ (RR) tử vong của Thuốc Z theo phân tích PP vs theo phân tích ITT?",
    "options": [
      "PP cho RR = 1,08 còn ITT cho RR = 0,60",
      "Cả PP và ITT đều cho RR = 0,48 giống hệt nhau",
      "PP cho RR = 0,60 (tưởng như giảm 40% tử vong!); nhưng ITT cho RR = 1,08 (thuốc thực chất không giảm tử vong)",
      "ITT cho RR = 0,15 vì loại bỏ được người bỏ cuộc"
    ],
    "answer": 2,
    "explanation": "PP chỉ xét 12/80 = 15% vs 25% → RR = 0,60 (rất lệch do bỏ sót 15 ca tử vong trong nhóm bỏ thuốc!). ITT tính đủ 27/100 = 27% vs 25% → RR = 1,08, bảo vệ người bệnh khỏi kết luận sai lầm.",
    "table": {
      "caption": "Thử nghiệm thuốc Z (100 người/nhóm): Có 20 người bỏ điều trị sớm ở nhóm thuốc Z (do tác dụng phụ) và phần lớn diễn tiến tử vong sau đó",
      "headers": [
        "Phân tích",
        "Thuốc Z (n)",
        "Tử vong",
        "Chứng (n=100, chết 25)"
      ],
      "rows": [
        [
          "Theo đề cương (PP)",
          "80 người tuân thủ",
          "12 ca",
          "25 ca (25%)"
        ],
        [
          "Theo dự định (ITT)",
          "100 người ban đầu",
          "27 ca",
          "25 ca (25%)"
        ]
      ]
    }
  },
  {
    "id": "b7-98",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Một thử nghiệm vắc-xin phòng zona có: nhóm chứng (10.000 người) mắc 300 ca zona trong 3 năm; nhóm tiêm vắc-xin (10.000 người) mắc 30 ca zona. Tính NNT (còn gọi NNV — Số người cần tiêm vắc-xin để phòng ngừa được 1 ca bệnh trong 3 năm)?",
    "options": [
      "90 bệnh nhân",
      "10 bệnh nhân",
      "38 bệnh nhân",
      "334 bệnh nhân"
    ],
    "answer": 2,
    "explanation": "CER = 3,0%, EER = 0,3% ⇒ ARR = 2,7% = 0,027 ⇒ NNV = 1 / 0,027 = 37,04 → 38 người (dù hiệu quả tương đối RRR = 90%, nhưng với bệnh tỷ lệ nền 3% thì phải tiêm cho 38 người để ngừa 1 ca)."
  },
  {
    "id": "b7-99",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Với thử nghiệm vắc-xin zona ở trên (30/10.000 vs 300/10.000), Hiệu quả bảo vệ của vắc-xin (Vaccine Efficacy = RRR) bằng bao nhiêu %?",
    "options": [
      "99 %",
      "90 %",
      "2,7 %",
      "37 %"
    ],
    "answer": 1,
    "explanation": "VE = (1 − 30/300) × 100% = (1 − 0,10) × 100% = 90,0%."
  },
  {
    "id": "b7-100",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Trong đồ thị Forest plot KTC 95% của một phân tích gộp (như biểu đồ slide bài 7 về Aspirin / Cefazoline / Gemcitabine), tiêu chí nhìn nhanh hai đường mốc nào khẳng định sự khác biệt CÓ ý nghĩa thống kê với RR hoặc OR?",
    "options": [
      "Khoảng tin cậy 95% không cắt đường giá trị 0,0",
      "Khoảng tin cậy 95% cắt ngang giá trị 1,0 càng rộng càng có ý nghĩa",
      "Điểm ước lượng trung tâm lớn hơn 1,0 là đủ bất chấp độ rộng KTC",
      "Khoảng tin cậy 95% KHÔNG cắt ngang đường thẳng đứng tại giá trị 1,0 (nằm hoàn toàn về một phía < 1 hoặc > 1)"
    ],
    "answer": 3,
    "explanation": "Trên thang tỷ số (RR, OR, HR), đường vô hiệu là 1,0; bất kỳ KTC 95% nào nằm trọn < 1 hoặc trọn > 1 đều tương ứng p < 0,05."
  },
  {
    "id": "b7-101",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Tại sao nghiên cứu thử nghiệm lâm sàng ngẫu nhiên hai thuốc cùng loại nhưng giá trị thử nghiệm có thể kết thúc SỚM (Early Stopping Rules) bởi Hội đồng Giám sát An toàn Dữ liệu (DSMB)?",
    "options": [
      "Khi nhà tài trợ muốn giảm bớt kinh phí đóng gói hộp thuốc giữa chừng mà không cần lý do chuyên môn",
      "Khi phân tích giữa kỳ cho thấy một nhánh vượt trội rõ rệt về cứu sống (như β-blocker RR=0,29, p=0,005) hoặc gây tác dụng phụ nghiêm trọng bất thường, hoặc vô ích không thể khác biệt",
      "Khi tỷ lệ nam giới trong nhóm chứng đạt 55%",
      "Khi giá cổ phiếu công ty dược tăng lên"
    ],
    "answer": 1,
    "explanation": "DSMB dừng sớm theo các quy tắc thống kê khắt khe (alpha-spending) vì an toàn bệnh nhân hoặc lợi ích quá rõ ràng để nhóm chứng cũng được hưởng thuốc tốt."
  },
  {
    "id": "b7-102",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "Thử nghiệm lâm sàng so sánh Amoxicillin 3 ngày so với 5 ngày ở trẻ viêm phổi nhẹ (hoặc đồ thị non-inferiority với biên Δ trên slide bài 7) muốn chứng minh điều gì?",
    "options": [
      "Bỏ qua hoàn toàn việc phân ngẫu nhiên bệnh nhân",
      "Phác đồ ngắn ngày KHÔNG KÉM HƠN (Non-inferior) phác đồ chuẩn quá một ngưỡng lâm sàng Δ chấp nhận được, giúp giảm tác dụng phụ và chi phí kháng kháng sinh",
      "Chứng minh thuốc 3 ngày chắc chắn độc hơn thuốc 5 ngày",
      "Chứng minh rằng giả dược tốt hơn kháng sinh trong viêm phổi vi khuẩn"
    ],
    "answer": 1,
    "explanation": "Thử nghiệm không thua kém (Non-inferiority) kiểm tra cận KTC 95% của chênh lệch hiệu quả không vượt qua biên thua kém cho phép Δ đã định trước."
  },
  {
    "id": "b7-103",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Điểm khác nhau giữa \"Làm mù đơn\" (Single-blind), \"Làm mù đôi\" (Double-blind) và \"Làm mù ba\" (Triple-blind)?",
    "options": [
      "Mù đôi nghĩa là bệnh nhân bị bịt mắt khi uống thuốc",
      "Mù ba nghĩa là cả 3 nhóm thuốc đều là giả dược",
      "Mù đơn luôn tốt hơn mù đôi ở mọi chỉ số chủ quan",
      "Mù đơn: Bệnh nhân không biết; Mù đôi: Bệnh nhân + Người điều trị/đánh giá lâm sàng không biết; Mù ba: Thêm cả Người phân tích thống kê / DSMB không biết danh tính nhánh cho đến khi khóa dữ liệu"
    ],
    "answer": 3,
    "explanation": "Cấp độ mù càng cao càng hạn chế triệt để thiên kiến đánh giá, thái độ điều trị khác biệt (Rosenthal) và thiên lệch phân tích dữ liệu."
  },
  {
    "id": "b7-104",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Một thầy giáo/bác sĩ tin tưởng tuyệt đối thuốc mới ưu việt nên vô tình động viên nhiệt tình hơn, chăm sóc tận tình hơn những bệnh nhân được phân vào nhánh thuốc mới (khi không làm mù người điều trị), làm kết cục của nhánh này cải thiện một phần nhờ thái độ người thầy thuốc. Hiệu ứng này tên là gì?",
    "options": [
      "Sai lầm sinh thái",
      "Hiệu ứng Rosenthal / Pygmalion (Kỳ vọng của người nghiên cứu/điều trị)",
      "Thiên lệch Neyman",
      "Hiệu ứng công nhân khỏe mạnh"
    ],
    "answer": 1,
    "explanation": "Rosenthal/Observer expectancy effect xảy ra từ phía người điều trị/đánh giá khi không được làm mù, khác với Hawthorne/Placebo xảy ra từ phía người tham gia."
  },
  {
    "id": "b7-105",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Tại sao khi một bác sĩ muốn kiểm soát yếu tố nhiễu \"Tuổi\" trong nghiên cứu RCT cỡ lớn (> 2.000 bệnh nhân) thì KHÔNG nhất thiết phải phân tầng/hạn chế quá mức như nghiên cứu quan sát?",
    "options": [
      "Vì phần mềm tự xóa biến tuổi trong RCT",
      "Vì tuổi không bao giờ ảnh hưởng đến kết cục trong thử nghiệm lâm sàng",
      "Vì RCT chỉ tuyển duy nhất người đúng 40 tuổi",
      "Vì phân bổ ngẫu nhiên (Randomization) trên cỡ mẫu lớn có xu hướng phân chia đồng đều cả những yếu tố nhiễu ĐÃ BIẾT lẫn CHƯA BIẾT giữa các nhánh"
    ],
    "answer": 3,
    "explanation": "Điểm mạnh độc nhất vô nhị của Randomization là cân bằng ngẫu nhiên cả các yếu tố nhiễu chưa đo được/chưa từng biết đến (điều mà quan sát dùng hồi quy không làm được!)."
  },
  {
    "id": "b7-106",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Trong một nghiên cứu quan sát muốn kiểm soát yếu tố nhiễu \"Hút thuốc lá\" bằng phương pháp \"Giới hạn tiêu chuẩn chọn\" (Restriction — ví dụ: chỉ tuyển toàn bộ người KHÔNG hút thuốc vào nghiên cứu chế độ ăn và tim mạch). Ưu và nhược điểm chính của cách này là gì?",
    "options": [
      "Ưu: Kiểm soát triệt để 100% nhiễu của hút thuốc, dễ làm; Nhược: Khó tuyển đủ mẫu hơn và làm giảm tính khái quát hóa (External validity — không biết kết quả có đúng với người hút thuốc không)",
      "Biến hút thuốc thành yếu tố trung gian",
      "Ưu: Khái quát hóa tốt nhất cho toàn cầu; Nhược: Hoàn toàn không loại được nhiễu hút thuốc",
      "Chỉ áp dụng được cho thử nghiệm động vật"
    ],
    "answer": 0,
    "explanation": "Restriction loại bỏ sự biến thiên của yếu tố nhiễu ngay từ đầu (tăng Internal validity) nhưng đánh đổi tính đại diện (External validity)."
  },
  {
    "id": "b7-107",
    "lesson": 7,
    "source": "slide",
    "type": "recall",
    "question": "5 phương pháp kiểm soát yếu tố nhiễu kinh điển trong dịch tễ học (3 ở giai đoạn thiết kế, 2 ở giai đoạn phân tích) là gì?",
    "options": [
      "Báo cáo ca bệnh, Loạt ca bệnh, Cắt ngang, Tương quan, Thuần tập",
      "Giấu phân bổ, Làm mù đơn, Làm mù đôi, Giả dược, Rửa trôi",
      "Chuẩn hóa trực tiếp, Chuẩn hóa gián tiếp, Cỡ mẫu lặp, Kiểm định t, Biểu đồ tròn",
      "Thiết kế: Phân bổ ngẫu nhiên (Randomization), Giới hạn chọn mẫu (Restriction), Ghép cặp (Matching); Phân tích: Phân tầng (Stratification – Mantel–Haenszel), Hồi quy đa biến (Multivariable modeling)"
    ],
    "answer": 3,
    "explanation": "Nắm chắc cặp 3 thiết kế (Randomization – Restriction – Matching) và 2 phân tích (Stratification – Multivariable Regression)."
  },
  {
    "id": "b7-108",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Một bài báo công bố thử nghiệm lâm sàng của vitamin D trên 60 người với kết quả \"Không thấy khác biệt có ý nghĩa thống kê (p = 0,22)\". Khi đọc kỹ, Power tính lại chỉ đạt 35%. Kết luận chuẩn mực nhất về kết quả này là gì?",
    "options": [
      "Vitamin D gây hại nghiêm trọng do sai lầm loại I",
      "Không đủ bằng chứng để bác bỏ H₀ và kết quả có thể là Âm tính giả (Sai lầm loại II, β = 65%) do cỡ mẫu quá nhỏ thiếu lực thống kê, chưa thể khẳng định vitamin D hoàn toàn vô tác dụng",
      "Bắt buộc phải đổi p thành < 0,05 bằng cách làm tròn số",
      "Chứng minh chắc chắn 100% vitamin D hoàn toàn không có tác dụng gì cả"
    ],
    "answer": 1,
    "explanation": "\"Absence of evidence is not evidence of absence\": với Power thấp 35%, nguy cơ bỏ sót hiệu quả thật (Type II error) rất lớn."
  },
  {
    "id": "b7-109",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu khác khảo sát 50.000 người tìm thấy mối liên quan giữa uống trà xanh và chiều cao với r = 0,012 (chênh nhau 0,3 mm) nhưng p < 0,001 nhờ cỡ mẫu khổng lồ. Điều này nhắc nhở sự khác biệt nào?",
    "options": [
      "Sự khác biệt giữa \"Ý nghĩa thống kê\" (Statistical significance — chịu ảnh hưởng lớn bởi cỡ mẫu) và \"Ý nghĩa lâm sàng/thực tiễn\" (Clinical/Practical significance — dựa vào độ lớn hiệu ứng và ARR/NNT)",
      "Cỡ mẫu càng lớn thì p càng gần 1,0",
      "Đây là sai lầm loại II",
      "Mọi kết quả p < 0,001 đều bắt buộc phải thay đổi phác đồ điều trị quốc gia ngay"
    ],
    "answer": 0,
    "explanation": "Mẫu quá lớn có thể biến các khác biệt tí hon vô nghĩa về mặt sinh học/lâm sàng trở nên \"có ý nghĩa thống kê\" p < 0,001."
  },
  {
    "id": "b7-110",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Trong phân tích dữ liệu, bác sĩ khám thấy huyết áp thấp làm giảm nguy cơ bệnh mạch vành. Sau khi chia thêm tầng theo cholesterol máu, mối liên quan không đổi; nhưng khi chia tầng theo tuổi thì ở người trẻ lẫn người già tác dụng khác hẳn về độ lớn (OR trẻ = 0,4; OR già = 0,9). Biến Tuổi trong trường hợp này đóng vai trò chính là gì?",
    "options": [
      "Nguyên nhân cần duy nhất của cả hai bệnh",
      "Sai lệch nhớ lại",
      "Yếu tố thay đổi hiệu ứng / Tương tác (Effect modifier)",
      "Biến trung gian hoàn toàn"
    ],
    "answer": 2,
    "explanation": "Khi độ lớn tác động (OR/RR) của phơi nhiễm lên bệnh thay đổi thực sự tùy theo giá trị của biến thứ ba ⇒ biến thứ ba là Effect modifier (hiện tượng sinh học cần mô tả riêng, không xóa bỏ như nhiễu)."
  },
  {
    "id": "b7-111",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Trong 9 tiêu chuẩn Bradford Hill, tiêu chuẩn \"Dose–Response / Biological gradient\" (Đáp ứng theo liều) biểu hiện như thế nào trong thực tế?",
    "options": [
      "Không có bất kỳ mô hình động vật nào hỗ trợ giả thuyết",
      "Bệnh nhân chỉ cần hút đúng 1 điếu thuốc duy nhất là mắc ung thư ngay hôm sau",
      "Mọi người trong một quốc gia đều hút số lượng thuốc như nhau",
      "Mức độ hoặc thời gian phơi nhiễm càng tăng (ví dụ hút 0 → 10 → 20 → 40 điếu/ngày) thì tỷ lệ hoặc nguy cơ mắc bệnh cũng tăng (hoặc giảm đối với yếu tố bảo vệ) tương ứng theo chiều bậc thang"
    ],
    "answer": 3,
    "explanation": "Thấy gradient liều–đáp ứng giúp tăng mạnh niềm tin quan hệ nhân–quả (dù đôi khi vẫn có nhiễu đi kèm với liều lượng)."
  },
  {
    "id": "b7-112",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Phân biệt nhanh hai tiêu chuẩn trong Bradford Hill: \"Plausibility\" (Tính hợp lý sinh học) và \"Coherence\" (Tính nhất quán/không mâu thuẫn với hiểu biết chung)?",
    "options": [
      "Plausibility chỉ áp dụng cho thực vật còn Coherence cho động vật",
      "Plausibility: có cơ chế sinh học hợp lý giải thích được đường tác động; Coherence: diễn giải nhân–quả không mâu thuẫn với diễn biến lịch sử tự nhiên và dữ liệu dịch tễ học đã biết của bệnh",
      "Plausibility là tên khác của tiêu chuẩn trình tự thời gian",
      "Coherence đòi hỏi tất cả 9 tiêu chuẩn còn lại phải đạt 100%"
    ],
    "answer": 1,
    "explanation": "Ví dụ Coherence: khi phụ nữ bắt đầu hút thuốc mạnh từ thập niên 1960 thì xu hướng thế kỷ tỷ lệ ung thư phổi ở nữ cũng tăng tương ứng ở các thập niên sau đó."
  },
  {
    "id": "b7-113",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Dùng giả dược (Placebo) trong thử nghiệm lâm sàng thuốc điều trị nhồi máu cơ tim cấp thay cho phác đồ cấp cứu chuẩn đã được chứng minh giảm 40% tử vong có được phép về mặt đạo đức (Tuyên ngôn Helsinki) không?",
    "options": [
      "ĐƯỢC phép nếu giữ bí mật hoàn toàn không nói cho bệnh nhân biết có rủi ro",
      "ĐƯỢC phép hoàn toàn miễn là bệnh nhân ký tên",
      "BẮT BUỘC phải dùng giả dược nguyên chất không điều trị gì trong mọi RCT",
      "KHÔNG được phép — vi phạm đạo đức nghiêm trọng vì đã có phác đồ hiệu quả chuẩn; phải so sánh thuốc mới với phác đồ chuẩn (Active control) hoặc thêm vào trên nền phác đồ chuẩn (Add-on)"
    ],
    "answer": 3,
    "explanation": "Tuyên ngôn Helsinki nghiêm cấm dùng giả dược đơn độc làm tước bỏ điều trị chuẩn hiệu quả cho người bệnh nặng khi đã có liệu pháp chứng minh cứu sống."
  },
  {
    "id": "b7-114",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Thử nghiệm thiết kế Giai thừa 2×2 (Factorial design, ví dụ nhóm nhận Aspirin + Vitamin E, Aspirin + giả dược, giả dược + Vitamin E, giả dược + giả dược — như Physicians’ Health Study) có ưu điểm gì?",
    "options": [
      "Gây nhiễu nặng hơn nghiên cứu cắt ngang nên không bao giờ dùng",
      "Đánh giá hiệu quả của HAI can thiệp độc lập trong cùng một cỡ mẫu nghiên cứu duy nhất, tiết kiệm chi phí và xem xét luôn khả năng tương tác giữa hai can thiệp",
      "Không cần phân bổ ngẫu nhiên các đối tượng",
      "Bắt buộc chỉ dành cho bệnh hiếm dưới 10 bệnh nhân"
    ],
    "answer": 1,
    "explanation": "Thiết kế 2×2 cho \"hai câu trả lời trong một thử nghiệm\" khi không có tương tác bất lợi lớn giữa hai can thiệp."
  },
  {
    "id": "b7-115",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Trong thử nghiệm can thiệp ngẫu nhiên theo CỤM (Cluster RCT — ngẫu nhiên hóa theo từng trường học, bệnh viện hoặc xã thay vì từng cá nhân), sai lầm phổ biến nhất khi phân tích và tính cỡ mẫu là gì?",
    "options": [
      "Dùng sai số biên tuyệt đối quá nhỏ",
      "Đánh giá theo PP thay cho ITT",
      "Tính RR thành OR của bệnh hiếm",
      "Bỏ qua sự tương quan nội cụm (ICC) và phân tích như từng cá thể độc lập, dẫn đến ước lượng thiếu cỡ mẫu và p-value nhỏ giả (sai lầm loại I tăng vọt)"
    ],
    "answer": 3,
    "explanation": "Học sinh cùng một lớp/cư dân cùng một xã chịu tác động môi trường chung nên phải điều chỉnh hệ số thiết kế (DE) lúc tính cỡ mẫu và phân tích đa tầng."
  },
  {
    "id": "b7-116",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Một thử nghiệm so sánh 2 nhóm bằng nhau để phát hiện thay đổi tỷ lệ khỏi bệnh từ 60% lên 75%: nhóm nghiên cứu tăng mức Power từ 80% (f = 7,85) lên 90% (f = 10,51) ở cùng mức α = 0,05. Cỡ mẫu mỗi nhóm phải tăng lên xấp xỉ bao nhiêu phần trăm?",
    "explanation": "n tỷ lệ thuận trực tiếp với f(α, β): (10,51 − 7,85) / 7,85 = 2,66 / 7,85 ≈ 33,9% (tức tăng thêm khoảng 1/3 số người!).",
    "options": [
      "33,9 %",
      "50 %",
      "10 %",
      "100 %"
    ],
    "answer": 0
  },
  {
    "id": "b7-117",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Trong biểu đồ mô hình Rothman, một người mang sẵn 3 yếu tố thành phần {B, C, D} và bệnh chỉ phát ra khi gặp thêm yếu tố cuối cùng E để hoàn chỉnh chiếc bánh {B, C, D, E}. Nếu một chương trình dự phòng loại bỏ hoàn toàn yếu tố C khỏi cộng đồng (giả sử chỉ có bánh này gây bệnh trong cộng đồng đó), tỷ lệ giảm mắc bệnh tại cộng đồng là bao nhiêu?",
    "options": [
      "100% (phòng ngừa được toàn bộ ca từ chiếc bánh đủ đó)",
      "Chỉ 25% (vì còn 3 trong 4 yếu tố)",
      "0% (vì B, D, E vẫn còn)",
      "75%"
    ],
    "answer": 0,
    "explanation": "Chỉ cần rút 1 thành phần bất kỳ ra khỏi một chiếc bánh đủ duy nhất là chiếc bánh đó không hoàn thành được → ngăn được 100% ca bệnh do cơ chế bánh đó!"
  },
  {
    "id": "b7-118",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Khi thử nghiệm một phác đồ điều trị ung thư mới: tỷ lệ sống sau 5 năm ở nhóm thuốc mới là 68%, ở nhóm chuẩn là 60%. Tính ARR và NNT cần thiết để có thêm 1 bệnh nhân sống sau 5 năm?",
    "options": [
      "ARR = 8%; NNT = 13 bệnh nhân",
      "ARR = 8%; NNT = 80 bệnh nhân",
      "ARR = 13%; NNT = 8 bệnh nhân",
      "ARR = 68%; NNT = 2 bệnh nhân"
    ],
    "answer": 0,
    "explanation": "ARR = 68% − 60% = 8% = 0,08 ⇒ NNT = 1 / 0,08 = 12,5 → làm tròn lên = 13 bệnh nhân."
  },
  {
    "id": "b7-119",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Các pha thử nghiệm lâm sàng (Phases I–IV) của thuốc mới: Pha nào là RCT quy mô lớn (hàng trăm đến hàng nghìn bệnh nhân tại nhiều trung tâm) nhằm khẳng định hiệu quả điều trị và an toàn so với chuẩn/giả dược để xin cấp phép lưu hành?",
    "options": [
      "Pha II (dò liều & hiệu quả sơ bộ)",
      "Pha III (Phase III clinical trial)",
      "Pha IV (giám sát hậu mãi sau khi thuốc đã lưu hành rộng rãi)",
      "Pha I (an toàn & dược động học trên nhóm nhỏ người tình nguyện)"
    ],
    "answer": 1,
    "explanation": "Phase III là thử nghiệm ngẫu nhiên đối chứng bản lề quy mô lớn để cấp phép; Phase IV theo dõi tác dụng phụ hiếm lâu dài sau khi bán ra thị trường."
  },
  {
    "id": "b7-120",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Một tạp chí đưa tin tỷ lệ suy giảm trí nhớ cao hơn rõ rệt ở những người ăn nhiều sô-cô-la đen tại một khảo sát nhỏ; nhưng hóa ra những người lớn tuổi hay quên ở viện dưỡng lão được tặng bánh kẹo/sô-cô-la mỗi ngày, tức yếu tố tuổi cao vừa gây sa sút trí tuệ vừa gắn với điều kiện nhận sô-cô-la. Bước phân tích đầu tiên cần làm là gì?",
    "options": [
      "Kiểm soát yếu tố nhiễu Tuổi (bằng phân tầng hoặc hồi quy đa biến) trước khi bàn đến chuyện sô-cô-la có tác động gì hay không",
      "Tính giá trị NNH ngay lập tức",
      "Khẳng định ngay theo Bradford Hill về tính hợp lý sinh học",
      "Lấy căn bậc hai của cỡ mẫu để loại tuổi"
    ],
    "answer": 0,
    "explanation": "Tuân thủ đúng bước 2 trong quy trình đánh giá nhân–quả: loại trừ nhiễu rõ ràng (tuổi) trước khi suy luận nguyên nhân."
  },
  {
    "id": "b7-121",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Trong nghiên cứu kiểm định tác dụng thuốc hạ đường huyết: 95% khoảng tin cậy của hiệu số trung bình HbA1c giữa thuốc mới và giả dược là [−0,95% ; −0,35%]. Nhận xét chính xác nhất là gì?",
    "options": [
      "Thuốc mới làm tăng HbA1c thêm 0,65%",
      "Không có ý nghĩa thống kê vì toàn bộ KTC mang dấu âm",
      "Thuốc mới làm giảm HbA1c từ 0,35% đến 0,95% so với giả dược và có ý nghĩa thống kê (vì KTC 95% của hiệu số KHÔNG chứa 0)",
      "Phải kiểm tra xem KTC 95% có chứa 1,0 hay không"
    ],
    "answer": 2,
    "explanation": "Với hiệu số (ARR, hiệu trung bình), giá trị không (null value) là 0! Toàn bộ đoạn [−0,95 ; −0,35] nằm dưới 0 tức giảm có ý nghĩa thống kê (p < 0,05)."
  },
  {
    "id": "b7-122",
    "lesson": 7,
    "source": "exam",
    "type": "case",
    "question": "Sau khi dùng nhiều loại thuốc thử nghiệm ngẫu nhiên, tác giả thực hiện thêm 20 phép phân tích phân nhóm hậu kiểm (Post-hoc subgroup analysis — theo cung hoàng đạo, tháng sinh, nhóm máu...) không nằm trong đề cương ban đầu và thấy nhóm \"sinh tháng 5\" có p = 0,03. Nguy cơ thống kê nào đang xảy ra?",
    "options": [
      "Đó là phát hiện đột phá mang tính nhân–quả theo Bradford Hill",
      "Lạm dụng kiểm định bội (Multiple testing): với α = 0,05, chạy 20 phép kiểm định ngẫu nhiên kỳ vọng trung bình có 20 × 0,05 = 1 dương tính giả tình cờ dù hoàn toàn không có tác dụng thật!",
      "Sai lầm loại II đang làm sai lệch kết quả",
      "Nghịch lý Simpson tuyệt đối"
    ],
    "answer": 1,
    "explanation": "P-hacking / Data dredging (kiểm định nhiều phân nhóm không đặt giả thuyết từ trước) làm phồng tỷ lệ Dương tính giả (Type I error)."
  },
  {
    "id": "b7-123",
    "lesson": 7,
    "source": "exam",
    "type": "method",
    "question": "Đặc tính nào khiến Thử nghiệm lâm sàng ngẫu nhiên có đối chứng (RCT) đứng đầu tháp bằng chứng nghiên cứu gốc?",
    "options": [
      "Vì RCT đánh giá được mọi phơi nhiễm độc hại chết người lên con người",
      "Chủ động kiểm soát thời điểm phơi nhiễm, làm mù giảm tối đa sai lệch đo lường, và phân bổ ngẫu nhiên cân bằng cả nhiễu đã biết lẫn chưa biết",
      "Vì RCT luôn có cỡ mẫu tối thiểu từ 1 triệu người trở lên",
      "Vì RCT có chi phí rẻ nhất trong tất cả các nghiên cứu"
    ],
    "answer": 1,
    "explanation": "RCT kiểm soát nhiễu tốt nhất nhờ randomization và kiểm soát sai lệch tốt nhất nhờ blinding/concealment (nhưng bị giới hạn bởi đạo đức, chi phí và ngoại suy thực tế)."
  },
  {
    "id": "b7-124",
    "lesson": 7,
    "source": "exam",
    "type": "recall",
    "question": "Tiêu chuẩn nào của Bradford Hill nhấn mạnh vào việc lặp lại kết quả tương tự bởi nhiều nhóm tác giả độc lập khác nhau, trên nhiều quần thể và bối cảnh địa lý khác nhau (như cả bác sĩ Anh, cựu chiến binh Mỹ, dân số Nhật đều thấy thuốc lá gây ung thư phổi)?",
    "options": [
      "Tính nhất quán / Hằng định (Consistency)",
      "Tính trình tự thời gian (Temporality)",
      "Tính đặc hiệu (Specificity)",
      "Thí nghiệm (Experiment)"
    ],
    "answer": 0,
    "explanation": "Consistency: phát hiện được tái khẳng định lặp đi lặp lại bởi nhiều nghiên cứu độc lập trên các quần thể và thiết kế khác nhau."
  },
  {
    "id": "b7-125",
    "lesson": 7,
    "source": "exam",
    "type": "calc",
    "question": "Một thử nghiệm so sánh 2 nhánh can thiệp song song tuyển tổng cộng 240 người; trong quá trình thực hiện dự kiến tỷ lệ bỏ theo dõi là 20%, nhà nghiên cứu muốn áp dụng cỡ mẫu phân tích sau cùng là 240 người. Theo công thức hiệu chỉnh mất mẫu trong thiết kế, tổng số người cần đưa vào phân ngẫu nhiên ban đầu là bao nhiêu?",
    "explanation": "n_tuyển = 240 / (1 − 0,20) = 240 / 0,80 = 300 người.",
    "options": [
      "300 người",
      "288 người",
      "320 người",
      "192 người"
    ],
    "answer": 0
  },
  {
    "id": "b8-01",
    "lesson": 8,
    "source": "slide",
    "type": "formula",
    "question": "Phân biệt ba đặc tính của tác nhân gây nhiễm (Trang 140–141): Khả năng gây nhiễm (Infectivity), Khả năng sinh bệnh (Pathogenicity) và Độc lực (Virulence) được đo lường tương ứng bằng công thức nào?",
    "options": [
      "Cả ba đều lấy mẫu số là tổng dân số trung bình giữa năm",
      "Gây nhiễm = Ca chết / Ca mắc; Sinh bệnh = Ca tiếp xúc / Dân số; Độc lực = Ca nhiễm / Ca tiếp xúc",
      "Độc lực = Ca không triệu chứng / Tổng ca nhiễm",
      "Gây nhiễm = Ca mới ở người tiếp xúc / Tổng người tiếp xúc (×100); Sinh bệnh = Ca có triệu chứng lâm sàng / Tổng ca nhiễm; Độc lực = Ca chết / Ca mắc (CFR)"
    ],
    "answer": 3,
    "explanation": "Trang 140–141: Infectivity là tỷ suất tấn công thứ phát; Pathogenicity là tỷ lệ ca nhiễm biểu hiện lâm sàng; Virulence đo khả năng gây bệnh nặng/chết (CFR = số chết / số mắc)."
  },
  {
    "id": "b8-02",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Theo bảng so sánh tác nhân trong bài giảng (Trang 141), bệnh nào có \"Khả năng gây nhiễm\" THẤP hoặc RẤT THẤP nhưng lại có \"Độc lực\" ở mức CAO?",
    "options": [
      "Bệnh Lao (gây nhiễm thấp, sinh bệnh thấp, độc lực cao) và Bệnh Phong (gây nhiễm rất thấp, sinh bệnh rất thấp, độc lực cao)",
      "Sởi và Thủy đậu",
      "Cúm mùa và Rubella",
      "Quai bị và Rubella"
    ],
    "answer": 0,
    "explanation": "Bảng trang 141: Độc lực CAO gồm Dại, Đậu mùa, Lao, Phong. Trong đó Lao (gây nhiễm & sinh bệnh thấp) và Phong (rất thấp) ít lây hơn nhiều nhưng gây di chứng/tử vong nặng nếu mắc; ngược lại Cúm mùa/Rubella gây nhiễm trung bình nhưng độc lực rất thấp."
  },
  {
    "id": "b8-03",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Sắp xếp thứ tự 6 mắt xích trong \"Dây chuyền lây\" của bệnh truyền nhiễm (Trang 142):",
    "options": [
      "Nguồn truyền nhiễm → Tác nhân → Vật chủ cảm thụ → Vector → Môi trường → Tử vong",
      "Tác nhân gây nhiễm → Nguồn truyền nhiễm → Đường bài xuất → Cách thức lây → Đường xâm nhập → Vật chủ cảm thụ",
      "Đường xâm nhập → Đường bài xuất → Nguồn truyền nhiễm → Tác nhân → Vật chủ",
      "Vật chủ → Môi trường → Không khí → Miễn dịch → Cách ly → Thanh toán"
    ],
    "answer": 1,
    "explanation": "Sơ đồ vòng tròn 6 mắt xích trang 142: Tác nhân gây nhiễm → Nguồn truyền nhiễm → Đường bài xuất → Cách thức lây → Đường xâm nhập → Vật chủ cảm thụ."
  },
  {
    "id": "b8-04",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Phân biệt ba đối tượng nguồn truyền nhiễm là người (Trang 143): Trường hợp bệnh nhân đã qua giai đoạn hồi phục nhưng vẫn mang và thải mầm bệnh rất lâu (điển hình là Mary Mallon – Typhoid Mary mang Salmonella typhi, hoặc Viêm gan B) gọi là gì?",
    "options": [
      "Người mang trùng mạn tính (Chronic carrier)",
      "Người lành mang trùng (Healthy carrier)",
      "Vật chủ trung gian cơ học",
      "Người bệnh thời kỳ cuối ủ bệnh"
    ],
    "answer": 0,
    "explanation": "Trang 143: Người lành mang trùng (nhiễm hoàn toàn không có triệu chứng như bại liệt, VGB, TCM); Người mang trùng mạn tính (mang trùng rất lâu sau hồi phục như thương hàn – Mary Mallon, VGB)."
  },
  {
    "id": "b8-05",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Thuật ngữ \"Zoonosis\" (Trang 144) dùng để chỉ nhóm bệnh nào và những ví dụ nào đúng trong bài giảng?",
    "options": [
      "Bệnh lây qua đường nước điều hòa như Legionnaires",
      "Bệnh lây truyền từ động vật có xương sống sang người trong điều kiện tự nhiên: bệnh brucella (bò, lợn), bệnh than (cừu), dịch hạch (gặm nhấm), bệnh dại (dơi, chó...)",
      "Bệnh lây truyền từ đất cát sang người như uốn ván, nấm histoplasmosis",
      "Bệnh chỉ lây duy nhất từ người sang người như đậu mùa"
    ],
    "answer": 1,
    "explanation": "Trang 144: Zoonosis là bệnh lây tự nhiên từ động vật có xương sống sang người (brucella, than, dịch hạch, dại). Còn histoplasmosis (đất) và Legionnaires (hệ thống nước nóng, điều hòa) có nguồn truyền nhiễm từ môi trường."
  },
  {
    "id": "b8-06",
    "lesson": 8,
    "source": "slide",
    "type": "method",
    "question": "Trong phân loại Cách thức lây truyền (Trang 145–147), bệnh lây qua \"Giọt nhỏ (droplet)\" (ho, hắt hơi, nói chuyện trong phạm vi < 2m như Ho gà, Não mô cầu, COVID-19) được xếp vào nhóm lây TRỰC TIẾP hay GIÁN TIẾP, còn bệnh Sởi qua hạt rất nhỏ lơ lửng không khí đi xa được xếp vào nhóm nào?",
    "options": [
      "Cả hai đều xếp vào lây truyền GIÁN TIẾP qua không khí",
      "Giọt nhỏ (< 2m) xếp vào TRỰC TIẾP; Không khí (hạt nhỏ lơ lửng đi xa như Sởi, bào tử nấm) xếp vào GIÁN TIẾP",
      "Cả hai đều xếp vào lây truyền TRỰC TIẾP",
      "Giọt nhỏ xếp vào GIÁN TIẾP qua vector; Sởi xếp vào TRỰC TIẾP"
    ],
    "answer": 1,
    "explanation": "Trang 145–146 nhấn mạnh rất rõ: Giọt nhỏ (droplet) chỉ lây trong phạm vi dưới 2m trước khi rơi xuống đất nên xếp vào nhóm LÂY TRỰC TIẾP (Ho gà, Não mô cầu, Covid-19); còn lây qua không khí (tiếp xúc xa > 2m, bụi/khí dung lơ lửng như Sởi, bào tử nấm) xếp vào LÂY GIÁN TIẾP."
  },
  {
    "id": "b8-07",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Phân biệt vai trò truyền bệnh của Vector sinh học và Vector cơ học (Trang 146):",
    "options": [
      "Vật chuyên chở (vehicle) như thức ăn, máu được gọi là vector sinh học",
      "Vector sinh học chỉ bám ở chân ruồi; Vector cơ học là muỗi Anopheles",
      "Vector sinh học: tác nhân có giai đoạn sinh trưởng/phát triển bên trong vector (bọ chét truyền dịch hạch, muỗi truyền sốt rét); Vector cơ học: chỉ mang mầm bệnh thụ động từ nơi này sang nơi khác (ruồi truyền lỵ trực khuẩn)",
      "Bệnh truyền qua đường da–niêm mạc bắt buộc phải qua vector sinh học"
    ],
    "answer": 2,
    "explanation": "Trang 146: Vector sinh học (bọ chét/dịch hạch, muỗi/sốt rét) có chu kỳ sinh học của mầm bệnh trong vector; Vector cơ học (ruồi/lỵ trực khuẩn) chỉ vận chuyển cơ học."
  },
  {
    "id": "b8-08",
    "lesson": 8,
    "source": "slide",
    "type": "calc",
    "question": "Theo công thức ngưỡng miễn dịch tập thể ngăn dịch xảy ra: r = R₀(1 − f) < 1 ⇔ f > 1 − 1/R₀ (Trang 149). Nếu một bệnh truyền nhiễm có hệ số lây nhiễm cơ bản R₀ = 5, tỷ lệ người có miễn dịch trong cộng đồng (f) tối thiểu phải vượt quá bao nhiêu để dịch không xảy ra?",
    "options": [
      "Trên 80% (f > 0,80)",
      "Trên 20%",
      "Trên 50%",
      "Trên 95%"
    ],
    "answer": 0,
    "explanation": "Trang 149: Khi R₀ = 5 → f > 1 − 1/5 = 1 − 0,20 = 0,80 (trên 80%)."
  },
  {
    "id": "b8-09",
    "lesson": 8,
    "source": "slide",
    "type": "calc",
    "question": "Áp dụng công thức f > 1 − 1/R₀: Nếu bệnh sởi có R₀ = 10 trong một quần thể, cần bao nhiêu phần trăm dân số có miễn dịch để đạt miễn dịch cộng đồng ngăn bùng phát dịch?",
    "options": [
      "Trên 75%",
      "Trên 90%",
      "Trên 85%",
      "Trên 50%"
    ],
    "answer": 1,
    "explanation": "f > 1 − 1/10 = 0,90 (trên 90%)."
  },
  {
    "id": "b8-10",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Phân biệt các hình thái và mức độ dịch (Trang 149–150): Dạng bệnh luôn tồn tại thường xuyên ở một địa phương hay nhóm dân số với tỷ suất mắc tương đối cao hơn vùng khác (ví dụ sốt rét vùng Tây Nguyên) gọi là gì; còn các ca rời rạc không liên hệ không gian – thời gian gọi là gì?",
    "options": [
      "Dịch bùng phát và Năm dịch",
      "Đại dịch (Pandemic) và Dịch theo mùa",
      "Tháng dịch và Mùa dịch",
      "Dịch địa phương (Endemic) và Các trường hợp tản phát (Sporadic)"
    ],
    "answer": 3,
    "explanation": "Trang 149–150: Dịch địa phương là bệnh luôn có tại địa phương/quần thể với tỷ suất tương đối cao; Tản phát là số ít ca rời rạc không liên hệ không gian & thời gian; Đại dịch lan rộng nhiều nước/tỷ lệ dân số lớn."
  },
  {
    "id": "b8-11",
    "lesson": 8,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập áp dụng công thức Trang 150: Trong 5 năm qua (60 tháng), tỉnh X có tổng cộng 3.000 ca bệnh sốt xuất huyết. Riêng năm 2025 có 960 ca. Tính Hệ số năm dịch (HSND) năm 2025 và kết luận:",
    "options": [
      "HSND = (960/12) / (3.000/60) = 80 / 50 = 1,60 > 1 → Năm 2025 là năm dịch",
      "HSND = 50 / 80 = 0,625 < 1 → Không phải năm dịch",
      "HSND = 960 / 3.000 = 0,32 < 1 → Không phải năm dịch",
      "HSND = 3.000 / 960 = 3,125 → Không tính được tháng dịch"
    ],
    "answer": 0,
    "explanation": "HSND = (Số bệnh mới mắc 1 năm / 12) / (Số bệnh mới mắc nhiều năm / tổng số tháng) = (960/12) / (3.000/60) = 80 / 50 = 1,60 > 1 → Năm 2025 được xem là năm dịch."
  },
  {
    "id": "b8-12",
    "lesson": 8,
    "source": "slide",
    "type": "calc",
    "question": "Áp dụng công thức Hệ số mùa dịch (HSMD – Trang 150): Trong năm có 730 ca bệnh tiêu chảy (trung bình ngày = 730/365 = 2 ca/ngày). Tháng 7 (31 ngày) ghi nhận 124 ca bệnh. Tính HSMD tháng 7 và kết luận:",
    "options": [
      "HSMD = 124 / 730 = 0,17 < 1 → Không phải tháng dịch",
      "HSMD = 2 / 4 = 0,5 < 1 → Bình thường",
      "HSMD = 124 / 365 = 0,34",
      "HSMD = (124/31) / (730/365) = 4 / 2 = 2,0 > 1 → Tháng 7 là tháng dịch"
    ],
    "answer": 3,
    "explanation": "HSMD = (Số ca tháng / số ngày tháng đó) / (Số ca 1 năm / 365) = (124/31) / (730/365) = 4 / 2 = 2,0 > 1 → Tháng 7 là tháng dịch (nhiều tháng dịch liền nhau tạo thành mùa dịch)."
  },
  {
    "id": "b8-13",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Về khả năng tồn tại của tác nhân gây bệnh bên ngoài cơ thể (Trang 151), nhóm vi sinh vật nào tồn tại LÂU, nhóm nào KHÁ LÂU và nhóm nào MAU CHẾT?",
    "options": [
      "Tất cả virus đường hô hấp đều tồn tại lâu ngoài môi trường như nha bào uốn ván",
      "Lâu: Sởi, cúm, dại; Mau: Uốn ván, trực khuẩn than",
      "Lâu: Bệnh lậu, giang mai; Khá lâu: Lao, uốn ván",
      "Lâu: Lao, trực khuẩn than, uốn ván; Khá lâu: Virus viêm gan, thương hàn, bạch hầu, bại liệt; Mau: Sởi, cúm, dại, tác nhân lây qua tình dục"
    ],
    "answer": 3,
    "explanation": "Trang 151: Tồn tại LÂU: Lao, than, uốn ván; KHÁ LÂU: virus viêm gan, thương hàn, bạch hầu, bại liệt; MAU: sởi, cúm, dại và STIs."
  },
  {
    "id": "b8-14",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Theo ví dụ về \"cảm nhiễm 1\" và \"cảm nhiễm 2\" khi tác nhân xâm nhập vật chủ mới (Trang 151), phát biểu nào đúng?",
    "options": [
      "Cả hai đều có vị trí cảm nhiễm đầu tiên là da – niêm mạc sinh dục",
      "Cả hai đều chỉ gây bệnh tại chỗ xâm nhập",
      "Trực khuẩn bạch hầu chỉ có vị trí cảm nhiễm duy nhất là hầu họng; Virus bại liệt có vị trí cảm nhiễm 1 là niêm mạc tiêu hóa và vị trí cảm nhiễm 2 là chất xám sừng trước tủy sống",
      "Virus bại liệt chỉ cảm nhiễm tại hầu họng; Trực khuẩn bạch hầu xâm nhập sừng trước tủy sống"
    ],
    "answer": 2,
    "explanation": "Slide trang 151 nêu đúng hai ví dụ kinh điển này: Bạch hầu chỉ cảm nhiễm ở hầu họng; Bại liệt cảm nhiễm 1 ở niêm mạc tiêu hóa, cảm nhiễm 2 ở chất xám sừng trước tủy sống."
  },
  {
    "id": "b8-15",
    "lesson": 8,
    "source": "slide",
    "type": "case",
    "question": "Phân loại các cấp độ dự phòng (Trang 152–153): Hoạt động sàng lọc phát hiện sớm ung thư cổ tử cung (Pap smear), tầm soát tăng huyết áp, hoặc khám phát hiện sớm K vú thuộc cấp độ dự phòng nào? Còn việc điều trị sớm và triệt để một bệnh nhân lao phổi có ý nghĩa đặc biệt gì?",
    "options": [
      "Sàng lọc bệnh không lây là Dự phòng cấp II; Điều trị sớm bệnh nhân truyền nhiễm vừa là Dự phòng cấp II cho người bệnh vừa là Dự phòng cấp I (loại bỏ nguồn lây) cho cộng đồng",
      "Sàng lọc là Dự phòng cấp III; Tiêm vaccine là Dự phòng cấp II",
      "Cả hai đều là Dự phòng cấp III",
      "Sàng lọc là Dự phòng cấp I; Điều trị sớm là Dự phòng cấp III"
    ],
    "answer": 0,
    "explanation": "Trang 153: Dự phòng cấp II nhằm phát hiện sớm & điều trị kịp thời (sàng lọc THA, K vú, K CTC, K TTL). Với BTN, điều trị sớm triệt để vừa là cấp 2 (giảm hậu quả cho BN) vừa là cấp 1 (loại bỏ nguồn truyền nhiễm cho cộng đồng)."
  },
  {
    "id": "b8-16",
    "lesson": 8,
    "source": "slide",
    "type": "method",
    "question": "Trong kiểm soát 4 nhóm bệnh truyền nhiễm (Trang 155–161), chiến lược ƯU TIÊN tác động vào mắt xích nào cho từng nhóm bệnh là ĐÚNG NHẤT?",
    "options": [
      "Máu: Mắt xích 1 (Cách ly tuyệt đối mọi động vật hoang dã); Da-niêm mạc: Mắt xích 2 (Phun hóa chất diệt muỗi)",
      "Cả 4 nhóm đều chỉ ưu tiên duy nhất mắt xích 1",
      "Hô hấp: Mắt xích 2 (Diệt ruồi); Tiêu hóa: Mắt xích 3 (Vaccine bắt buộc mọi bệnh)",
      "Hô hấp: Mắt xích 3 (TCMR/Vaccine); Tiêu hóa: Mắt xích 2 (Yếu tố trung gian phân-nước-rác-VSATTP-ruồi); Máu: Mắt xích 2 (Diệt vector/muỗi, an toàn tiêm truyền); Da-niêm mạc: Mắt xích 3 (Truyền thông GDSK)"
    ],
    "answer": 3,
    "explanation": "Ghi nhớ khung màu xanh dương ở cuối mỗi nhóm trên các trang 156, 157, 159, 161: Hô hấp → Mắt xích 3 (TCMR); Tiêu hóa → Mắt xích 2 (trung gian); Máu → Mắt xích 2 (trung gian); Da-niêm mạc → Mắt xích 3 (TT-GDSK)."
  },
  {
    "id": "b8-17",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Các thông số dây chuyền lây chính xác của bệnh Sốt xuất huyết Dengue (Trang 158) gồm:",
    "options": [
      "Tác nhân: Clostridium tetani; Nguồn: Ruột động vật/đất cát; Ủ bệnh: 1–2 tuần",
      "Tác nhân: Myxovirus A, B, C; Cách lây: Giọt nhỏ; Ủ bệnh: 1–2 ngày",
      "Tác nhân: Salmonella typhi; Cách lây: Phân–miệng; Ủ bệnh: 8–14 ngày",
      "Tác nhân: Flavivirus (Dengue 1–4); Nguồn: Người; Bài xuất: Muỗi đốt từ máu; Cách lây: Vector muỗi Aedes; Xâm nhập: Máu; Ủ bệnh: 4–7 ngày (3–14 ngày)"
    ],
    "answer": 3,
    "explanation": "Trang 158: SXH Dengue do Flavivirus (Dengue 1–4), vector muỗi Aedes, ủ bệnh 4–7 ngày (3–14 ngày). Các lựa chọn khác là của Thương hàn, Uốn ván và Cúm."
  },
  {
    "id": "b8-18",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Đặc điểm miễn dịch và tính cảm thụ của nhóm bệnh lây qua ĐƯỜNG DA – NIÊM MẠC (như Uốn ván, Lậu, Giun móc – Trang 160) khác biệt với nhóm ĐƯỜNG HÔ HẤP ở điểm nào?",
    "options": [
      "Đường da–niêm mạc lây chủ yếu qua muỗi đốt và tạo miễn dịch bền vững suốt đời",
      "Đường hô hấp không có miễn dịch thu được",
      "Đường hô hấp chỉ xảy ra vào mùa hè; Đường da–niêm mạc chỉ xảy ra vào mùa đông",
      "Đường hô hấp có tính cảm thụ cao và miễn dịch thường bền vững; Đường da–niêm mạc không cần vector, tính cảm thụ cao nhưng miễn dịch KHÔNG bền vững và phụ thuộc nhiều vào ý thức vệ sinh"
    ],
    "answer": 3,
    "explanation": "Trang 155 & 160: Nhóm hô hấp tính cảm thụ cao và miễn dịch bền vững; nhóm da–niêm mạc không cần vector, cảm thụ cao nhưng miễn dịch không bền vững, phụ thuộc nhiều vào ý thức vệ sinh."
  },
  {
    "id": "b8-19",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Trong một lớp học có 40 học sinh chưa có miễn dịch với bệnh sởi. Một học sinh (ca nguyên phát) bị sởi đi học và lây cho 18 bạn khác trong lớp, trong đó 16 bạn có biểu hiện sốt phát ban đặc trưng và 2 bạn chỉ xét nghiệm dương tính không triệu chứng (không có ca tử vong). Tính Khả năng gây nhiễm (tấn công thứ phát) và Khả năng sinh bệnh của sởi trong ổ dịch này:",
    "options": [
      "Gây nhiễm = 2/18 = 11,1% ; Sinh bệnh = 16/40 = 40,0%",
      "Gây nhiễm = 18/39 = 46,2% ; Sinh bệnh = 16/18 = 88,9%",
      "Gây nhiễm = 18/40 = 45,0% ; Sinh bệnh = 16/39 = 41,0%",
      "Gây nhiễm = 16/40 = 40,0% ; Sinh bệnh = 18/39 = 46,2%"
    ],
    "answer": 1,
    "explanation": "Trừ 1 ca nguyên phát, còn 39 người tiếp xúc. Tấn công thứ phát (Khả năng gây nhiễm) = 18 / 39 = 46,15% ≈ 46,2%. Khả năng sinh bệnh = Ca có triệu chứng lâm sàng / Tổng số ca nhiễm = 16 / 18 = 88,9%."
  },
  {
    "id": "b8-20",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Một đợt bùng phát bệnh dại ghi nhận 20 người bị nhiễm phát bệnh lâm sàng và cả 20 người đều tử vong. Tỷ suất chết ác tính (CFR – đo lường độc lực) bằng bao nhiêu?",
    "options": [
      "0,02%",
      "100%",
      "20%",
      "50%"
    ],
    "answer": 1,
    "explanation": "CFR = (Số ca chết vì bệnh / Số ca mắc bệnh) × 100 = (20/20) × 100 = 100%, phản ánh độc lực cực cao của virus dại (đồ thị trang 141 cho thấy hầu hết ca dại tiến triển đến chết)."
  },
  {
    "id": "b8-21",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Trong hai mô hình \"Tam giác dịch tễ\" và \"Đòn cân dịch tễ\" (Trang 139), ba yếu tố tương tác tạo nên quá trình sinh bệnh truyền nhiễm là:",
    "options": [
      "Tác nhân – Vật chủ – Môi trường",
      "Sai lệch – Nhiễu – Cơ hội",
      "Con người – Nơi chốn – Thời gian",
      "Cấp I – Cấp II – Cấp III"
    ],
    "answer": 0,
    "explanation": "Trang 139: Tam giác dịch tễ và Đòn cân dịch tễ (Môi trường là điểm tựa giữ cân bằng giữa Vật chủ và Tác nhân) đều gồm 3 yếu tố: Tác nhân, Vật chủ và Môi trường."
  },
  {
    "id": "b8-22",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Một nhà hàng thuê một đầu bếp mới; 3 tuần sau có 12 thực khách mắc bệnh thương hàn dù đầu bếp này hoàn toàn khỏe mạnh, chưa từng có triệu chứng sốt tiêu chảy gần đây (nhưng từng mắc thương hàn nhiều năm trước và vẫn thải Salmonella typhi qua phân). Đầu bếp này đóng vai trò nào trong dây chuyền lây?",
    "options": [
      "Vector sinh học",
      "Người mang trùng mạn tính (hoặc người lành mang trùng – nguồn truyền nhiễm đặc biệt nguy hiểm cần chú ý ở nhóm đầu bếp chế biến thực phẩm)",
      "Vật chủ cảm thụ",
      "Đường xâm nhập"
    ],
    "answer": 1,
    "explanation": "Trang 143 & 157 nhấn mạnh trong phòng chống bệnh lây đường tiêu hóa phải đặc biệt chú ý phát hiện khối người lành mang trùng / người mang trùng mạn tính làm nghề chế biến thực phẩm (đầu bếp, giống trường hợp Mary Mallon)."
  },
  {
    "id": "b8-23",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Phân biệt các cấp độ dự phòng cho 3 hoạt động chăm sóc bệnh nhân đái tháo đường: (1) Tập thể dục & ăn uống lành mạnh từ khi khỏe mạnh; (2) Xét nghiệm đường huyết định kỳ phát hiện sớm tiền đái tháo đường; (3) Phục hồi chức năng bàn chân và tập đi cho bệnh nhân đã cắt cụt chi do biến chứng đái tháo đường:",
    "options": [
      "(1) Cấp II ; (2) Cấp I ; (3) Cấp III",
      "(1) Cấp I ; (2) Cấp III ; (3) Cấp II",
      "Cả ba đều thuộc Dự phòng cấp I",
      "(1) Cấp I ; (2) Cấp II ; (3) Cấp III"
    ],
    "answer": 3,
    "explanation": "Nâng cao sức khỏe, ngăn ngừa yếu tố nguy cơ ở người khỏe là Cấp I; Phát hiện sớm – điều trị kịp thời ngăn biến chứng là Cấp II; Hạn chế di chứng – phục hồi chức năng ở giai đoạn trễ là Cấp III."
  },
  {
    "id": "b8-24",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Khái niệm \"Kiểm soát (Control) bệnh truyền nhiễm\" trong Dịch tễ học được định nghĩa là gì? (Trang 153)",
    "options": [
      "Giảm số mới mắc và số hiện mắc của bệnh truyền nhiễm xuống ở mức thấp không còn là vấn đề sức khỏe cộng đồng",
      "Tiêu diệt vĩnh viễn tác nhân gây bệnh trên toàn cầu như bệnh đậu mùa",
      "Chỉ tập trung dự phòng cấp III ở bệnh viện tuyến trung ương",
      "Cách ly 100% dân số trong 3 năm"
    ],
    "answer": 0,
    "explanation": "Trang 153: Kiểm soát (Control) là giảm số mới mắc và số hiện mắc xuống mức thấp không còn là vấn đề sức khỏe cộng đồng, dựa trên 3 nguyên tắc: tác động đồng thời cả 3 mắt xích (có trọng tâm), phối hợp cả 3 cấp dự phòng (cấp I làm trọng tâm, cấp II làm quan trọng) và kết hợp giám sát chủ động với chống dịch."
  },
  {
    "id": "b8-25",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Hình thức miễn dịch đặc hiệu thu được khi trẻ sơ sinh nhận kháng thể IgG qua nhau thai từ mẹ hoặc khi người bị chó dại cắn được tiêm huyết thanh kháng dại (SAR) được phân loại là gì? (Trang 142)",
    "options": [
      "Miễn dịch thu được đặc hiệu THỤ ĐỘNG",
      "Miễn dịch tập thể nhân tạo",
      "Miễn dịch không đặc hiệu do yếu tố di truyền",
      "Miễn dịch thu được đặc hiệu CHỦ ĐỘNG"
    ],
    "answer": 0,
    "explanation": "Trang 142: Miễn dịch thu được đặc hiệu gồm: Chủ động (đáp ứng kháng thể do nhiễm tự nhiên hoặc chủng ngừa vaccine) và Thụ động (nhận kháng thể có sẵn từ mẹ hoặc tiêm kháng độc tố/huyết thanh)."
  },
  {
    "id": "b8-26",
    "lesson": 8,
    "source": "exam",
    "type": "method",
    "question": "Trong các bệnh lây truyền từ động vật qua người qua đường máu (như sốt xuất huyết rừng, dịch hạch, viêm não Nhật Bản), đặc điểm dịch tễ nào sau đây đúng khi áp dụng biện pháp phòng chống? (Trang 158–159)",
    "options": [
      "Người bệnh thường không phải là nguồn truyền nhiễm nguy hiểm nhất trong tự nhiên vì bệnh có ổ bệnh thiên nhiên ở động vật hoang dã/vật nuôi; cần giám sát chỉ số vector (chỉ số muỗi, bọ chét, chuột) và phối hợp bác sĩ thú y",
      "Chỉ cần cách ly người bệnh trong 2 ngày là thanh toán hoàn toàn ổ bệnh thiên nhiên",
      "Vaccine là biện pháp duy nhất và không cần kiểm soát vector",
      "Bệnh không phụ thuộc theo mùa hay địa phương"
    ],
    "answer": 0,
    "explanation": "Trang 158–159: Bệnh lây đường máu thường có tính địa phương & theo mùa, có ổ bệnh thiên nhiên; với bệnh truyền từ động vật qua người thì người bệnh không phải NTN nguy hiểm và phải phối hợp thú y, giám sát chỉ số muỗi/bọ chét/chuột."
  },
  {
    "id": "b8-27",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Trong phòng chống các bệnh lây qua ĐƯỜNG DA – NIÊM MẠC (như bệnh than từ gia súc, uốn ván, bệnh hoa liễu), biện pháp nào thuộc kiểm soát \"Nguồn truyền nhiễm\" được nêu trong bài giảng (Trang 160)?",
    "options": [
      "Đặt lưới chống muỗi toàn bộ khu dân cư",
      "Khử trùng không khí bằng tia cực tím ở mọi hộ gia đình",
      "Xây dựng nhà tiêu hai ngăn",
      "Phối hợp bác sĩ thú y điều trị/tiêu hủy gia súc bệnh, kiểm dịch thịt bán ngoài thị trường, thuộc da đúng quy trình, phát hiện sớm và cách ly người bệnh"
    ],
    "answer": 3,
    "explanation": "Trang 160 liệt kê cụ thể biện pháp với NTN nhóm da–niêm mạc: phối hợp thú y điều trị/giết xử trí động vật bệnh, phát hiện sớm/cách ly người bệnh, kiểm dịch thịt ngoài thị trường, thuộc da đúng quy trình (tránh bào tử than)."
  },
  {
    "id": "b8-28",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Theo công thức R₀ = (Số lần tiếp xúc / đơn vị thời gian) × (Xác suất lây / 1 lần tiếp xúc) × (Thời gian truyền nhiễm) (Trang 149): Nếu một chiến dịch đeo khẩu trang và rửa tay làm giảm xác suất lây mỗi lần tiếp xúc đi một nửa (1/2) và việc giãn cách làm giảm số lần tiếp xúc xuống còn 2/3, còn thời gian truyền nhiễm không đổi, thì R₀ mới bằng bao nhiêu phần R₀ ban đầu?",
    "options": [
      "1/6 R₀ ban đầu",
      "1/3 R₀ ban đầu",
      "1/2 R₀ ban đầu",
      "2/3 R₀ ban đầu"
    ],
    "answer": 1,
    "explanation": "R₀ mới = (2/3) × (1/2) × 1 × R₀ = 1/3 R₀ ban đầu. Nếu R₀ ban đầu là 2,7 thì sau can thiệp R₀ mới giảm xuống 0,9 < 1, dịch tự tắt!"
  },
  {
    "id": "b8-29",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Ngưỡng miễn dịch tập thể (trang 148) được giảng dạy trong slide đối với hai bệnh truyền nhiễm phổ biến nào có số liệu cụ thể lần lượt là 85–90% và 70%?",
    "options": [
      "Rubella (85–90%) và Bạch hầu (70%)",
      "COVID-19 (95%) và Tả (70%)",
      "Uốn ván (90%) và Dại (70%)",
      "Thương hàn (85%) và Lao (70%)"
    ],
    "answer": 0,
    "explanation": "Slide trang 148 ghi rõ dưới công thức Trình độ miễn dịch tập thể: \"Rubella (85-90%); Bạch hầu (70%)\"."
  },
  {
    "id": "b8-30",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Dựa vào bảng đối chiếu cách thức lây để chọn biện pháp khống chế (Trang 147): Nếu một bệnh truyền nhiễm lây chủ yếu theo con đường TRỰC TIẾP (như giang mai, lậu, sởi tiếp xúc gần), trọng tâm khống chế khác gì so với bệnh lây GIÁN TIẾP?",
    "options": [
      "Cả hai đều không cần xử lý nguồn truyền nhiễm",
      "Lây trực tiếp: tập trung xử lý nguồn truyền nhiễm (phát hiện, điều trị sớm, cách ly); Lây gián tiếp: tập trung cắt đứt yếu tố trung gian (ngủ mùng, ăn sạch, uống sạch, dùng bơm kim tiêm một lần)",
      "Lây trực tiếp không thể khống chế được",
      "Lây trực tiếp: diệt muỗi và ruồi; Lây gián tiếp: không cần xử lý nước"
    ],
    "answer": 1,
    "explanation": "Slide trang 147: \"Lây trực tiếp: xử lý nguồn truyền nhiễm; Lây gián tiếp: ngủ mùng, ăn sạch, uống sạch, cung cấp bơm kim/tiêm một lần\"."
  },
  {
    "id": "b8-31",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Bốn yếu tố chủ yếu giúp tỷ lệ bệnh truyền nhiễm suy giảm đáng kể trên thế giới trong thế kỷ qua (đặc biệt ở các nước phát triển – Trang 137) là:",
    "options": [
      "Chỉ do xây dựng thêm bệnh viện hồi sức",
      "Chỉ do phát minh thuốc kháng virus mới gần đây",
      "Tiêm chủng phòng bệnh, Liệu pháp kháng sinh, Nâng cao chế độ dinh dưỡng, và Cải thiện vệ sinh / nhà ở",
      "Do sự xuất hiện của các bệnh mạn tính không lây"
    ],
    "answer": 2,
    "explanation": "Trang 137 liệt kê 4 yếu tố: Tiêm chủng, Kháng sinh, Dinh dưỡng và Cải thiện vệ sinh/nhà ở."
  },
  {
    "id": "b8-32",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Theo phân loại tác nhân truyền nhiễm ở trang 139, cặp \"Nhóm tác nhân – Ví dụ bệnh\" nào sau đây ĐÚNG hoàn toàn?",
    "options": [
      "Đơn bào: Bệnh dại, sởi; Virus: Giun sán",
      "Vi nấm: Sốt ve mò; Rickettsia: Candida, Aspergillus",
      "Rickettsia: Sốt Q, sốt ve mò; Đơn bào: Amib, sốt rét; Vi khuẩn: Lao, thương hàn; Virus: HIV/AIDS, viêm gan, cúm, SARS-CoV-2",
      "Rickettsia: Sốt rét, Amib; Đơn bào: Lao, thương hàn"
    ],
    "answer": 2,
    "explanation": "Trang 139: Vi khuẩn (Lao, thương hàn), Virus (HIV/AIDS, viêm gan, cúm, SARS-CoV-2), Rickettsia (Sốt Q, sốt ve mò), Vi nấm (Candida, Aspergillus), Đơn bào (Amib, sốt rét), Giun sán."
  },
  {
    "id": "b8-33",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Phân biệt mức độ trầm trọng khi mắc bệnh (Trang 141): Đường phân bố mức độ trầm trọng từ \"Không biểu hiện → Nhẹ → Vừa → Nặng → Chết\" của bệnh LAO, bệnh SỞI và bệnh DẠI khác nhau như thế nào?",
    "options": [
      "Lao có tỷ lệ chết gần 100% ở mọi người nhiễm; Dại chủ yếu không biểu hiện",
      "Lao (bại liệt, não mô cầu): đa số ở mức không biểu hiện/nhẹ; Sởi (thủy đậu): trải đều từ vừa đến nặng; Dại (Ebola, viêm não amib): hầu hết tiến triển nặng và tử vong",
      "Sởi đa số hoàn toàn không có triệu chứng",
      "Cả 3 bệnh có mức độ trầm trọng giống hệt nhau"
    ],
    "answer": 1,
    "explanation": "Biểu đồ thanh trang 141 minh họa rõ: Lao (phần lớn nhẹ/ẩn), Sởi (đa số lâm sàng rõ vừa–nặng), Dại/Ebola (gần như toàn bộ dải màu sẫm chết)."
  },
  {
    "id": "b8-34",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Theo bảng so sánh Trang 141, hai bệnh truyền nhiễm nào vừa có \"Khả năng gây nhiễm\" CAO, vừa có \"Khả năng gây bệnh (sinh bệnh)\" CAO?",
    "options": [
      "Cúm mùa và Bệnh Phong",
      "Bệnh Lao và Bệnh Phong",
      "Bại liệt và Rubella",
      "Đậu mùa và Sởi (và Thủy đậu cũng có gây nhiễm cao & sinh bệnh cao)"
    ],
    "answer": 3,
    "explanation": "Bảng trang 141: Đậu mùa, Sởi và Thủy đậu đều đứng ở hàng CAO ở cả 2 cột Khả năng gây nhiễm và Khả năng gây bệnh."
  },
  {
    "id": "b8-35",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Bệnh truyền nhiễm duy nhất trong lịch sử y học chỉ có NGƯỜI là nguồn truyền nhiễm duy nhất và đã được loại trừ hoàn toàn trên toàn cầu vào năm nào? (Trang 143)",
    "options": [
      "Bệnh Sởi, loại trừ năm 1988",
      "Bệnh Đậu mùa, loại trừ năm 1979",
      "Bệnh Bại liệt, loại trừ năm 1950",
      "Bệnh Lao, loại trừ năm 2000"
    ],
    "answer": 1,
    "explanation": "Trang 143: \"Người là nguồn truyền nhiễm duy nhất cho virus đậu mùa, bệnh đậu mùa đã được loại trừ 1979\"."
  },
  {
    "id": "b8-36",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Bệnh Legionnaires (viêm phổi do vi khuẩn Legionella pneumophila) và bệnh viêm phổi do nấm Histoplasmosis là ví dụ điển hình cho loại nguồn truyền nhiễm nào? (Trang 144)",
    "options": [
      "Nguồn truyền nhiễm từ MÔI TRƯỜNG / vật vô sinh (hệ thống nước nóng, điều hòa không khí, phun sương cho Legionella; đất cát cho nấm)",
      "Lây truyền qua vector muỗi Aedes",
      "Bệnh di truyền lặn trên nhiễm sắc thể thường",
      "Nguồn truyền nhiễm duy nhất từ người lành mang trùng"
    ],
    "answer": 0,
    "explanation": "Trang 144: Thực vật, đất cát, nước là môi trường chứa/nhân lên tác nhân gây bệnh (Histoplasmosis ở đất; Legionella trong hệ thống nước nóng, điều hòa, phun sương)."
  },
  {
    "id": "b8-37",
    "lesson": 8,
    "source": "slide",
    "type": "method",
    "question": "Theo bảng phân loại Cách thức lây truyền trang 147, những đường lây nào sau đây đều thuộc nhóm TRỰC TIẾP?",
    "options": [
      "Qua ruồi nhặng và thực phẩm để nguội",
      "Sờ, hôn, giao hợp, sinh con/cho bú, không khí (tiếp xúc gần < 2m), truyền máu, qua nhau thai, ghép tạng",
      "Qua vector muỗi đốt và qua nguồn nước ô nhiễm",
      "Qua bụi mịn lơ lửng truyền xa > 10m trong tòa nhà"
    ],
    "answer": 1,
    "explanation": "Danh sách cột Trực tiếp trang 147: Sờ, Hôn, Giao hợp, Tiếp xúc khác (sinh con, cho bú, vật dụng y khoa), Không khí (tiếp xúc gần), Truyền máu, Nhau thai, Ghép tạng."
  },
  {
    "id": "b8-38",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Thông số dây chuyền lây chuẩn của bệnh CÚM (Trang 155) và bệnh THƯƠNG HÀN (Trang 157) tương ứng là:",
    "options": [
      "Cúm ưu tiên mắt xích 2; Thương hàn ưu tiên mắt xích 3",
      "Cả hai đều có ổ chứa tự nhiên ở ruột động vật đất cát",
      "Cúm: Flavivirus; ủ bệnh 8–14 ngày | Thương hàn: Clostridium tetani; ủ bệnh 1–2 ngày",
      "Cúm: Myxovirus A, B, C; ủ bệnh 1–2 ngày; bài xuất & xâm nhập đường hô hấp (giọt nhỏ) | Thương hàn: Salmonella typhi; ủ bệnh 8–14 ngày (3–60 ngày); lây phân–miệng"
    ],
    "answer": 3,
    "explanation": "Trang 155 & 157: Cúm (Myxovirus A, B, C; ủ bệnh 1–2 ngày; giọt nhỏ tiếp xúc gần); Thương hàn (Salmonella typhi; ủ bệnh 8–14 ngày, dao động 3–60 ngày; phân–miệng)."
  },
  {
    "id": "b8-39",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Dây chuyền lây của bệnh UỐN VÁN (Trang 160) có điểm gì đặc biệt so với Cúm và Thương hàn?",
    "options": [
      "Tác nhân Clostridium tetani cư trú ở ruột động vật, bài xuất theo phân ra đất cát chứa mầm bệnh và xâm nhập qua VẾT THƯƠNG DA/NIÊM MẠC (ủ bệnh 1–2 tuần), không lây trực tiếp từ người bệnh sang người lành và miễn dịch sau mắc không bền",
      "Lây qua muỗi Aedes truyền bệnh",
      "Tạo miễn dịch bền vững suốt đời sau 1 lần nhiễm tự nhiên không cần tiêm nhắc",
      "Lây qua giọt nhỏ đường hô hấp dưới 2m"
    ],
    "answer": 0,
    "explanation": "Trang 160: Uốn ván (Clostridium tetani, nguồn ruột động vật/đất cát, xâm nhập vết thương da niêm mạc, ủ bệnh 1–2 tuần)."
  },
  {
    "id": "b8-40",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Áp dụng công thức ngưỡng miễn dịch cộng đồng f > 1 − 1/R₀: Với các tác nhân có R₀ lần lượt bằng 2, 4, 8 và 12, tỷ lệ tối thiểu dân số cần có miễn dịch để ngăn dịch bùng phát lần lượt là:",
    "options": [
      "66,7% ; 80,0% ; 90,0% và 99,0%",
      "50,0% ; 25,0% ; 12,5% và 8,3%",
      "20,0% ; 40,0% ; 80,0% và 95,0%",
      "50,0% ; 75,0% ; 87,5% và 91,7%"
    ],
    "answer": 3,
    "explanation": "1 - 1/2 = 50,0%; 1 - 1/4 = 75,0%; 1 - 1/8 = 87,5%; 1 - 1/12 = 91,67% ≈ 91,7%."
  },
  {
    "id": "b8-41",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Trong 5 năm (60 tháng), huyện M ghi nhận 4.800 ca bệnh tay chân miệng. Riêng năm 2025 ghi nhận 1.200 ca. Tính Hệ số năm dịch (HSND) năm 2025 và kết luận:",
    "options": [
      "HSND = 80 / 100 = 0,80 < 1 → Không phải năm dịch",
      "HSND = 120 / 60 = 2,0",
      "HSND = 1.200 / 4.800 = 0,25 < 1 → Bình thường",
      "HSND = (1.200/12) / (4.800/60) = 100 / 80 = 1,25 > 1 → Năm 2025 là năm dịch"
    ],
    "answer": 3,
    "explanation": "Trung bình tháng năm 2025 = 1.200/12 = 100 ca/tháng; Trung bình tháng 5 năm = 4.800/60 = 80 ca/tháng. HSND = 100/80 = 1,25 > 1 → Năm dịch."
  },
  {
    "id": "b8-42",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Một tỉnh có 730 ca sốt xuất huyết trong cả năm (trung bình 2 ca/ngày). Riêng tháng 6 (30 ngày) có 90 ca bệnh mới. Tính Hệ số mùa dịch (HSMD) tháng 6:",
    "options": [
      "HSMD = 90 / 730 = 0,12 < 1 → Không phải tháng dịch",
      "HSMD = (90/30) / (730/365) = 3 / 2 = 1,50 > 1 → Tháng 6 là tháng dịch",
      "HSMD = 2 / 3 = 0,67",
      "HSMD = 90 / 365 = 0,25"
    ],
    "answer": 1,
    "explanation": "Số ca trung bình ngày tháng 6 = 90/30 = 3 ca/ngày. Trung bình ngày cả năm = 730/365 = 2 ca/ngày. HSMD = 3/2 = 1,50 > 1 → Tháng dịch."
  },
  {
    "id": "b8-43",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Trong một gia đình có 6 người chưa từng tiêm vắc-xin thủy đậu. Một trẻ đi học mắc thủy đậu về lây cho 4 người khác trong nhà; cả 4 người bị lây đều nổi bóng nước điển hình (không ai tử vong). Tính Khả năng gây nhiễm (tấn công thứ phát), Khả năng sinh bệnh và Độc lực (CFR) trong ổ dịch gia đình này:",
    "options": [
      "Gây nhiễm = 4/4 = 100% ; Sinh bệnh = 4/5 = 80% ; Độc lực = 0%",
      "Gây nhiễm = 4/5 = 80% ; Sinh bệnh = 4/4 = 100% ; Độc lực (CFR) = 0%",
      "Gây nhiễm = 5/6 = 83,3% ; Sinh bệnh = 4/5 = 80% ; Độc lực = 20%",
      "Gây nhiễm = 4/6 = 66,7% ; Sinh bệnh = 5/6 = 83,3% ; Độc lực = 0%"
    ],
    "answer": 1,
    "explanation": "Trừ 1 ca nguyên phát đầu tiên, có 5 người tiếp xúc cảm thụ: lây 4/5 = 80% (tấn công thứ phát); cả 4 ca nhiễm đều có triệu chứng = 100% (sinh bệnh); 0 tử vong = 0% (CFR)."
  },
  {
    "id": "b8-44",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Tại một khu vực trước đây chưa từng ghi nhận ca bệnh sốt vàng nào, nay bất ngờ xuất hiện 3 ca bệnh sốt vàng nội địa trong vòng 2 tuần. Theo tiêu chí xác định dịch ở trang 149, tình huống này có được xem là CÓ DỊCH không?",
    "options": [
      "Không, vì 3 ca quá ít so với 1.000 dân",
      "Chỉ gọi là dịch khi lan sang ít nhất 3 châu lục",
      "Không, phải đợi trên 100 ca mới được công bố dịch",
      "Có dịch — vì đối với bệnh trước đây địa phương hoàn toàn chưa từng có, đôi khi chỉ cần một số ít trường hợp xảy ra tại chỗ cũng đủ kết luận là có dịch"
    ],
    "answer": 3,
    "explanation": "Trang 149: \"Đôi khi chỉ cần một số ít trường hợp bệnh xảy ra ở một địa phương mà trước đây bệnh không có cũng đủ kết luận là có dịch\"."
  },
  {
    "id": "b8-45",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Tình huống truyền bệnh: Một bệnh nhân bị viêm gan B làm phơi nhiễm cho nhân viên y tế qua kim tiêm dính máu; một trẻ sơ sinh lây Rubella từ mẹ qua bánh nhau trong thai kỳ; một người bị sốt rét do muỗi Anopheles đốt. Đường bài xuất chung của tác nhân ở nguồn lây trong cả ba tình huống trên là từ đâu? (Trang 144)",
    "options": [
      "Từ MÁU (mầm bệnh trong máu thoát ra qua kim tiêm/vết cắt, qua nhau thai hoặc qua động vật hút máu)",
      "Từ dịch tiết hầu họng",
      "Từ vảy da bong tróc",
      "Từ phân và chất nôn"
    ],
    "answer": 0,
    "explanation": "Trang 144 (Đường bài xuất): Mầm bệnh trong máu có thể thoát ra qua nhau thai (rubella, giang mai, toxoplasmosis), qua vết cắt/kim tiêm (VGB) hoặc động vật hút máu (sốt rét)."
  },
  {
    "id": "b8-46",
    "lesson": 8,
    "source": "exam",
    "type": "method",
    "question": "Một huyện miền núi bùng phát dịch sốt xuất huyết Dengue. Khi lập kế hoạch khống chế dịch dựa vào đặc điểm nhóm bệnh lây đường máu (Trang 158–159), biện pháp nào cần được ưu tiên tập trung nhất?",
    "options": [
      "Tác động vào mắt xích 2 (đường truyền nhiễm): tiêu diệt lăng quăng/bọ gậy, phá hủy nơi sinh sản và diệt muỗi Aedes trưởng thành, kết hợp giám sát chỉ số muỗi/lăng quăng",
      "Cho cả huyện uống kháng sinh dự phòng",
      "Cách ly tuyệt đối người bệnh như bệnh lao kháng thuốc suốt 6 tháng",
      "Khử trùng không khí trường học bằng hóa chất"
    ],
    "answer": 0,
    "explanation": "Nhóm bệnh lây đường máu ưu tiên tác động vào mắt xích thứ 2: yếu tố trung gian truyền nhiễm (diệt vector, phá môi trường sống của muỗi, giám sát chỉ số vector)."
  },
  {
    "id": "b8-47",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Trong chiến dịch phòng chống dịch tả và thương hàn sau bão lũ, bên cạnh điều trị bệnh nhân, ngành y tế ưu tiên cung cấp nước sạch, xử lý phân, đảm bảo vệ sinh an toàn thực phẩm và diệt ruồi. Đây là chiến lược tác động vào mắt xích nào của nhóm bệnh đường tiêu hóa?",
    "options": [
      "Chỉ tập trung dự phòng cấp III phục hồi chức năng",
      "Chỉ xử lý không khí buồng bệnh",
      "Ưu tiên mắt xích 3 (Tiêm vaccine cho ruồi)",
      "Ưu tiên mắt xích 2 (Yếu tố trung gian truyền nhiễm: phân – nước – rác – thực phẩm – ruồi)"
    ],
    "answer": 3,
    "explanation": "Trang 157: Bệnh lây đường tiêu hóa ưu tiên tác động vào mắt xích thứ 2 (yếu tố trung gian truyền nhiễm: phân, nước, rác, VSATTP, diệt ruồi)."
  },
  {
    "id": "b8-48",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Hoạt động \"Bú sữa mẹ hoàn toàn trong 6 tháng đầu\" và \"Khám sàng lọc ung thư vú bằng nhũ ảnh định kỳ ở phụ nữ trung niên\" tương ứng với các cấp độ dự phòng nào? (Trang 152–153)",
    "options": [
      "Bú sữa mẹ là Dự phòng cấp I (nâng cao sức khỏe & miễn dịch ban đầu); Sàng lọc nhũ ảnh là Dự phòng cấp II (phát hiện sớm)",
      "Bú sữa mẹ là Dự phòng cấp II; Sàng lọc nhũ ảnh là Dự phòng cấp III",
      "Cả hai đều là Dự phòng cấp III",
      "Cả hai đều là Dự phòng cấp I"
    ],
    "answer": 0,
    "explanation": "Trang 152 ghi rõ \"Ví dụ: bú sữa mẹ\" dưới Dự phòng cấp I; Trang 153 ghi rõ \"Tăng huyết áp / K vú / K cổ tử cung / K tuyến tiền liệt\" dưới Dự phòng cấp II."
  },
  {
    "id": "b8-49",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Trong phòng chống bệnh truyền nhiễm bằng cách kết hợp cả 3 cấp độ dự phòng (Trang 153), nguyên tắc chung xác định vai trò của Dự phòng cấp I và Dự phòng cấp II như thế nào?",
    "options": [
      "Chỉ làm Dự phòng cấp III ở bệnh viện, không cần cấp I",
      "Áp dụng cả 3 cấp độ, trong đó Dự phòng cấp I làm TRỌNG TÂM và Dự phòng cấp II làm QUAN TRỌNG",
      "Chỉ làm Dự phòng cấp II khi dịch đã tắt",
      "Dự phòng cấp III làm trọng tâm hàng đầu"
    ],
    "answer": 1,
    "explanation": "Trang 153 (Nguyên tắc chung): \"Áp dụng các biện pháp dự phòng ở cả 3 cấp độ, trong đó dự phòng cấp I làm trọng tâm, dự phòng cấp II làm quan trọng.\""
  },
  {
    "id": "b8-50",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Trong phòng chống các bệnh lây đường hô hấp (như sởi, bạch hầu, ho gà, cúm), vì sao tiêm chủng mở rộng (chủ động gây miễn dịch đặc hiệu nhân tạo cho khối cảm thụ – mắt xích 3) được chọn làm biện pháp ưu tiên hàng đầu thay vì chỉ vệ sinh không khí?",
    "options": [
      "Vì vệ sinh môi trường không khí hoàn toàn vô tác dụng",
      "Vì bệnh đường hô hấp không có thuốc điều trị hỗ trợ nào",
      "Vì bệnh lây đường hô hấp lây lan cực nhanh qua giọt nhỏ/không khí, khó cắt đứt hoàn toàn đường lây trong giao tiếp hàng ngày, trong khi miễn dịch tạo ra ở nhóm này thường bền vững giúp bảo vệ cá nhân và tạo miễn dịch tập thể",
      "Vì các tác nhân đường hô hấp không lây từ người sang người"
    ],
    "answer": 2,
    "explanation": "Trang 155–156: Đường hô hấp rất dễ lây qua không khí/tiếp xúc gần, tính cảm thụ cao và miễn dịch thường bền vững → ưu tiên mắt xích 3 (chủ động gây miễn dịch đặc hiệu nhân tạo – TCMR)."
  },
  {
    "id": "b8-51",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Phân biệt hai khái niệm \"Tác nhân truyền nhiễm (Infectious agent)\" và \"Nhiễm trùng (Infection)\" (Trang 139):",
    "options": [
      "Tác nhân truyền nhiễm chỉ bao gồm virus, không bao gồm vi khuẩn hay giun sán",
      "Tác nhân truyền nhiễm là vi sinh vật/sinh vật lớn có khả năng gây nhiễm trùng; Nhiễm trùng là sự xâm nhập và nhân lên của tác nhân đó trong cơ thể vật chủ (không phải lúc nào nhiễm trùng cũng biểu hiện bệnh lâm sàng)",
      "Nhiễm trùng luôn luôn dẫn đến tử vong",
      "Hai khái niệm hoàn toàn giống nhau"
    ],
    "answer": 1,
    "explanation": "Trang 139–140: Nhiễm trùng là sự xâm nhập và nhân lên trong cơ thể; \"Nhiễm trùng không phải luôn dẫn đến bệnh tật (lâm sàng)\"."
  },
  {
    "id": "b8-52",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Trong phân loại cách thức truyền bệnh GIÁN TIẾP (Trang 138 & 145–146), khái niệm \"Vật chuyên chở\" (Vehicle) dùng để chỉ những gì?",
    "options": [
      "Giọt nhỏ bắn ra khi ho trong phạm vi dưới 2 mét",
      "Chỉ duy nhất muỗi Aedes và bọ chét",
      "Những vật/yếu tố vô sinh trong môi trường bị nhiễm tác nhân như nước, thực phẩm, quần áo, máu, dịch truyền, dụng cụ mổ, khăn trải giường",
      "Hôn và quan hệ tình dục trực tiếp"
    ],
    "answer": 2,
    "explanation": "Trang 138 & 146: Vehicle = vật chuyên chở (nước, thực phẩm, máu, dụng cụ y tế, khăn trải giường...); có thể truyền thụ động (VHA qua thức ăn) hoặc làm môi trường phát triển (Clostridium botulinum)."
  },
  {
    "id": "b8-53",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Khác biệt về khả năng gây miễn dịch sau mắc bệnh giữa 3 bệnh truyền nhiễm trên trang 142 là: Những cơ chế bảo vệ nào thuộc nhóm \"Không đặc hiệu\" của vật chủ?",
    "options": [
      "Tiêm vắc-xin sởi – rubella",
      "Tiêm huyết thanh kháng độc tố uốn ván (SAT)",
      "Kháng thể IgG truyền từ mẹ qua nhau thai",
      "Những yếu tố di truyền và những yếu tố chung (da niêm mạc nguyên vẹn, acid dạ dày, phản xạ ho hắt hơi, đại thực bào...)"
    ],
    "answer": 3,
    "explanation": "Trang 142: Cơ chế bảo vệ không đặc hiệu gồm yếu tố di truyền và yếu tố chung; còn miễn dịch thu được đặc hiệu gồm chủ động (nhiễm, chủng ngừa) và thụ động (từ mẹ, tiêm kháng độc tố)."
  },
  {
    "id": "b8-54",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Một trẻ 4 tuổi mắc bệnh Sởi ở giai đoạn CUỐI THỜI KỲ Ủ BỆNH (chưa nổi ban đặc trưng) đã có thể thải virus sởi ra đường hô hấp lây cho các bạn cùng lớp mẫu giáo. Điều này minh họa điều gì về nguồn truyền nhiễm là người bệnh? (Trang 143)",
    "options": [
      "Người bệnh chỉ lây khi đã hết sạch triệu chứng",
      "Người bệnh có thể bài tiết mầm bệnh ở cả 3 thời kỳ tùy bệnh: cuối thời kỳ ủ bệnh (Sởi, Thủy đậu), thời kỳ phát bệnh, và thời kỳ hồi phục (Bạch hầu, viêm gan, Thương hàn)",
      "Trẻ 4 tuổi này là người mang trùng mạn tính",
      "Sởi không thể lây trước khi nổi ban"
    ],
    "answer": 1,
    "explanation": "Trang 143 nêu rõ 3 giai đoạn bài tiết mầm bệnh của người bệnh, kèm ví dụ Sởi và Thủy đậu lây ngay từ cuối thời kỳ ủ bệnh."
  },
  {
    "id": "b8-55",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Phân biệt \"Người lành mang trùng\" với \"Người mang trùng mạn tính\" qua các bệnh ví dụ ở trang 143:",
    "options": [
      "Người lành mang trùng luôn biểu hiện sốt cao co giật",
      "Bại liệt và tay chân miệng không bao giờ có người lành mang trùng",
      "Người mang trùng mạn tính chỉ mang trùng trong 1 ngày",
      "Người lành mang trùng: nhiễm hoàn toàn không có triệu chứng lâm sàng suốt quá trình (Bại liệt, VGB, Tay chân miệng); Người mang trùng mạn tính: mang và thải trùng rất lâu sau khi hồi phục bệnh (Thương hàn – Mary Mallon, VGB)"
    ],
    "answer": 3,
    "explanation": "Trang 143 phân biệt rõ hai đối tượng này kèm ví dụ bệnh tương ứng."
  },
  {
    "id": "b8-56",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Tại sao HIV/AIDS, bệnh do virus Ebola và SARS được liệt kê dưới mục Zoonosis ở trang 144?",
    "options": [
      "Vì cả 3 bệnh đã bị loại trừ năm 1979",
      "Vì chúng được cho là có nguồn gốc xuất hiện ban đầu truyền từ động vật sang người (dù một số vẫn đang tiếp tục tìm hiểu vật chủ tự nhiên)",
      "Vì HIV và SARS chỉ lây qua muỗi Anopheles",
      "Vì cả 3 bệnh chỉ sống được ở đất cát"
    ],
    "answer": 1,
    "explanation": "Trang 144: HIV/AIDS, Ebola, SARS xuất hiện ban đầu từ động vật (zoonosis) rồi thích nghi lây truyền giữa người với người."
  },
  {
    "id": "b8-57",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Tại một xưởng đóng hộp thực phẩm thủ công bảo quản kém, độc tố của vi khuẩn Clostridium botulinum sinh sôi trong hộp pate làm 10 người ngộ độc nặng. Vai trò của hộp pate trong dây chuyền lây (Trang 146) là gì?",
    "options": [
      "Vector sinh học",
      "Đường lây giọt nhỏ < 2m",
      "Vật chuyên chở (Vehicle) không chỉ mang thụ động mà còn CUNG CẤP MÔI TRƯỜNG cho mầm bệnh phát triển và sinh độc tố",
      "Vật chủ cảm thụ"
    ],
    "answer": 2,
    "explanation": "Trang 146 phân biệt 2 kiểu truyền qua thực phẩm/vật chuyên chở: thụ động (Viêm gan A) vs cung cấp môi trường phát triển (Clostridium botulinum)."
  },
  {
    "id": "b8-58",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Ba yếu tố nhân với nhau để tạo nên Hệ số lây nhiễm cơ bản R₀ (Trang 149) gồm:",
    "options": [
      "(Số ca chết / Số ca mắc) × (Dân số / Thời gian)",
      "P × I × d",
      "(Tỷ lệ có miễn dịch) × (Cỡ mẫu)",
      "(Số lần tiếp xúc / đơn vị thời gian) × (Xác suất lây do một lần tiếp xúc) × (Thời gian truyền nhiễm)"
    ],
    "answer": 3,
    "explanation": "Công thức R₀ trên trang 149 phản ánh 3 đòn bẩy dập dịch: giảm tần suất tiếp xúc (giãn cách), giảm xác suất lây/lần (khẩu trang, rửa tay), rút ngắn thời gian truyền nhiễm (điều trị sớm, cách ly)."
  },
  {
    "id": "b8-59",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Khi tỷ lệ người có miễn dịch trong cộng đồng là f, số tái tạo thực (số ca thứ phát trung bình thực tế từ 1 nguồn lây) là r = R₀(1 - f). Khi giá trị r rơi vào vùng nào thì dịch bệnh sẽ tự suy giảm và tắt dần?",
    "options": [
      "r > 1",
      "r > 5",
      "r = R₀",
      "r < 1 (tức f > 1 − 1/R₀)"
    ],
    "answer": 3,
    "explanation": "Trang 149: Khi mỗi người bệnh lây cho trung bình dưới 1 người mới (r < 1), chuỗi lây lan không tự duy trì được và dịch tắt dần."
  },
  {
    "id": "b8-60",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Dịch địa phương (bệnh lưu hành địa phương – Endemic) có thể bùng nổ thành dịch lớn hoặc giảm đi khi có sự thay đổi ở ba thành tố nào của dây chuyền lây? (Trang 149)",
    "options": [
      "Chỉ thay đổi tên gọi của bệnh",
      "Chỉ thay đổi phương pháp tính HSND",
      "Tác nhân (biến đổi độc lực/kháng thuốc), Vật chủ cảm thụ (giảm miễn dịch cộng đồng), và Môi trường (biến đổi khí hậu, lũ lụt, đô thị hóa...)",
      "Chỉ phụ thuộc vào số bệnh viện"
    ],
    "answer": 2,
    "explanation": "Trang 149: \"Nếu có sự thay đổi về Tác nhân, Vật chủ cảm thụ, Môi trường → Bùng nổ thành dịch lớn hoặc giảm đi\"."
  },
  {
    "id": "b8-61",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Ba giai đoạn liên tiếp tạo nên \"Cơ chế truyền nhiễm\" đảm bảo mầm bệnh truyền từ vật chủ cũ sang vật chủ mới (Trang 150) là:",
    "options": [
      "(1) Phân bổ ngẫu nhiên → (2) Làm mù đôi → (3) Phân tích ITT",
      "(1) Dự phòng cấp III → (2) Dự phòng cấp II → (3) Dự phòng cấp I",
      "(1) Tác nhân bài xuất khỏi cơ thể vật chủ cũ → (2) Tác nhân tồn tại ở môi trường bên ngoài cơ thể → (3) Tác nhân xâm nhập vật chủ mới",
      "(1) Chọn nhóm bệnh → (2) Chọn nhóm chứng → (3) Tính OR"
    ],
    "answer": 2,
    "explanation": "Trang 150: Cơ chế truyền nhiễm gồm 3 giai đoạn: Bài xuất khỏi vật chủ cũ, Tồn tại ở môi trường ngoài, Xâm nhập vật chủ mới."
  },
  {
    "id": "b8-62",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Tại sao việc \"phân loại các bệnh truyền nhiễm dựa vào Cơ chế truyền nhiễm\" (tiêu hóa, hô hấp, máu, da–niêm mạc) lại có ưu điểm thực tiễn to lớn trong y tế công cộng? (Trang 152)",
    "options": [
      "Vì mỗi bệnh truyền nhiễm chỉ bao giờ có duy nhất một cơ chế truyền nhiễm tuyệt đối",
      "Vì giúp thay thế hoàn toàn hệ thống giám sát dịch",
      "Vì không cần xét nghiệm định danh vi sinh vật nữa",
      "Giúp đưa ra một biện pháp phòng chống chung ngăn chặn và kiểm soát đồng thời nhiều bệnh có cùng đường lây, tạo hiệu quả lớn hơn (ví dụ cung cấp nước sạch & VSATTP kiểm soát cả tả, lỵ, thương hàn, VHA)"
    ],
    "answer": 3,
    "explanation": "Trang 152: Phân loại theo cơ chế tuy có tính tương đối (vì HIV, VGB, dịch hạch có thể lây nhiều đường) nhưng cho phép dùng biện pháp chung kiểm soát nhiều bệnh cùng lúc."
  },
  {
    "id": "b8-63",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Tại sao trong bảng phân loại các cấp độ dự phòng (Trang 152), mục tiêu của Dự phòng cấp 1 hướng tới \"Toàn bộ dân số hay một nhóm dân số\", trong khi mục tiêu của Dự phòng cấp 2 và cấp 3 chủ yếu là \"Người bệnh\"?",
    "options": [
      "Vì người bệnh giai đoạn trễ thuộc Dự phòng cấp 1",
      "Vì Dự phòng cấp 2 không giúp phát hiện sớm bệnh",
      "Vì người khỏe mạnh không cần tiêm vắc-xin",
      "Vì Cấp 1 tác động vào điều kiện căn bản/yếu tố nguyên nhân trước khi phát bệnh ở quần thể khỏe; Cấp 2 tác động vào người đã bắt đầu bệnh ở giai đoạn sớm; Cấp 3 vào người bệnh ở giai đoạn trễ"
    ],
    "answer": 3,
    "explanation": "Bảng trang 152: Cấp 1 (điều kiện căn bản/nguyên nhân đặc hiệu – toàn bộ/nhóm dân số); Cấp 2 (giai đoạn sớm – người bệnh); Cấp 3 (giai đoạn trễ – người bệnh)."
  },
  {
    "id": "b8-64",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Trong kiểm soát bệnh truyền nhiễm, hoạt động nào sau đây tác động vào mắt xích \"Đường truyền nhiễm\" (Mắt xích 2) còn hoạt động nào tác động vào \"Khối cảm nhiễm\" (Mắt xích 3)? (Trang 154)",
    "options": [
      "Đường truyền nhiễm: tiêm vắc-xin; Khối cảm nhiễm: diệt bọ chét",
      "Đường truyền nhiễm: cách ly bệnh nhân tại bệnh viện; Khối cảm nhiễm: khai báo quốc tế",
      "Đường truyền nhiễm: xử lý phân–nước–đất, diệt ruồi/muỗi/bọ chét, rửa tay, nằm màn; Khối cảm nhiễm: tiêm vắc-xin, điều trị dự phòng nhóm nguy cơ cao, nâng cao đề kháng bằng dinh dưỡng",
      "Cả hai đều chỉ gồm khai báo y tế"
    ],
    "answer": 2,
    "explanation": "Trang 154 phân chia chi tiết biện pháp cho 3 mắt xích: Nguồn truyền nhiễm, Đường truyền nhiễm, Khối cảm nhiễm."
  },
  {
    "id": "b8-65",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Khi có một trường hợp bệnh nhân nhiễm bệnh truyền nhiễm nguy hiểm (như dịch hạch thể phổi hoặc cúm gia cầm độc lực cao) lây từ động vật sang người, biện pháp xử lý nguồn truyền nhiễm bắt buộc phải có sự phối hợp liên ngành nào? (Trang 154–155 & 159–160)",
    "options": [
      "Chỉ cần truyền thông rửa tay bằng xà phòng",
      "Không cần thông báo hay cách ly",
      "Phối hợp chặt chẽ với Bác sĩ thú y để điều trị, giám sát ổ bệnh thiên nhiên và tiêu hủy động vật bệnh khi cần thiết (cùng với khai báo y tế và cách ly người bệnh)",
      "Chỉ phối hợp với ngành giao thông vận tải"
    ],
    "answer": 2,
    "explanation": "Ở cả 4 nhóm bệnh (trang 154, 155, 157, 159, 160), khi nguồn truyền nhiễm là động vật đều nhấn mạnh phối hợp bác sĩ thú y để điều trị hoặc tiêu diệt."
  },
  {
    "id": "b8-66",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Biện pháp \"Dự phòng dùng thuốc\" (Chemoprophylaxis – ví dụ uống thuốc dự phòng sốt rét khi vào vùng lưu hành nặng hoặc Rifampin cho người tiếp xúc não mô cầu) cho nhóm nguy cơ cao thuộc tác động lên mắt xích nào và cần lưu ý nguy cơ gì? (Trang 159)",
    "options": [
      "Tác động lên môi trường nước",
      "Tác động lên Khối cảm thụ; chỉ dùng khi thật sự cần thiết cho nhóm nguy cơ cao vì lạm dụng dễ gây hiện tượng KHÁNG THUỐC",
      "Thay thế hoàn toàn vắc-xin cho toàn dân",
      "Không bao giờ gây kháng thuốc"
    ],
    "answer": 1,
    "explanation": "Trang 159 (Khối cảm thụ): \"Có thể dùng thuốc dự phòng cho những người có nguy cơ cao nhưng chỉ khi cần thiết (kháng thuốc)\"."
  },
  {
    "id": "b8-67",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Trong nhóm bệnh lây qua ĐƯỜNG TIÊU HÓA (Trang 156–157), đặc điểm dịch tễ học nổi bật về mùa và hình thái lan truyền là gì?",
    "options": [
      "Thường xảy ra vào mùa hè, phụ thuộc chặt chẽ vào yếu tố trung gian (ruồi, nguồn nước, thực phẩm ô nhiễm), dễ phát thành dịch và dịch thường lan theo chiều rộng",
      "Không phụ thuộc vào yếu tố trung gian nào",
      "Luôn có ổ bệnh thiên nhiên ở chuột rừng",
      "Chỉ xảy ra vào mùa đông lạnh và lây qua tiếp xúc gần < 2m"
    ],
    "answer": 0,
    "explanation": "Trang 156: Đặc điểm nhóm lây qua đường tiêu hóa: xâm nhập miệng, bài xuất chất thải tiêu hóa, mùa hè, phụ thuộc ruồi/nước/thực phẩm, dễ phát dịch lan theo chiều rộng."
  },
  {
    "id": "b8-68",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Tại sao đối với các bệnh lây đường máu truyền từ động vật qua người (như sốt xuất huyết rừng, viêm não Nhật Bản, dịch hạch), slide trang 158 lại ghi: \"người bệnh không phải là nguồn truyền nhiễm nguy hiểm\"?",
    "options": [
      "Vì muỗi không bao giờ đốt người bệnh",
      "Vì bệnh lây đường máu không bao giờ gây chết người",
      "Vì chuỗi duy trì mầm bệnh chủ yếu nằm ở ổ bệnh thiên nhiên (động vật hoang dã/vật nuôi và vector tiết túc), hoặc người là vật chủ tình cờ/ngõ cụt lây truyền so với ổ chứa tự nhiên rộng lớn",
      "Vì vi sinh vật chết ngay khi vào máu người"
    ],
    "answer": 2,
    "explanation": "Trang 158: Với bệnh từ động vật sang người qua đường máu, ổ bệnh thiên nhiên mới là nguồn duy trì lâu dài nguy hiểm nhất."
  },
  {
    "id": "b8-69",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Một nhóm công nhân chế biến da thú và giết mổ gia súc không được trang bị găng tay, ủng bảo hộ và xử lý kiểm dịch thịt kém, dẫn đến mắc bệnh Than (Anthrax) thể da. Nếu can thiệp ưu tiên cho nhóm bệnh lây đường da–niêm mạc (Trang 161), hai mũi nhọn cần đẩy mạnh là:",
    "options": [
      "Xây dựng nhà tiêu hai ngăn",
      "Truyền thông giáo dục sức khỏe + sử dụng bảo hộ lao động, vệ sinh cá nhân (ưu tiên mắt xích 3), kết hợp kiểm dịch thịt và thuộc da đúng quy trình (mắt xích 1)",
      "Chỉ phun hóa chất diệt muỗi trong xưởng",
      "Chỉ tiêm vắc-xin cúm mùa"
    ],
    "answer": 1,
    "explanation": "Trang 160–161: Da–niêm mạc kiểm soát NTN (kiểm dịch thịt, thuộc da đúng quy trình) và ưu tiên mắt xích 3 là truyền thông GDSK, dùng bảo hộ lao động, giữ vệ sinh tốt."
  },
  {
    "id": "b8-70",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Ở một địa phương có người dân bị nhiễm sán dây lợn do ăn nem chua, thịt lợn tái sống và phóng uế bừa bãi ngoài đồng. Đây thuộc nhóm bệnh truyền nhiễm nào và biện pháp cắt đứt khâu \"Đường truyền nhiễm\" hiệu quả nhất là:",
    "options": [
      "Nhóm bệnh lây đường máu; dùng bơm kim tiêm 1 lần",
      "Nhóm bệnh lây đường tiêu hóa; xử lý phân hợp vệ sinh, kiểm soát giết mổ và ăn chín uống sôi (không ăn thịt tái sống)",
      "Nhóm bệnh lây đường hô hấp; đeo khẩu trang N95",
      "Nhóm bệnh lây đường da–niêm mạc; bôi kem chống muỗi"
    ],
    "answer": 1,
    "explanation": "Xâm nhập qua miệng do thực phẩm nhiễm mầm bệnh và bài xuất qua phân thuộc nhóm đường tiêu hóa → ưu tiên xử lý phân, an toàn thực phẩm, ăn chín uống sôi."
  },
  {
    "id": "b8-71",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Ba thành phần của \"Tam giác dịch tễ học\" (Epidemiologic Triad) trong cơ chế phát sinh bệnh truyền nhiễm là gì?",
    "options": [
      "Tác nhân gây bệnh (Agent) – Vật chủ cảm thụ (Host) – Môi trường (Environment)",
      "Thuần tập – Bệnh chứng – Can thiệp ngẫu nhiên",
      "Độ nhạy – Độ đặc hiệu – Giá trị dự đoán dương",
      "Tỷ lệ mới mắc – Tỷ lệ hiện mắc – Tỷ lệ tử vong"
    ],
    "answer": 0,
    "explanation": "Bệnh truyền nhiễm xuất hiện khi cân bằng Tam giác Agent – Host – Environment bị phá vỡ (tăng độc lực/lượng tác nhân, tăng cảm thụ vật chủ, hoặc môi trường thuận lợi truyền bệnh)."
  },
  {
    "id": "b8-72",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Phân biệt chính xác ba thuộc tính định lượng của tác nhân truyền nhiễm: Tính lây nhiễm (Infectivity), Tính sinh bệnh (Pathogenicity) và Độc lực (Virulence)?",
    "options": [
      "Pathogenicity bằng 100% đối với tất cả mọi virus trên thế giới",
      "Infectivity đo bằng CFR; Virulence đo bằng số người không triệu chứng",
      "Cả ba chỉ số đều có cùng mẫu số là tổng dân số toàn tỉnh",
      "Infectivity = Số nhiễm / Số phơi nhiễm cảm thụ; Pathogenicity = Số có triệu chứng lâm sàng / Tổng số nhiễm; Virulence = Số ca nặng hoặc tử vong (CFR) / Tổng số ca mắc lâm sàng"
    ],
    "answer": 3,
    "explanation": "Chuỗi mức độ bệnh truyền nhiễm theo bậc thang slide bài 8: Phơi nhiễm → Nhiễm (Infectivity) → Bệnh lâm sàng (Pathogenicity) → Nặng/Tử vong (Virulence)."
  },
  {
    "id": "b8-73",
    "lesson": 8,
    "source": "slide",
    "type": "case",
    "question": "Trong các bệnh sau đây (theo biểu đồ mức độ nặng trên slide bài 8): Bệnh dại (Rabies), Sởi (Measles), và Bại liệt (Polio). Bệnh nào có tỷ lệ nhiễm KHÔNG triệu chứng (Inapparent infection) cao nhất và bệnh nào gần như gây tử vong 100% một khi phát bệnh lâm sàng?",
    "options": [
      "Bệnh dại có 99% người nhiễm tự khỏi không cần điều trị",
      "Sởi hầu hết không có triệu chứng; Bại liệt tử vong 100% mọi người nhiễm",
      "Bại liệt có tỷ lệ nhiễm không triệu chứng rất cao (> 90%); Bệnh dại có độc lực cao nhất với tỷ lệ tử vong ~100% khi đã phát cơn dại lâm sàng",
      "Cả 3 bệnh đều có độc lực và tỷ lệ không triệu chứng hệt nhau"
    ],
    "answer": 2,
    "explanation": "Phần lớn người nhiễm Poliovirus chỉ là nhiễm trùng ẩn không triệu chứng (<1% liệt), còn sởi có tính lây và sinh bệnh rất cao (ít ca ẩn), còn dại đã lên cơn thì CFR ≈ 100%."
  },
  {
    "id": "b8-74",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Thứ tự 6 mắt xích liên hoàn của \"Dây chuyền nhiễm trùng\" (Chain of Infection) là gì?",
    "options": [
      "Chẩn đoán → Cách ly → Điều trị → Phục hồi → Giám sát → Báo cáo",
      "Thời gian ủ bệnh → Toàn phát → Lui bệnh → Hồi phục → Miễn dịch → Tiêm vắc-xin",
      "Vật chủ cảm thụ → Cửa vào → Môi trường → Tác nhân → Thuốc điều trị → Khỏi bệnh",
      "Tác nhân gây bệnh → Ổ chứa (Reservoir) → Cửa ra → Đường truyền → Cửa vào → Vật chủ cảm thụ"
    ],
    "answer": 3,
    "explanation": "Bất kỳ mắt xích nào trong 6 khâu bị cắt đứt đều ngăn chặn được quá trình truyền nhiễm trong cộng đồng."
  },
  {
    "id": "b8-75",
    "lesson": 8,
    "source": "slide",
    "type": "case",
    "question": "Trường hợp kinh điển \"Typhoid Mary\" (Mary Mallon — đầu bếp khỏe mạnh hoàn toàn nhưng mang vi khuẩn thương hàn *Salmonella Typhi* trong túi mật suốt nhiều năm và làm lây cho hàng chục người) là ví dụ cho loại ổ chứa nào?",
    "options": [
      "Ổ chứa từ động vật hoang dã (Zoonosis)",
      "Trung gian truyền bệnh cơ học (Mechanical vector)",
      "Ổ chứa ngoại cảnh từ đất ẩm (Environmental reservoir)",
      "Người mang trùng mạn tính không triệu chứng (Chronic asymptomatic carrier)"
    ],
    "answer": 3,
    "explanation": "Người mang trùng (Healthy/Chronic carrier) rất nguy hiểm về mặt dịch tễ vì họ vẫn sinh hoạt, chế biến thực phẩm bình thường mà không bị phát hiện để cách ly."
  },
  {
    "id": "b8-76",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Phân biệt chính xác giữa lây truyền qua \"Giọt bắn\" (Droplet spread) và lây truyền qua \"Không khí / Khí dung\" (Airborne transmission) theo định nghĩa dịch tễ học trong bài giảng?",
    "options": [
      "Khí dung chỉ bay được tối đa 20 cm rồi rơi xuống đất ngay lập tức",
      "Giọt bắn (hạt lớn > 5 µm, bay tầm gần < 1–2 m rồi rơi nhanh, như ho gà, cúm) được xếp vào truyền TRỰC TIẾP; Khí dung (hạt nhân siêu nhỏ < 5 µm lơ lửng xa > 2 m nhiều giờ như sởi, lao) xếp vào truyền GIÁN TIẾP",
      "Cả giọt bắn và khí dung đều chỉ tồn tại khi dùng chung kim tiêm",
      "Giọt bắn bay lơ lửng xuyên tầng tòa nhà 50 m nên là truyền gián tiếp"
    ],
    "answer": 1,
    "explanation": "Điểm thi rất hay hỏi từ slide bài 8: Giọt bắn (< 2m) = Lây trực tiếp; Khí dung (> 2m, lơ lửng lâu trong không khí) = Lây gián tiếp."
  },
  {
    "id": "b8-77",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Sự khác biệt sinh học cốt lõi giữa \"Vector cơ học\" (như ruồi nhặng đậu vào phân rồi đậu lên thức ăn) và \"Vector sinh học\" (như muỗi *Aedes aegypti* truyền Dengue hoặc muỗi *Anopheles* truyền sốt rét) là gì?",
    "options": [
      "Vector sinh học không bao giờ đốt người mà chỉ bò trên thức ăn",
      "Ở vector sinh học, mầm bệnh BẮT BUỘC phải nhân lên hoặc trải qua một giai đoạn chu kỳ phát triển sinh học bên trong cơ thể vector (có thời gian ủ bệnh ngoại tại); còn vector cơ học chỉ bám dính mang đi thuần túy",
      "Vector cơ học luôn lớn hơn vector sinh học về kích thước",
      "Muỗi là vector cơ học còn ruồi là vector sinh học"
    ],
    "answer": 1,
    "explanation": "Vector sinh học có sự nhân lên/phát triển của mầm bệnh (Extrinsic incubation period) bên trong cơ thể chân khớp; cơ học chỉ là vận chuyển thụ động."
  },
  {
    "id": "b8-78",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Vi khuẩn *Legionella pneumophila* sinh sôi trong hệ thống tháp giải nhiệt điều hòa/nước ấm và gây viêm phổi khi hít phải khí dung thuộc loại ổ chứa nào?",
    "options": [
      "Ổ chứa người lành mang trùng mạn tính duy nhất",
      "Ổ chứa động vật có vú lây trực tiếp từ người sang người",
      "Ổ chứa môi trường (Environmental reservoir — đất, nước)",
      "Bệnh tự miễn không lây"
    ],
    "answer": 2,
    "explanation": "Môi trường (như đất với nha bào uốn ván *Clostridium tetani*, nước ấm với *Legionella*, nấm trong đất) đóng vai trò là ổ chứa tự nhiên bền vững."
  },
  {
    "id": "b8-79",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Phân loại miễn dịch: Trẻ sơ sinh nhận kháng thể IgG từ mẹ truyền qua nhau thai (hoặc IgA qua sữa mẹ) thuộc loại miễn dịch nào; và người được tiêm vắc-xin phòng sởi thuộc loại miễn dịch nào?",
    "options": [
      "Kháng thể từ mẹ là Chủ động tự nhiên; vắc-xin là Thụ động nhân tạo",
      "Cả hai đều là miễn dịch thụ động vĩnh viễn suốt đời",
      "Tiêm huyết thanh kháng độc tố uốn ván (SAT) là Miễn dịch chủ động tự nhiên",
      "Kháng thể từ mẹ là Miễn dịch THỤ ĐỘNG TỰ NHIÊN; tiêm vắc-xin là Miễn dịch CHỦ ĐỘNG NHÂN TẠO"
    ],
    "answer": 3,
    "explanation": "4 ô miễn dịch: Chủ động tự nhiên (mắc bệnh khỏi), Chủ động nhân tạo (vắc-xin), Thụ động tự nhiên (nhau thai/sữa mẹ), Thụ động nhân tạo (tiêm huyết thanh/IgG tức thời)."
  },
  {
    "id": "b8-80",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Một người chưa từng tiêm vắc-xin uốn ván bị giẫm phải đinh gỉ dính đất sâu và được xử trí ngay bằng Huyết thanh kháng độc tố uốn ván (SAT/TIG) song song tiêm mũi vắc-xin uốn ván ở vị trí khác. Vai trò của SAT là gì?",
    "options": [
      "Tiêu diệt trực tiếp toàn bộ vi khuẩn trong đất ở hiện trường",
      "Cung cấp miễn dịch THỤ ĐỘNG NHÂN TẠO tức thì (trung hòa độc tố ngay lập tức trong khi chờ cơ thể tạo miễn dịch chủ động từ vắc-xin, bảo vệ ngắn hạn vài tuần)",
      "Kích thích tủy xương tự sản sinh trí nhớ miễn dịch kéo dài 20 năm ngay trong 1 giờ",
      "Tạo miễn dịch thụ động tự nhiên cho thế hệ con cháu"
    ],
    "answer": 1,
    "explanation": "Miễn dịch thụ động nhân tạo (huyết thanh kháng độc tố/globulin miễn dịch) tác dụng ngay tức thì nhưng hết nhanh sau vài tuần khi kháng thể ngoại lai bị giáng hóa."
  },
  {
    "id": "b8-81",
    "lesson": 8,
    "source": "slide",
    "type": "formula",
    "question": "Công thức tính ngưỡng bao phủ miễn dịch quần thể tối thiểu (f) cần đạt để chặn đứng dịch lây truyền trong quần thể đồng nhất (khi hiệu quả vắc-xin đạt 100%) dựa vào Hệ số lây nhiễm cơ bản R₀ là gì?",
    "options": [
      "f > 1 − R₀",
      "f > 1 − (1 / R₀)",
      "f > R₀ − 1",
      "f > 1 / R₀"
    ],
    "answer": 1,
    "explanation": "Để số sinh sản hiệu quả R_eff = R₀ × (1 − f) < 1 thì 1 − f < 1/R₀ ⇒ f > 1 − 1/R₀."
  },
  {
    "id": "b8-82",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Định nghĩa chính xác của Hệ số lây nhiễm cơ bản R₀ (Basic Reproduction Number) là gì?",
    "options": [
      "Số người tối đa ở chung một phòng bệnh viện",
      "Số ca nhiễm thứ phát trung bình được sinh ra từ MỘT ca nhiễm ban đầu trong suốt thời kỳ lây, đặt trong một quần thể HOÀN TOÀN CẢM THỤ và chưa có biện pháp can thiệp",
      "Tổng số người chết của một vụ dịch chia cho tổng dân số cả nước",
      "Số lần đột biến của virus trong một tuần"
    ],
    "answer": 1,
    "explanation": "R₀ phản ánh tiềm năng lây lan nội tại trong quần thể chưa miễn dịch; nếu R₀ > 1 dịch có khả năng bùng phát, R₀ < 1 dịch tự tắt."
  },
  {
    "id": "b8-83",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Phân biệt chính xác giữa \"Cách ly\" (Isolation) và \"Kiểm dịch / Cách ly người tiếp xúc\" (Quarantine)?",
    "options": [
      "Cách ly dành cho hàng hóa thực phẩm, còn Kiểm dịch chỉ dành cho bệnh nhân nặng nằm ICU",
      "Kiểm dịch kéo dài trọn đời đối với mọi người đã tiêm vắc-xin",
      "Hai thuật ngữ hoàn toàn giống nhau cả đối tượng lẫn thời gian áp dụng",
      "Cách ly áp dụng cho NGƯỜI ĐÃ MẮC BỆNH trong suốt thời kỳ lây; Kiểm dịch hạn chế đi lại đối với NGƯỜI KHỎE MẠNH đã có phơi nhiễm trong khoảng thời gian tối đa bằng thời gian ủ bệnh dài nhất của bệnh đó"
    ],
    "answer": 3,
    "explanation": "Isolation = sick people separated; Quarantine = healthy exposed people restricted for max incubation period."
  },
  {
    "id": "b8-84",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Theo bài giảng về 4 nhóm bệnh truyền nhiễm (Bài 8), với nhóm Bệnh lây truyền qua ĐƯỜNG HÔ HẤP (sởi, cúm, bạch hầu, ho gà...), khâu ưu tiên hàng đầu và hiệu quả bền vững nhất để cắt đứt dây chuyền dịch là khâu nào?",
    "options": [
      "Xử lý nguồn nước sinh hoạt nông thôn",
      "Mắt xích 3 (Bảo vệ vật chủ cảm thụ — chủ yếu bằng Tiêm chủng vắc-xin tạo miễn dịch chủ động)",
      "Chỉ xét nghiệm sàng lọc nhóm máu ABO",
      "Diệt muỗi và bọ gậy trên mặt nước ao hồ"
    ],
    "answer": 1,
    "explanation": "Không khí/hô hấp rất khó khóa chặt đường truyền lâu dài cho toàn cộng đồng nên ưu tiên số 1 cho nhóm hô hấp (nếu có vắc-xin) là Mắt xích 3: Tiêm chủng mở rộng."
  },
  {
    "id": "b8-85",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Với nhóm Bệnh lây truyền qua ĐƯỜNG TIÊU HÓA (tả, lỵ, thương hàn, viêm gan A), khâu can thiệp cộng đồng mang tính ưu tiên nền tảng lâu dài là gì?",
    "options": [
      "Cách ly vĩnh viễn toàn bộ người lành mang trùng khỏi xã hội suốt đời",
      "Mắt xích 2 (Đường truyền qua trung gian môi trường: nước sạch, vệ sinh an toàn thực phẩm, xử lý phân hợp vệ sinh)",
      "Phun hóa chất diệt côn trùng vào màn ngủ mỗi tối",
      "Đeo khẩu trang N95 mọi lúc ở nhà"
    ],
    "answer": 1,
    "explanation": "Đường tiêu hóa cắt hiệu quả nhất ở Mắt xích 2 (biện pháp vệ sinh môi trường, nước sạch, an toàn thực phẩm, rửa tay)."
  },
  {
    "id": "b8-86",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Đối với nhóm Bệnh lây qua ĐƯỜNG MÁU và ĐỘNG VẬT TRUNG GIAN (sốt xuất huyết, sốt rét, viêm gan B/C, HIV), mắt xích ưu tiên cắt đứt hàng đầu là gì?",
    "options": [
      "Chỉ súc miệng nước muối buổi sáng",
      "Mắt xích 2 (Diệt vector truyền bệnh/bọ gậy chống muỗi đốt; an toàn truyền máu, bơm kim tiêm sạch, phòng lây nhiễm tình dục & mẹ–con), phối hợp vắc-xin VGB ở mắt xích 3",
      "Khử trùng không khí bằng đèn cực tím trong mọi phòng khách",
      "Thay đổi khẩu phần ăn ít muối"
    ],
    "answer": 1,
    "explanation": "Đường truyền (Mắt xích 2): kiểm soát vector (muỗi), kiểm soát truyền máu – dụng cụ xuyên chích – hành vi tình dục là chìa khóa cho nhóm máu/vector."
  },
  {
    "id": "b8-87",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Phân biệt chính xác 4 cấp độ dự phòng (Levels of Prevention: Bậc 0, Bậc 1, Bậc 2, Bậc 3) thông qua ví dụ Bệnh mạch vành / Tăng huyết áp?",
    "options": [
      "Sàng lọc phát hiện sớm thuộc Dự phòng bậc 1",
      "Bậc 0 là phục hồi chức năng sau tử vong; Bậc 3 là tiêm vắc-xin cho trẻ sơ sinh",
      "Bậc 0: Luật giảm muối trong thực phẩm công nghiệp & quy hoạch công viên đi bộ; Bậc 1: Giáo dục tập thể dục, bỏ thuốc ở người khỏe mạnh có nguy cơ; Bậc 2: Đo HA sàng lọc phát hiện sớm & điều trị kịp thời; Bậc 3: Phục hồi chức năng sau đột quỵ/NMCT ngăn tàn phế",
      "Điều trị biến chứng bàn chân đái tháo đường thuộc Dự phòng bậc 0"
    ],
    "answer": 2,
    "explanation": "Bậc 0 (Primordial): ngăn hình thành yếu tố nguy cơ ở tầng chính sách xã hội; Bậc 1 (Primary): ngăn khởi phát bệnh ở người chưa bệnh; Bậc 2 (Secondary): sàng lọc sớm + điều trị kịp thời; Bậc 3 (Tertiary): giảm biến chứng & phục hồi chức năng."
  },
  {
    "id": "b8-88",
    "lesson": 8,
    "source": "slide",
    "type": "case",
    "question": "Trong các hoạt động sau, hoạt động nào là ví dụ điển hình của DỰ PHÒNG CẤP 2 (Secondary prevention)?",
    "options": [
      "Tiêm vắc-xin HPV cho trẻ gái 11–12 tuổi trước khi có quan hệ tình dục",
      "Tổ chức xét nghiệm PAP smear / HPV định kỳ tầm soát phát hiện tổn thương tiền ung thư cổ tử cung để khoét chóp kịp thời",
      "Phục hồi vận động ngôn ngữ cho bệnh nhân sau tai biến mạch máu não",
      "Xây dựng công viên cấm hút thuốc ở quy mô toàn thành phố"
    ],
    "answer": 1,
    "explanation": "Sàng lọc phát hiện bệnh ở giai đoạn sớm chưa triệu chứng và điều trị kịp thời giúp đảo ngược/chặn tiến triển nặng là bản chất Dự phòng cấp 2 (tiêm HPV là Cấp 1)."
  },
  {
    "id": "b8-89",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Trong một vụ dịch cúm, bệnh nhân bắt đầu thải virus mạnh ra dịch hầu họng từ 1 ngày TRƯỚC khi khởi phát cơn sốt đầu tiên. Khác biệt này giữa Thời kỳ tiềm ẩn (Latent period) và Thời kỳ ủ bệnh (Incubation period) gây khó khăn gì cho kiểm soát dịch?",
    "options": [
      "Thời kỳ lây bắt đầu sớm hơn lúc có triệu chứng nên việc chỉ đo thân nhiệt và cách ly người đang sốt sẽ BỎ SÓT các ca lây nhiễm tiền triệu chứng",
      "Không cần truy vết những người tiếp xúc gần trước ngày phát sốt",
      "Thời gian ủ bệnh luôn ngắn hơn thời kỳ lây xuống bằng 0",
      "Người bệnh không thể lây cho ai khi đang sốt cao"
    ],
    "answer": 0,
    "explanation": "Khi Latent period < Incubation period (như COVID-19, sởi, thủy đậu, cúm), người nhiễm đã lây trước khi tự biết mình bệnh ⇒ cần truy vết cả 1–2 ngày trước khởi phát triệu chứng!"
  },
  {
    "id": "b8-90",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Hai chỉ số \"Hệ số nhận định\" (HSND) và \"Hệ số mức độ\" (HSMD) trong giám sát dịch tễ học bệnh truyền nhiễm địa phương dùng để làm gì?",
    "options": [
      "Tính hàm lượng clo dư trong nước giếng khoan hộ gia đình",
      "So sánh số mắc thực tế tháng/tuần hiện tại với ngưỡng dịch lịch sử (trung bình + độ lệch chuẩn nhiều năm cùng kỳ) để phát hiện sớm vượt ngưỡng dịch và đánh giá cường độ dịch",
      "Đo tuổi thọ trung bình của muỗi truyền bệnh",
      "Thay thế hoàn toàn giá trị p trong thử nghiệm thuốc mới"
    ],
    "answer": 1,
    "explanation": "HSND = Tỷ lệ mắc kỳ này / Ngưỡng dịch bình thường (lấy từ trung bình 5–20 năm cùng tháng + 2SD) giúp cảnh báo sớm dịch khi vượt > 1."
  },
  {
    "id": "b8-91",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Một loại virus hô hấp mới nổi có Hệ số lây nhiễm cơ bản R₀ = 4,0. Với giả định vắc-xin đạt hiệu lực 100%, tỷ lệ miễn dịch quần thể tối thiểu (f) cần đạt để chặn dịch lây lan là bao nhiêu?",
    "options": [
      "75 %",
      "50 %",
      "25 %",
      "80 %"
    ],
    "answer": 0,
    "explanation": "f > 1 − 1/R₀ = 1 − 1/4 = 0,75 = 75,0%."
  },
  {
    "id": "b8-92",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Tiếp tục giả sử biến chủng mới lây lan mạnh hơn có R₀ = 5,0, nhưng loại vắc-xin hiện có chỉ đạt hiệu quả bảo vệ (VE) = 80% (= 0,80). Để đạt miễn dịch quần thể thực tế 80%, tỷ lệ dân số TỐI THIỂU cần đi tiêm vắc-xin f_vac = (1 − 1/R₀) / VE là bao nhiêu?",
    "options": [
      "20 %",
      "100 %",
      "64 %",
      "80 %"
    ],
    "answer": 1,
    "explanation": "Ngưỡng miễn dịch cần là 1 − 1/5 = 80%. Do vắc-xin chỉ bảo vệ 80% số người tiêm nên cần tiêm 0,80 / 0,80 = 100,0% dân số! (Đây là lý do với R₀ cao như sởi ≈ 15, vắc-xin phải có VE rất cao > 95%)."
  },
  {
    "id": "b8-93",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Bệnh sởi cực kỳ dễ lây với R₀ ≈ 16 trong quần thể hoàn toàn cảm thụ. Ngưỡng miễn dịch quần thể tối thiểu để ngăn bùng phát dịch sởi (với vắc-xin hoàn hảo) xấp xỉ bao nhiêu %?",
    "options": [
      "75 %",
      "62,5 %",
      "93,8 %",
      "85 %"
    ],
    "answer": 2,
    "explanation": "f > 1 − 1/16 = 15/16 = 93,75% → khoảng 93,8% (chỉ cần tỷ lệ tiêm sởi tụt xuống 85–90% là dịch sởi bùng phát ngay!)."
  },
  {
    "id": "b8-94",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Biết R₀ của một chủng cúm là 2,5 và hiện tại 60% dân số đã có miễn dịch (từ tiêm phòng hoặc nhiễm trước đó). Tính Hệ số lây nhiễm hiệu quả R_eff = R₀ × (1 − f) và cho biết dịch sẽ diễn biến thế nào?",
    "options": [
      "0,4",
      "1,5",
      "1",
      "2"
    ],
    "answer": 2,
    "explanation": "R_eff = 2,5 × (1 − 0,60) = 2,5 × 0,40 = 1,00 (đứng ngay ngưỡng cân bằng: mỗi ca sinh đúng 1 ca, cần > 60% miễn dịch mới làm R_eff < 1 để dịch suy giảm)."
  },
  {
    "id": "b8-95",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Một chuyên gia báo cáo rằng chỉ cần đạt tối thiểu 80% dân số miễn dịch là có thể khống chế hoàn toàn bệnh X (dịch ngừng lây). Từ ngưỡng f = 0,80 đó, hệ số lây nhiễm cơ bản R₀ của bệnh X bằng bao nhiêu?",
    "options": [
      "1,3",
      "2",
      "8",
      "5"
    ],
    "answer": 3,
    "explanation": "Từ f = 1 − 1/R₀ = 0,80 ⇒ 1/R₀ = 0,20 ⇒ R₀ = 5,0."
  },
  {
    "id": "b8-96",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Trong một ổ dịch tập thể khép kín gồm 200 người chưa từng mắc bệnh và chưa tiêm vắc-xin tiếp xúc với mầm bệnh Y: xét nghiệm huyết thanh cho thấy có 150 người nhiễm virus; trong 150 người nhiễm đó có 60 người xuất hiện triệu chứng lâm sàng, và 3 người tử vong. Tính TÍNH LÂY NHIỄM (Infectivity) của mầm bệnh Y?",
    "options": [
      "5 %",
      "75 %",
      "40 %",
      "30 %"
    ],
    "answer": 1,
    "explanation": "Infectivity = Số người nhiễm / Tổng số người cảm thụ phơi nhiễm = 150 / 200 = 75,0%."
  },
  {
    "id": "b8-97",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Từ cùng dữ liệu ổ dịch Y ở trên (200 phơi nhiễm → 150 nhiễm → 60 có triệu chứng lâm sàng → 3 tử vong), tính TÍNH SINH BỆNH (Pathogenicity)?",
    "options": [
      "30 %",
      "75 %",
      "40 %",
      "5 %"
    ],
    "answer": 2,
    "explanation": "Pathogenicity = Số ca mắc bệnh lâm sàng / Tổng số người nhiễm = 60 / 150 = 40,0%."
  },
  {
    "id": "b8-98",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Vẫn từ dữ liệu ổ dịch Y trên (150 nhiễm, 60 ca lâm sàng, 3 ca tử vong), tính ĐỘC LỰC (Virulence đo bằng CFR trên các ca bệnh lâm sàng)?",
    "options": [
      "40 %",
      "5 %",
      "1,5 %",
      "2 %"
    ],
    "answer": 1,
    "explanation": "CFR (Virulence trên ca lâm sàng) = 3 / 60 = 5,0% (còn Infection Fatality Rate IFR trên tổng người nhiễm là 3/150 = 2,0%)."
  },
  {
    "id": "b8-99",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Trong nghiên cứu theo dõi người nhà của 50 ca COVID-19 chỉ điểm: tổng cộng có 160 thành viên gia đình khác cùng sống chung nhà; trong số này 20 người đã có miễn dịch từ mũi tiêm tăng cường hiệu quả vừa hoàn thành, 140 người còn lại cảm thụ và sau 10 ngày có 35 người trong nhóm cảm thụ bị lây dương tính. Tính Tỷ lệ tấn công thứ phát (SAR)?",
    "options": [
      "16,7 %",
      "21,9 %",
      "25 %",
      "70 %"
    ],
    "answer": 2,
    "explanation": "SAR loại trừ ca chỉ điểm và người không cảm thụ: 35 / 140 = 25,0%."
  },
  {
    "id": "b8-100",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Một vụ ngộ độc thức ăn tập thể xảy ra sau bữa trưa lúc 12:00: ca bệnh đầu tiên khởi phát lúc 14:00 cùng ngày (ủ bệnh 2 giờ), ca muộn nhất khởi phát lúc 22:00 cùng ngày (ủ bệnh 10 giờ), trung vị thời gian khởi phát vào lúc 17:00. Trung vị thời gian ủ bệnh là bao nhiêu giờ?",
    "options": [
      "10 giờ",
      "5 giờ",
      "2 giờ",
      "8 giờ"
    ],
    "answer": 1,
    "explanation": "Từ 12:00 đến trung vị 17:00 là 5,0 giờ (khoảng 2–10 giờ — phù hợp ngộ độc ngoại độc tố *Staphylococcus aureus* hoặc *Bacillus cereus*!)."
  },
  {
    "id": "b8-101",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Trong một bữa tiệc liên hoan lúc 18:00 ngày 01/05, mọi người cùng ăn bánh kem nghi nhiễm độc tố tụ cầu vàng (ủ bệnh 1–6 giờ, trung vị 3 giờ). Trong thực tế nếu bữa ăn chưa rõ giờ hay bệnh có nhiều ngày ủ bệnh (ví dụ viêm gan A ủ bệnh 15–50 ngày, trung vị 28 ngày), ta có thể lần ngược thời điểm phơi nhiễm nguồn chung bằng cách nào?",
    "options": [
      "Lấy ngày đỉnh dịch trừ đi thời gian ủ bệnh trung vị (và lấy ngày ca đầu trừ đi thời gian ủ bệnh tối thiểu)",
      "Cộng thêm 30 ngày vào ngày ca bệnh cuối cùng",
      "Lấy số ca tử vong nhân với CFR",
      "Lấy R₀ chia cho số ngày trong năm"
    ],
    "answer": 0,
    "explanation": "Đồ thị đường cong dịch kết hợp đặc điểm ủ bệnh giúp xác định cửa sổ thời gian phơi nhiễm khả dĩ để khoanh vùng thực phẩm hoặc nguồn lây."
  },
  {
    "id": "b8-102",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Phân biệt chính xác bốn mức độ tồn tại của bệnh truyền nhiễm trong quần thể: Tản phát (Sporadic), Lưu hành địa phương (Endemic), Dịch (Epidemic) và Đại dịch (Pandemic)?",
    "options": [
      "Pandemic chỉ dùng cho bệnh không lây nhiễm",
      "Endemic luôn nguy hiểm hơn Pandemic gấp 100 lần",
      "Epidemic chỉ được công bố khi có ít nhất 1 triệu người chết",
      "Sporadic: xảy ra rải rác không đều; Endemic: duy trì thường xuyên ở mức ổn định dự đoán được tại một vùng; Epidemic: số ca tăng vượt rõ rệt mức kỳ vọng bình thường tại vùng; Pandemic: dịch lan rộng xuyên nhiều quốc gia/châu lục"
    ],
    "answer": 3,
    "explanation": "Lưu ý: ngay cả 1 ca bệnh rất hiếm/đã thanh toán (như 1 ca đậu mùa hoặc 1 ca bại liệt hoang dại ở vùng đã thanh toán) xuất hiện trở lại cũng đã cấu thành một \"dịch\" (Epidemic/Outbreak) vì vượt ngưỡng kỳ vọng (= 0)!"
  },
  {
    "id": "b8-103",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Đường cong dịch bệnh viêm gan A tại một thị trấn kéo dài đều ở mức cao trong 6 tuần liền, thay vì vọt lên rồi tắt ngay trong vài ngày. Khi điều tra, thấy hệ thống đường ống cấp nước thị trấn bị rò rỉ ngầm cạnh cống thải trong suốt thời gian đó. Đây là kiểu đường cong dịch nào?",
    "options": [
      "Ca bệnh tản phát đơn lẻ",
      "Dịch nguồn chung liên tục (Continuous common-source outbreak)",
      "Dịch nguồn điểm chung (Point-source)",
      "Dịch lây qua vector truyền bệnh theo mùa mưa"
    ],
    "answer": 1,
    "explanation": "Phơi nhiễm kéo dài từ cùng một nguồn chung tạo đường cong dạng cao nguyên rộng, kéo dài hơn một chu kỳ ủ bệnh cho đến khi nguồn ô nhiễm được xử lý."
  },
  {
    "id": "b8-104",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Đường cong dịch bệnh sởi tại một trường học xuất hiện các đợt sóng đỉnh dịch lặp đi lặp lại, mỗi đỉnh sau cao hơn đỉnh trước và cách nhau khoảng 10–14 ngày. Đây là đặc trưng của kiểu dịch nào?",
    "options": [
      "Dịch nguồn điểm chung do ăn trưa tại căn-tin một bữa duy nhất",
      "Ngộ độc hóa chất cấp tính",
      "Dịch lây truyền nối tiếp từ người sang người (Propagated epidemic)",
      "Dịch nguồn chung liên tục do uống nước bình đóng chai bị lỗi 1 lô"
    ],
    "answer": 2,
    "explanation": "Các thế hệ ca bệnh nối tiếp cách nhau đúng khoảng thời gian ủ bệnh/khoảng thế hệ (serial interval ~10–14 ngày với sởi) là dấu hiệu của lây truyền người–người."
  },
  {
    "id": "b8-105",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Ở Việt Nam, trong phân loại bệnh truyền nhiễm theo Luật Phòng, chống bệnh truyền nhiễm (Nhóm A, B, C), Nhóm A gồm những bệnh đặc biệt nguy hiểm có khả năng lây truyền rất nhanh, phát tán rộng và tỷ lệ tử vong cao (hoặc chưa rõ tác nhân). Bệnh nào thuộc Nhóm A?",
    "options": [
      "Thủy đậu, Quai bị, Cúm mùa thông thường",
      "Giun đũa, Sán lá gan nhỏ, Ghẻ",
      "Tăng huyết áp, Đái tháo đường type 2",
      "Dịch hạch, Tả, Cúm A/H5N1, Sốt xuất huyết do virus Ebola/Marburg, Đậu mùa, Bại liệt"
    ],
    "answer": 3,
    "explanation": "Nhóm A là nhóm tối khẩn cấp (khai báo, cách ly nghiêm ngặt theo quy định quốc tế IHR và Luật Phòng chống BTN Việt Nam)."
  },
  {
    "id": "b8-106",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Một phụ nữ mang thai bị nhiễm *Toxoplasma* (hoặc Rubella / Viêm gan B / HIV) truyền cho thai nhi qua bánh nhau hoặc trong cuộc chuyển dạ. Đường lây truyền này được phân loại là gì?",
    "options": [
      "Lây truyền gián tiếp qua vector sinh học",
      "Lây truyền ngang qua khí dung không khí",
      "Lây truyền qua vật trung gian vô tri (fomite)",
      "Lây truyền dọc (Vertical transmission — xếp vào truyền trực tiếp mẹ sang con)"
    ],
    "answer": 3,
    "explanation": "Lây truyền dọc (từ thế hệ cha/mẹ sang con qua nhau thai, chu sinh hoặc sữa mẹ) phân biệt với lây truyền ngang (giữa các cá thể cùng thế hệ trong cộng đồng)."
  },
  {
    "id": "b8-107",
    "lesson": 8,
    "source": "slide",
    "type": "recall",
    "question": "Trong bài giảng bài 8 có đề cập hai khái niệm \"Nhiễm trùng tiên phát / Thứ phát về vị trí cơ quan\" và \"Sức đề kháng ngoài cơ thể của tác nhân\". Vì sao vi khuẩn uốn ván (*Clostridium tetani*) hoặc nha bào bệnh than (*Bacillus anthracis*) lại tồn tại dai dẳng hàng chục năm ngoài môi trường đất so với lậu cầu (*Neisseria gonorrhoeae*)?",
    "options": [
      "Vì vi khuẩn uốn ván cần truyền qua muỗi vằn mới sống được",
      "Vì lậu cầu là virus có kích thước lớn hơn vi khuẩn",
      "Vì *C. tetani* và *B. anthracis* hình thành NHA BÀO (spores) cực kỳ bền vững với nhiệt, khô hạn và hóa chất; còn lậu cầu rất yếu chỉ tồn tại trong dịch niêm mạc ẩm và lây qua tiếp xúc trực tiếp gần",
      "Vì lậu cầu kháng được nhiệt độ 121°C trong nồi hấp tiệt trùng"
    ],
    "answer": 2,
    "explanation": "Sức đề kháng của mầm bệnh quyết định phương thức truyền bệnh: mầm bệnh tạo nha bào sống lâu trong đất/bụi (lây gián tiếp qua môi trường), mầm bệnh mỏng manh phải lây tiếp xúc trực tiếp."
  },
  {
    "id": "b8-108",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Trong chương trình phòng chống sốt xuất huyết Dengue không thể chỉ dựa vào điều trị ca bệnh tại bệnh viện mà bắt buộc phải tiến hành chiến dịch cộng đồng lật úp dụng cụ chứa nước, thả cá bảy màu diệt lăng quăng/bọ gậy mỗi tuần. Biện pháp này đánh vào mắt xích nào?",
    "options": [
      "Lập hồ sơ nghiên cứu bệnh chứng",
      "Mắt xích 3 (Tạo miễn dịch thụ động cho người khỏe)",
      "Mắt xích 2 (Đường truyền — tiêu diệt vector sinh học *Aedes*)",
      "Dự phòng bậc 3 (Phục hồi chức năng)"
    ],
    "answer": 2,
    "explanation": "Diệt lăng quăng/bọ gậy và muỗi vằn là biện pháp căn cơ cắt mắt xích 2 (Vector truyền bệnh) trong bệnh SXH Dengue."
  },
  {
    "id": "b8-109",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Trong điều tra vụ dịch (10 bước chuẩn điều tra vụ dịch cộng đồng), bước nào cần thực hiện NGAY sau khi nhận báo cáo nghi ngờ có cụm ca bệnh tập trung bất thường (trước khi tiến hành nghiên cứu phân tích bệnh–chứng hay can thiệp vội vã)?",
    "options": [
      "Thay đổi toàn bộ ban giám đốc bệnh viện địa phương",
      "Chuẩn bị thực địa, xác minh chẩn đoán phòng xét nghiệm và xác nhận sự tồn tại thực sự của vụ dịch (số ca vượt mức bình thường, loại trừ báo cáo trùng hay lỗi xét nghiệm giả)",
      "Công bố đại dịch toàn cầu trên mạng xã hội ngay trong 5 phút đầu",
      "Thiết kế nghiên cứu thuần tập theo dõi 10 năm"
    ],
    "answer": 1,
    "explanation": "Xác minh chẩn đoán (verify diagnosis) và xác nhận có dịch thật sự (establish existence of an outbreak, loại trừ pseudo-outbreak) là bước nền tảng đầu tiên."
  },
  {
    "id": "b8-110",
    "lesson": 8,
    "source": "exam",
    "type": "method",
    "question": "Giữa \"Giám sát chủ động\" (Active surveillance) và \"Giám sát thụ động\" (Passive surveillance), trường hợp nào minh họa đúng \"Giám sát chủ động\"?",
    "options": [
      "Không lưu hồ sơ bệnh án mà phỏng vấn ngẫu nhiên trên đường",
      "Chờ các phòng khám tự nguyện nhớ lúc nào thì gửi báo cáo giấy về cuối tháng lúc đó",
      "Cán bộ Trung tâm Kiểm soát Bệnh tật (CDC) gọi điện/đến trực tiếp từng phòng khám, khoa nhi hàng tuần để rà soát bệnh án, tìm kiếm ca liệt mềm cấp và lấy mẫu phân gửi xét nghiệm",
      "Chỉ đọc thống kê tử vong từ báo giấy cuối năm"
    ],
    "answer": 2,
    "explanation": "Giám sát chủ động tốn công sức/chi phí hơn nhưng phát hiện rất nhạy và đầy đủ, đặc biệt cần trong giai đoạn sắp thanh toán bệnh (như bại liệt, sởi) hoặc dịch mới nổi."
  },
  {
    "id": "b8-111",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Để loại trừ hoàn toàn nguy cơ bệnh Đậu mùa (Smallpox — bệnh truyền nhiễm duy nhất đã được WHO tuyên bố thanh toán toàn cầu năm 1980), chiến lược tiêm chủng \"Vây vòng\" (Ring vaccination) đóng vai trò quyết định như thế nào ở giai đoạn cuối?",
    "options": [
      "Cho cả nước uống kháng sinh dự phòng",
      "Ngừng tiêm chủng hoàn toàn ngay từ khi dịch đang bùng phát",
      "Ngay khi phát hiện 1 ca đậu mùa, khoanh vùng truy vết và tiêm vắc-xin khẩn cấp cho toàn bộ người tiếp xúc vòng 1 và vòng 2 xung quanh ca bệnh để tạo hàng rào miễn dịch chặn đứng dây chuyền lây",
      "Chỉ tiêm cho nhân viên sân bay thủ đô còn bỏ mặc vùng có dịch"
    ],
    "answer": 2,
    "explanation": "Ring vaccination (giám sát phát hiện ca + cách ly + tiêm vây vòng người tiếp xúc) cực kỳ hiệu quả để dập tắt hoàn toàn những ổ dịch cuối cùng của đậu mùa (cùng lợi thế đậu mùa chỉ có ổ chứa người và triệu chứng rất điển hình)."
  },
  {
    "id": "b8-112",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Tại sao bệnh Đậu mùa có thể thanh toán vĩnh viễn trên Trái Đất, còn bệnh Sốt vàng hay Cúm gia cầm rất khó thanh toán hoàn toàn dù có vắc-xin tốt?",
    "options": [
      "Vì bệnh cúm không lây qua đường hô hấp",
      "Vì con người tự miễn dịch bẩm sinh với virus sốt vàng",
      "Vì Đậu mùa KHÔNG có ổ chứa động vật ngoài tự nhiên và không có người mang trùng ẩn kéo dài; còn Sốt vàng (khỉ rừng) hay Cúm (gia cầm, chim hoang dã) có ổ chứa động vật khổng lồ duy trì mầm bệnh",
      "Vì virus đậu mùa có R₀ lớn hơn 100"
    ],
    "answer": 2,
    "explanation": "Một bệnh muốn thanh toán toàn cầu (Eradication) cần: không có ổ chứa động vật, chẩn đoán dễ/ít mang trùng ẩn, có vắc-xin hoặc biện pháp chặn truyền hiệu quả kéo dài."
  },
  {
    "id": "b8-113",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Với nhóm bệnh lây qua ĐƯỜNG DA VÀ NIÊM MẠC (uốn ván sơ sinh, giang mai, lậu, bệnh mắt hột, ghẻ), ngoài vệ sinh cá nhân, xử lý vết thương và điều trị người bệnh, biện pháp truyền thông nào được nhấn mạnh hàng đầu trong nhóm bệnh này (slide bài 8)?",
    "options": [
      "Tuyên truyền – giáo dục sức khỏe thay đổi hành vi (vệ sinh da/mắt, dùng riêng khăn mặt, vô khuẩn cắt rốn/vết thương, tình dục an toàn) nhằm bảo vệ vật chủ cảm thụ ở Mắt xích 3",
      "Cách ly không khí áp lực âm suốt 3 tháng cho mọi bệnh nhân ghẻ",
      "Lọc nước sạch bằng clo toàn hệ thống cấp nước máy thành phố",
      "Phun thuốc diệt muỗi định kỳ vào không khí trường học"
    ],
    "answer": 0,
    "explanation": "Bệnh da–niêm mạc lây trực tiếp/fomite gắn chặt với hành vi vệ sinh và quan hệ cá nhân nên giáo dục thay đổi hành vi và vệ sinh vô khuẩn là mũi nhọn ưu tiên."
  },
  {
    "id": "b8-114",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Bệnh nhân sau nhồi máu cơ tim được điều trị ổn định xuất viện, nay bác sĩ hướng dẫn chương trình phục hồi chức năng tim mạch, uống statin + aspirin phòng tái phát và duy trì chất lượng cuộc sống. Đây là cấp độ dự phòng nào?",
    "options": [
      "Dự phòng cấp 1 (Primary prevention)",
      "Dự phòng cấp 3 (Tertiary prevention)",
      "Dự phòng cấp 0 (Primordial prevention)",
      "Dự phòng cấp 2 (Secondary prevention)"
    ],
    "answer": 1,
    "explanation": "Đã mắc bệnh rõ (NMCT) và can thiệp nhằm hạn chế biến chứng, tàn phế, tái phát và phục hồi chức năng thuộc Dự phòng cấp 3."
  },
  {
    "id": "b8-115",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Quốc hội thông qua luật cấm tuyệt đối hút thuốc lá tại mọi không gian công cộng, nhà hàng và đánh thuế tiêu thụ đặc biệt rất cao vào thuốc lá điện tử nhằm ngăn thanh thiếu niên chưa từng hút không bao giờ hình thành thói quen hút thuốc. Đây thuộc cấp độ dự phòng nào?",
    "options": [
      "Dự phòng cấp 3 (Phục hồi chức năng)",
      "Dự phòng cấp 0 (Primordial prevention — tác động tầng chính sách/môi trường xã hội ngăn sự xuất hiện của bản thân yếu tố nguy cơ)",
      "Điều trị đặc hiệu lâm sàng",
      "Dự phòng cấp 2 (Sàng lọc bệnh)"
    ],
    "answer": 1,
    "explanation": "Primordial prevention nhắm vào điều kiện kinh tế – xã hội – luật pháp để ngăn chặn ngay từ gốc sự hình thành và lan rộng của các yếu tố nguy cơ hành vi/môi trường."
  },
  {
    "id": "b8-116",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Tại một trạm y tế xã, trong 10 năm gần đây (cùng tháng 9 hàng năm), số ca sốt xuất huyết dao động với trung bình 12 ca và độ lệch chuẩn SD = 4 ca. Theo ngưỡng cảnh báo kinh điển \"Trung bình + 2×SD\", ngưỡng vượt trên mức nào trong tháng 9 năm nay sẽ báo động nguy cơ xảy ra dịch?",
    "explanation": "Ngưỡng cảnh báo dịch = Mean + 2×SD = 12 + 2×4 = 20 ca (vượt quá 20 ca thì hệ số nhận định > 1, cảnh báo bùng phát dịch).",
    "options": [
      "16 ca",
      "12 ca",
      "20 ca",
      "24 ca"
    ],
    "answer": 2
  },
  {
    "id": "b8-117",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Dùng quy tắc ngưỡng dịch ở trên (TB nhiều năm = 12 ca, SD = 4 ca ⇒ ngưỡng chuẩn là 20 ca): nếu tháng 9 năm nay ghi nhận 30 ca sốt xuất huyết, Hệ số mức độ vượt ngưỡng (30 / 20) bằng bao nhiêu?",
    "explanation": "30 / 20 = 1,50 (vượt 50% so với ngưỡng dịch trên, khẳng định trạng thái có dịch cần đáp ứng khẩn cấp).",
    "options": [
      "2,5",
      "1,8",
      "0,67",
      "1,5"
    ],
    "answer": 3
  },
  {
    "id": "b8-118",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Khi tỷ lệ bệnh nhân nhiễm virus cúm không triệu chứng (hoặc triệu chứng nhẹ) chiếm 40%, nhiều biện pháp kiểm soát biên giới chỉ dựa vào kiểm tra thân nhiệt tại sân bay thường kém hiệu quả hoàn toàn vì lý do nào?",
    "options": [
      "Không phát hiện được người nhiễm không sốt/chưa triệu chứng hoặc đang trong giai đoạn tiền triệu chứng vẫn có khả năng lây lan (giống phần chìm tảng băng trôi)",
      "Nhiệt kế điện tử luôn làm tăng R₀ của virus lên gấp 3 lần",
      "Người có sốt cao không bao giờ lây bệnh cho người khác",
      "Virus cúm chỉ lây truyền qua muỗi ở vùng nhiệt đới"
    ],
    "answer": 0,
    "explanation": "Ca không triệu chứng và ca lây tiền triệu chứng đi lọt qua lưới sàng lọc nhiệt độ, duy trì chuỗi lây ngầm trong cộng đồng."
  },
  {
    "id": "b8-119",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Khái niệm \"Quá trình sinh miễn dịch\" (Immunogenicity) của một tác nhân gây bệnh hoặc vắc-xin mô tả khả năng gì?",
    "options": [
      "Khả năng biến đổi thành vi khuẩn đường ruột",
      "Khả năng gây tử vong trên 90% bệnh nhân",
      "Khả năng xâm nhập vào mô vật chủ nhanh chóng",
      "Khả năng kích thích vật chủ tạo ra đáp ứng miễn dịch đặc hiệu (bền vững lâu dài như sởi hay ngắn hạn như cúm/tả)"
    ],
    "answer": 3,
    "explanation": "Immunogenicity đo mức độ sinh miễn dịch bảo vệ sau nhiễm hoặc tiêm chủng; là cơ sở thiết kế lịch tiêm nhắc lại hay phát triển vắc-xin."
  },
  {
    "id": "b8-120",
    "lesson": 8,
    "source": "exam",
    "type": "method",
    "question": "Khi nào hai phương pháp phòng ngừa bệnh truyền nhiễm: \"Phòng ngừa theo quần thể\" (Population strategy) và \"Phòng ngừa nhóm nguy cơ cao\" (High-risk strategy) phát huy tác dụng bổ sung tốt nhất cho nhau?",
    "options": [
      "Hai chiến lược luôn đối lập và triệt tiêu lẫn nhau nên cấm dùng chung",
      "Chiến lược quần thể chỉ dùng trong phòng ICU",
      "Chiến lược quần thể (giảm muối ăn toàn dân, tiêm chủng đại trà) làm dịch chuyển đường cong phân bố nguy cơ toàn dân và giảm phần lớn số ca từ nhóm nguy cơ vừa; chiến lược nguy cơ cao (dự phòng tích cực người tăng huyết áp nặng/tiếp xúc gần) bảo vệ cá thể dễ tổn thương nhất",
      "Chiến lược nguy cơ cao luôn giảm được 100% gánh nặng cộng đồng mà không cần chiến lược quần thể"
    ],
    "answer": 2,
    "explanation": "Nghịch lý dự phòng Geoffrey Rose: phần lớn ca bệnh mới trong cộng đồng đến từ nhóm nguy cơ thấp/trung bình do số lượng họ rất đông, nên cần kết hợp cả hai chiến lược."
  },
  {
    "id": "b8-121",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Trong vụ ngộ độc thức ăn do ăn tiết canh nhiễm *Streptococcus suis* (liên cầu lợn): không có sự lây trực tiếp từ bệnh nhân sang nhân viên y tế hay người nhà qua giao tiếp thông thường. Loại đường lây truyền chính của bệnh là gì?",
    "options": [
      "Lây từ động vật sang người (Zoonosis) qua đường tiêu hóa (ăn thịt/tiết canh lợn chưa nấu chín) hoặc qua vết thương trầy xước trên da khi giết mổ",
      "Lây dọc qua sữa mẹ từ mẹ sang trẻ sơ sinh",
      "Lây qua vector sinh học là muỗi Anopheles",
      "Lây qua không khí/khí dung tầm xa > 2 m giống bệnh sởi"
    ],
    "answer": 0,
    "explanation": "Liên cầu lợn là Zoonosis điển hình lây qua tiếp xúc trực tiếp mô lợn bệnh qua da hở hoặc ăn tiết canh/thịt tái sống — không lây truyền qua muỗi hay khí dung người–người."
  },
  {
    "id": "b8-122",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Một huyện có 100.000 dân, mục tiêu cần đạt 95% trẻ dưới 1 tuổi được tiêm đủ vắc-xin sởi mũi 1 để bảo vệ miễn dịch cộng đồng. Năm nay toàn huyện có 1.600 trẻ trong độ tuổi tiêm chủng và trạm y tế tiêm được 1.440 trẻ. Huyện đã đạt ngưỡng 95% chưa và tỷ lệ thực tế đạt bao nhiêu %?",
    "options": [
      "Vượt mức đạt 96,0%",
      "Đã đạt 95,0%",
      "Chỉ đạt 80,0%",
      "Chưa đạt; chỉ đạt 90,0% (thiếu 5,0%)"
    ],
    "answer": 3,
    "explanation": "1.440 / 1.600 = 90,0%, còn thiếu 80 trẻ nữa mới đạt mốc 1.520 trẻ (95%). Để tích tụ trẻ chưa tiêm nhiều năm sẽ tạo khoảng trống miễn dịch gây bùng dịch."
  },
  {
    "id": "b8-123",
    "lesson": 8,
    "source": "exam",
    "type": "recall",
    "question": "Thuật ngữ \"Khoảng thế hệ\" (Serial interval) dùng trong điều tra lây truyền dịch bệnh có nghĩa là gì?",
    "options": [
      "Tổng thời gian điều trị nội trú của một bệnh nhân cho đến khi ra viện",
      "Khoảng thời gian từ lúc khởi phát triệu chứng của ca chỉ điểm (Primary case) đến lúc khởi phát triệu chứng của ca thứ phát lây từ ca đó (Secondary case)",
      "Tuổi chênh lệch giữa cha và con",
      "Khoảng cách địa lý giữa hai nhà bệnh nhân tính bằng km"
    ],
    "answer": 1,
    "explanation": "Serial interval giúp ước tính tốc độ sinh thế hệ lây lan (giữa các đỉnh sóng dịch trong propagated outbreak) và ước tính R₀ theo thời gian thực."
  },
  {
    "id": "b8-124",
    "lesson": 8,
    "source": "exam",
    "type": "case",
    "question": "Khi phân biệt ổ chứa bệnh truyền nhiễm: Tại sao ổ chứa của bệnh Bạch hầu và Sởi chỉ có ở NGƯỜI, còn ổ chứa của bệnh Dịch hạch (*Yersinia pestis*) chủ yếu là loài GẶM NHẤM (chuột) truyền qua bọ chét?",
    "options": [
      "Vì bệnh sởi chủ yếu lây từ chuột cống sang người",
      "Vì bọ chét là ổ chứa vi khuẩn bạch hầu",
      "Bạch hầu và Sởi là bệnh đặc hiệu trên người không cần động vật trung gian; còn Dịch hạch là bệnh lây truyền từ động vật (Zoonosis) nên kiểm soát dịch hạch phải kết hợp diệt chuột, bọ chét và phát hiện xử lý chuột chết bất thường",
      "Vì vi khuẩn dịch hạch chỉ lây qua nước uống bị ô nhiễm phân chuột giống tả"
    ],
    "answer": 2,
    "explanation": "Nhận biết đúng loại ổ chứa (Người vs Động vật vs Môi trường) giúp chọn đúng đối tượng giám sát và can thiệp (ví dụ giám sát chuột chết trước khi dịch hạch nhảy sang người)."
  },
  {
    "id": "b8-125",
    "lesson": 8,
    "source": "exam",
    "type": "calc",
    "question": "Giả sử bệnh X có R₀ = 3,0 và hiện chỉ có 20% dân số được tiêm vắc-xin hiệu quả tuyệt đối. Mỗi ca mắc bệnh ban đầu trong cộng đồng này sẽ lây trung bình cho bao nhiêu người tiếp theo (R_eff)?",
    "explanation": "R_eff = R₀ × (1 − f) = 3,0 × (1 − 0,20) = 2,40 (> 1 nên dịch vẫn tiếp tục tăng nhanh theo cấp số nhân).",
    "options": [
      "0,6",
      "2,4",
      "3",
      "1,5"
    ],
    "answer": 1
  }
];
