// Bài 3 & Bài 4 (250 câu) - Ôn tập Dịch tễ học 2026 (250 câu)
export const QUESTIONS_PART_2 = [
  {
    "id": "b3-01",
    "lesson": 3,
    "source": "slide",
    "type": "recall",
    "question": "Số chênh (Odds) được định nghĩa chính xác là gì?",
    "options": [
      "Tỷ số giữa nguy cơ mắc bệnh (p) và nguy cơ không mắc bệnh (1 − p)",
      "Hiệu số giữa nguy cơ mắc bệnh và nguy cơ không mắc bệnh",
      "Tỷ số giữa số ca mới mắc và tổng thời gian-người theo dõi",
      "Xác suất mắc bệnh trong toàn bộ dân số chung"
    ],
    "answer": 0,
    "explanation": "Trong slide trang 31 & 86: Số chênh (Odds) = p / (1 − p), là tỷ số giữa xác suất mắc bệnh và xác suất không mắc bệnh."
  },
  {
    "id": "b3-02",
    "lesson": 3,
    "source": "slide",
    "type": "formula",
    "question": "Khi phân tích kết quả bằng Nguy cơ tương đối (RR) hoặc Tỷ số số chênh (OR), cách phiên giải nào sau đây là ĐÚNG?",
    "options": [
      "Chỉ khi RR > 5 mới coi là yếu tố nguy cơ",
      "RR = 1: không liên quan; RR > 1: yếu tố nguy cơ; RR < 1: yếu tố bảo vệ",
      "RR = 1: yếu tố bảo vệ; RR > 1: không liên quan; RR < 1: yếu tố nguy cơ",
      "RR = 0: không liên quan; RR > 0: yếu tố nguy cơ; RR < 0: yếu tố bảo vệ"
    ],
    "answer": 1,
    "explanation": "RR (OR) = 1: Phơi nhiễm không liên quan bệnh; RR (OR) > 1: Yếu tố nguy cơ; RR (OR) < 1: Yếu tố bảo vệ (lưu ý đánh giá thêm KTC 95% và giá trị p)."
  },
  {
    "id": "b3-03",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Cholesterol và Bệnh mạch vành): Theo dõi 876 người trong 5 năm: nhóm Cholesterol ≥ 240 mg% (422 người) có 51 ca BMV; nhóm Cholesterol < 240 mg% (454 người) có 16 ca BMV. Tính Nguy cơ tương đối (RR) và phiên giải ý nghĩa:",
    "table": {
      "caption": "Cholesterol huyết thanh và Bệnh mạch vành trong 5 năm",
      "headers": [
        "Cholesterol (mg%)",
        "BMV Có",
        "BMV Không",
        "Tổng"
      ],
      "rows": [
        [
          "≥ 240 (E+)",
          "51",
          "371",
          "422"
        ],
        [
          "< 240 (E−)",
          "16",
          "438",
          "454"
        ],
        [
          "Tổng",
          "67",
          "809",
          "876"
        ]
      ]
    },
    "options": [
      "RR = 0,29 → Cholesterol cao là yếu tố bảo vệ",
      "RR = 3,7 → Người có Cholesterol cao có 3,7% khả năng mắc BMV",
      "RR = 3,4 → Người có Cholesterol cao có nguy cơ mắc BMV cao gấp 3,4 lần người không tăng Cholesterol",
      "RR = 8,56 → Tăng Cholesterol làm tăng 8,56% số ca BMV"
    ],
    "answer": 2,
    "explanation": "r₁ = 51/422 = 0,1209 (12,1%); r₀ = 16/454 = 0,0352 (3,52%). RR = r₁/r₀ = 0,1209 / 0,0352 = 3,43 ≈ 3,4."
  },
  {
    "id": "b3-04",
    "lesson": 3,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng (Trang 35): Nghiên cứu về sử dụng nội tiết tố hậu mãn kinh (KTTHMK) và BMV ghi nhận r₁ = 30 / 54.308,7 năm-người, r₀ = 60 / 51.477,5 năm-người, tính được RR = 0,47. Cách lý giải phù hợp nhất là gì?",
    "options": [
      "Sử dụng KTTHMK là yếu tố bảo vệ, làm giảm 53% (1 − 0,47) tỷ suất mắc BMV so với nhóm không sử dụng (nếu loại trừ được cơ hội, sai lệch và nhiễu)",
      "Sử dụng KTTHMK làm tăng nguy cơ mắc BMV lên 47%",
      "Sử dụng KTTHMK không có bất kỳ mối liên quan nào đến BMV",
      "47% bệnh nhân BMV là do sử dụng KTTHMK"
    ],
    "answer": 0,
    "explanation": "RR = 0,47 < 1 gợi ý yếu tố bảo vệ: nhóm có dùng KTTHMK có tỷ suất mắc BMV bằng 0,47 lần (tức thấp hơn 53%) so với nhóm không dùng."
  },
  {
    "id": "b3-05",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Tiếp tục số liệu Cholesterol và Bệnh mạch vành (r₁ = 51/422; r₀ = 16/454 trong 5 năm): Tính Nguy cơ quy trách (AR) và Phần trăm nguy cơ quy trách (AR%):",
    "options": [
      "AR = 2.825 / 100.000 trong 5 năm; AR% ≈ 44%",
      "AR = 35 / 422; AR% ≈ 29%",
      "AR = 3,4 / 100; AR% ≈ 34%",
      "AR = 856 / 10.000 trong 5 năm; AR% ≈ 71%"
    ],
    "answer": 3,
    "explanation": "AR = r₁ − r₀ = (51/422) − (16/454) = 0,12085 − 0,03524 = 0,0856 = 856 / 10.000 trong 5 năm. AR% = AR / r₁ = 0,0856 / 0,12085 = 0,708 ≈ 71%."
  },
  {
    "id": "b3-06",
    "lesson": 3,
    "source": "slide",
    "type": "recall",
    "question": "Diễn giải nào sau đây mô tả đúng nhất ý nghĩa của \"AR% = 71%\" trong ví dụ Cholesterol máu cao và BMV?",
    "options": [
      "Nguy cơ mắc BMV của người tăng Cholesterol cao gấp 7,1 lần",
      "Trong toàn bộ dân số chung, 71% ca BMV là do tăng Cholesterol máu",
      "71% dân số bị tăng Cholesterol máu sẽ chắc chắn mắc BMV trong 5 năm",
      "Trong số những người có tăng Cholesterol máu bị BMV, 71% ca là thực sự do tăng Cholesterol (nếu đưa Cholesterol về bình thường ở nhóm này sẽ giảm 71% ca BMV)"
    ],
    "answer": 3,
    "explanation": "AR và AR% chỉ trả lời câu hỏi trên NHÓM PHƠI NHIỄM (E+): bao nhiêu ca / bao nhiêu % ca bệnh ở người phơi nhiễm là thực sự do phơi nhiễm gây ra."
  },
  {
    "id": "b3-07",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Tiếp tục ví dụ Cholesterol và BMV: r₁ = 0,121; r₀ = 0,035; RR = 3,4. Giả sử tỷ lệ tăng Cholesterol máu trong toàn dân số là p = 0,33 (33%). Tính Nguy cơ quy trách dân số (PAR) và Phần trăm nguy cơ quy trách dân số (PAR%):",
    "options": [
      "PAR = 0,033 (3.300/100.000); PAR% ≈ 33%",
      "PAR = 0,0856 (856/10.000); PAR% = 71%",
      "PAR = 0,0115 (1.150/100.000); PAR% ≈ 56%",
      "PAR = 0,02825 (2.825/100.000 trong 5 năm); PAR% ≈ 44%"
    ],
    "answer": 3,
    "explanation": "PAR = p(r₁ − r₀) = 0,33 × (0,121 − 0,035) = 0,02825 (≈ 2.825/100.000 trong 5 năm). PAR% = p(RR − 1) / [p(RR − 1) + 1] = 0,33×(3,4 − 1) / [0,33×(3,4 − 1) + 1] = 0,792 / 1,792 = 0,442 ≈ 44%."
  },
  {
    "id": "b3-08",
    "lesson": 3,
    "source": "slide",
    "type": "formula",
    "question": "Trong công thức tính nguy cơ chung của dân số r = p·r₁ + (1 − p)·r₀, vì sao không được lấy trực tiếp tỷ lệ 67/876 = 0,077 từ bảng mẫu nghiên cứu thuần tập để tính PAR của dân số chung?",
    "options": [
      "Vì 67/876 là tỷ số số chênh OR",
      "Vì mẫu số phải là người-năm",
      "Vì công thức PAR không phụ thuộc vào tỷ lệ phơi nhiễm p",
      "Vì tỷ lệ phơi nhiễm trong mẫu nghiên cứu (422/876 = 48,2%) thường khác với tỷ lệ phơi nhiễm thật trong dân số chung p (ví dụ 33%)"
    ],
    "answer": 3,
    "explanation": "Slide trang 40 gạch bỏ r = 67/876 = 0,077 và nhấn mạnh phải dùng p của dân số chung: r = p·r₁ + (1 − p)·r₀, nên PAR = r − r₀ = p(r₁ − r₀)."
  },
  {
    "id": "b3-09",
    "lesson": 3,
    "source": "slide",
    "type": "case",
    "question": "Câu hỏi bài giảng (Trang 43): \"Nhiều nghiên cứu đã tìm thấy rằng khoảng 85% những trường hợp ung thư phổi là do hút thuốc lá. Đo lường này được gọi là gì trong dịch tễ học?\"",
    "options": [
      "Tỷ suất mới mắc",
      "Nguy cơ tương đối",
      "Nguy cơ qui trách (phần trăm nguy cơ qui trách)",
      "Tỷ suất bệnh vong"
    ],
    "answer": 2,
    "explanation": "Đáp án đúng trên slide trang 43 là mục 2: Nguy cơ qui trách (tỉ lệ phần trăm các ca bệnh quy kết do phơi nhiễm gây ra)."
  },
  {
    "id": "b3-10",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Câu hỏi bài giảng (Trang 44): Người ta ước lượng trẻ < 5 tuổi bị suy dinh dưỡng (SDD) dễ bị chết gấp 3 lần so với trẻ không SDD (RR = 3). Tỷ lệ SDD ở trẻ < 5 tuổi tại Đắk Lắk là 32%. Nếu cải thiện dinh dưỡng để không còn trẻ SDD, tỷ lệ chết của trẻ < 5 tuổi ở Đắk Lắk sẽ giảm đi bao nhiêu %?",
    "options": [
      "39,0%",
      "64,0%",
      "66,7%",
      "32,0%"
    ],
    "answer": 0,
    "explanation": "Đây là bài toán tính PAR%: PAR% = p(RR − 1) / [p(RR − 1) + 1] = 0,32×(3 − 1) / [0,32×(3 − 1) + 1] = 0,64 / 1,64 = 0,3902 ≈ 39,0%."
  },
  {
    "id": "b3-11",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập lớn (Trang 44–45 - Nghiên cứu 59.000 bác sĩ Anh, 17% không hút thuốc → 83% hút thuốc): Tỷ suất tử vong hàng năm (/100.000) ở người không HT và HT chung đối với K phổi là 10 và 140; đối với NMCT là 412 và 669. Tính RR chung cho K phổi và NMCT:",
    "table": {
      "caption": "Tỷ suất tử vong hàng năm / 100.000 (Nghiên cứu 59.000 bác sĩ Anh)",
      "headers": [
        "Bệnh",
        "Không HT",
        "HT: 1–14",
        "HT: 15–24",
        "HT > 25",
        "HT chung"
      ],
      "rows": [
        [
          "K phổi",
          "10",
          "78",
          "127",
          "251",
          "140"
        ],
        [
          "NMCT",
          "412",
          "608",
          "652",
          "679",
          "669"
        ]
      ]
    },
    "options": [
      "K phổi RR = 130 ; NMCT RR = 257",
      "K phổi RR = 1,62 ; NMCT RR = 14,0",
      "K phổi RR = 25,1 ; NMCT RR = 1,65",
      "K phổi RR = 14,0 ; NMCT RR = 1,62"
    ],
    "answer": 3,
    "explanation": "RR chung = r₁(HT chung) / r₀(Không HT). Với K phổi: 140 / 10 = 14,0. Với NMCT: 669 / 412 = 1,6238 ≈ 1,62."
  },
  {
    "id": "b3-12",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Từ bảng nghiên cứu 59.000 bác sĩ Anh trên, tính AR (số tử vong quy kết trong nhóm hút thuốc chung, /100.000/năm) và AR% cho Ung thư phổi và Nhồi máu cơ tim (NMCT):",
    "options": [
      "K phổi: AR = 257/100.000, AR% = 38,4% ; NMCT: AR = 130/100.000, AR% = 92,9%",
      "K phổi: AR = 107,9/100.000, AR% = 92,9% ; NMCT: AR = 213,3/100.000, AR% = 38,4%",
      "K phổi: AR = 130/100.000, AR% = 92,9% ; NMCT: AR = 257/100.000, AR% = 38,4%",
      "K phổi: AR = 140/100.000, AR% = 91,5% ; NMCT: AR = 669/100.000, AR% = 34,1%"
    ],
    "answer": 2,
    "explanation": "K phổi: AR = 140 − 10 = 130/100.000; AR% = 130/140 = 92,86%. NMCT: AR = 669 − 412 = 257/100.000; AR% = 257/669 = 38,42%."
  },
  {
    "id": "b3-13",
    "lesson": 3,
    "source": "slide",
    "type": "case",
    "question": "Từ kết quả bài 59.000 bác sĩ Anh (K phổi: RR = 14, AR = 130; NMCT: RR = 1,62, AR = 257), nhận xét nào sau đây chính xác nhất?",
    "options": [
      "Không có mối liên hệ giữa hút thuốc và NMCT vì RR < 2",
      "Hút thuốc lá có liên hệ nhân quả mạnh hơn với NMCT vì AR của NMCT cao hơn",
      "Hút thuốc lá có liên hệ mạnh hơn với K phổi (RR = 14 > 1,62), nhưng số tử vong thực sự quy kết do thuốc lá lại cao hơn ở NMCT (AR = 257 > 130)",
      "K phổi có cả RR lẫn PAR cao hơn NMCT"
    ],
    "answer": 2,
    "explanation": "Đây là bài học kinh điển: RR phản ánh ĐỘ MẠNH kết hợp căn nguyên (K phổi gấp 14 lần vs NMCT 1,62 lần), còn AR/PAR phản ánh TÁC ĐỘNG SỐ CA thực tế trong cộng đồng (NMCT có nền tử vong rất cao nên AR=257 và PAR=213,3 đều lớn hơn hẳn K phổi)."
  },
  {
    "id": "b3-14",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Với tỷ lệ hút thuốc lá p = 83% (100% − 17% không hút) trong bài 59.000 bác sĩ Anh, tính PAR và PAR% cho K phổi (r₁=140, r₀=10) và NMCT (r₁=669, r₀=412):",
    "options": [
      "K phổi: PAR = 22,1/100.000 (PAR% = 15,8%) ; NMCT: PAR = 43,7/100.000 (PAR% = 6,5%)",
      "K phổi: PAR = 117,9/100.000 (PAR% = 83,0%) ; NMCT: PAR = 625,3/100.000 (PAR% = 50,0%)",
      "K phổi: PAR = 107,9/100.000 (PAR% = 91,5%) ; NMCT: PAR = 213,3/100.000 (PAR% = 34,1%)",
      "K phổi: PAR = 130/100.000 (PAR% = 92,9%) ; NMCT: PAR = 257/100.000 (PAR% = 38,4%)"
    ],
    "answer": 2,
    "explanation": "K phổi: PAR = p×AR = 0,83×130 = 107,9/100.000; r = 0,83×140 + 0,17×10 = 117,9 → PAR% = 107,9/117,9 = 91,52%. NMCT: PAR = 0,83×257 = 213,31/100.000; r = 0,83×669 + 0,17×412 = 625,31 → PAR% = 213,31/625,31 = 34,11%."
  },
  {
    "id": "b3-15",
    "lesson": 3,
    "source": "slide",
    "type": "recall",
    "question": "Trong phân loại các số đo dịch tễ học, nhóm nào đo lường \"ĐỘ LỚN CỦA HẬU QUẢ\" (số đo kết hợp tỷ số) và nhóm nào đo lường \"TÁC ĐỘNG THẬT SỰ\" (số đo hiệu số)?",
    "options": [
      "Tỷ số: P, CI; Hiệu số: ID, SMR",
      "Tỷ số: CDR, IMR; Hiệu số: ASDR, CFR",
      "Tỷ số: RR, OR; Hiệu số: AR, AR%, PAR, PAR%",
      "Tỷ số: AR, PAR; Hiệu số: RR, OR"
    ],
    "answer": 2,
    "explanation": "Trang 42–43: Số đo kết hợp tỷ số gồm RR, OR (nói lên độ lớn/độ mạnh tương đối); Số đo kết hợp hiệu số gồm AR, AR% (ở nhóm phơi nhiễm) và PAR, PAR% (ở toàn bộ dân số)."
  },
  {
    "id": "b3-16",
    "lesson": 3,
    "source": "slide",
    "type": "method",
    "question": "Khi nghiên cứu tìm hiểu các số đo kết hợp dạng tỷ số, thiết kế nào sử dụng được RR và thiết kế nào chỉ sử dụng OR?",
    "options": [
      "Thuần tập tính trực tiếp RR (và có thể tính OR); Bệnh chứng không tính được RR mà dùng OR (và cắt ngang dùng PR hoặc OR)",
      "Bệnh chứng tính trực tiếp RR; Thuần tập không tính được RR",
      "Cắt ngang dùng RR; Thuần tập chỉ dùng OR",
      "Chỉ có thử nghiệm lâm sàng mới tính được OR"
    ],
    "answer": 0,
    "explanation": "Trang 42: RR dựa vào số mới mắc nên dùng trong nghiên cứu thuần tập (và can thiệp); OR dùng trong nghiên cứu bệnh chứng, cắt ngang và thuần tập."
  },
  {
    "id": "b3-17",
    "lesson": 3,
    "source": "exam",
    "type": "formula",
    "question": "Công thức liên hệ nào sau đây cho phép tính nhanh Phần trăm nguy cơ quy trách (AR%) khi chỉ biết Nguy cơ tương đối (RR)?",
    "options": [
      "AR% = (RR − 1) / (RR + 1)",
      "AR% = RR / (RR − 1)",
      "AR% = (RR − 1) / RR",
      "AR% = 1 / (RR − 1)"
    ],
    "answer": 2,
    "explanation": "AR% = (r₁ − r₀) / r₁ = 1 − (r₀/r₁) = 1 − (1/RR) = (RR − 1) / RR."
  },
  {
    "id": "b3-18",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Một yếu tố phơi nhiễm có RR = 4,0 và tỷ lệ phơi nhiễm trong dân số là p = 20% (0,20). Phần trăm nguy cơ quy trách dân số (PAR%) bằng bao nhiêu?",
    "options": [
      "25,0%",
      "37,5%",
      "75,0%",
      "60,0%"
    ],
    "answer": 1,
    "explanation": "PAR% = p(RR − 1) / [p(RR − 1) + 1] = 0,20×(4 − 1) / [0,20×(4 − 1) + 1] = 0,60 / 1,60 = 0,375 = 37,5%."
  },
  {
    "id": "b3-19",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Nếu 1 yếu tố nguy cơ có RR rất lớn (RR = 10) nhưng rất hiếm gặp trong cộng đồng (p = 1% = 0,01), thì PAR% bằng khoảng bao nhiêu?",
    "options": [
      "50,0%",
      "10,0%",
      "8,26%",
      "90,0%"
    ],
    "answer": 2,
    "explanation": "PAR% = 0,01×(10 − 1) / [0,01×(10 − 1) + 1] = 0,09 / 1,09 = 8,26%. Điều này cho thấy yếu tố hiếm dù RR rất cao nhưng tác động lên toàn dân số (PAR%) vẫn nhỏ!"
  },
  {
    "id": "b3-20",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong bảng 2×2: nhóm E+ có a = 40 bệnh, b = 160 không bệnh; nhóm E− có c = 20 bệnh, d = 180 không bệnh. Tính r₁, r₀, RR, AR và OR:",
    "options": [
      "r₁ = 0,20; r₀ = 0,10; RR = 2,0; AR = 0,10; OR = 2,25",
      "r₁ = 0,25; r₀ = 0,11; RR = 2,25; AR = 0,14; OR = 2,0",
      "r₁ = 0,15; r₀ = 0,10; RR = 1,5; AR = 0,05; OR = 2,25",
      "r₁ = 0,20; r₀ = 0,10; RR = 2,0; AR = 0,20; OR = 1,80"
    ],
    "answer": 0,
    "explanation": "r₁ = 40/(40+160) = 40/200 = 0,20; r₀ = 20/(20+180) = 20/200 = 0,10; RR = 0,20/0,10 = 2,0; AR = 0,20 − 0,10 = 0,10; OR = (40×180)/(160×20) = 7200/3200 = 2,25."
  },
  {
    "id": "b3-21",
    "lesson": 3,
    "source": "exam",
    "type": "method",
    "question": "Giữa hai yếu tố nguy cơ có thể can thiệp của cùng một bệnh: Yếu tố X có RR = 2,0 và tỷ lệ phơi nhiễm dân số p = 40%; Yếu tố Y có RR = 4,0 và p = 5%. Nếu mục tiêu của chương trình Y tế công cộng là giảm được nhiều ca bệnh nhất trong cộng đồng, nên ưu tiên can thiệp yếu tố nào?",
    "options": [
      "Ưu tiên Yếu tố Y vì RR của Y cao gấp đôi X",
      "Ưu tiên Yếu tố X vì PAR% của X (28,6%) lớn hơn nhiều so với Y (13,0%)",
      "Hai yếu tố có hiệu quả cộng đồng như nhau",
      "Không đủ dữ kiện nếu chưa biết Odds Ratio"
    ],
    "answer": 1,
    "explanation": "PAR%(X) = 0,4×1 / (0,4×1 + 1) = 0,4/1,4 = 28,6%. PAR%(Y) = 0,05×3 / (0,05×3 + 1) = 0,15/1,15 = 13,0%. Với chính sách y tế cộng đồng, PAR/PAR% quyết định ưu tiên can thiệp."
  },
  {
    "id": "b3-22",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Từ viết tắt \"RD\" (Risk Difference) trong dịch tễ học tương đương với chỉ số nào?",
    "options": [
      "Tỷ số số chênh (OR)",
      "Nguy cơ tương đối (RR)",
      "Nguy cơ quy trách (AR = r₁ − r₀)",
      "Phần trăm nguy cơ quy trách dân số (PAR%)"
    ],
    "answer": 2,
    "explanation": "Slide trang 37: AR (Attributable Risk – Nguy cơ quy trách) còn gọi là RD (Risk Difference – Hiệu số nguy cơ) = r₁ − r₀."
  },
  {
    "id": "b3-23",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong một nghiên cứu thuần tập bảng 2×2 theo thời gian-người: nhóm phơi nhiễm có 30 ca bệnh / 1.500 năm-người; nhóm không phơi nhiễm có 20 ca bệnh / 2.000 năm-người. Tính Rate Ratio (RR) và chênh lệch tỷ suất (AR):",
    "options": [
      "RR = 3,0 ; AR = 20 / 1.000 năm-người",
      "RR = 2,0 ; AR = 10 / 1.000 năm-người",
      "RR = 1,5 ; AR = 10 / 1.000 năm-người",
      "RR = 2,0 ; AR = 5 / 1.000 năm-người"
    ],
    "answer": 1,
    "explanation": "r₁ = 30/1.500 = 0,020 (20/1.000 năm-người). r₀ = 20/2.000 = 0,010 (10/1.000 năm-người). RR = 0,020 / 0,010 = 2,0. AR = 20 − 10 = 10 / 1.000 năm-người."
  },
  {
    "id": "b3-24",
    "lesson": 3,
    "source": "exam",
    "type": "formula",
    "question": "Ý nghĩa của \"3 chữ R\" viết tắt tiếng Anh đối với RR được nêu trong bài giảng (Trang 35) bao gồm:",
    "options": [
      "Real Risk, Raw Ratio, Reference Rate",
      "Random Risk, Recall Ratio, Relative Rate",
      "Risk Difference, Relative Difference, Rate Reduction",
      "Relative Risk, Risk Ratio, Rate Ratio"
    ],
    "answer": 3,
    "explanation": "Slide trang 35 liệt kê 3 tên tiếng Anh của RR: Relative Risk (nguy cơ tương đối), Risk Ratio (tỷ số nguy cơ) và Rate Ratio (tỷ số tỷ suất)."
  },
  {
    "id": "b3-25",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong một nghiên cứu đoàn hệ, tỷ lệ mới mắc bệnh ở nhóm không hút thuốc là 2/1.000/năm và ở nhóm hút thuốc là 18/1.000/năm. Nếu một người đang hút thuốc bỏ thuốc thành công (giả sử nguy cơ trở về mức không hút), nguy cơ tuyệt đối giảm được mỗi năm và tỷ lệ % nguy cơ giảm được ở người đó là bao nhiêu?",
    "options": [
      "Giảm 16/1.000/năm (AR% = 80,0%)",
      "Giảm 16/1.000/năm (AR% = 88,9%)",
      "Giảm 9/1.000/năm (AR% = 50,0%)",
      "Giảm 18/1.000/năm (AR% = 90,0%)"
    ],
    "answer": 1,
    "explanation": "AR = 18 − 2 = 16 / 1.000/năm; AR% = 16 / 18 = 88,89% ≈ 88,9%."
  },
  {
    "id": "b3-26",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Nhận định nào sau đây ĐÚNG khi so sánh AR và PAR?",
    "options": [
      "PAR không bị ảnh hưởng bởi tỷ lệ phơi nhiễm trong cộng đồng",
      "AR bằng PAR khi và chỉ khi 100% dân số đều có phơi nhiễm (p = 1); khi 0 < p < 1 thì PAR luôn nhỏ hơn AR",
      "AR luôn nhỏ hơn hoặc bằng PAR trong mọi dân số",
      "PAR luôn bằng AR × RR"
    ],
    "answer": 1,
    "explanation": "Vì PAR = p × AR và 0 ≤ p ≤ 1, nên PAR = p(r₁ − r₀) ≤ r₁ − r₀ = AR. Chỉ khi p = 1 (cả dân số đều phơi nhiễm) thì PAR = AR."
  },
  {
    "id": "b3-27",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong nghiên cứu 59.000 bác sĩ Anh (Trang 44), tính RR và AR cho riêng nhóm hút thuốc nặng nhất (> 25 điếu/ngày: K phổi = 251/100.000; NMCT = 679/100.000) so với nhóm không hút thuốc (K phổi = 10; NMCT = 412):",
    "options": [
      "K phổi: RR = 25,1 ; AR = 241/100.000 | NMCT: RR = 1,65 ; AR = 267/100.000",
      "K phổi: RR = 24,1 ; AR = 251/100.000 | NMCT: RR = 2,65 ; AR = 267/100.000",
      "K phổi: RR = 14,0 ; AR = 130/100.000 | NMCT: RR = 1,62 ; AR = 257/100.000",
      "K phổi: RR = 25,1 ; AR = 261/100.000 | NMCT: RR = 1,65 ; AR = 679/100.000"
    ],
    "answer": 0,
    "explanation": "K phổi (>25): RR = 251/10 = 25,1; AR = 251 − 10 = 241/100.000. NMCT (>25): RR = 679/412 = 1,648 ≈ 1,65; AR = 679 − 412 = 267/100.000."
  },
  {
    "id": "b3-28",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu về béo phì và đái tháo đường type 2, khi loại bỏ yếu tố phơi nhiễm (béo phì), số ca đái tháo đường giảm đi được 2.500 ca trên 100.000 dân chung mỗi năm. Con số 2.500/100.000 dân này chính là số đo nào?",
    "options": [
      "Nguy cơ quy trách (AR)",
      "Nguy cơ tương đối (RR)",
      "Nguy cơ quy trách dân số (PAR)",
      "Phần trăm nguy cơ quy trách (AR%)"
    ],
    "answer": 2,
    "explanation": "Số ca giảm được trên quy mô toàn bộ dân số chung (100.000 dân chung) nếu loại bỏ hoàn toàn yếu tố phơi nhiễm là ý nghĩa trực tiếp của Nguy cơ quy trách dân số (PAR)."
  },
  {
    "id": "b3-29",
    "lesson": 3,
    "source": "exam",
    "type": "formula",
    "question": "Cho biết trong một nghiên cứu bệnh chứng (bệnh hiếm), tỷ lệ phơi nhiễm trong dân số là p = 0,25 và OR = 3,0. Giá trị ước lượng gần đúng của Phần trăm nguy cơ quy trách dân số (PAR%) bằng cách thay RR ≈ OR là:",
    "options": [
      "25,0%",
      "50,0%",
      "66,7%",
      "33,3%"
    ],
    "answer": 3,
    "explanation": "Khi bệnh hiếm, OR ≈ RR = 3,0. PAR% ≈ p(OR − 1) / [p(OR − 1) + 1] = 0,25×(3 − 1) / [0,25×(3 − 1) + 1] = 0,5 / 1,5 = 33,3%."
  },
  {
    "id": "b3-30",
    "lesson": 3,
    "source": "exam",
    "type": "method",
    "question": "Để đánh giá một mối liên quan có phải là nguyên nhân gây bệnh hay không, giữa RR và AR, các nhà dịch tễ học chủ yếu dựa vào chỉ số nào hơn và vì sao?",
    "options": [
      "Dựa vào RR (độ mạnh kết hợp) vì RR không bị ảnh hưởng bởi nền tần số chung của bệnh và phản ánh tỷ lệ tăng nguy cơ tương đối giữa có/không phơi nhiễm",
      "Dựa vào CDR vì CDR đã chuẩn hóa tuổi",
      "Dựa vào PAR vì PAR không phụ thuộc tỷ lệ phơi nhiễm",
      "Dựa vào AR vì AR luôn có đơn vị phần trăm không đổi"
    ],
    "answer": 0,
    "explanation": "RR (hoặc OR) đo độ mạnh của sự kết hợp thống kê (tiêu chí số 2 của Bradford Hill) giúp đánh giá căn nguyên; trong khi AR/PAR dùng để lượng giá tác động y tế công cộng và lập kế hoạch can thiệp."
  },
  {
    "id": "b3-31",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Từ bảng nghiên cứu 59.000 bác sĩ Anh (Trang 44): Nhóm hút 1–14 điếu/ngày có tỷ suất tử vong K phổi = 78/100.000 và NMCT = 608/100.000; Nhóm không hút có K phổi = 10 và NMCT = 412. Tính RR và AR (/100.000) ở mức hút 1–14 điếu cho hai bệnh:",
    "options": [
      "K phổi: RR = 14,0 ; AR = 130/100.000 | NMCT: RR = 1,62 ; AR = 257/100.000",
      "K phổi: RR = 12,7 ; AR = 117/100.000 | NMCT: RR = 1,58 ; AR = 240/100.000",
      "K phổi: RR = 7,8 ; AR = 68/100.000 | NMCT: RR = 1,48 ; AR = 196/100.000",
      "K phổi: RR = 6,8 ; AR = 78/100.000 | NMCT: RR = 0,48 ; AR = 608/100.000"
    ],
    "answer": 2,
    "explanation": "K phổi (1–14): RR = 78/10 = 7,8; AR = 78 − 10 = 68/100.000. NMCT (1–14): RR = 608/412 = 1,476 ≈ 1,48; AR = 608 − 412 = 196/100.000."
  },
  {
    "id": "b3-32",
    "lesson": 3,
    "source": "slide",
    "type": "calc",
    "question": "Tiếp tục bảng 59.000 bác sĩ Anh (Trang 44): Nhóm hút 15–24 điếu/ngày có K phổi = 127/100.000 và NMCT = 652/100.000 (so với không hút: 10 và 412). Tính RR, AR và AR% cho nhóm hút 15–24 điếu:",
    "options": [
      "K phổi: RR = 25,1 ; AR = 241 ; AR% = 96,0% | NMCT: RR = 1,65 ; AR = 267 ; AR% = 39,3%",
      "K phổi: RR = 7,8 ; AR = 68 ; AR% = 87,2% | NMCT: RR = 1,48 ; AR = 196 ; AR% = 32,2%",
      "K phổi: RR = 12,7 ; AR = 117 ; AR% = 92,1% | NMCT: RR = 1,58 ; AR = 240 ; AR% = 36,8%",
      "K phổi: RR = 1,27 ; AR = 11,7 ; AR% = 9,2% | NMCT: RR = 15,8 ; AR = 240 ; AR% = 93,7%"
    ],
    "answer": 2,
    "explanation": "K phổi: RR = 127/10 = 12,7; AR = 117; AR% = 117/127 = 92,1%. NMCT: RR = 652/412 = 1,58; AR = 240; AR% = 240/652 = 36,8%. (Thấy rõ xu hướng liều–đáp ứng ở cả 2 bệnh)."
  },
  {
    "id": "b3-33",
    "lesson": 3,
    "source": "slide",
    "type": "recall",
    "question": "Trong ví dụ Cholesterol cao và Bệnh mạch vành (Trang 37): Tính được AR = 856 / 10.000 trong 5 năm. Cách diễn giải NÀO sau đây đúng với bản chất của con số AR này?",
    "options": [
      "Người tăng Cholesterol máu có nguy cơ mắc BMV cao gấp 8,56 lần",
      "85,6% người tăng Cholesterol máu sẽ mắc BMV",
      "Trong toàn bộ 10.000 người của cả cộng đồng (bao gồm cả người Cholesterol bình thường), sẽ giảm được 856 ca BMV",
      "Ở 10.000 người tăng Cholesterol máu, nếu đưa Cholesterol trở lại bình thường thì trong vòng 5 năm có thể giảm được 856 người mắc BMV"
    ],
    "answer": 3,
    "explanation": "Slide trang 37: \"Ở 10.000 người tăng Chol. máu, nếu Chol. máu trở lại bình thường, thì trong vòng 5 năm có thể giảm được 856 người mắc BMV\"."
  },
  {
    "id": "b3-34",
    "lesson": 3,
    "source": "slide",
    "type": "formula",
    "question": "Trong hai cách trình bày bảng 2×2 tổng quát ở bài Số đo kết hợp (Trang 32), khi số liệu thu được là Tỷ suất theo năm-người (PY₁ và PY₀) thay cho dân số đóng, ô nào trong bảng 2×2 KHÔNG cần điền?",
    "options": [
      "Hàng E− (Không phơi nhiễm)",
      "Cột D− (Không bệnh), vì mẫu số đã tính bằng Tổng năm-người (PY₁ ở nhóm E+ và PY₀ ở nhóm E−)",
      "Cột D+ (Có bệnh)",
      "Cột Tổng năm-người"
    ],
    "answer": 1,
    "explanation": "Bảng trang 32 (bên dưới): Cột D+ có a và c; cột D− gạch ngang (\"-\"); cột Tổng ghi PY₁ và PY₀."
  },
  {
    "id": "b3-35",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Một yếu tố nguy cơ có RR = 3,0 không đổi. Hãy tính PAR% tại hai cộng đồng có tỷ lệ phơi nhiễm khác nhau: Cộng đồng X có p = 10% (0,10) và Cộng đồng Y có p = 50% (0,50):",
    "options": [
      "Cộng đồng X: PAR% = 30,0% ; Cộng đồng Y: PAR% = 150%",
      "Cộng đồng X: PAR% = 66,7% ; Cộng đồng Y: PAR% = 66,7%",
      "Cộng đồng X: PAR% = 16,7% ; Cộng đồng Y: PAR% = 50,0%",
      "Cộng đồng X: PAR% = 20,0% ; Cộng đồng Y: PAR% = 40,0%"
    ],
    "answer": 2,
    "explanation": "Với p=0,1: PAR% = 0,1×2/(0,1×2+1) = 0,2/1,2 = 16,7%. Với p=0,5: PAR% = 0,5×2/(0,5×2+1) = 1/2 = 50,0%. Điều này chứng minh PAR% tăng mạnh khi yếu tố phơi nhiễm phổ biến hơn trong dân số!"
  },
  {
    "id": "b3-36",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Nếu biết RR = 5,0 đối với một bệnh, thì trong nhóm người CÓ phơi nhiễm, bao nhiêu phần trăm số ca bệnh thực sự do yếu tố phơi nhiễm gây ra (AR%)?",
    "options": [
      "80,0%",
      "83,3%",
      "75,0%",
      "20,0%"
    ],
    "answer": 0,
    "explanation": "AR% = (RR − 1) / RR = (5 − 1) / 5 = 4/5 = 80,0%."
  },
  {
    "id": "b3-37",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong một nghiên cứu thuần tập: nhóm không phơi nhiễm có tỷ lệ mới mắc r₀ = 4/1.000/năm; nhóm phơi nhiễm có RR = 2,5. Tính r₁, AR và AR% ở nhóm phơi nhiễm:",
    "options": [
      "r₁ = 8/1.000/năm ; AR = 4/1.000/năm ; AR% = 50,0%",
      "r₁ = 6,5/1.000/năm ; AR = 2,5/1.000/năm ; AR% = 38,5%",
      "r₁ = 10/1.000/năm ; AR = 6/1.000/năm ; AR% = 60,0%",
      "r₁ = 10/1.000/năm ; AR = 14/1.000/năm ; AR% = 40,0%"
    ],
    "answer": 2,
    "explanation": "r₁ = r₀ × RR = 4 × 2,5 = 10/1.000/năm. AR = r₁ − r₀ = 10 − 4 = 6/1.000/năm. AR% = 6/10 = 60,0%."
  },
  {
    "id": "b3-38",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Cho bảng 2×2 về hiệu quả bảo vệ của một loại vaccine: Nhóm tiêm vaccine (1.000 người) có 10 ca mắc bệnh; Nhóm không tiêm (1.000 người) có 50 ca mắc bệnh. Tính RR và Hiệu lực bảo vệ của vaccine (1 − RR):",
    "options": [
      "RR = 0,20 → Hiệu lực bảo vệ = 80%",
      "RR = 0,80 → Hiệu lực bảo vệ = 20%",
      "RR = 0,40 → Hiệu lực bảo vệ = 60%",
      "RR = 5,00 → Hiệu lực bảo vệ = 20%"
    ],
    "answer": 0,
    "explanation": "r₁ = 10/1.000 = 0,01; r₀ = 50/1.000 = 0,05. RR = 0,01 / 0,05 = 0,20 (< 1: yếu tố bảo vệ). Hiệu lực bảo vệ (RRR / VE) = 1 − 0,20 = 0,80 = 80%."
  },
  {
    "id": "b3-39",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong một cộng đồng có nguy cơ mắc bệnh chung toàn dân số là r = 50/1.000 và nguy cơ ở nhóm không phơi nhiễm là r₀ = 20/1.000. Tính PAR và PAR%:",
    "options": [
      "PAR = 70/1.000 ; PAR% = 40%",
      "PAR = 30/1.000 ; PAR% = 40%",
      "PAR = 20/1.000 ; PAR% = 50%",
      "PAR = 30/1.000 ; PAR% = 60%"
    ],
    "answer": 3,
    "explanation": "Theo công thức trực tiếp trang 39–40: PAR = r − r₀ = 50 − 20 = 30/1.000. PAR% = PAR / r = 30 / 50 = 60%."
  },
  {
    "id": "b3-40",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Khi bệnh rất phổ biến trong nghiên cứu (ví dụ r₁ = 60% = 0,60; r₀ = 30% = 0,30), so sánh giá trị của RR và OR thu được từ cùng một bảng 2×2:",
    "options": [
      "RR và OR luôn bằng nhau đúng 2,00 bất kể tỷ lệ bệnh",
      "RR = 3,50 còn OR = 2,00 → RR luôn lớn hơn OR",
      "RR = 2,00 còn OR = 3,50 → Khi bệnh phổ biến, OR luôn lớn hơn (xa 1 hơn) so với RR nên không được xem OR = RR",
      "OR = 0,50 trong khi RR = 2,00"
    ],
    "answer": 2,
    "explanation": "RR = 0,60/0,30 = 2,00. Odds₁ = 0,6/0,4 = 1,5; Odds₀ = 0,3/0,7 = 0,4286 → OR = 1,5/0,4286 = 3,50. Khi bệnh phổ biến, OR phóng đại độ mạnh kết hợp so với RR."
  },
  {
    "id": "b3-41",
    "lesson": 3,
    "source": "exam",
    "type": "formula",
    "question": "Trong bốn số đo sau đây: RR, OR, AR%, PAR%, số đo nào KHÔNG có đơn vị (là tỷ số không thứ nguyên) và không phụ thuộc vào tỷ lệ phơi nhiễm dân số p?",
    "options": [
      "Chỉ có PAR%",
      "AR và PAR",
      "RR và OR (và AR% cũng suy trực tiếp từ RR)",
      "PAR và PAR%"
    ],
    "answer": 2,
    "explanation": "RR, OR và AR% = (RR−1)/RR chỉ phụ thuộc r₁ và r₀ (không phụ thuộc tỷ lệ phơi nhiễm p trong dân số); còn PAR và PAR% phụ thuộc trực tiếp vào p."
  },
  {
    "id": "b3-42",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu trên 500 công nhân (200 người tiếp xúc benzen, 300 người không tiếp xúc) ghi nhận: 10 người nhóm tiếp xúc và 3 người nhóm không tiếp xúc mắc bệnh lý huyết học sau 10 năm. Tính tỷ lệ tích lũy r₁, r₀, RR và AR:",
    "options": [
      "r₁ = 10% ; r₀ = 3% ; RR = 3,33 ; AR = 7%",
      "r₁ = 2% ; r₀ = 1% ; RR = 2,0 ; AR = 1%",
      "r₁ = 5% ; r₀ = 1% ; RR = 3,33 ; AR = 7/500",
      "r₁ = 5% ; r₀ = 1% ; RR = 5,0 ; AR = 4% (40/1.000 trong 10 năm)"
    ],
    "answer": 3,
    "explanation": "r₁ = 10/200 = 5% (0,05); r₀ = 3/300 = 1% (0,01). RR = 0,05/0,01 = 5,0. AR = 0,05 − 0,01 = 0,04 (4% hay 40/1.000)."
  },
  {
    "id": "b3-43",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Nếu số đo tác động tại nhóm phơi nhiễm là AR = 0,06 (60/1.000) và phần trăm nguy cơ quy trách là AR% = 75%, thì nguy cơ mắc bệnh ở nhóm phơi nhiễm (r₁) và nhóm không phơi nhiễm (r₀) lần lượt bằng bao nhiêu?",
    "options": [
      "r₁ = 0,08 (80/1.000) và r₀ = 0,02 (20/1.000)",
      "r₁ = 0,10 (100/1.000) và r₀ = 0,04 (40/1.000)",
      "r₁ = 0,12 (120/1.000) và r₀ = 0,06 (60/1.000)",
      "r₁ = 0,06 (60/1.000) và r₀ = 0,015 (15/1.000)"
    ],
    "answer": 0,
    "explanation": "AR% = AR / r₁ ⇒ r₁ = AR / AR% = 0,06 / 0,75 = 0,08 (80/1.000). Suy ra r₀ = r₁ − AR = 0,08 − 0,06 = 0,02 (20/1.000)."
  },
  {
    "id": "b3-44",
    "lesson": 3,
    "source": "exam",
    "type": "method",
    "question": "Khi tư vấn cá nhân cho một bệnh nhân đang hút thuốc lá nhiều muốn biết \"nếu tôi bỏ thuốc lá thì khả năng mắc ung thư phổi của bản thân tôi giảm được bao nhiêu phần trăm?\", bác sĩ nên trích dẫn chỉ số nào?",
    "options": [
      "Hệ số năm dịch (HSND)",
      "Tỷ suất chết thô (CDR)",
      "AR% (hoặc AR ở người hút thuốc)",
      "PAR% của toàn quốc gia"
    ],
    "answer": 2,
    "explanation": "AR và AR% đánh giá tác động và phần trăm nguy cơ quy trách trên chính NHÓM PHƠI NHIỄM (người hút thuốc); còn PAR/PAR% áp dụng cho toàn bộ dân số chung."
  },
  {
    "id": "b3-45",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Một bài báo công bố: \"Thuốc X làm tăng nguy cơ xuất huyết tiêu hóa với RR = 1,02 (KTC 95%: 0,98 – 1,06)\". Nhận định đúng nhất về ý nghĩa của RR trong trường hợp này là:",
    "options": [
      "Thuốc X chắc chắn tăng nguy cơ xuất huyết tiêu hóa lên 102%",
      "Phải tính lại bằng cách lấy AR chia cho p",
      "Thuốc X là yếu tố bảo vệ vì cận dưới < 1",
      "RR rất gần 1 và KTC 95% chứa 1, nên chưa có bằng chứng thuốc X làm thay đổi nguy cơ xuất huyết tiêu hóa"
    ],
    "answer": 3,
    "explanation": "Khi RR ≈ 1 và KTC 95% bao trùm giá trị 1, mối liên quan không có ý nghĩa thống kê."
  },
  {
    "id": "b3-46",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong một quận có 40% dân số bị thừa cân–béo phì (p = 0,40). Nguy cơ mắc tăng huyết áp ở người thừa cân là 25% (r₁ = 0,25) và ở người không thừa cân là 10% (r₀ = 0,10). Tính nguy cơ mắc tăng huyết áp chung của toàn quận (r) và PAR:",
    "options": [
      "r = 16% (0,16) ; PAR = 6% (60/1.000)",
      "r = 14% (0,14) ; PAR = 4% (40/1.000)",
      "r = 25% (0,25) ; PAR = 10% (100/1.000)",
      "r = 17,5% (0,175) ; PAR = 15% (150/1.000)"
    ],
    "answer": 0,
    "explanation": "r = p·r₁ + (1−p)·r₀ = 0,40×0,25 + 0,60×0,10 = 0,10 + 0,06 = 0,16 (16%). PAR = r − r₀ = 0,16 − 0,10 = 0,06 (60/1.000); hay PAR = 0,40×(0,25−0,10) = 0,06."
  },
  {
    "id": "b3-47",
    "lesson": 3,
    "source": "exam",
    "type": "formula",
    "question": "Trong công thức tính PAR% từ p và RR: PAR% = p(RR − 1) / [p(RR − 1) + 1], nếu yếu tố phơi nhiễm có RR = 1 thì PAR% bằng bao nhiêu?",
    "options": [
      "100%",
      "0% (không có ca bệnh nào trong dân số quy kết cho phơi nhiễm)",
      "Bằng đúng p",
      "Không xác định được"
    ],
    "answer": 1,
    "explanation": "Khi RR = 1 (không liên quan bệnh), tử số p(1 − 1) = 0 nên PAR% = 0%."
  },
  {
    "id": "b3-48",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Cho bảng số liệu nghiên cứu thuần tập (đơn vị: ca / năm-người): Nhóm E+ có 45 ca / 1.500 năm-người; Nhóm E− có 15 ca / 1.500 năm-người. Tính Rate Ratio (RR), Rate Difference (AR) và AR%:",
    "options": [
      "RR = 3,0 ; AR = 20 / 1.000 năm-người ; AR% = 66,7%",
      "RR = 3,0 ; AR = 30 / 1.000 năm-người ; AR% = 75,0%",
      "RR = 2,0 ; AR = 15 / 1.000 năm-người ; AR% = 50,0%",
      "RR = 1,5 ; AR = 10 / 1.000 năm-người ; AR% = 33,3%"
    ],
    "answer": 0,
    "explanation": "r₁ = 45/1.500 = 30/1.000 năm-người; r₀ = 15/1.500 = 10/1.000 năm-người. RR = 30/10 = 3,0. AR = 30 − 10 = 20/1.000 năm-người. AR% = 20/30 = 66,7%."
  },
  {
    "id": "b3-49",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Nhìn sơ đồ nhiều yếu tố nguy cơ của Bệnh mạch vành (Tăng Chol máu, Hút thuốc lá, Đái tháo đường, Ít vận động – Trang 41): Vì sao tổng các giá trị PAR% của từng yếu tố nguy cơ riêng lẻ cho một bệnh đa nguyên nhân có thể lớn hơn 100%?",
    "options": [
      "Vì bệnh mạch vành chỉ có duy nhất một nguyên nhân cần",
      "Vì các yếu tố nguy cơ có thể cùng phối hợp/tương tác trên cùng một nhóm bệnh nhân để gây bệnh (một ca bệnh có thể phòng ngừa được bằng cách loại bỏ bất kỳ yếu tố thành phần nào trong số đó)",
      "Do không cộng dồn được RR",
      "Vì công thức PAR% bị sai khi có từ 2 yếu tố trở lên"
    ],
    "answer": 1,
    "explanation": "Theo mô hình đa nguyên nhân (và bánh nguyên nhân Rothman), nhiều yếu tố nguy cơ cùng góp mặt trong một ca bệnh nên tổng PAR% của từng yếu tố cộng lại hoàn toàn có thể vượt 100%."
  },
  {
    "id": "b3-50",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu thuần tập tìm thấy RR = 2,5. Khi tính OR từ cùng bảng 2×2 đó trong điều kiện bệnh rất hiếm (r₁ = 0,025; r₀ = 0,010), giá trị OR xấp xỉ bao nhiêu?",
    "options": [
      "OR ≈ 5,00",
      "OR ≈ 2,54 (rất gần với RR = 2,50)",
      "OR ≈ 1,25",
      "OR ≈ 0,40"
    ],
    "answer": 1,
    "explanation": "Odds₁ = 0,025/0,975 = 0,02564; Odds₀ = 0,010/0,990 = 0,01010. OR = 0,02564 / 0,01010 = 2,538 ≈ 2,54, xấp xỉ rất sát RR = 2,50."
  },
  {
    "id": "b3-51",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Phân biệt chính xác ý nghĩa của hai nhóm số đo: Nhóm 1 (RR, OR) và Nhóm 2 (AR, AR%, PAR, PAR%) (Trang 31–43):",
    "options": [
      "Nhóm 1 (Số đo kết hợp tỷ số) đánh giá độ mạnh kết hợp giúp xác định nguyên nhân; Nhóm 2 (Số đo hiệu số / tác động) lượng giá gánh nặng thực tế và hiệu quả tiềm năng nếu loại bỏ yếu tố phơi nhiễm",
      "Cả hai nhóm đều chỉ dùng trong nghiên cứu mô tả 1 ca bệnh",
      "Nhóm 1 dùng cho y tế công cộng; Nhóm 2 không liên quan đến phơi nhiễm",
      "RR và AR luôn có giá trị bằng nhau"
    ],
    "answer": 0,
    "explanation": "Trang 31 & 42–43: Số đo kết hợp tỷ số (RR, OR) đo độ mạnh kết hợp/độ lớn hậu quả; Số đo tác động hiệu số (AR, PAR) đo sự đóng góp/tác động thật sự ở nhóm E+ và toàn dân số."
  },
  {
    "id": "b3-52",
    "lesson": 3,
    "source": "exam",
    "type": "formula",
    "question": "Cho biết r₁ là nguy cơ ở nhóm phơi nhiễm và r₀ là nguy cơ ở nhóm không phơi nhiễm. Biểu thức nào sau đây KHÔNG đúng?",
    "options": [
      "AR = r₁ − r₀",
      "RR = r₁ / r₀",
      "AR% = (r₁ − r₀) / r₀",
      "AR% = AR / r₁ = (RR − 1) / RR"
    ],
    "answer": 2,
    "explanation": "Mẫu số của AR% là r₁ (nhóm phơi nhiễm), không phải r₀: AR% = (r₁ − r₀) / r₁."
  },
  {
    "id": "b3-53",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Trong bài tập Cholesterol máu và Bệnh mạch vành (Trang 37): AR = 856 / 10.000 trong 5 năm và r₁ = 12,1%, r₀ = 3,5%. Con số 3,5% (r₀) trong tổng số 12,1% (r₁) của nhóm tăng Cholesterol đại diện cho điều gì?",
    "options": [
      "Tỷ lệ sai số ngẫu nhiên của phòng xét nghiệm",
      "Tỷ lệ tử vong do tai nạn giao thông",
      "Phần nguy cơ giảm được nhờ tăng Cholesterol",
      "Nguy cơ nền (tỷ lệ mắc BMV do các nguyên nhân khác ngoài tăng Cholesterol máu, như di truyền, tuổi, hút thuốc...) mà ngay cả khi không tăng Cholesterol nhóm người đó vẫn có thể mắc"
    ],
    "answer": 3,
    "explanation": "Sơ đồ cột trang 36–38 cho thấy tổng nguy cơ r₁ gồm hai phần: phần nền r₀ (do nguyên nhân khác) + phần trội AR = r₁ - r₀ (thực sự do phơi nhiễm)."
  },
  {
    "id": "b3-54",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Theo kết quả bài Cholesterol và BMV (Trang 38): Trong những người tăng Cholesterol máu bị BMV, AR% = 71%. Vì sao con số này KHÔNG phải là 100%?",
    "options": [
      "Vì công thức AR% luôn trừ đi 29%",
      "Vì vẫn có 29% ca BMV ở nhóm tăng Cholesterol máu xảy ra do các nguyên nhân khác (nguy cơ nền r₀), không phải tất cả mọi ca BMV ở người tăng Cholesterol đều do Cholesterol cao",
      "Vì 29% bệnh nhân uống giả dược",
      "Vì mẫu số bị thiếu người không bệnh"
    ],
    "answer": 1,
    "explanation": "Trang 38: \"Trong số những người tăng Chol. máu, chỉ có 71% các trường hợp mắc BMV là thực sự vì tăng Chol. máu\"; phần còn lại là do các yếu tố nguy cơ khác."
  },
  {
    "id": "b3-55",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Tại sao cùng một yếu tố nguy cơ là tăng Cholesterol máu (RR = 3,4), nhưng AR% = 71% (ở nhóm tăng Cholesterol) lại lớn hơn hẳn PAR% = 44% (ở toàn bộ dân số với p = 33%)?",
    "options": [
      "Vì tỷ lệ tăng Cholesterol trong dân số phải bằng 100% mới đúng",
      "Vì dân số chung có RR nhỏ hơn 1",
      "Vì trên toàn bộ dân số có 67% người không tăng Cholesterol (họ không hưởng lợi từ việc hạ Cholesterol thêm nữa), nên tỷ lệ phần trăm ca bệnh giảm được tính trên TOÀN DÂN SỐ (PAR%) luôn nhỏ hơn trên riêng nhóm có phơi nhiễm (AR%)",
      "Vì PAR% tính sai công thức so với AR%"
    ],
    "answer": 2,
    "explanation": "AR% chỉ xét mẫu số trong nhóm E+, còn PAR% xét mẫu số trên toàn bộ dân số (gồm cả E+ và E−). Khi p < 1, PAR% luôn nhỏ hơn AR%."
  },
  {
    "id": "b3-56",
    "lesson": 3,
    "source": "exam",
    "type": "method",
    "question": "Trong nghiên cứu cắt ngang về mối liên quan giữa béo phì và thoái hóa khớp gối, bảng 2×2 có đầy đủ a, b, c, d. Tỷ số nào thích hợp để báo cáo nhất và tuyệt đối KHÔNG nên gọi tên nó là \"Nguy cơ tương đối theo thời gian (Incidence Risk Ratio)\"?",
    "options": [
      "Tỷ suất chết ác tính CFR",
      "Số cần điều trị NNT",
      "Tỷ số tử vong chuẩn hóa SMR",
      "Tỷ số hiện mắc PR = P₁/P₀ (hoặc Odds Ratio hiện mắc), không gọi là nguy cơ mới mắc vì nghiên cứu cắt ngang chỉ đo tỷ lệ hiện mắc tại một thời điểm"
    ],
    "answer": 3,
    "explanation": "Nghiên cứu cắt ngang không đo ca mới mắc theo thời gian nên dùng PR (Prevalence Ratio) hoặc POR, tránh ngộ nhận là RR mới mắc."
  },
  {
    "id": "b3-57",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Khi nghiên cứu một yếu tố bảo vệ (ví dụ đội mũ bảo hiểm đạt chuẩn khi đi xe máy làm giảm chấn thương sọ não với RR = 0,25), cách phiên giải nào sau đây là ĐÚNG NHẤT?",
    "options": [
      "Không đội mũ bảo hiểm giảm 75% nguy cơ",
      "Người đội mũ bảo hiểm có nguy cơ chấn thương cao hơn 25%",
      "Người đội mũ bảo hiểm đạt chuẩn có nguy cơ chấn thương sọ não chỉ bằng 0,25 lần (tức giảm được 75% nguy cơ) so với người không đội",
      "RR = 0,25 chứng tỏ không có mối liên quan nào"
    ],
    "answer": 2,
    "explanation": "Với RR < 1, tỷ lệ giảm nguy cơ tương đối ở nhóm phơi nhiễm yếu tố bảo vệ bằng 1 - RR = 1 - 0,25 = 0,75 = 75%."
  },
  {
    "id": "b3-58",
    "lesson": 3,
    "source": "exam",
    "type": "formula",
    "question": "Với một yếu tố nguy cơ (RR > 1), khi RR càng lớn thì giá trị của AR% thay đổi như thế nào?",
    "options": [
      "Càng tiến gần về 100% (ví dụ RR = 2 → AR% = 50%; RR = 10 → AR% = 90%; RR = 20 → AR% = 95%)",
      "Vượt quá 100%",
      "Không phụ thuộc vào RR",
      "Càng giảm về 0%"
    ],
    "answer": 0,
    "explanation": "Từ AR% = (RR - 1)/RR = 1 - 1/RR, khi RR càng lớn thì 1/RR càng nhỏ nên AR% tiến sát 100%."
  },
  {
    "id": "b3-59",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Hai bệnh A và B cùng liên quan đến thói quen ít vận động thể lực. Bệnh A (bệnh hiếm) có RR = 8,0 nhưng tỷ lệ mới mắc ở nhóm ít vận động chỉ là 8/100.000 (nhóm vận động là 1/100.000). Bệnh B (bệnh rất phổ biến) có RR = 1,5 nhưng tỷ lệ mới mắc ở nhóm ít vận động là 1.500/100.000 (nhóm vận động là 1.000/100.000). Nếu khuyến khích cộng đồng tăng cường vận động, bệnh nào sẽ giảm được nhiều số ca bệnh thực tế hơn?",
    "options": [
      "Không có bệnh nào giảm được ca bệnh",
      "Bệnh A giảm được nhiều ca hơn vì RR = 8,0 > 1,5",
      "Hai bệnh giảm số ca như nhau",
      "Bệnh B giảm được nhiều ca hơn hẳn (AR = 500/100.000 so với Bệnh A chỉ giảm được AR = 7/100.000)"
    ],
    "answer": 3,
    "explanation": "Tương tự bài 59.000 bác sĩ Anh (K phổi vs NMCT): Bệnh có nền mắc rất cao (Bệnh B) dù RR khiêm tốn hơn (1,5) vẫn tạo ra hiệu số quy trách AR = 500/100.000 lớn hơn rất nhiều so với 7/100.000."
  },
  {
    "id": "b3-60",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Để tính được Nguy cơ quy trách dân số (PAR) và Phần trăm nguy cơ quy trách dân số (PAR%) khi biết r₁, r₀ từ một nghiên cứu thuần tập, ta cần biết thêm thông số nào từ cộng đồng đích?",
    "options": [
      "Độ tuổi trung bình của người nghiên cứu",
      "Số ca tử vong vì mọi nguyên nhân",
      "Hệ số thiết kế mẫu cụm DE",
      "Tỷ lệ phơi nhiễm p trong toàn bộ dân số đích (hoặc nguy cơ chung r của toàn bộ dân số đích)"
    ],
    "answer": 3,
    "explanation": "Trang 40: PAR = p(r₁ - r₀) và PAR% = p(RR - 1) / [p(RR - 1) + 1], nên cần biết tỷ lệ phơi nhiễm p trong dân số."
  },
  {
    "id": "b3-61",
    "lesson": 3,
    "source": "exam",
    "type": "formula",
    "question": "Trong một nghiên cứu bệnh chứng về một bệnh hiếm gặp (nên OR ≈ RR), có thể ước tính gần đúng hai số đo quy trách theo phần trăm nào ngay cả khi không biết r₁, r₀?",
    "options": [
      "CFR = OR × 100",
      "AR = OR − 1 và PAR = OR × p",
      "NNT = 1 / OR",
      "AR% ≈ (OR − 1) / OR và PAR% ≈ p(OR − 1) / [p(OR − 1) + 1] (khi biết tỷ lệ phơi nhiễm p ở nhóm chứng / dân số)"
    ],
    "answer": 3,
    "explanation": "Nhờ phép xấp xỉ RR ≈ OR khi bệnh hiếm, ta tính được AR% và PAR% (nếu biết p từ nhóm chứng đại diện), dù không tính được hiệu số tuyệt đối AR hay PAR."
  },
  {
    "id": "b3-62",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Một bài báo viết: \"Tỉ lệ phần trăm các ca ung thư gan ở vùng X có thể phòng ngừa được nếu thanh toán hoàn toàn nhiễm virus viêm gan B trong cộng đồng là 62%\". Con số 62% này chính là số đo nào?",
    "options": [
      "Nguy cơ tương đối (RR)",
      "Tỷ số số chênh (OR)",
      "Tỷ suất chết ác tính (CFR)",
      "Phần trăm nguy cơ quy trách dân số (PAR%)"
    ],
    "answer": 3,
    "explanation": "Phần trăm ca bệnh trong toàn cộng đồng sẽ giảm đi được nếu loại bỏ yếu tố phơi nhiễm chính là PAR%."
  },
  {
    "id": "b3-63",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Giả sử trong một nhà máy có 100% công nhân đều tiếp xúc với tiếng ồn vượt ngưỡng (p = 1). Trong trường hợp đặc biệt này, mối quan hệ giữa AR và PAR, cũng như giữa AR% và PAR% sẽ là:",
    "options": [
      "PAR = AR và PAR% = AR%",
      "Không tính được PAR",
      "PAR = 0 và PAR% = 0%",
      "PAR = 2 × AR"
    ],
    "answer": 0,
    "explanation": "Khi p = 1: PAR = 1 × AR = AR, và PAR% = (RR-1)/[(RR-1)+1] = (RR-1)/RR = AR%."
  },
  {
    "id": "b3-64",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Nếu trong một nghiên cứu bảng 2×2 có một ô bằng 0 (ví dụ c = 0 trong nhóm không phơi nhiễm không có ai mắc bệnh), giá trị RR và OR tính thô theo công thức sẽ gặp vấn đề gì?",
    "options": [
      "AR% bằng âm vô cùng",
      "RR và OR đều bằng 1",
      "RR và OR đều bằng 0",
      "Mẫu số bằng 0 nên RR và OR tiến tới vô cùng (không xác định trực tiếp được nếu không hiệu chỉnh cộng 0,5 vào mỗi ô hoặc tăng cỡ mẫu)"
    ],
    "answer": 3,
    "explanation": "Khi c = 0 thì r₀ = 0, dẫn đến phép chia cho 0 khi tính RR = r₁/r₀ và OR = ad/bc (và ln(OR) cũng không xác định)."
  },
  {
    "id": "b3-65",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Thuật ngữ \"Number Needed to Treat (NNT)\" trong thử nghiệm lâm sàng là nghịch đảo của chỉ số tác động nào đã học ở Bài 3?",
    "options": [
      "Nghịch đảo của Giảm nguy cơ tuyệt đối ARR (ARR tương tự Risk Difference / AR giữa nhóm chứng và nhóm can thiệp: ARR = R₀ − R₁)",
      "Nghịch đảo của PAR%",
      "Nghịch đảo của RR",
      "Nghịch đảo của OR"
    ],
    "answer": 0,
    "explanation": "Trang 37 & 108: AR = r₁ - r₀ (hiệu số nguy cơ tăng thêm), còn trong can thiệp giảm biến cố thì ARR = R₀ - R₁ (hiệu số nguy cơ giảm đi) và NNT = 1/ARR."
  },
  {
    "id": "b3-66",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Nếu một yếu tố phơi nhiễm làm TĂNG nguy cơ bệnh (r₁ > r₀) nhưng ta tính OR bằng công thức nghịch đảo bc / ad do đặt nhầm cột hoặc hàng trong bảng 2×2, hậu quả là gì?",
    "options": [
      "Biến AR thành số dương lớn hơn",
      "Kết quả vẫn hoàn toàn không đổi",
      "Chỉ thay đổi giá trị p còn OR giữ nguyên",
      "Thu được giá trị 1/OR < 1, dễ diễn giải nhầm yếu tố nguy cơ thành yếu tố bảo vệ"
    ],
    "answer": 3,
    "explanation": "Bảng 2×2 chuẩn luôn đặt E+ ở hàng trên, D+ ở cột trái (ô a = E+D+, d = E−D−) để OR = ad/bc > 1 khi E+ tăng bệnh."
  },
  {
    "id": "b3-67",
    "lesson": 3,
    "source": "exam",
    "type": "method",
    "question": "Khi lập bảng 2×2 chuẩn để tính RR, OR, AR, quy ước vị trí 4 ô a, b, c, d theo bài giảng (Trang 32) là:",
    "options": [
      "a = (E+, D+); b = (E+, D−); c = (E−, D+); d = (E−, D−)",
      "a = (E−, D−); b = (E+, D−); c = (E−, D+); d = (E+, D+)",
      "a = (E+, D+); b = (E−, D+); c = (E+, D−); d = (E−, D−)",
      "Vị trí 4 ô có thể đảo lộn tùy ý mà vẫn dùng công thức RR = [a/(a+b)] / [c/(c+d)]"
    ],
    "answer": 0,
    "explanation": "Trang 32: Hàng 1 là E+ (a, b, tổng a+b), Hàng 2 là E− (c, d, tổng c+d); Cột 1 là D+, Cột 2 là D−."
  },
  {
    "id": "b3-68",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu về tiêu thụ đồ uống có đường và béo phì trẻ em, nhà nghiên cứu báo cáo RR = 2,2 (không kiểm soát nhiễu xem tivi/ít vận động). Trước khi khẳng định đây là độ mạnh kết hợp nhân–quả thực sự, ta phải kiểm tra 3 giải thích thay thế nào?",
    "options": [
      "Mù đơn, Mù đôi và Mù ba",
      "Tỉ số, Tỉ lệ và Tỉ suất",
      "Cấp I, Cấp II và Cấp III",
      "Sai lệch (Bias), Yếu tố gây nhiễu (Confounder) và Cơ hội (Chance)"
    ],
    "answer": 3,
    "explanation": "Mọi số đo kết hợp (RR, OR) trước khi kết luận nhân–quả đều phải loại trừ Bias, Confounder và Chance."
  },
  {
    "id": "b3-69",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Khoảng giá trị hợp lệ về mặt toán học của Nguy cơ tương đối (RR) và Tỷ số số chênh (OR) là:",
    "options": [
      "Từ −1 đến +1",
      "Từ 0 đến dương vô cùng (0 ≤ RR, OR < +\\infty), không bao giờ mang giá trị âm",
      "Luôn nằm giữa 0 và 1",
      "Từ −∞ đến +∞"
    ],
    "answer": 1,
    "explanation": "Vì nguy cơ và odds đều không âm nên tỷ số của chúng (RR, OR) luôn ge 0 (giá trị vô hiệu là 1); trong khi hiệu số AR có thể âm nếu phơi nhiễm là yếu tố bảo vệ (r₁ < r₀)."
  },
  {
    "id": "b3-70",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Một yếu tố phơi nhiễm hiếm (p = 2%) có RR = 20 gây bệnh X, trong khi một yếu tố khác phổ biến hơn (p = 50%) có RR = 2 cũng gây bệnh X. Tính nhanh PAR% của hai yếu tố để chọn yếu tố cần ưu tiên truyền thông cộng đồng nhằm giảm nhiều ca bệnh X nhất:",
    "options": [
      "Hai yếu tố có PAR% bằng nhau = 40%",
      "Yếu tố hiếm (p=2%, RR=20): PAR% = 27,5% ; Yếu tố phổ biến (p=50%, RR=2): PAR% = 33,3% → Yếu tố phổ biến tác động cộng đồng lớn hơn",
      "Không so sánh được PAR% khi khác RR",
      "Yếu tố hiếm: PAR% = 95% ; Yếu tố phổ biến: PAR% = 50%"
    ],
    "answer": 1,
    "explanation": "Yếu tố 1: 0,02 × 19 / (0,02 × 19 + 1) = 0,38/1,38 = 27,5%. Yếu tố 2: 0,50 × 1 / (0,50 × 1 + 1) = 0,50/1,50 = 33,3%."
  },
  {
    "id": "b3-71",
    "lesson": 3,
    "source": "slide",
    "type": "formula",
    "question": "Trong bảng 2×2 chuẩn của nghiên cứu thuần tập (a, b là phơi nhiễm có/không bệnh; c, d là không phơi nhiễm có/không bệnh), công thức Tỷ số nguy cơ (RR) là gì?",
    "options": [
      "RR = [a / (a + b)] − [c / (c + d)]",
      "RR = [a / (a + b)] / [c / (c + d)]",
      "RR = (a × d) / (b × c)",
      "RR = [a / (a + c)] / [b / (b + d)]"
    ],
    "answer": 1,
    "explanation": "RR là tỷ số giữa nguy cơ mới mắc ở nhóm phơi nhiễm R₁ = a/(a+b) và nguy cơ mới mắc ở nhóm không phơi nhiễm R₀ = c/(c+d)."
  },
  {
    "id": "b3-72",
    "lesson": 3,
    "source": "slide",
    "type": "formula",
    "question": "Công thức tính Tỷ lệ nguy cơ quy thuộc ở nhóm phơi nhiễm (AR% / EF_e) biểu diễn trực tiếp qua RR (khi RR > 1) là gì?",
    "options": [
      "AR% = [p(RR − 1) / (p(RR − 1) + 1)] × 100%",
      "AR% = [(RR − 1) / (RR + 1)] × 100%",
      "AR% = [(RR − 1) / RR] × 100%",
      "AR% = [RR / (RR − 1)] × 100%"
    ],
    "answer": 2,
    "explanation": "AR% = (R₁ − R₀)/R₁ = (RR×R₀ − R₀)/(RR×R₀) = (RR − 1)/RR = 1 − 1/RR."
  },
  {
    "id": "b3-73",
    "lesson": 3,
    "source": "slide",
    "type": "formula",
    "question": "Công thức tính Tỷ lệ nguy cơ quy thuộc quần thể (PAR%) khi biết tỷ lệ phơi nhiễm trong quần thể (p) và Tỷ số nguy cơ (RR) là gì?",
    "options": [
      "PAR% = p × (RR − 1) × 100%",
      "PAR% = [p(RR − 1)] / [p(RR − 1) + 1] × 100%",
      "PAR% = [(1 − p)(RR − 1)] / RR × 100%",
      "PAR% = [(RR − 1) / RR] × 100%"
    ],
    "answer": 1,
    "explanation": "Khi biết p (tỷ lệ phơi nhiễm trong dân số) và RR, PAR% = [p(RR − 1)] / [p(RR − 1) + 1] × 100% (còn gọi là công thức Levin)."
  },
  {
    "id": "b3-74",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Ý nghĩa thực tiễn chính của cặp số đo Tác động (AR, PAR, AR%, PAR%) khác gì so với cặp số đo Kết hợp (RR, OR)?",
    "options": [
      "RR chỉ dùng trong y tế công cộng còn PAR chỉ dùng để chứng minh nguyên nhân sinh học",
      "AR và PAR không có đơn vị đo lường, còn RR luôn mang đơn vị phần trăm",
      "PAR luôn lớn hơn hoặc bằng AR trong mọi quần thể",
      "RR/OR đo độ mạnh kết hợp giúp suy luận căn nguyên; AR/PAR đo quy mô gánh nặng có thể phòng ngừa giúp hoạch định chính sách y tế công cộng"
    ],
    "answer": 3,
    "explanation": "RR trả lời \"mạnh gấp mấy lần\" (căn nguyên), còn PAR/PAR% trả lời \"loại bỏ phơi nhiễm sẽ giảm được bao nhiêu ca / bao nhiêu % bệnh cho cả cộng đồng\"."
  },
  {
    "id": "b3-75",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Hai yếu tố nguy cơ cùng gây bệnh X: Yếu tố A có RR = 10 nhưng chỉ 1% dân số phơi nhiễm; Yếu tố B có RR = 2,5 nhưng 40% dân số phơi nhiễm. Nếu mục tiêu là giảm tối đa số ca bệnh X cho toàn tỉnh, chương trình y tế cộng đồng ưu tiên kiểm soát yếu tố nào và vì sao?",
    "options": [
      "Ưu tiên Yếu tố B vì PAR% của B (≈ 37,5%) lớn hơn hẳn PAR% của A (≈ 8,3%)",
      "Hai yếu tố có hiệu quả phòng ngừa cộng đồng giống hệt nhau",
      "Không thể so sánh vì không biết tỷ lệ chết/mắc của bệnh X",
      "Ưu tiên Yếu tố A vì RR của A lớn gấp 4 lần RR của B nên số ca phòng ngừa luôn nhiều hơn"
    ],
    "answer": 0,
    "explanation": "PAR%_A = 0,01×9 / (0,01×9 + 1) = 8,3%; PAR%_B = 0,40×1,5 / (0,40×1,5 + 1) = 0,60/1,60 = 37,5%. Yếu tố phổ biến trong dân số thường đóng góp phần lớn số ca bệnh."
  },
  {
    "id": "b3-76",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Khi nào Tỷ số chênh (OR) là ước lượng XẤP XỈ TỐT cho Tỷ số nguy cơ (RR)?",
    "options": [
      "Khi bệnh hiếm trong quần thể (thường tỷ lệ mới mắc < 5% – 10%) ở cả hai nhóm",
      "Khi bệnh rất phổ biến (> 40% ở cả hai nhóm)",
      "Khi mẫu số nhóm chứng bằng 0",
      "Khi nghiên cứu chỉ thu thập được số liệu người chết mà không có người sống"
    ],
    "answer": 0,
    "explanation": "Với bệnh hiếm, b ≈ a+b và d ≈ c+d nên OR = (a/b)/(c/d) ≈ (a/(a+b))/(c/(c+d)) = RR. Nếu bệnh thường gặp và RR > 1 thì OR > RR (thổi phồng độ mạnh)."
  },
  {
    "id": "b3-77",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu thuần tập về biến chứng sau phẫu thuật, tỷ lệ nhiễm trùng vết mổ ở nhóm không dùng kháng sinh dự phòng là 40%, ở nhóm dùng kháng sinh là 16% (RR nhiễm trùng khi không dùng vs dùng = 2,5). Tỷ số chênh OR sẽ như thế nào so với 2,5?",
    "options": [
      "Bằng đúng 2,5 trong mọi trường hợp bất kể tỷ lệ bệnh cao hay thấp",
      "Nhỏ hơn 2,5 (OR ≈ 1,2) vì OR luôn nhỏ hơn RR",
      "Lớn hơn 2,5 (OR = 3,5) vì biến chứng rất phổ biến nên OR phóng đại xa giá trị 1 hơn RR",
      "Âm (< 0) vì có yếu tố bảo vệ"
    ],
    "answer": 2,
    "explanation": "Odds không dùng = 0,4/0,6 = 0,667; Odds dùng = 0,16/0,84 = 0,190 → OR = 0,667/0,190 = 3,5 > 2,5. Khi bệnh phổ biến, OR luôn xa 1 hơn RR."
  },
  {
    "id": "b3-78",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Giá trị nào sau đây là giá trị không (Null value — không có sự kết hợp) đối với cặp số đo (RR/OR) và cặp số đo (AR/PAR)?",
    "options": [
      "Cả bốn số đo đều có giá trị không là 0",
      "Với RR và OR là 1; với AR và PAR là 0",
      "Cả bốn số đo đều có giá trị không là 1",
      "Với RR và OR là 0; với AR và PAR là 1"
    ],
    "answer": 1,
    "explanation": "Phép chia (RR, OR) bằng nhau khi tỷ số = 1; phép trừ (AR, PAR) bằng nhau khi hiệu = 0."
  },
  {
    "id": "b3-79",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu hiệu quả vắc-xin cúm mùa cho kết quả: tỷ lệ mắc cúm ở nhóm tiêm vắc-xin là 2% và ở nhóm không tiêm là 8% (RR tiêm/không tiêm = 0,25). Tỷ lệ phòng ngừa được (Prevented Fraction / Vaccine Efficacy) ở nhóm tiêm là bao nhiêu?",
    "options": [
      "300% (vì lấy (8 − 2)/2)",
      "6% (chính là hiệu tuyệt đối AR)",
      "75% (vì VE = 1 − RR = 1 − 0,25 = 0,75)",
      "25% (bằng đúng giá trị RR)"
    ],
    "answer": 2,
    "explanation": "Khi phơi nhiễm là yếu tố bảo vệ (RR < 1), phần trăm nguy cơ giảm được ở nhóm có can thiệp = (R₀ − R₁)/R₀ = 1 − RR = 75%."
  },
  {
    "id": "b3-80",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Vì sao cùng trong Nghiên cứu 59.000 bác sĩ Anh (Doll & Hill), RR hút thuốc với ung thư phổi rất cao (~14) còn với bệnh mạch vành thấp hơn (~1,7), nhưng xét về tác động tuyệt đối (AR) trong cộng đồng thì bệnh mạch vành lại tạo ra nhiều ca tử vong vượt trội hơn ung thư phổi?",
    "options": [
      "Vì hút thuốc thực chất bảo vệ khỏi bệnh mạch vành",
      "Vì tỷ lệ nền (R₀) tử vong do bệnh mạch vành ở người không hút thuốc lớn hơn rất nhiều so với tỷ lệ nền của ung thư phổi",
      "Vì dữ liệu bác sĩ Anh mắc sai lệch chọn mẫu trên bệnh mạch vành",
      "Vì AR luôn tỷ lệ nghịch với RR trong cùng một quần thể"
    ],
    "answer": 1,
    "explanation": "AR = R₀ × (RR − 1). Dù (RR−1) của bệnh mạch vành chỉ là 0,7 nhưng R₀ rất lớn (hàng trăm/100.000), nên AR tuyệt đối lớn hơn AR của ung thư phổi (R₀ cực nhỏ)."
  },
  {
    "id": "b3-81",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Khi phân tích một nghiên cứu thuần tập động có nhiều người ra vào và mất theo dõi khác nhau, chỉ số đo độ mạnh kết hợp nào chuẩn xác hơn tỷ số nguy cơ tích lũy?",
    "options": [
      "Tỷ số mật độ mới mắc (Incidence Rate Ratio – IRR) tính trên tổng năm-người",
      "Khoảng biến thiên tuổi mắc bệnh",
      "Tỷ lệ hiện mắc điểm ngày cuối cùng",
      "Tỷ lệ tử vong tương ứng (PMR)"
    ],
    "answer": 0,
    "explanation": "Với thời gian theo dõi không đồng nhất giữa các cá thể, phải tính ID₁ = a/PY₁ và ID₀ = c/PY₀ rồi lập tỷ số IRR = ID₁/ID₀."
  },
  {
    "id": "b3-82",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Mối quan hệ nào sau đây LUÔN ĐÚNG giữa AR và PAR khi tỷ lệ phơi nhiễm p trong dân số nằm trong khoảng 0 < p < 1 (với RR > 1)?",
    "options": [
      "PAR luôn lớn hơn AR gấp 1/p lần",
      "0 < PAR < AR (và PAR = p × AR)",
      "PAR luôn bằng AR trong mọi dân số",
      "PAR nhỏ hơn 0 còn AR lớn hơn 1"
    ],
    "answer": 1,
    "explanation": "R_pop = p·R₁ + (1−p)·R₀ ⇒ PAR = R_pop − R₀ = p(R₁ − R₀) = p × AR. Do 0 < p < 1 nên 0 < PAR < AR; chỉ khi p = 1 thì PAR = AR."
  },
  {
    "id": "b3-83",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Tương tự đối với AR% và PAR% (khi RR > 1 và 0 < p < 1), phát biểu nào đúng?",
    "options": [
      "PAR% < AR%, và khi p tăng dần về 1 thì PAR% tăng tiến tới bằng AR%",
      "PAR% luôn bằng đúng p × AR% trong mọi trường hợp",
      "PAR% chỉ phụ thuộc vào RR mà không phụ thuộc vào p",
      "PAR% luôn lớn hơn AR% vì mẫu số quần thể lớn hơn nhóm phơi nhiễm"
    ],
    "answer": 0,
    "explanation": "Lưu ý: PAR = p×AR nhưng PAR% KHÔNG bằng p×AR% mà bằng [p(RR−1)]/[p(RR−1)+1], luôn < (RR−1)/RR = AR% khi p < 1."
  },
  {
    "id": "b3-84",
    "lesson": 3,
    "source": "exam",
    "type": "method",
    "question": "Khi sử dụng bảng 2×2 để đánh giá hiệu quả thực chất của việc loại bỏ yếu tố phơi nhiễm bằng PAR, ta phải ngầm giả định điều kiện quan trọng nào?",
    "options": [
      "Yếu tố phơi nhiễm thực sự là nguyên nhân của bệnh (không phải do nhiễu/sai lệch) và các yếu tố khác không đổi khi loại bỏ phơi nhiễm",
      "Bệnh nhân không cần điều trị khi đã phát bệnh",
      "Không có bất kỳ yếu tố nguy cơ nào khác tồn tại trên thế giới",
      "Nghiên cứu bắt buộc phải có cỡ mẫu trên 1 triệu người"
    ],
    "answer": 0,
    "explanation": "Tính toán AR hay PAR mang ý nghĩa dự phòng thực sự chỉ hợp lệ nếu mối kết hợp là nhân–quả thực thụ (không phải nhiễu giả)."
  },
  {
    "id": "b3-85",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu cắt ngang thu thập cùng lúc tình trạng ăn mặn và bệnh tăng huyết áp, rồi tính được Odds Ratio hiện mắc (POR) = 2,8. Lý do lớn nhất khiến con số 2,8 này chưa chắc phản ánh đúng nguy cơ mắc mới (RR) là gì?",
    "options": [
      "Vì cắt ngang bắt buộc phải theo dõi suốt 20 năm",
      "Vì cắt ngang không tính được tỷ lệ phần trăm người bệnh",
      "Vì nghiên cứu cắt ngang luôn cho OR âm tính",
      "Không rõ ăn mặn có trước hay sau chẩn đoán tăng huyết áp (mơ hồ trình tự thời gian, có thể người bị THA đã giảm ăn mặn theo lời khuyên bác sĩ)"
    ],
    "answer": 3,
    "explanation": "Trong cắt ngang, thay đổi thói quen sau khi phát hiện bệnh (ăn nhạt đi vì đã biết bị THA) dễ làm sai lệch hướng nhân–quả ngược và chỉ đo được hiện mắc."
  },
  {
    "id": "b3-86",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Dựa vào bảng thuần tập trên, tính Tỷ số nguy cơ (RR) mắc BMV ở người có ĐTĐ so với người không ĐTĐ?",
    "options": [
      "3",
      "1,5",
      "3,19",
      "6"
    ],
    "answer": 0,
    "explanation": "R₁ = 45/500 = 9%; R₀ = 30/1.000 = 3% → RR = 9% / 3% = 3,0.",
    "table": {
      "caption": "Theo dõi 10 năm bệnh nhân đái tháo đường và bệnh mạch vành",
      "headers": [
        "Nhóm",
        "Mắc BMV",
        "Không mắc BMV",
        "Tổng"
      ],
      "rows": [
        [
          "Có ĐTĐ",
          "45",
          "455",
          "500"
        ],
        [
          "Không ĐTĐ",
          "30",
          "970",
          "1.000"
        ]
      ]
    }
  },
  {
    "id": "b3-87",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Từ cùng bảng ĐTĐ – BMV trên (a=45, b=455, c=30, d=970), tính Tỷ số chênh (OR) mắc BMV?",
    "options": [
      "0,31",
      "3,2",
      "3",
      "2,5"
    ],
    "answer": 1,
    "explanation": "OR = (45 × 970) / (455 × 30) = 43.650 / 13.650 ≈ 3,20 (lớn hơn nhẹ so với RR = 3,0)."
  },
  {
    "id": "b3-88",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Tiếp tục dữ liệu ĐTĐ – BMV trên (R₁ = 9%, R₀ = 3%), tính Nguy cơ quy thuộc (AR)?",
    "options": [
      "66,7 %",
      "3 %",
      "6 %",
      "12 %"
    ],
    "answer": 2,
    "explanation": "AR = R₁ − R₀ = 9% − 3% = 6,0% (hay 60 ca/1.000 người trong 10 năm)."
  },
  {
    "id": "b3-89",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Tiếp tục dữ liệu ĐTĐ – BMV trên (R₁ = 9%, R₀ = 3%), tính Tỷ lệ nguy cơ quy thuộc ở nhóm có ĐTĐ (AR%)?",
    "options": [
      "33,3 %",
      "66,7 %",
      "6 %",
      "200 %"
    ],
    "answer": 1,
    "explanation": "AR% = (9% − 3%) / 9% = 6 / 9 = 66,7% (hoặc (RR−1)/RR = 2/3 = 66,7%)."
  },
  {
    "id": "b3-90",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Từ dữ liệu ĐTĐ – BMV trên (Tổng mẫu N = 1.500 gồm 500 có ĐTĐ, tổng số mắc BMV = 75 ca; R₀ = 3%). Tính Nguy cơ quy thuộc quần thể (PAR) trong mẫu này?",
    "options": [
      "2 %",
      "6 %",
      "40 %",
      "5 %"
    ],
    "answer": 0,
    "explanation": "R_pop = 75/1.500 = 5,0%. R₀ = 3,0%. PAR = R_pop − R₀ = 5,0% − 3,0% = 2,0% (cũng bằng p × AR = (1/3) × 6% = 2%)."
  },
  {
    "id": "b3-91",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Cũng từ mẫu ĐTĐ – BMV trên (R_pop = 5,0%, R₀ = 3,0%), tính Tỷ lệ nguy cơ quy thuộc quần thể (PAR%)?",
    "options": [
      "22,2 %",
      "66,7 %",
      "40 %",
      "2 %"
    ],
    "answer": 2,
    "explanation": "PAR% = (R_pop − R₀)/R_pop = (5% − 3%)/5% = 40,0% (kiểm chứng công thức Levin: [1/3×(3−1)]/[1/3×2+1] = 2/5 = 40%)."
  },
  {
    "id": "b3-92",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Tính Tỷ số mật độ mới mắc (IRR) mắc bệnh bụi phổi của nhóm tiếp xúc bụi silic so với nhóm không tiếp xúc?",
    "options": [
      "6",
      "1,5",
      "4",
      "3"
    ],
    "answer": 0,
    "explanation": "ID₁ = 36/12.000 = 3,0 ca/1.000 năm-người; ID₀ = 12/24.000 = 0,5 ca/1.000 năm-người → IRR = 3,0 / 0,5 = 6,0.",
    "table": {
      "caption": "Nghiên cứu thuần tập bụi silic và bệnh bụi phổi (theo năm-người)",
      "headers": [
        "Phơi nhiễm bụi silic",
        "Số ca mắc mới",
        "Năm-người theo dõi"
      ],
      "rows": [
        [
          "Có tiếp xúc nặng",
          "36",
          "12.000 năm-người"
        ],
        [
          "Không tiếp xúc",
          "12",
          "24.000 năm-người"
        ]
      ]
    }
  },
  {
    "id": "b3-93",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Dựa vào bảng bụi silic trên (ID₁ = 3,0 và ID₀ = 0,5 ca/1.000 năm-người), tính Nguy cơ quy thuộc theo mật độ (AR)?",
    "options": [
      "6 ca / 1.000 năm-người",
      "2,5 ca / 1.000 năm-người",
      "83,3 ca / 1.000 năm-người",
      "3,5 ca / 1.000 năm-người"
    ],
    "answer": 1,
    "explanation": "AR (theo mật độ) = ID₁ − ID₀ = 3,0 − 0,5 = 2,5 ca / 1.000 năm-người."
  },
  {
    "id": "b3-94",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Dựa vào bảng bụi silic trên (IRR = 6,0), tính tỷ lệ ca bệnh quy thuộc phơi nhiễm trong nhóm công nhân tiếp xúc nặng (AR%)?",
    "options": [
      "16,7 %",
      "60 %",
      "83,3 %",
      "25 %"
    ],
    "answer": 2,
    "explanation": "AR% = (IRR − 1)/IRR = (6 − 1)/6 = 5/6 = 83,3%."
  },
  {
    "id": "b3-95",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Biết tỷ lệ mắc bệnh ở người hút thuốc là r₁ = 16% và Tỷ lệ nguy cơ quy thuộc AR% = 75%. Tính nguy cơ mắc bệnh ở nhóm không hút thuốc (r₀)?",
    "options": [
      "2 %",
      "12 %",
      "4 %",
      "8 %"
    ],
    "answer": 2,
    "explanation": "AR = r₁ × AR% = 16% × 75% = 12% ⇒ r₀ = r₁ − AR = 16% − 12% = 4,0% (kiểm tra: (16−4)/16 = 75%)."
  },
  {
    "id": "b3-96",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Một phơi nhiễm có Tỷ lệ nguy cơ quy thuộc nhóm phơi nhiễm AR% = 80%. Hỏi Tỷ số nguy cơ (RR) của phơi nhiễm đó bằng bao nhiêu?",
    "options": [
      "1,8",
      "4",
      "5",
      "1,3"
    ],
    "answer": 2,
    "explanation": "Từ AR% = 1 − 1/RR ⇒ 1/RR = 1 − 0,80 = 0,20 ⇒ RR = 1 / 0,20 = 5,0."
  },
  {
    "id": "b3-97",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Biết Tỷ số nguy cơ của việc nghiện rượu với xơ gan là RR = 4,0 và tỷ lệ người nghiện rượu trong quần thể trưởng thành là p = 20%. Tính PAR% (tỷ lệ xơ gan trong dân số có thể quy cho nghiện rượu)?",
    "options": [
      "75 %",
      "37,5 %",
      "60 %",
      "15 %"
    ],
    "answer": 1,
    "explanation": "PAR% = [0,20 × (4 − 1)] / [0,20 × (4 − 1) + 1] = 0,60 / 1,60 = 37,5%."
  },
  {
    "id": "b3-98",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Nếu tỷ lệ người béo phì trong dân số là p = 25% và RR béo phì gây thoái hóa khớp gối là RR = 3,0. Có bao nhiêu phần trăm ca thoái hóa khớp gối trong dân số quy cho béo phì (PAR%)?",
    "options": [
      "33,3 %",
      "25 %",
      "50 %",
      "66,7 %"
    ],
    "answer": 0,
    "explanation": "PAR% = (0,25 × 2) / (0,25 × 2 + 1) = 0,50 / 1,50 = 33,3%."
  },
  {
    "id": "b3-99",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Tỷ lệ mắc đột quỵ ở dân số chung là 50/10.000 người, ở người không tăng huyết áp là 20/10.000 người. Tính Nguy cơ quy thuộc quần thể (PAR)?",
    "options": [
      "2,5 ca / 10.000 người",
      "70 ca / 10.000 người",
      "30 ca / 10.000 người",
      "60 ca / 10.000 người"
    ],
    "answer": 2,
    "explanation": "PAR = R_pop − R₀ = 50 − 20 = 30,0 ca / 10.000 người."
  },
  {
    "id": "b3-100",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Tính Tỷ số nguy cơ (RR) bị ngộ độc khi ăn món canh chua so với không ăn?",
    "options": [
      "50",
      "6",
      "8,33",
      "13,5"
    ],
    "answer": 1,
    "explanation": "R₁ = 60/100 = 60%; R₀ = 10/100 = 10% → RR = 60% / 10% = 6,0.",
    "table": {
      "caption": "Bữa ăn tập thể tại khu công nghiệp và ngộ độc thực phẩm (bệnh thường gặp)",
      "headers": [
        "Món canh chua",
        "Ngộ độc",
        "Không ngộ độc",
        "Tổng"
      ],
      "rows": [
        [
          "Có ăn",
          "60",
          "40",
          "100"
        ],
        [
          "Không ăn",
          "10",
          "90",
          "100"
        ]
      ]
    }
  },
  {
    "id": "b3-101",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Cũng từ bảng canh chua trên (a=60, b=40, c=10, d=90), tính Tỷ số chênh (OR) và lưu ý mức chênh lệch so với RR?",
    "options": [
      "4,5",
      "10",
      "6",
      "13,5"
    ],
    "answer": 3,
    "explanation": "OR = (60 × 90) / (40 × 10) = 5.400 / 400 = 13,5 (cao hơn nhiều so với RR = 6,0 vì tỷ lệ ngộ độc cao 60%)."
  },
  {
    "id": "b3-102",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong nghiên cứu sử dụng statin dự phòng đột quỵ: nhóm dùng statin có 3% đột quỵ, nhóm không dùng có 5% đột quỵ. Tính Tỷ số nguy cơ (RR) ở nhóm dùng statin so với nhóm không dùng?",
    "options": [
      "0,4",
      "1,67",
      "0,6",
      "2"
    ],
    "answer": 2,
    "explanation": "RR = 3% / 5% = 0,60 (< 1, chứng tỏ statin có tác dụng bảo vệ)."
  },
  {
    "id": "b3-103",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Với kết quả statin ở trên (R₁ = 3%, R₀ = 5%, RR = 0,60), tỷ lệ đột quỵ giảm được một cách tương đối (Tác dụng bảo vệ tương đối / RRR) ở nhóm dùng statin là bao nhiêu?",
    "options": [
      "66,7 %",
      "2 %",
      "40 %",
      "60 %"
    ],
    "answer": 2,
    "explanation": "RRR (Prevented Fraction) = (1 − RR) × 100% = (1 − 0,60) × 100% = 40,0% (hay (5−3)/5 = 40%)."
  },
  {
    "id": "b3-104",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Biết một chương trình can thiệp có PAR% = 25% và tỷ lệ dân số phơi nhiễm với yếu tố nguy cơ là p = 50%. Hãy suy ngược lại Tỷ số nguy cơ (RR) của yếu tố nguy cơ này?",
    "options": [
      "1,7 %",
      "1,3 %",
      "2,5 %",
      "2 %"
    ],
    "answer": 0,
    "explanation": "PAR% = [p(RR−1)] / [p(RR−1)+1] = 0,25 ⇒ 0,5(RR−1) = 0,25/(1−0,25) = 1/3 ⇒ RR−1 = 2/3 ⇒ RR ≈ 1,67."
  },
  {
    "id": "b3-105",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Khảo sát một cộng đồng thấy PAR = 3 ca/100 dân và nguy cơ ở nhóm không phơi nhiễm R₀ = 2 ca/100 dân. Tính PAR%?",
    "options": [
      "33,3 %",
      "60 %",
      "66,7 %",
      "40 %"
    ],
    "answer": 1,
    "explanation": "Vì PAR = R_pop − R₀ ⇒ R_pop = PAR + R₀ = 3 + 2 = 5 ca/100 dân. Vậy PAR% = PAR / R_pop = 3 / 5 = 60,0%."
  },
  {
    "id": "b3-106",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Biết Tỷ suất mới mắc ở người có phơi nhiễm R₁ = 32/1.000/năm và RR = 4,0. Tính Nguy cơ quy thuộc AR?",
    "options": [
      "12 ca / 1.000 dân/năm",
      "75 ca / 1.000 dân/năm",
      "24 ca / 1.000 dân/năm",
      "8 ca / 1.000 dân/năm"
    ],
    "answer": 2,
    "explanation": "Từ RR = R₁/R₀ = 4 ⇒ R₀ = 32/4 = 8/1.000/năm ⇒ AR = R₁ − R₀ = 32 − 8 = 24,0 ca / 1.000 dân/năm."
  },
  {
    "id": "b3-107",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Cũng với phơi nhiễm có RR = 4,0 và tỷ lệ phơi nhiễm p = 100% (mọi người trong quần thể đều tiếp xúc như ô nhiễm không khí nặng toàn thành phố). Khi đó PAR% bằng bao nhiêu?",
    "options": [
      "25 %",
      "50 %",
      "100 %",
      "75 %"
    ],
    "answer": 3,
    "explanation": "Khi p = 100% (= 1), PAR% = AR% = (RR − 1)/RR = 3/4 = 75,0%."
  },
  {
    "id": "b3-108",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu trên 2.000 người (400 người có phơi nhiễm, 1.600 người không phơi nhiễm): ở nhóm phơi nhiễm có 40 ca bệnh, nhóm không phơi nhiễm có 80 ca bệnh. Tính RR?",
    "options": [
      "2",
      "1,5",
      "4",
      "0,5"
    ],
    "answer": 0,
    "explanation": "R₁ = 40/400 = 10%; R₀ = 80/1.600 = 5% → RR = 10%/5% = 2,0."
  },
  {
    "id": "b3-109",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong dân số 100.000 dân có tỷ lệ hiện mắc chung R_pop = 80 ca/100.000, nghiên cứu cho biết PAR% do hút thuốc lá là 45%. Nếu toàn bộ dân số bỏ hút thuốc hoàn toàn thì mỗi năm dự kiến phòng ngừa được khoảng bao nhiêu ca bệnh?",
    "options": [
      "44 ca",
      "36 ca",
      "80 ca",
      "55 ca"
    ],
    "answer": 1,
    "explanation": "Số ca phòng được = Tổng số ca × PAR% = 80 × 45% = 36 ca."
  },
  {
    "id": "b3-110",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu cắt ngang so sánh bệnh đau lưng ở nhân viên văn phòng ngồi ≥ 8h/ngày (90/300 người đau lưng) và ngồi < 8h/ngày (30/200 người đau lưng). Tính Tỷ số tỷ lệ hiện mắc (PR – Prevalence Ratio)?",
    "options": [
      "2",
      "2,43",
      "1,5",
      "3"
    ],
    "answer": 0,
    "explanation": "P₁ = 90/300 = 30%; P₀ = 30/200 = 15% → PR = 30% / 15% = 2,0."
  },
  {
    "id": "b3-111",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Từ số liệu cắt ngang đau lưng ở trên (90/300 vs 30/200), tính Tỷ số chênh hiện mắc (POR – Prevalence Odds Ratio)?",
    "options": [
      "2",
      "1,5",
      "3",
      "2,43"
    ],
    "answer": 3,
    "explanation": "POR = (90 × 170) / (210 × 30) = 15.300 / 6.300 = 2,43 (lớn hơn PR = 2,0 vì đau lưng là bệnh phổ biến)."
  },
  {
    "id": "b3-112",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Giả sử bệnh X có nguy cơ nền R₀ = 2% và phơi nhiễm E làm tăng nguy cơ lên RR = 6,0. Trong một quận mà 10% dân số có phơi nhiễm E, tỷ lệ mắc bệnh X chung toàn quận (R_pop) bằng bao nhiêu?",
    "options": [
      "12 %",
      "7 %",
      "4 %",
      "3 %"
    ],
    "answer": 3,
    "explanation": "R₁ = 6 × 2% = 12%. R_pop = p·R₁ + (1−p)·R₀ = (0,10 × 12%) + (0,90 × 2%) = 1,2% + 1,8% = 3,0%."
  },
  {
    "id": "b3-113",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Từ bài trên (R₁ = 12%, R₀ = 2%, R_pop = 3%, p = 10%), tính PAR% theo công thức định nghĩa (R_pop − R₀)/R_pop?",
    "options": [
      "10 %",
      "83,3 %",
      "50 %",
      "33,3 %"
    ],
    "answer": 3,
    "explanation": "PAR% = (3% − 2%) / 3% = 33,3% (kiểm chứng Levin: 0,1×5 / (0,1×5 + 1) = 0,5/1,5 = 33,3%)."
  },
  {
    "id": "b3-114",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Tính Tỷ số nguy cơ (RR) gây TNGT nặng ở tài xế có nồng độ cồn so với không có cồn?",
    "options": [
      "6,32",
      "1,5",
      "6",
      "4"
    ],
    "answer": 2,
    "explanation": "R₁ = 24/400 = 6%; R₀ = 16/1.600 = 1% → RR = 6% / 1% = 6,0.",
    "table": {
      "caption": "Tai nạn giao thông và nồng độ cồn trong máu (nghiên cứu giả định thuần tập)",
      "headers": [
        "Nhóm tài xế",
        "Gây TNGT nặng",
        "Không TNGT",
        "Tổng"
      ],
      "rows": [
        [
          "Có cồn trong máu",
          "24",
          "376",
          "400"
        ],
        [
          "Không có cồn",
          "16",
          "1.584",
          "1.600"
        ]
      ]
    }
  },
  {
    "id": "b3-115",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Từ dữ liệu TNGT – nồng độ cồn ở trên (RR = 6,0; tỷ lệ có cồn trong mẫu = 400/2.000 = 20%; R_pop = 40/2.000 = 2%), tính PAR%?",
    "options": [
      "20 %",
      "50 %",
      "66,7 %",
      "83,3 %"
    ],
    "answer": 1,
    "explanation": "R_pop = 2%, R₀ = 1% → PAR% = (2% − 1%)/2% = 50,0% (hoặc Levin: 0,2×5 / (0,2×5+1) = 1/2 = 50%)."
  },
  {
    "id": "b3-116",
    "lesson": 3,
    "source": "exam",
    "type": "method",
    "question": "Tỷ lệ mắc ung thư bàng quang ở công nhân thuốc nhuộm (phơi nhiễm) là 45/1.000/năm, ở người không tiếp xúc là 9/1.000/năm. Nếu một người cho biết chỉ số RR = 5,0 thì cần thêm điều kiện gì nữa mới tính được PAR%?",
    "options": [
      "Cần biết tổng diện tích nhà máy nhuộm trên đơn vị hecta",
      "Cần biết tuổi trung bình của ban giám đốc nhà máy",
      "Đã đủ 100% thông tin để tính chính xác PAR% = 80%",
      "NaN"
    ],
    "answer": 3,
    "explanation": "Từ R₁ và R₀ chỉ tính được RR, AR (36/1.000/năm) và AR% (80%). Muốn tính PAR hay PAR% bắt buộc phải biết thêm tỷ lệ phơi nhiễm p trong quần thể mục tiêu (hoặc R_pop)."
  },
  {
    "id": "b3-117",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Nghiên cứu so sánh biến chứng hạ đường huyết giữa Phác đồ mới và Phác đồ chuẩn: nhóm mới gặp 18/600 người, nhóm chuẩn gặp 36/600 người. Tính RR của phác đồ mới so với phác đồ chuẩn?",
    "options": [
      "2",
      "3",
      "0,5",
      "0,25"
    ],
    "answer": 2,
    "explanation": "R₁ = 3%, R₀ = 6% → RR = 3% / 6% = 0,50 (giảm một nửa nguy cơ hạ đường huyết)."
  },
  {
    "id": "b3-118",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Tiếp tục số liệu phác đồ trên (R₁ = 3%, R₀ = 6%), nếu dùng chỉ số hiệu quả bảo vệ (RRR = (R₀ − R₁)/R₀) ở nhóm phác đồ mới thì giá trị là bao nhiêu?",
    "options": [
      "200 %",
      "3 %",
      "50 %",
      "25 %"
    ],
    "answer": 2,
    "explanation": "RRR = (6% − 3%) / 6% = 1 − 0,50 = 50,0% (còn hiệu tuyệt đối ARR = 3%)."
  },
  {
    "id": "b3-119",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong quần thể nghiên cứu bệnh gan: R_pop = 25/1.000, tỷ lệ nhiễm viêm gan B là p = 10% và R₀ (nhóm không nhiễm VGB) = 10/1.000. Hãy tính nguy cơ mắc bệnh gan ở nhóm CÓ nhiễm VGB (R₁) (đơn vị: /1.000)?",
    "options": [
      "150 /1.000",
      "25 /1.000",
      "100 /1.000",
      "160 /1.000"
    ],
    "answer": 3,
    "explanation": "R_pop = p·R₁ + (1−p)·R₀ ⇒ 25 = 0,1·R₁ + 0,9·10 = 0,1·R₁ + 9 ⇒ 0,1·R₁ = 16 ⇒ R₁ = 160/1.000."
  },
  {
    "id": "b3-120",
    "lesson": 3,
    "source": "exam",
    "type": "recall",
    "question": "Biết hai yếu tố độc lập gây bệnh hô hấp: Bụi mịn (PAR% = 20%) và Hút thuốc thụ động (PAR% = 30%). Vì sao KHÔNG được cộng đơn giản 20% + 30% = 50% hoặc hiểu tổng PAR% mọi yếu tố của một bệnh tối đa là 100%?",
    "options": [
      "NaN",
      "Vì bụi mịn và thuốc lá luôn loại trừ lẫn nhau hoàn toàn trong thực tế",
      "Vì PAR% luôn có đơn vị là năm-người nên không cộng phần trăm được",
      "Vì tổng PAR% của mọi yếu tố gây một bệnh bắt buộc phải luôn cộng lại đúng bằng 100% theo quy ước toán học"
    ],
    "answer": 0,
    "explanation": "Theo mô hình Bánh nhân quả Rothman, hai thành phần có thể cùng góp mặt trong một đủ nguyên nhân; loại bỏ bất kỳ thành phần nào cũng ngăn được ca bệnh chung đó, nên tổng PAR% các yếu tố thường lớn hơn tỷ lệ phòng ngừa kết hợp (thậm chí > 100%)."
  },
  {
    "id": "b3-121",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Một nhóm trẻ suy dinh dưỡng có 80/400 trẻ nhập viện vì viêm phổi nặng; nhóm trẻ dinh dưỡng bình thường có 60/1.200 trẻ nhập viện vì viêm phổi nặng. Tính RR?",
    "options": [
      "1,33",
      "2",
      "5",
      "4"
    ],
    "answer": 3,
    "explanation": "R₁ = 80/400 = 20%; R₀ = 60/1.200 = 5% → RR = 20%/5% = 4,0."
  },
  {
    "id": "b3-122",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Từ số liệu viêm phổi nặng ở trẻ trên (R₁ = 20%, R₀ = 5%, RR = 4,0), tỷ lệ ca viêm phổi nặng ở trẻ suy dinh dưỡng có thể phòng tránh nếu các em đạt dinh dưỡng bình thường (AR%) là bao nhiêu?",
    "options": [
      "15 %",
      "60 %",
      "25 %",
      "75 %"
    ],
    "answer": 3,
    "explanation": "AR% = (20% − 5%)/20% = 15/20 = 75,0%."
  },
  {
    "id": "b3-123",
    "lesson": 3,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu thuần tập có Tỷ số mật độ mới mắc IRR = 1,00 (KTC 95%: 0,88 – 1,14) giữa nhóm sử dụng sóng Wi-Fi mạnh và nhóm dùng ít. Kết luận hợp lý nhất về độ mạnh kết hợp là gì?",
    "options": [
      "Sóng Wi-Fi là yếu tố bảo vệ tuyệt đối",
      "NaN",
      "Sóng Wi-Fi làm tăng nguy cơ bệnh 100% chắc chắn",
      "Giá trị 0 của IRR bị vượt quá nên phép tính bị sai"
    ],
    "answer": 1,
    "explanation": "IRR = 1,00 là giá trị không (R₁ = R₀); KTC 95% (0,88 – 1,14) chứa 1 khẳng định không có khác biệt có ý nghĩa thống kê."
  },
  {
    "id": "b3-124",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Trong nghiên cứu kiểm tra nhanh nước giếng và bệnh tả ở một xã ven biển: uống nước giếng thô có 120/800 người mắc; dùng nước máy có 15/1.200 người mắc. Tính RR?",
    "options": [
      "1,5",
      "8",
      "12",
      "13,94"
    ],
    "answer": 2,
    "explanation": "R₁ = 120/800 = 15%; R₀ = 15/1.200 = 1,25% → RR = 15% / 1,25% = 12,0."
  },
  {
    "id": "b3-125",
    "lesson": 3,
    "source": "exam",
    "type": "calc",
    "question": "Tiếp tục dữ liệu nước giếng và bệnh tả trên (120/800 vs 15/1.200; R_pop = 135/2.000 = 6,75%; R₀ = 1,25%), tính PAR% nếu cả xã chuyển sang dùng nước máy?",
    "options": [
      "40 %",
      "55 %",
      "91,7 %",
      "81,5 %"
    ],
    "answer": 3,
    "explanation": "PAR% = (6,75% − 1,25%) / 6,75% = 5,50 / 6,75 = 81,5% (kiểm chứng Levin: p=0,4; RR=12 → 0,4×11/(0,4×11+1) = 4,4/5,4 = 81,5%)."
  },
  {
    "id": "b4-01",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Ba đặc trưng (3 biến số) cốt lõi cần mô tả trong Dịch tễ học mô tả trả lời ba câu hỏi Ai – Ở đâu – Khi nào là:",
    "options": [
      "Tác nhân – Vật chủ – Môi trường",
      "Cắt ngang – Bệnh chứng – Thuần tập",
      "Tỉ số – Tỉ lệ – Tỉ suất",
      "Con người – Nơi chốn – Thời gian"
    ],
    "answer": 3,
    "explanation": "3 biến số của DTH mô tả là Con người (Ai mắc bệnh?), Nơi chốn (Ở đâu?) và Thời gian (Khi nào?)."
  },
  {
    "id": "b4-02",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Trong các đặc trưng về con người, thuộc tính nào được xem là quan trọng nhất và vì sao khi phân tích bệnh ho gà nên tách nhóm < 1 tuổi và 1–4 tuổi thay vì gộp chung nhóm 0–4 tuổi?",
    "options": [
      "Tuổi là quan trọng nhất; gộp nhóm tuổi quá rộng (5–10 năm) có thể che giấu sự tập trung bệnh rất cao ở trẻ < 1 tuổi chưa được tiêm chủng đủ",
      "Nghề nghiệp là quan trọng nhất",
      "Tình trạng hôn nhân là thuộc tính không thể thay đổi",
      "Màu da là quan trọng nhất vì luôn thay đổi theo thời gian"
    ],
    "answer": 0,
    "explanation": "Trang 47–48: Tuổi là thuộc tính quan trọng nhất. Biểu đồ ho gà chứng minh khi gộp 0–4 tuổi sẽ che lấp tỷ lệ mắc cực cao ở nhóm < 1 tuổi so với 1–4 tuổi."
  },
  {
    "id": "b4-03",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Từ bảng tỷ suất chết do bệnh mạch vành ở Mỹ năm 1981 (Trang 49): Ở lứa tuổi 15–54, nam da trắng chết do BMV cao gấp 2–4 lần nữ da trắng, trong khi loãng xương lại phổ biến hơn ở nữ giới. Yếu tố sinh học giải thích chính được nêu trong bài là:",
    "options": [
      "Vai trò bảo vệ mạch vành và tác động lên xương của hormone estrogen ở nữ giới",
      "Thiếu niacin / tryptophan",
      "Khác biệt nhóm máu ABO",
      "Bệnh Thalassemia"
    ],
    "answer": 0,
    "explanation": "Trang 49 đánh dấu vùng tuổi 15–54 với câu hỏi \"Oestrogen?\": Hormone estrogen giải thích sự khác biệt giới trong bệnh mạch vành (bảo vệ nữ trước mãn kinh) và loãng xương."
  },
  {
    "id": "b4-04",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Ví dụ kinh điển về đặc trưng Thời gian – \"sự gia tăng đột ngột tần số bệnh trong một thời khoảng\" ở bệnh có thời kỳ tiềm ẩn ngắn được giảng trong slide (Trang 52) là:",
    "options": [
      "Bệnh tay chân miệng ở Malaysia chu kỳ 1998–2000–2003–2005",
      "Bệnh Thalassemia theo dân tộc",
      "Thuốc Thalidomide gây dị dạng bẩm sinh (Đức, 1957–1961) và Hội chứng shock nhiễm độc do băng vệ sinh Rely (Mỹ, 1977–1981)",
      "Bệnh sởi có chu kỳ 2–3 năm"
    ],
    "answer": 2,
    "explanation": "Thuốc Thalidomide (Contergan) gây bùng phát dị dạng chi từ 1957 và giảm đột ngột ngay sau khi thu hồi 11/1961; tương tự băng vệ sinh Rely gây hội chứng shock nhiễm độc 1977–1981 → gia tăng ngắn gắn chặt với thời điểm bày bán/sử dụng tác nhân."
  },
  {
    "id": "b4-05",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Khi phân tích xu thế nhiều thập kỷ của một bệnh (Trang 53), sự gia tăng số ca được ghi nhận KHÔNG nhất thiết là tăng thật sự mà có thể do các nguyên nhân nào?",
    "options": [
      "Thay đổi kỹ thuật chẩn đoán, xác định dân số nguy cơ chính xác hơn, thay đổi cấu trúc dân số, cải tiến điều trị kéo dài sự sống",
      "Do áp dụng phương pháp làm mù ba trong bệnh viện",
      "Chỉ do chu kỳ theo mùa đông – hè",
      "Chỉ do virus đột biến mạnh hơn"
    ],
    "answer": 0,
    "explanation": "Trang 53 nêu 5 nguyên nhân làm thay đổi xu thế dài hạn: 4 yếu tố giả/kỹ thuật-dân số (kỹ thuật chẩn đoán, mẫu số dân số, cấu trúc tuổi, điều trị kéo dài sống → tăng P) và 1 yếu tố thay đổi số mới mắc thật sự."
  },
  {
    "id": "b4-06",
    "lesson": 4,
    "source": "slide",
    "type": "method",
    "question": "Biểu đồ r = 0,791 (p < 0,0001) thể hiện mối tương quan giữa lượng tiêu thụ sôcôla bình quân đầu người theo quốc gia và số người đoạt giải Nobel trên 10 triệu dân (Trang 54) thuộc loại thiết kế nào và hạn chế lớn nhất là gì?",
    "options": [
      "Nghiên cứu tương quan (sinh thái); dữ liệu ở mức quần thể nên không chứng minh được mối kết hợp ở cá thể và không kiểm soát được yếu tố nhiễu",
      "Báo cáo loạt ca bệnh; hạn chế sai lệch hồi tưởng",
      "Nghiên cứu thuần tập tiến cứu; hạn chế mất dấu theo dõi",
      "Nghiên cứu cắt ngang; hạn chế không tính được tỷ lệ hiện mắc"
    ],
    "answer": 0,
    "explanation": "Nghiên cứu tương quan dùng dữ liệu tổng hợp cấp quần thể/quốc gia → rất dễ phạm ngụy biện sinh thái và không kiểm soát được các biến nhiễu (thu nhập, đầu tư giáo dục/khoa học)."
  },
  {
    "id": "b4-07",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Năm 2019 tại Mỹ, bác sĩ ghi nhận một loạt ca bệnh nhân trẻ khỏe mạnh nhập viện vì suy hô hấp cấp tính có tổn thương phổi thâm nhiễm lan tỏa; tất cả đều có tiền sử hút thuốc lá điện tử (vaping) trong vòng 90 ngày trước khởi phát (48/51 mẫu dịch rửa phế quản có Vitamin E Acetate). Đây là loại nghiên cứu gì và vai trò chính của nó?",
    "options": [
      "Báo cáo loạt ca bệnh hiếm – giúp nhận diện đặc điểm lâm sàng/phơi nhiễm chung và hình thành giả thuyết nguyên nhân",
      "Thử nghiệm lâm sàng có đối chứng để chứng minh độc tính",
      "Nghiên cứu tương quan đa quốc gia",
      "Nghiên cứu thuần tập hồi cứu để tính RR"
    ],
    "answer": 0,
    "explanation": "Trang 57: Đây là báo cáo loạt ca bệnh hiếm (tương tự chùm ca đầu tiên của HIV/AIDS), không có nhóm chứng nên không tính được tỷ lệ mắc nhưng giúp hình thành giả thuyết căn nguyên rất sắc bén."
  },
  {
    "id": "b4-08",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Theo bài giảng (Trang 57), khi thực hiện \"Báo cáo loạt ca bệnh phổ biến\" (tập hợp nhiều bệnh nhân mắc một bệnh đã biết), hạn chế lớn nhất của thiết kế này là gì?",
    "options": [
      "Không mô tả được diễn biến kết quả điều trị",
      "Không tính được độ nhạy, độ đặc hiệu của test chẩn đoán nếu không có nhóm đối chiếu",
      "Không có nhóm chứng và dễ bị hạn chế về khả năng ngoại suy ra quần thể chung",
      "Không mô tả được tỷ lệ từng triệu chứng"
    ],
    "answer": 2,
    "explanation": "Slide trang 57 ghi rõ mục 2 (Mô tả loạt ca bệnh phổ biến): mô tả tỷ lệ triệu chứng, diễn biến điều trị, liên quan triệu chứng... và nhấn mạnh \"Hạn chế: ngoại suy\"."
  },
  {
    "id": "b4-09",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Đặc điểm bản chất phân biệt Nghiên cứu cắt ngang (Cross-sectional) với Thuần tập và Bệnh chứng là gì?",
    "options": [
      "Xuất phát từ nhóm phơi nhiễm rồi theo dõi 10 năm",
      "Có phân bổ ngẫu nhiên yếu tố phơi nhiễm",
      "Đo lường tình trạng bệnh và tình trạng phơi nhiễm trên cùng một đối tượng tại cùng một thời điểm (cho hình ảnh chụp nhanh)",
      "Xuất phát từ nhóm bệnh rồi hồi cứu hồ sơ cũ"
    ],
    "answer": 2,
    "explanation": "NC cắt ngang đo bệnh (D) và phơi nhiễm (E) đồng thời tại 1 thời điểm (không có điểm xuất phát theo E như thuần tập hay theo D như bệnh chứng)."
  },
  {
    "id": "b4-10",
    "lesson": 4,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 62 - Hoạt động thể lực và Bệnh mạch vành trong NC cắt ngang): Trong 189 người có hoạt động thể lực (HĐTL), có 15 người BMV; trong 170 người không HĐTL, có 37 người BMV. Tính tỷ số hiện mắc PR (Prevalence Ratio) và phiên giải:",
    "table": {
      "caption": "Bảng 2×2 Nghiên cứu cắt ngang HĐTL và BMV (Trang 62)",
      "headers": [
        "Hoạt động thể lực",
        "BMV Có",
        "BMV Không",
        "Tổng"
      ],
      "rows": [
        [
          "Có (E+)",
          "15",
          "174",
          "189"
        ],
        [
          "Không (E−)",
          "37",
          "133",
          "170"
        ],
        [
          "Tổng",
          "52",
          "307",
          "359"
        ]
      ]
    },
    "options": [
      "PR = 2,74 → HĐTL làm tăng nguy cơ BMV lên 2,74 lần",
      "PR = 0,36 → Nhóm có HĐTL có tỷ lệ hiện mắc BMV bằng 0,36 lần (thấp hơn 64%) so với nhóm không HĐTL",
      "PR = 1,36 → HĐTL là yếu tố nguy cơ nhẹ",
      "PR = 0,31 → HĐTL không liên quan đến BMV"
    ],
    "answer": 1,
    "explanation": "P₁ = 15/189 = 79,4/1.000; P₀ = 37/170 = 217,6/1.000. PR = P₁ / P₀ = 79,4 / 217,6 = 0,364 ≈ 0,36."
  },
  {
    "id": "b4-11",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Từ kết quả NC cắt ngang trên (HĐTL có PR = 0,36 đối với BMV), vì sao phải rất thận trọng khi kết luận \"Hoạt động thể lực làm giảm nguy cơ BMV\"? (Trang 63)",
    "options": [
      "Vì có thể xảy ra quan hệ nhân quả đảo ngược: chính bệnh mạch vành (BMV) làm bệnh nhân mệt mỏi nên giảm hoạt động thể lực, chứ không phải HĐTL ngăn ngừa BMV",
      "Vì nghiên cứu cắt ngang không tính được cỡ mẫu",
      "Vì BMV là bệnh cấp tính có thời gian mắc bệnh rất ngắn",
      "Vì 359 người là quá nhiều nên gây sai lệch"
    ],
    "answer": 0,
    "explanation": "Slide trang 63 minh họa sơ đồ đảo ngược: Quan sát thấy HĐTL ít ở nhóm BMV có thể do \"BMV → Giảm HĐTL\" (nhân quả ngược) vì NC cắt ngang đo bệnh và phơi nhiễm cùng lúc!"
  },
  {
    "id": "b4-12",
    "lesson": 4,
    "source": "slide",
    "type": "method",
    "question": "Theo tiêu chí của Hennekens (Trang 63), trong trường hợp nào một nghiên cứu cắt ngang CÓ THỂ suy diễn về mối quan hệ nhân quả hợp lý?",
    "options": [
      "Khi nghiên cứu bệnh cấp tính có thời kỳ ủ bệnh 1–2 ngày",
      "Bất cứ khi nào cỡ mẫu trên 100 người",
      "Khi chỉ khảo sát bệnh nhân nằm viện",
      "Khi yếu tố nguyên nhân KHÔNG thay đổi theo thời gian (như nhóm máu ABO, gen) hoặc khi dữ kiện thỏa mãn trình tự nhân–quả rõ ràng"
    ],
    "answer": 3,
    "explanation": "Theo Hennekens: có thể kiểm định giả thuyết nhân–quả từ NC cắt ngang khi yếu tố nguyên nhân không thay đổi theo thời gian (VD nhóm máu ABO & loét dạ dày) hoặc chắc chắn xuất hiện trước bệnh."
  },
  {
    "id": "b4-13",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Nhược điểm nào sau đây thuộc về Nghiên cứu cắt ngang?",
    "options": [
      "Luôn tốn kém và mất thời gian hơn nghiên cứu thuần tập tiến cứu",
      "Không hiệu quả khi nghiên cứu bệnh hiếm hoặc phơi nhiễm hiếm; không tính được tỷ lệ mới mắc (phát sinh)",
      "Không thể khảo sát cùng lúc nhiều bệnh và nhiều yếu tố phơi nhiễm",
      "Không tính được tỷ lệ hiện mắc và không khảo sát được các chỉ số KAP"
    ],
    "answer": 1,
    "explanation": "NC cắt ngang rất hữu ích cho bệnh phổ biến, bệnh mạn tính, điều tra KAP, sử dụng dịch vụ y tế; nhưng kém hiệu quả với bệnh hiếm/PN hiếm, không tính được số mới mắc, không rõ trình tự thời gian và dễ sai lệch."
  },
  {
    "id": "b4-14",
    "lesson": 4,
    "source": "slide",
    "type": "calc",
    "question": "Ví dụ bài giảng (Trang 66): Cần cỡ mẫu tối thiểu bao nhiêu để ước lượng tỷ lệ đàn ông Việt Nam hút thuốc lá với mức tin cậy 95% (Z = 1,96), biết tỷ lệ tham khảo từ nghiên cứu trước là p = 20% (0,2) và sai số tuyệt đối cho phép d = 5% (0,05)?",
    "options": [
      "n = 865",
      "n = 196",
      "n = 384",
      "n = 246"
    ],
    "answer": 3,
    "explanation": "Áp dụng n = Z²_(1−α/2) × p(1−p) / d² = 1,96² × 0,2 × 0,8 / 0,05² = 3,8416 × 0,16 / 0,0025 = 245,86 ≈ 246 người."
  },
  {
    "id": "b4-15",
    "lesson": 4,
    "source": "slide",
    "type": "calc",
    "question": "Ví dụ bài giảng (Trang 67): Để ước lượng trung bình tăng trọng trong thai kỳ của phụ nữ tỉnh Đắk Lắk với mức tin cậy 95% (Z = 1,96), sai số cho phép d = 0,2 kg, biết độ lệch chuẩn từ báo cáo trước là s = 3 kg (9 ± 3 kg), cỡ mẫu cần thiết là:",
    "options": [
      "n = 246",
      "n = 865",
      "n = 433",
      "n = 1.000"
    ],
    "answer": 1,
    "explanation": "Áp dụng công thức ước lượng trung bình: n = Z²_(1−α/2) × s² / d² = 1,96² × 3² / 0,2² = 3,8416 × 9 / 0,04 = 864,36 ≈ 865 người."
  },
  {
    "id": "b4-16",
    "lesson": 4,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập lưu ý cỡ mẫu (Trang 67): Khi dùng công thức độ chính xác tuyệt đối d = 0,05 với α = 0,05 (Z = 1,96) cho hai trường hợp p = 0,9 và p = 0,1, cỡ mẫu thu được bằng bao nhiêu? Nếu chuyển sang độ chính xác tương đối ε = 0,1 (10% của p) thì cỡ mẫu cho p = 0,9 và p = 0,1 thay đổi thế nào?",
    "options": [
      "Hai công thức luôn cho kết quả bằng nhau",
      "Tuyệt đối (d=0,05): p=0,9 cần 384, p=0,1 cần 139; Tương đối đều bằng 384",
      "Tuyệt đối: đều bằng 246; Tương đối: p=0,9 cần 139, p=0,1 cần 43",
      "Tuyệt đối (d=0,05): đều bằng 139; Tương đối (ε=0,1): p=0,9 cần n=43, còn p=0,1 cần tới n=3.458"
    ],
    "answer": 3,
    "explanation": "Với d=0,05: p(1−p) của 0,9 và 0,1 đều = 0,09 → n = 1,96²×0,09/0,05² = 138,3 ≈ 139. Với tương đối ε=0,1: n = 1,96²×p(1−p)/(p×0,1)²: nếu p=0,9 → d_tđ = 0,09 → n = 42,7 ≈ 43; nếu p=0,1 → d_tđ = 0,01 → n = 3.457,4 ≈ 3.458!"
  },
  {
    "id": "b4-17",
    "lesson": 4,
    "source": "slide",
    "type": "formula",
    "question": "Khi ước lượng tỷ lệ một sự kiện hiếm (ví dụ p = 0,05), tác giả bài giảng (Trang 68) khuyến nghị nên chọn sai số tuyệt đối d khoảng bao nhiêu để đảm bảo độ chính xác?",
    "options": [
      "Không cần quan tâm đến d vì sự kiện hiếm luôn cần cỡ mẫu nhỏ",
      "d < 1/4 p hoặc 1/5 p (ví dụ p = 0,05 thì chọn d = 0,01 thay vì 0,05)",
      "d > 2 × p",
      "Luôn cố định d = 0,10 cho mọi giá trị p"
    ],
    "answer": 1,
    "explanation": "Trang 68: Nếu p = 0,05 mà chọn d = 0,05 thì khoảng ước lượng sẽ là 0%–10% (vô nghĩa) và n = 18 quá nhỏ. Nên chọn d < 1/4 p hoặc 1/5 p (d = 0,01 → n = 1.825)."
  },
  {
    "id": "b4-18",
    "lesson": 4,
    "source": "slide",
    "type": "calc",
    "question": "Theo hướng dẫn hiệu chỉnh cỡ mẫu NC cắt ngang (Trang 67): Nếu tính được cỡ mẫu ban đầu n = 400 (ngẫu nhiên đơn), nhưng bạn áp dụng kỹ thuật chọn mẫu cụm với hệ số thiết kế DE = 1,5 và dự trù tỷ lệ tham gia nghiên cứu chỉ đạt 80%, cỡ mẫu cuối cùng cần mời tham gia là bao nhiêu?",
    "options": [
      "480 người",
      "600 người",
      "750 người",
      "400 người"
    ],
    "answer": 2,
    "explanation": "Nhân hệ số thiết kế cụm: 400 × 1,5 = 600. Dự trù tỷ lệ tham gia 80% (mất 20%): 600 / 0,80 = 750 người."
  },
  {
    "id": "b4-19",
    "lesson": 4,
    "source": "slide",
    "type": "calc",
    "question": "Nếu quần thể đích hữu hạn có kích thước P = 1.000 người và cỡ mẫu tính theo công thức vô hạn là n = 250 (> 10% của P), cỡ mẫu sau hiệu chỉnh cho quần thể hữu hạn n_hc = (n × P) / (n + P) bằng bao nhiêu?",
    "options": [
      "n_hc = 200",
      "n_hc = 312",
      "n_hc = 150",
      "n_hc = 250"
    ],
    "answer": 0,
    "explanation": "Áp dụng công thức trang 67: n_hc = (250 × 1.000) / (250 + 1.000) = 250.000 / 1.250 = 200 người."
  },
  {
    "id": "b4-20",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Trong chuỗi các bước tiến hành nghiên cứu cắt ngang, khi chọn mẫu nghiên cứu từ quần thể lớn cần sử dụng các kỹ thuật chọn mẫu đại diện nào được liệt kê trong bài giảng (Trang 61)?",
    "options": [
      "Ghép cặp 1:1 với nhóm chứng ngoại viện",
      "Chọn toàn bộ bệnh nhân nhập viện trong 1 tuần",
      "Chọn mẫu thuận tiện tại phòng khám và chọn mẫu chỉ định",
      "Ngẫu nhiên đơn, ngẫu nhiên hệ thống, ngẫu nhiên phân tầng, chọn mẫu cụm"
    ],
    "answer": 3,
    "explanation": "Trang 61: Nếu dân số nhỏ → chọn toàn bộ; Nếu dân số lớn → chọn mẫu đại diện gồm ngẫu nhiên đơn, hệ thống, tầng, cụm."
  },
  {
    "id": "b4-21",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu cắt ngang muốn ước tính tỷ lệ tăng huyết áp ở người trưởng thành với độ tin cậy 99% (Z = 2,576), không có thông tin p từ trước nên chọn p = 0,5 để cỡ mẫu lớn nhất an toàn, sai số cho phép d = 0,05. Cỡ mẫu tối thiểu là:",
    "options": [
      "n = 385",
      "n = 543",
      "n = 1.068",
      "n = 664"
    ],
    "answer": 3,
    "explanation": "n = 2,576² × 0,5 × 0,5 / 0,05² = 6,6358 × 0,25 / 0,0025 = 663,58 ≈ 664 người."
  },
  {
    "id": "b4-22",
    "lesson": 4,
    "source": "exam",
    "type": "formula",
    "question": "Giá trị Z tương ứng với các mức ý nghĩa α = 0,10 (tin cậy 90%), α = 0,05 (95%), α = 0,02 (98%), α = 0,01 (99%) lần lượt là:",
    "options": [
      "0,842 ; 1,036 ; 1,282 ; 1,645",
      "1,645 ; 1,960 ; 2,326 ; 2,576",
      "1,960 ; 2,326 ; 2,576 ; 3,000",
      "1,282 ; 1,645 ; 1,960 ; 2,326"
    ],
    "answer": 1,
    "explanation": "Bảng giá trị Z_(1−α/2) ở trang 66 & 82: α=0,10→1,645; α=0,05→1,960; α=0,02→2,326; α=0,01→2,576. (Dãy 0,842..1,645 là giá trị Z cho độ mạnh 1−β)."
  },
  {
    "id": "b4-23",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu về bệnh Pellagra (viêm da – tiêu chảy – sa sút trí tuệ do thiếu niacin/tryptophan) và phân biệt cúm người ở thành thị vs cúm gà ở nông thôn minh họa cho vai trò của hai đặc trưng mô tả nào tương ứng?",
    "options": [
      "Nghề nghiệp và Chu kỳ nhiều năm",
      "Tuổi và Xu thế thập kỷ",
      "Văn hóa – xã hội (thuộc Con người) và Thành thị – nông thôn (thuộc Nơi chốn)",
      "Thời gian và Di truyền"
    ],
    "answer": 2,
    "explanation": "Trang 49–51: Nghiên cứu Pellagra gắn với điều kiện kinh tế–văn hóa–xã hội (chế độ ăn); còn so sánh cúm người (thành thị, mật độ cao) vs cúm gà (nông thôn, chăn nuôi) thuộc đặc trưng nơi chốn trong phạm vi quốc gia."
  },
  {
    "id": "b4-24",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu cắt ngang về Trầm cảm sau sinh (PPD) ở phụ nữ Việt Nam (Trang 65–66), 116 sản phụ được đánh giá bằng thang điểm EPDS tại cùng thời điểm để xác định tỷ lệ hiện mắc PPD (27,6%) và các yếu tố liên quan (học vấn, sinh con đầu lòng, mâu thuẫn gia đình). Tại sao thiết kế này KHÔNG xác định được tỷ suất mới mắc PPD?",
    "options": [
      "Vì không sử dụng bản đồ điểm",
      "Vì chỉ đo lường một lần cắt ngang tại một thời điểm, không theo dõi một đoàn hệ chưa bệnh qua thời gian để đếm ca phát sinh mới",
      "Vì nghiên cứu chỉ có 116 người",
      "Vì thang đo EPDS không phải biến định tính"
    ],
    "answer": 1,
    "explanation": "Nghiên cứu cắt ngang chỉ đo trạng thái hiện có tại thời điểm khảo sát (Prevalence), không có giai đoạn theo dõi dọc từ lúc chưa bệnh nên không đo được Incidence."
  },
  {
    "id": "b4-25",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Trong các vấn đề diễn giải kết quả NC cắt ngang (Trang 63), xét phát biểu: \"Nguy cơ loét dạ dày thay đổi theo nhóm máu ABO\". Phát biểu nào ít bị nghi ngờ sai lệch trình tự thời gian nhân–quả nhất và vì sao?",
    "options": [
      "\"Nuôi thú vật kiểng giảm nguy cơ cao huyết áp\" vì ai cũng thích nuôi thú cưng",
      "\"Lượng calci ăn vào thấp gây loãng xương\" vì đo trong 1 ngày là đủ",
      "\"Nguy cơ loét dạ dày thay đổi theo nhóm máu ABO\" vì nhóm máu ABO cố định từ lúc sinh, không bị thay đổi bởi bệnh loét dạ dày",
      "\"Béo phì tăng nguy cơ tai biến mạch máu não\" vì tai biến làm tăng cân ngay"
    ],
    "answer": 2,
    "explanation": "Theo tiêu chí Hennekens, nhóm máu ABO là đặc tính sinh học bất biến suốt đời, chắc chắn có trước khi phát sinh loét dạ dày nên thỏa mãn trình tự thời gian nhân–quả."
  },
  {
    "id": "b4-26",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Để thu thập số liệu về tình trạng kháng kháng sinh của vi khuẩn Propionibacterium acnes trên 80 bệnh nhân mụn trứng cá đến khám tại một bệnh viện ở Ấn Độ (Trang 65), tác giả đã thiết kế loại nghiên cứu nào?",
    "options": [
      "Nghiên cứu thuần tập 10 năm",
      "Nghiên cứu tương quan sinh thái",
      "Thử nghiệm lâm sàng ngẫu nhiên có đối chứng",
      "Nghiên cứu cắt ngang mô tả"
    ],
    "answer": 3,
    "explanation": "Ví dụ ở slide trang 65: tuyển chọn 80 bệnh nhân đến khám, lấy bệnh phẩm nuôi cấy kháng sinh đồ tại thời điểm đó để mô tả tỷ lệ kháng thuốc → Nghiên cứu cắt ngang."
  },
  {
    "id": "b4-27",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Một sinh viên muốn khảo sát nhanh tỷ lệ kiến thức – thái độ – thực hành (KAP) phòng chống sốt xuất huyết của người dân tại một phường trong 2 tuần với kinh phí thấp. Thiết kế nghiên cứu nào phù hợp nhất?",
    "options": [
      "Thử nghiệm thực địa",
      "Nghiên cứu bệnh chứng",
      "Nghiên cứu cắt ngang",
      "Nghiên cứu thuần tập tiến cứu"
    ],
    "answer": 2,
    "explanation": "Slide trang 64: Điều tra các chỉ số KAP, các bệnh phổ biến, mức độ sử dụng dịch vụ y tế nhanh và ít tốn kém là ứng dụng hàng đầu của Nghiên cứu cắt ngang."
  },
  {
    "id": "b4-28",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Ở các nước đang phát triển, bệnh truyền nhiễm thường có tính chu kỳ theo mùa như thế nào được nêu trong bài giảng (Trang 52)?",
    "options": [
      "Cúm thường tăng vào mùa đông; Tiêu chảy thường tăng vào mùa hè",
      "Cúm chỉ xảy ra vào mùa hè; Tiêu chảy chỉ xảy ra vào mùa đông",
      "Cả hai đều có chu kỳ 10 năm không theo mùa",
      "Chỉ tai nạn giao thông mới có tính chu kỳ mùa, bệnh truyền nhiễm thì không"
    ],
    "answer": 0,
    "explanation": "Trang 52: Tính chu kỳ theo mùa thường gặp ở bệnh truyền nhiễm (Cúm: mùa đông, Tiêu chảy: mùa hè) và tai nạn giao thông; chu kỳ nhiều năm do thay đổi miễn dịch khối cảm thụ (Sởi 2–3 năm)."
  },
  {
    "id": "b4-29",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một cuộc điều tra cắt ngang trên 500 nam công nhân cho thấy: trong 200 người có tiếp xúc tiếng ồn ≥ 85 dB có 50 người giảm thính lực; trong 300 người không tiếp xúc tiếng ồn có 30 người giảm thính lực. Tính PR (Prevalence Ratio) giảm thính lực giữa nhóm tiếp xúc và không tiếp xúc:",
    "options": [
      "PR = 1,67",
      "PR = 3,00",
      "PR = 2,50",
      "PR = 0,40"
    ],
    "answer": 2,
    "explanation": "P₁ = 50/200 = 0,25 (25%); P₀ = 30/300 = 0,10 (10%). PR = P₁ / P₀ = 0,25 / 0,10 = 2,50."
  },
  {
    "id": "b4-30",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "So với Báo cáo 1 ca bệnh (Case Report), Báo cáo loạt ca bệnh hiếm (Case Series) vẫn giữ nguyên chữ \"3 W’s\" nào làm trọng tâm mô tả để hình thành giả thuyết?",
    "options": [
      "Weight, Width, Wavelength",
      "Why (Nguyên nhân), What (Can thiệp), Which (Cỡ mẫu)",
      "Who, Why, How much",
      "Who (Con người), Where (Nơi chốn), When (Thời gian)"
    ],
    "answer": 3,
    "explanation": "Trang 55–56: Cả báo cáo 1 ca và loạt ca bệnh đều mô tả đặc điểm bệnh lý theo 3 W’s: Who (ai – tuổi, giới...), Where (ở đâu), When (khi nào) để đề xuất giả thuyết."
  },
  {
    "id": "b4-31",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Trong các đặc trưng về Con người (Trang 47–50), bốn lý do giải thích vì sao Tuổi tác tác động mạnh mẽ đến sự xuất hiện bệnh gồm:",
    "options": [
      "Chỉ có duy nhất sự thay đổi nhóm máu theo tuổi",
      "Tính nhạy cảm và miễn dịch; Thời gian phơi nhiễm với YTNC; Thay đổi sinh lý (nội tiết, sức đề kháng, dị dạng NST); Sự khác biệt lối sống từng thế hệ",
      "Chỉ do tỷ lệ chết trẻ em",
      "Chỉ do thu nhập và nơi cư trú"
    ],
    "answer": 1,
    "explanation": "Trang 47 liệt kê 4 cơ chế tác động của tuổi: tính nhạy cảm & miễn dịch, thời gian tích lũy phơi nhiễm, thay đổi sinh lý, và khác biệt lối sống thế hệ."
  },
  {
    "id": "b4-32",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Theo bài giảng (Trang 50), những đặc trưng về \"Cá nhân và gia đình\" cần chú ý mô tả trong dịch tễ học mô tả bao gồm những yếu tố nào?",
    "options": [
      "Chỉ có mật độ dân số đô thị",
      "Chỉ có tình trạng hôn nhân và tôn giáo",
      "Chỉ có hệ số thiết kế cụm",
      "Số người trong gia đình, thứ tự sinh, tuổi của mẹ, nhóm máu và thói quen cá nhân"
    ],
    "answer": 3,
    "explanation": "Trang 50: Đặc trưng cá nhân và gia đình gồm số người trong gia đình, thứ tự sinh, tuổi của mẹ, nhóm máu, thói quen cá nhân (VD tuổi mẹ cao liên quan hội chứng Down, gia đình đông người dễ lây hô hấp)."
  },
  {
    "id": "b4-33",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Ví dụ nghiên cứu tương quan trên biểu đồ trang 54 cho thấy các quốc gia có lượng thịt ăn vào trung bình (gram/người/ngày) cao như New Zealand, Canada, Mỹ có tỷ suất ung thư đại tràng/100.000 nữ cao hơn hẳn các nước ăn ít thịt như Nhật Bản, Nigeria, Colombia. Tuy nhiên hạn chế lớn nhất của thiết kế này là gì?",
    "options": [
      "Dữ liệu tổng hợp ở mức quần thể (quốc gia) nên không chứng minh được người ăn nhiều thịt ở các nước đó chính là người mắc K đại tràng (nguy cơ ngụy biện sinh thái) và không kiểm soát được nhiễu",
      "Không vẽ được biểu đồ phân tán",
      "Tốn kém và mất nhiều năm theo dõi từng người hơn nghiên cứu thuần tập",
      "Chỉ thực hiện được trên bệnh nhân nhập viện"
    ],
    "answer": 0,
    "explanation": "Trang 55: Nghiên cứu tương quan đơn giản, dễ làm, giúp hình thành giả thuyết; nhưng dùng dữ liệu quần thể nên không kết luận được mối kết hợp ở cá thể và không kiểm soát được các yếu tố nhiễu."
  },
  {
    "id": "b4-34",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Báo cáo ca bệnh của Capron (1981 – Trang 55) mô tả một phụ nữ 33 tuổi dùng thuốc tránh thai uống 8 năm bị huyết khối tĩnh mạch cửa và thuyên tắc phổi tử vong; và báo cáo của Doughty (2019 – Trang 56) mô tả ca loạn thần cấp đầu tiên liên quan đơn trị albendazole. Giá trị chính của các \"Báo cáo ca bệnh\" này là gì?",
    "options": [
      "Đo trực tiếp PR và RR",
      "Chứng minh chắc chắn tỷ lệ mới mắc tác dụng phụ trong dân số",
      "Cảnh báo sớm một bệnh lạ/tác dụng phụ hiếm gặp và hình thành giả thuyết nhân–quả ban đầu để các nghiên cứu phân tích kiểm định sau",
      "Thay thế hoàn toàn thử nghiệm lâm sàng pha 3"
    ],
    "answer": 2,
    "explanation": "Trang 56: Báo cáo ca bệnh nghiên cứu bệnh lạ/bệnh hiếm/biến cố bất thường, mô tả triệu chứng lâm sàng, cận lâm sàng và đặc điểm cá nhân để hình thành giả thuyết."
  },
  {
    "id": "b4-35",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Trong ví dụ nghiên cứu cắt ngang về HIV ở nam mại dâm (Trang 65): tỷ lệ nhiễm HIV chung là 33%; người chuyển giới nam–nữ có khả năng nhiễm HIV cao hơn nam giới (OR = 3,5; 95% CI: 1,0–11,7); người hành nghề mại dâm chính có tỷ lệ nhiễm 40% so với 7% ở nhóm không phải nghề chính (p = 0,02). Kết quả này cho thấy NC cắt ngang có thể thực hiện cả hai mục đích nào?",
    "options": [
      "Phân bổ ngẫu nhiên nghề nghiệp đối tượng",
      "Chứng minh chắc chắn thời điểm nhiễm HIV xảy ra trước hay sau hành nghề",
      "Vừa mô tả bệnh trạng (tỷ lệ hiện nhiễm 33%), vừa thăm dò các yếu tố liên quan (OR và so sánh giữa các nhóm)",
      "Tính trực tiếp tỷ suất mới mắc theo người-năm"
    ],
    "answer": 2,
    "explanation": "Trang 59–60 & 65: Nghiên cứu cắt ngang vừa phục vụ mục đích mô tả (xác định tỷ lệ hiện mắc P), vừa phục vụ phân tích thăm dò yếu tố liên quan (PR hoặc OR)."
  },
  {
    "id": "b4-36",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Xét phát biểu trong NC cắt ngang (Trang 63): \"Nuôi thú vật kiểng làm giảm nguy cơ cao huyết áp\". Khi lý giải kết quả này cần cẩn trọng điều gì?",
    "options": [
      "Vì cao huyết áp là yếu tố không thay đổi theo thời gian như nhóm máu",
      "Vì NC cắt ngang luôn tính ra RR > 10",
      "Không rõ trình tự thời gian nhân–quả và có thể bị nhiễu bởi tuổi tác, điều kiện kinh tế, thói quen đi dạo vận động hoặc tình trạng sức khỏe sẵn có của người nuôi thú kiểng",
      "Vì nuôi thú kiểng không thể đo lường được"
    ],
    "answer": 2,
    "explanation": "Trong NC cắt ngang, các yếu tố hành vi/môi trường có thể thay đổi theo thời gian (khác với nhóm máu ABO) nên khó khẳng định nhân–quả và dễ bị nhiễu hoặc đảo ngược."
  },
  {
    "id": "b4-37",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Trong 3 bước đầu của \"Ước tính cỡ mẫu cho nghiên cứu cắt ngang\" (Trang 66), ba thông số bắt buộc phải xác định để tính cỡ mẫu ước lượng tỷ lệ là:",
    "options": [
      "Số chết quan sát QS, số chết kỳ vọng KV, và SMR",
      "Tỷ lệ phơi nhiễm ở nhóm chứng p₀, OR, và độ mạnh Power",
      "Hệ số F(α,β), trung bình nhóm 1 và trung bình nhóm 2",
      "Độ lớn trị số ước lượng (p), Độ chính xác mong muốn / sai số cho phép (d), và Mức ý nghĩa α (tra Z)"
    ],
    "answer": 3,
    "explanation": "Trang 66: 3 yếu tố xác định cỡ mẫu NC cắt ngang gồm: Độ lớn kết quả mong đợi (p hoặc s), Sai số cho phép (d) và Mức ý nghĩa (α → Z)."
  },
  {
    "id": "b4-38",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một cuộc điều tra cắt ngang muốn ước tính tỷ lệ kiến thức đúng về phòng chống sốt xuất huyết của người dân (không có nghiên cứu trước nên chọn p = 0,5), với độ tin cậy 90% (α = 0,10 → Z = 1,645) và sai số cho phép d = 0,05. Cỡ mẫu tối thiểu cần chọn là:",
    "options": [
      "n = 664",
      "n = 385",
      "n = 271",
      "n = 139"
    ],
    "answer": 2,
    "explanation": "n = 1,645² × 0,5 × 0,5 / 0,05² = 2,706 × 0,25 / 0,0025 = 270,6 ≈ 271 người."
  },
  {
    "id": "b4-39",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Tính cỡ mẫu cho nghiên cứu cắt ngang ước lượng tỷ lệ mắc bệnh có p = 0,30, mức tin cậy 95% (Z = 1,96), sử dụng sai số TƯƠNG ĐỐI ε = 0,10 (tức sai số tuyệt đối d = 10% của p = 0,03):",
    "options": [
      "n = 323",
      "n = 897",
      "n = 246",
      "n = 1.068"
    ],
    "answer": 1,
    "explanation": "n = Z²·p(1−p) / (p·ε)² = 1,96² × 0,30 × 0,70 / (0,30 × 0,10)² = 3,8416 × 0,21 / 0,0009 = 896,37 ≈ 897 người."
  },
  {
    "id": "b4-40",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một trường đại học chỉ có tổng cộng P = 600 sinh viên y khoa năm cuối. Khi tính theo công thức vô hạn cho thấy cần n = 300 sinh viên (> 10% của 600). Sau khi áp dụng công thức hiệu chỉnh cho quần thể hữu hạn n_hc = (n × P) / (n + P), cỡ mẫu thực tế cần khảo sát là:",
    "options": [
      "150 sinh viên",
      "200 sinh viên",
      "300 sinh viên",
      "450 sinh viên"
    ],
    "answer": 1,
    "explanation": "n_hc = (300 × 600) / (300 + 600) = 180.000 / 900 = 200 sinh viên."
  },
  {
    "id": "b4-41",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Trong một nghiên cứu cắt ngang dùng kỹ thuật chọn mẫu cụm ở cộng đồng, cỡ mẫu ngẫu nhiên đơn tính được là n = 200. Nếu chọn hệ số thiết kế cụm DE = 2,0 và dự trù tỷ lệ không phản hồi là 20% (tỷ lệ tham gia 80%), cỡ mẫu cuối cùng cần tuyển là:",
    "options": [
      "250 người",
      "400 người",
      "320 người",
      "500 người"
    ],
    "answer": 3,
    "explanation": "Nhân hệ số thiết kế cụm: 200 × 2,0 = 400. Dự trù tham gia 80%: 400 / 0,80 = 500 người."
  },
  {
    "id": "b4-42",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu cắt ngang trên 600 người lớn tại địa phương ghi nhận: trong 240 người có BMI ≥ 25 có 48 người mắc tăng huyết áp; trong 360 người có BMI < 25 có 36 người mắc tăng huyết áp. Tính tỷ lệ hiện mắc chung và tỷ số hiện mắc PR:",
    "options": [
      "P chung = 14,0% ; PR = 2,00",
      "P chung = 20,0% ; PR = 2,50",
      "P chung = 15,0% ; PR = 1,33",
      "P chung = 14,0% ; PR = 0,50"
    ],
    "answer": 0,
    "explanation": "P chung = (48+36)/600 = 84/600 = 14,0%. P₁ = 48/240 = 20%; P₀ = 36/360 = 10%. PR = P₁/P₀ = 20%/10% = 2,00."
  },
  {
    "id": "b4-43",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Tại sao Nghiên cứu cắt ngang KHÔNG phù hợp để khảo sát những bệnh cấp tính có thời gian mắc bệnh rất ngắn (như cảm cúm thông thường 3 ngày hoặc nhồi máu cơ tim tử vong nhanh)?",
    "options": [
      "Vì không tính được cỡ mẫu theo tỷ lệ",
      "Vì bệnh cấp tính không có nguyên nhân",
      "Vì tại một thời điểm chụp nhanh, số ca bệnh đang tồn tại (Prevalence) của các bệnh ngắn ngày rất ít và dễ bỏ sót những ca đã khỏi nhanh hoặc tử vong sớm (sai lệch Neyman / sống sót)",
      "Vì bệnh cấp tính chỉ xảy ra vào ban đêm"
    ],
    "answer": 2,
    "explanation": "Theo P ≈ I × d, bệnh có thời gian bệnh d quá ngắn khiến P rất nhỏ tại một thời điểm khảo sát; NC cắt ngang thích hợp nhất cho các bệnh mạn tính phổ biến."
  },
  {
    "id": "b4-44",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Ý nghĩa của việc lập \"Bản đồ điểm\" (Spot map) khi mô tả đặc trưng Nơi chốn ở khu vực có dịch (Trang 51) là gì?",
    "options": [
      "Phát hiện nhanh sự tập trung cụm ca bệnh quanh một nguồn lây chung (như giếng nước, nhà máy, khu chợ) khi có gia tăng đột ngột tần số mắc bệnh",
      "Phân bổ ngẫu nhiên người dân vào 2 nhóm",
      "Tính chuẩn hóa tỷ lệ tử vong theo tuổi giữa các quốc gia",
      "Thay thế việc xét nghiệm chẩn đoán xác định ca bệnh"
    ],
    "answer": 0,
    "explanation": "Trang 51: Ở khu vực dịch, khi có gia tăng đột ngột tần số bệnh thì bản đồ điểm (như bản đồ Bơm A của John Snow) giúp định vị nguồn lây chung."
  },
  {
    "id": "b4-45",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Chu kỳ nhiều năm (ví dụ bệnh Sởi bùng phát lặp lại theo chu kỳ 2–3 năm/lần ở Trang 52) chủ yếu là hệ quả của cơ chế nào?",
    "options": [
      "Do nhiệt độ trái đất thay đổi đúng 3 năm một lần",
      "Do thay đổi tiêu chuẩn chẩn đoán mỗi năm",
      "Do phương pháp chọn mẫu phân tầng",
      "Sự tích lũy dần khối cảm thụ mới (trẻ em mới sinh chưa có miễn dịch) cho đến khi đạt ngưỡng đủ để gây bùng phát dịch, sau đó miễn dịch cộng đồng lại tăng lên khiến dịch tạm lắng"
    ],
    "answer": 3,
    "explanation": "Trang 52: Tính chu kỳ nhiều năm xảy ra do sự thay đổi tỷ lệ miễn dịch của khối cảm thụ đối với mầm bệnh theo thời gian."
  },
  {
    "id": "b4-46",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Khi số liệu quốc gia cho thấy tỷ suất mắc bệnh tiểu đường ở thành thị cao hơn nông thôn (mô tả). Một nghiên cứu cắt ngang thu thập mẫu đại diện từ 20 phường/xã bằng cách chọn ngẫu nhiên cụm hộ gia đình rồi đo đường huyết và hỏi thói quen ăn uống. Thiết kế này gọi là gì và giúp thu thập được số đo nào?",
    "options": [
      "Báo cáo loạt ca bệnh – không thu được số đo nào",
      "Nghiên cứu thuần tập tiến cứu – thu được Tỷ suất mới mắc tích lũy",
      "Nghiên cứu cắt ngang (có phân tích) – thu được Tỷ lệ hiện mắc (P) và Tỷ số hiện mắc (PR) / OR hiện mắc",
      "Nghiên cứu bệnh chứng – thu được NNT"
    ],
    "answer": 2,
    "explanation": "Đo bệnh (đường huyết) và phơi nhiễm (ăn uống, nơi ở) đồng thời trên mẫu đại diện → Nghiên cứu cắt ngang, tính được P và PR (hoặc OR)."
  },
  {
    "id": "b4-47",
    "lesson": 4,
    "source": "exam",
    "type": "formula",
    "question": "Trong công thức tính cỡ mẫu ước lượng tỷ lệ n = Z²_(1−α/2)·p(1−p) / d², nếu bạn muốn GIẢM sai số cho phép d đi một nửa (ví dụ từ 0,04 xuống 0,02, tức tăng gấp đôi độ chính xác) trong khi giữ nguyên Z và p, thì cỡ mẫu n thay đổi như thế nào?",
    "options": [
      "Giảm đi một nửa",
      "Tăng gấp 2 lần",
      "Không đổi",
      "Tăng gấp 4 lần"
    ],
    "answer": 3,
    "explanation": "Vì d nằm ở bình phương dưới mẫu số (d²), khi d giảm 2 lần thì (1/2)² = 1/4 nên cỡ mẫu n phải tăng gấp 4 lần."
  },
  {
    "id": "b4-48",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "So sánh giá trị cỡ mẫu với cùng mức tin cậy 95% (Z = 1,96) và sai số tuyệt đối d = 0,05: trường hợp nào cần cỡ mẫu LỚN NHẤT?",
    "options": [
      "p = 0,10 (n = 139)",
      "p = 0,20 (n = 246)",
      "p = 0,90 (n = 139)",
      "p = 0,50 (n = 385)"
    ],
    "answer": 3,
    "explanation": "Tích p(1-p) đạt giá trị cực đại (0,25) khi p = 0,50, cho n = 1,96² × 0,25 / 0,05² = 384,16 ≈ 385 người (khi không biết p trước, người ta chọn p=0,5 để đảm bảo cỡ mẫu đủ lớn nhất)."
  },
  {
    "id": "b4-49",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Khác biệt cốt lõi giữa Nghiên cứu tương quan (sinh thái) và Nghiên cứu cắt ngang về đơn vị quan sát là gì?",
    "options": [
      "Nghiên cứu tương quan theo dõi dọc 20 năm; Nghiên cứu cắt ngang chỉ dùng số liệu tử vong quốc gia",
      "Nghiên cứu tương quan lấy đơn vị là QUẦN THỂ / NHÓM (quốc gia, tỉnh, trường học) dùng số liệu tổng hợp; Nghiên cứu cắt ngang lấy đơn vị là từng CÁ THỂ được đo đồng thời phơi nhiễm và bệnh",
      "Nghiên cứu tương quan luôn là nghiên cứu can thiệp; Nghiên cứu cắt ngang là hồi cứu",
      "Hai thiết kế này hoàn toàn giống nhau"
    ],
    "answer": 1,
    "explanation": "Đơn vị phân tích của nghiên cứu tương quan là quần thể (aggregate data), còn của nghiên cứu cắt ngang là từng cá nhân (individual-level data)."
  },
  {
    "id": "b4-50",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Một cuộc khảo sát cắt ngang trên 1.000 người lao động cho thấy những người hiện đang bị đau lưng mạn tính có tỷ lệ làm công việc khuân vác nặng thấp hơn nhóm không đau lưng (PR = 0,45). Giải thích hợp lý nhất về mặt dịch tễ học cho hiện tượng nghịch lý này là:",
    "options": [
      "Nhân quả đảo ngược / Hiệu ứng chọn lọc công việc: người bị đau lưng mạn tính đã chủ động xin chuyển sang công việc nhẹ hơn trước thời điểm khảo sát cắt ngang",
      "Do tính sai phương sai của OR",
      "Khuân vác nặng giúp bảo vệ cột sống chống đau lưng",
      "Đau lưng mạn tính là yếu tố bẩm sinh không thay đổi"
    ],
    "answer": 0,
    "explanation": "Đây là bẫy nhân–quả đảo ngược kinh điển của NC cắt ngang: bệnh (đau lưng) làm thay đổi tình trạng phơi nhiễm (chuyển khỏi việc nặng) trước thời điểm chụp nhanh."
  },
  {
    "id": "b4-51",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Trong đặc trưng Con người (Trang 47), các đặc trưng được chia làm hai nhóm là \"Không thể thay đổi\" và \"Có thể thay đổi\". Nhóm nào dưới đây hoàn toàn gồm các đặc trưng KHÔNG THỂ THAY ĐỔI?",
    "options": [
      "Tôn giáo, trình độ học vấn, thói quen ăn uống",
      "Tuổi, giới tính sinh học, màu da / dân tộc di truyền",
      "Địa vị xã hội, hút thuốc lá, nơi cư trú",
      "Nghề nghiệp, thu nhập, tình trạng hôn nhân"
    ],
    "answer": 1,
    "explanation": "Trang 47: Không thể thay đổi: tuổi, giới tính, màu da...; Có thể thay đổi: tôn giáo, tình trạng hôn nhân, kinh tế xã hội, thu nhập, nghề nghiệp..."
  },
  {
    "id": "b4-52",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Theo bảng đặc trưng Con người (Trang 47), mô hình nguyên nhân tử vong/bệnh tật thay đổi rất rõ theo tuổi: Trẻ em chưa tiêm chủng dễ mắc gì; Trẻ vị thành niên dễ gặp vấn đề gì; Người già dễ mắc gì?",
    "options": [
      "Cả 3 nhóm tuổi có nguyên nhân bệnh giống nhau",
      "Trẻ em: lạm dụng thuốc; Vị thành niên: tim mạch; Người già: chấn thương",
      "Trẻ em: sởi, quai bị, ho gà; Vị thành niên: chấn thương, bạo lực, lạm dụng thuốc; Người già: bệnh mạn tính như tim mạch và ung thư",
      "Trẻ em: ung thư; Vị thành niên: ho gà; Người già: sởi"
    ],
    "answer": 2,
    "explanation": "Slide trang 47 nêu rõ 3 nhóm tuổi điển hình này."
  },
  {
    "id": "b4-53",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Ba nhóm yếu tố chính tạo nên sự khác biệt về phân bố sức khỏe, bệnh tật và tử vong giữa NAM và NỮ giới (Trang 48) gồm:",
    "options": [
      "Chỉ do bệnh truyền nhiễm đường tiêu hóa",
      "Chỉ do khác biệt chiều cao và cân nặng",
      "Chỉ do khác biệt trình độ học vấn",
      "Yếu tố sinh học (hormone sinh dục, nội tiết), Yếu tố xã hội (nghề nghiệp, lối sống), và Yếu tố tâm lý (stress, chăm sóc sức khỏe)"
    ],
    "answer": 3,
    "explanation": "Trang 48 liệt kê 3 nhóm nguyên nhân khác biệt theo giới: Sinh học, Xã hội và Tâm lý."
  },
  {
    "id": "b4-54",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Vì sao bệnh Thalassemia (tan máu bẩm sinh) được nêu làm ví dụ cho đặc trưng Dân tộc ở trang 49?",
    "options": [
      "Do ăn nhiều thịt đỏ ở các nước phát triển",
      "Do thiếu vitamin B3 (niacin) trong khẩu phần ăn",
      "Do khác biệt di truyền và tập quán sống gần gũi / kết hôn trong cùng cộng đồng làm tăng hoặc giảm nguy cơ mang gen bệnh của cả cộng đồng",
      "Do lây truyền qua muỗi Aedes"
    ],
    "answer": 2,
    "explanation": "Trang 49: Dân tộc liên quan khác biệt di truyền, môi trường, lối sống; sống gần gũi làm tăng/giảm nguy cơ bệnh di truyền như Thalassemia."
  },
  {
    "id": "b4-55",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Theo bài giảng (Trang 50), sự gia tăng các bệnh tim mạch, tăng huyết áp, tiểu đường, béo phì tại các nước đang phát triển ở phạm vi toàn cầu đang tạo ra điều gì cho hệ thống y tế?",
    "options": [
      "Làm tỷ lệ hiện mắc giảm xuống bằng 0",
      "Thách thức mới (gánh nặng kép bệnh tật) cho hệ thống y tế các nước đang phát triển",
      "Không cần thay đổi chính sách y tế quốc gia",
      "Làm biến mất hoàn toàn các bệnh truyền nhiễm"
    ],
    "answer": 1,
    "explanation": "Trang 50: \"Các bệnh tim mạch, tăng huyết áp, tiểu đường, béo phì ngày một gia tăng ở các nước đang phát triển → thách thức mới cho hệ thống y tế\"."
  },
  {
    "id": "b4-56",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Phân tích biểu đồ dịch tay chân miệng (TCM) từ 1998–2005 tại Malaysia (Trang 53): các đỉnh dịch xuất hiện đều đặn vào các năm 1998, 2000, 2003, 2005 (chu kỳ 2–3 năm). Quy luật thời gian này là:",
    "options": [
      "Sự gia tăng đột ngột do ngộ độc thuốc dùng một lần",
      "Tính chu kỳ nhiều năm của bệnh truyền nhiễm",
      "Hiện tượng sai lệch hồi tưởng",
      "Xu thế giảm dần trong nhiều thập kỷ"
    ],
    "answer": 1,
    "explanation": "Trang 53: Hình minh họa \"Tính chu kỳ\" nhiều năm (tương tự Sởi chu kỳ 2–3 năm)."
  },
  {
    "id": "b4-57",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Khi thấy tỷ lệ mắc mới bệnh ung thư tuyến giáp được báo cáo tăng lên liên tục trong 20 năm qua sau khi bệnh viện trang bị rộng rãi máy siêu âm tuyến giáp độ phân giải cao, nguyên nhân hợp lý nhất nằm trong danh sách trang 53 là:",
    "options": [
      "Thay đổi kỹ thuật chẩn đoán làm số ca được phát hiện và báo cáo tăng lên (chưa hẳn do tăng số mới mắc thật sự)",
      "Do thay đổi định nghĩa mật độ người-năm",
      "Do tính chu kỳ theo mùa đông – hè",
      "Do người dân uống thuốc Thalidomide"
    ],
    "answer": 0,
    "explanation": "Trang 53 (Xu thế của bệnh): Thay đổi kỹ thuật chẩn đoán làm số ca báo cáo tăng lên là một trong những nguyên nhân giải thích xu thế tăng dài hạn."
  },
  {
    "id": "b4-58",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu bảng số liệu tiền đái tháo đường và đái tháo đường ở độ tuổi 30–69 tại Việt Nam năm 2020 (Trang 64): Toàn quốc tiền đái tháo đường 17,8%, đái tháo đường 7,3%; Hà Nội & TP.HCM cao nhất (22,3% và 8,3%); người BMI 25+ và tăng huyết áp có tỷ lệ cao hơn hẳn nhóm bình thường. Nghiên cứu thu được bảng số liệu này có thiết kế gì?",
    "options": [
      "Nghiên cứu cắt ngang (điều tra bệnh phổ biến trong cộng đồng và các yếu tố liên quan)",
      "Thử nghiệm lâm sàng ngẫu nhiên có đối chứng",
      "Báo cáo 1 ca bệnh hiếm",
      "Nghiên cứu bệnh chứng ghép cặp"
    ],
    "answer": 0,
    "explanation": "Trang 64 dùng bảng kết quả điều tra cắt ngang quốc gia về đái tháo đường minh họa ứng dụng của NC cắt ngang trong mô tả bệnh phổ biến."
  },
  {
    "id": "b4-59",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Xem xét 5 tình huống ở trang 63: \"Sử dụng thuốc trong thai kỳ và dị tật bẩm sinh ở con\" khi khảo sát bằng nghiên cứu cắt ngang (hỏi người mẹ có con dị tật hay không dị tật về tiền sử dùng thuốc). Theo tiêu chí Hennekens, tình huống này có giá trị suy diễn nhân quả nếu:",
    "options": [
      "Xác nhận chắc chắn được việc sử dụng thuốc đã xảy ra TRƯỚC thời điểm hình thành dị tật của thai nhi trong giai đoạn phôi thai (thỏa trình tự nhân–quả) và không bị sai lệch hồi tưởng",
      "Chứng minh dị tật bẩm sinh có trước khi người mẹ mang thai",
      "Người mẹ chỉ uống thuốc sau khi sinh con xong",
      "Cỡ mẫu dưới 30 người"
    ],
    "answer": 0,
    "explanation": "Trang 63 (Hennekens): Suy diễn nhân quả được trong NC cắt ngang khi yếu tố nguyên nhân bất biến theo thời gian HOẶC thỏa trình tự nhân–quả rõ ràng."
  },
  {
    "id": "b4-60",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Xem xét tình huống ở trang 63: \"Béo phì làm tăng nguy cơ tai biến mạch máu não (đột quỵ)\" trong một khảo sát cắt ngang. Bẫy diễn giải nào có thể xảy ra nếu đo cân nặng ngay tại thời điểm khảo sát sau khi bệnh nhân đã bị đột quỵ nằm liệt giường nhiều năm?",
    "options": [
      "Chỉ số BMI là yếu tố không bao giờ thay đổi suốt đời",
      "Đo BMI hiện tại sau khi bệnh đã xảy ra không phản ánh đúng tình trạng béo phì TRƯỚC khi bị đột quỵ (người liệt giường có thể tăng cân do ít vận động hoặc sụt cân suy kiệt → khó xác định quan hệ thời gian)",
      "Bệnh nhân đột quỵ luôn có PR = 1",
      "Đột quỵ và béo phì chắc chắn xảy ra cùng một giây"
    ],
    "answer": 1,
    "explanation": "Vì NC cắt ngang đo phơi nhiễm (cân nặng) và bệnh (đột quỵ) tại cùng thời điểm hiện tại, cân nặng có thể đã biến đổi sau khi mắc bệnh."
  },
  {
    "id": "b4-61",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Năm nhóm ứng dụng thực tiễn chính của Nghiên cứu cắt ngang được liệt kê ở trang 64 bao gồm:",
    "options": [
      "Đo trực tiếp tỷ suất mới mắc theo năm-người",
      "Nghiên cứu bệnh cực hiếm 1/1.000.000 dân",
      "Điều tra bệnh phổ biến trong cộng đồng; Điều tra chỉ số KAP; Điều tra mức độ sử dụng dịch vụ y tế; Điều tra đặc điểm nhân khẩu học; Truy tìm YTNC – đặt giả thuyết nhân quả",
      "Đánh giá hiệu lực vắc-xin mới bằng phân bổ ngẫu nhiên"
    ],
    "answer": 2,
    "explanation": "Trang 64 liệt kê đầy đủ 5 ứng dụng này của NC cắt ngang."
  },
  {
    "id": "b4-62",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Tại sao Nghiên cứu cắt ngang lại ĐẶC BIỆT phù hợp cho việc điều tra các bệnh mạn tính phổ biến (như tăng huyết áp, tiểu đường, thoái hóa khớp) hơn là các bệnh truyền nhiễm cấp tính ngắn ngày?",
    "options": [
      "Vì bệnh mạn tính không có yếu tố nguy cơ",
      "Vì bệnh mạn tính có thời kỳ ủ bệnh 1 ngày",
      "Vì bệnh mạn tính có thời gian kéo dài d lớn nên tỷ lệ hiện mắc P cao, dễ phát hiện đủ ca bệnh tại thời điểm khảo sát cắt ngang",
      "Vì bệnh mạn tính không cần xét nghiệm"
    ],
    "answer": 2,
    "explanation": "Trang 60: \"Thích hợp cho các bệnh mạn tính\" vì số hiện mắc tích lũy lớn và ổn định trong cộng đồng."
  },
  {
    "id": "b4-63",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Khi nói \"Nghiên cứu cắt ngang cho hình ảnh chụp nhanh (snapshot)\" (Trang 58), điều này hàm ý gì?",
    "options": [
      "Phản ánh tức thời bức tranh bệnh trạng và phơi nhiễm của quần thể tại một thời điểm xác định (Prevalence), nhưng không ghi lại được diễn biến động trước và sau thời điểm đó",
      "Theo dõi đối tượng trong thời gian 10 năm",
      "Chỉ chụp ảnh X-quang cho đối tượng nghiên cứu",
      "Mất dấu theo dõi > 50%"
    ],
    "answer": 0,
    "explanation": "Ảnh chụp nhanh mô tả trạng thái hiện tại của bệnh và phơi nhiễm cùng lúc nhưng thiếu chiều thời gian dọc."
  },
  {
    "id": "b4-64",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu ví dụ về Trầm cảm sau sinh (PPD) ở phụ nữ Việt Nam (Trang 65–66), tác giả sử dụng thuật toán hồi quy nào để đánh giá đồng thời nhiều yếu tố dự báo nhị phân (EPDS ≥ 12 vs < 12) sau khi thu thập số liệu cắt ngang?",
    "options": [
      "Hồi quy logistic nhị phân (Binary logistic regression)",
      "Phân tích sống còn Kaplan-Meier",
      "Hồi quy tuyến tính đơn giản",
      "Chuẩn hóa gián tiếp SMR"
    ],
    "answer": 0,
    "explanation": "Trang 65: \"Descriptive statistic and then binary logistic regression were also performed\" (vì kết cục EPDS ≥ 12 là biến nhị phân có/không)."
  },
  {
    "id": "b4-65",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Trong thiết kế cắt ngang để ước lượng tỷ lệ sâu răng ở học sinh toàn tỉnh gồm 200 trường tiểu học, do không có danh sách tập trung tất cả học sinh toàn tỉnh và chi phí di chuyển đến từng em ở 200 trường quá cao, kỹ thuật chọn mẫu đại diện nào phù hợp nhất và cần hiệu chỉnh cỡ mẫu ra sao?",
    "options": [
      "Dùng công thức cỡ mẫu can thiệp",
      "Chọn mẫu cụm (theo lớp/trường) và phải nhân cỡ mẫu ngẫu nhiên đơn với hệ số thiết kế DE (thường 1,5–2)",
      "Chọn mẫu thuận tiện toàn bộ học sinh ngồi bàn đầu rồi chia đôi cỡ mẫu",
      "Chỉ lấy 1 lớp học ở trung tâm tỉnh và không nhân DE"
    ],
    "answer": 1,
    "explanation": "Trang 61 & 67: Khi dân số lớn phân tán theo trường/thôn xóm dùng chọn mẫu cụm và hiệu chỉnh bằng cách nhân hệ số thiết kế DE = 1,5–2."
  },
  {
    "id": "b4-66",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Trong bảng so sánh trang 68 về giá trị sai số tuyệt đối d cho sự kiện hiếm (p = 0,05): nếu chọn d = 0,05 thì chỉ cần n = 18 (hoặc với d = 0,10 càng vô lý), nhưng nếu chọn d = 0,01 (= 1/5 p) thì cần n = 1.825. Vì sao không nên chọn d = 0,05 khi ước lượng tỷ lệ bệnh hiếm p = 0,05?",
    "options": [
      "Vì khoảng tin cậy 95% sẽ thành 5% ± 5% = [0% – 10%] quá rộng, vô nghĩa về độ chính xác và cỡ mẫu 18 người gần như không bắt được ca bệnh nào",
      "Vì Z thay đổi thành âm",
      "Vì d = 0,05 làm cỡ mẫu quá lớn gây tốn kém",
      "Vì công thức chỉ cho phép d > p"
    ],
    "answer": 0,
    "explanation": "Trang 68: Khi sự kiện hiếm, sai số tuyệt đối phải nhỏ hơn 1/4 p hoặc 1/5 p để ước lượng có giá trị thực tế."
  },
  {
    "id": "b4-67",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Hạn chế chung của cả 3 thiết kế Dịch tễ học mô tả (Nghiên cứu tương quan, Báo cáo ca/loạt ca, và Nghiên cứu cắt ngang) so với Nghiên cứu thuần tập và RCT là gì?",
    "options": [
      "Không thể thực hiện trên người",
      "Không tính được bất kỳ số đo thống kê nào",
      "Chủ yếu dùng để mô tả và hình thành giả thuyết ban đầu; chưa đủ sức chứng minh chắc chắn mối quan hệ nhân–quả theo trình tự thời gian",
      "Tốn kém gấp 10 lần thử nghiệm lâm sàng pha 3"
    ],
    "answer": 2,
    "explanation": "Ba thiết kế mô tả mạnh về phác họa gánh nặng và hình thành giả thuyết nhân–quả, còn việc khẳng định nhân–quả cần DTH phân tích (thuần tập, bệnh chứng) và can thiệp (RCT)."
  },
  {
    "id": "b4-68",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Tại trang 54, mối tương quan r = 0,791 (p < 0,0001) giữa lượng sôcôla tiêu thụ bình quân đầu người và số người đoạt giải Nobel trên 10 triệu dân (Thụy Sĩ đứng đầu bảng) là ví dụ kinh điển nhắc nhở điều gì khi đọc nghiên cứu tương quan?",
    "options": [
      "Thụy Sĩ có cỡ mẫu quá nhỏ",
      "Ăn sôcôla chắc chắn làm tăng chỉ số IQ đoạt giải Nobel",
      "Tương quan thống kê rất mạnh ở mức quốc gia (p < 0,0001) KHÔNG có nghĩa là ăn sôcôla giúp cá nhân đoạt giải Nobel — có thể do nhiễu bởi thu nhập, nền giáo dục, đầu tư nghiên cứu khoa học (ngụy biện sinh thái)",
      "Không có mối tương quan nào trên đồ thị"
    ],
    "answer": 2,
    "explanation": "Trang 54–55: Nghiên cứu tương quan dễ tạo ấn tượng nhân quả giả tạo do dữ liệu mức quần thể và không kiểm soát được yếu tố nhiễu."
  },
  {
    "id": "b4-69",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu cắt ngang, câu hỏi nghiên cứu nào sau đây thuộc mục đích \"Mô tả bệnh trạng\" và câu nào thuộc mục đích \"Xác định nguyên nhân\" (Trang 60)?",
    "options": [
      "Mô tả: \"Tỷ lệ tiểu đường ở người > 40 tuổi ở TP. BMT năm 2024 là bao nhiêu?\"; Nguyên nhân: \"Ô nhiễm tiếng ồn có liên quan đến giảm thính lực ở công nhân nhà máy cơ khí X không?\"",
      "Cả hai đều chỉ là thử nghiệm lâm sàng",
      "Đảo ngược hai câu cho nhau",
      "Cả hai đều là báo cáo 1 ca"
    ],
    "answer": 0,
    "explanation": "Trang 60 trích đúng 2 ví dụ câu hỏi nghiên cứu này của NC cắt ngang."
  },
  {
    "id": "b4-70",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Trong bước 3 \"Thu thập số liệu\" của nghiên cứu cắt ngang (Trang 61), điều kiện bắt buộc đối với tiêu chí xếp loại phơi nhiễm và tiêu chí định bệnh là gì?",
    "options": [
      "Thu thập xong số liệu mới tự đặt lại tiêu chuẩn chẩn đoán cho đẹp số",
      "Chỉ cần tiêu chí định bệnh, không cần tiêu chí phơi nhiễm",
      "Cả tiêu chí xếp loại phơi nhiễm và tiêu chí định bệnh đều phải được thiết lập chuẩn hóa TRƯỚC khi thu thập số liệu",
      "Thay đổi tiêu chí chẩn đoán tùy từng điều tra viên"
    ],
    "answer": 2,
    "explanation": "Trang 61: \"Tiêu chí xếp loại cần thiết lập trước\" và \"Tiêu chí định bệnh cần thiết lập trước\" để tránh sai lệch thông tin/chẩn đoán."
  },
  {
    "id": "b4-71",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Biến động theo \"Xu hướng thế kỷ\" (Secular trend) trong mô tả yếu tố Thời gian phản ánh điều gì?",
    "options": [
      "Sự dao động đều đặn của dịch bệnh theo tháng trong 1 năm",
      "Sự bùng phát hàng loạt ca bệnh chỉ trong vòng 24 giờ sau tiệc cưới",
      "Sự thay đổi chậm của tần số bệnh kéo dài qua nhiều năm hoặc nhiều thập kỷ (ví dụ: ung thư phổi tăng sau phổ biến thuốc lá, bệnh truyền nhiễm giảm dần nhờ tiêm chủng)",
      "Biến đổi nhịp sinh học sáng – chiều của huyết áp ở một bệnh nhân"
    ],
    "answer": 2,
    "explanation": "Secular trend mô tả xu thế biến đổi dài hạn qua nhiều thập kỷ phản ánh sự thay đổi lối sống, dân số, tiêm chủng, môi trường hoặc kỹ thuật chẩn đoán."
  },
  {
    "id": "b4-72",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Khi phân tích tỷ lệ ung thư dạ dày giảm ở thế hệ người Nhật di cư sang Hawaii và California so với người Nhật sống tại quê hương, dịch tễ học mô tả yếu tố Nơi chốn (nghiên cứu di cư) giúp phân biệt vai trò của yếu tố nào?",
    "options": [
      "Loại bỏ hoàn toàn nhu cầu nghiên cứu thuần tập trong tương lai",
      "Chứng minh người di cư không bao giờ mắc bất kỳ bệnh ung thư nào",
      "Phân biệt vai trò yếu tố môi trường/lối sống nơi ở mới với yếu tố di truyền chủng tộc cố định",
      "Chứng minh ung thư dạ dày lây truyền trực tiếp qua đường hô hấp trên máy bay"
    ],
    "answer": 2,
    "explanation": "Nghiên cứu di cư (migrant studies): cùng nền tảng di truyền nhưng chuyển môi trường – chế độ ăn thay đổi mạnh tần số bệnh → gợi ý vai trò ưu thế của môi trường/lối sống."
  },
  {
    "id": "b4-73",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "\"Sai lầm sinh thái\" (Ecological fallacy) trong nghiên cứu tương quan có nghĩa là gì?",
    "options": [
      "Áp đặt mối tương quan quan sát ở cấp độ nhóm/quốc gia thành quan hệ áp dụng trực tiếp cho từng cá thể (trong khi các cá thể mắc bệnh có thể không phải người phơi nhiễm)",
      "Tính sai căn bậc hai trong công thức cỡ mẫu mô tả",
      "Sử dụng mẫu ngẫu nhiên phân tầng thay cho mẫu cụm",
      "Đo lường tỷ lệ mới mắc bằng nghiên cứu bệnh chứng"
    ],
    "answer": 0,
    "explanation": "Dữ liệu cấp độ nhóm (ví dụ: lượng đường tiêu thụ bình quân đầu người của 30 nước và tỷ lệ đái tháo đường) không cho biết chính người ăn nhiều đường có mắc bệnh hay không."
  },
  {
    "id": "b4-74",
    "lesson": 4,
    "source": "slide",
    "type": "case",
    "question": "Năm 1981, CDC Mỹ công bố báo cáo về 5 thanh niên đồng tính nam khỏe mạnh tại Los Angeles đột ngột mắc viêm phổi do Pneumocystis carinii (PCP) hiếm gặp. Báo cáo này thuộc thiết kế nào và giá trị dịch tễ học chính của nó là gì?",
    "options": [
      "Loạt ca bệnh (Case series); phát hiện sớm hiện tượng lâm sàng bất thường (khởi nguồn phát hiện AIDS) và hình thành giả thuyết nghiên cứu",
      "Nghiên cứu tương quan sinh thái toàn cầu",
      "Thử nghiệm lâm sàng ngẫu nhiên đối chứng; chứng minh phác đồ thuốc kháng HIV",
      "Nghiên cứu thuần tập 20 năm; tính toán tỷ suất mật độ mới mắc HIV"
    ],
    "answer": 0,
    "explanation": "Báo cáo loạt 5 ca bệnh ở Los Angeles (MMWR 1981) là ví dụ kinh điển nhất về Case series giúp nhận diện bệnh mới nổi và đặt giả thuyết."
  },
  {
    "id": "b4-75",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Vì sao thiết kế Nghiên cứu tương quan (Ecological) và Loạt ca bệnh (Case series) KHÔNG dùng để kiểm định giả thuyết nhân–quả chính thức?",
    "options": [
      "Vì cả hai thiết kế đều quá đắt đỏ và cần trên 50 năm theo dõi",
      "Vì không được phép công bố trên bất kỳ tạp chí y khoa nào",
      "Loạt ca bệnh thiếu nhóm chứng so sánh; nghiên cứu tương quan thiếu dữ liệu cá thể và dễ mắc sai lầm sinh thái, nhiễu cấp nhóm",
      "Vì các thiết kế này bắt buộc dùng phân tích hồi quy đa biến phức tạp"
    ],
    "answer": 2,
    "explanation": "Mục tiêu chính của nghiên cứu mô tả là phát hiện bất thường và đề xuất giả thuyết; muốn kiểm định giả thuyết phải có nhóm đối chứng cấp cá thể (phân tích/can thiệp)."
  },
  {
    "id": "b4-76",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Trong nghiên cứu cắt ngang (Cross-sectional) khảo sát mối liên quan giữa việc sở hữu máy lọc không khí và tỷ lệ hen phế quản ở trẻ em tại một thời điểm, nhà nghiên cứu thấy nhóm có máy lọc không khí có tỷ lệ hen CAO hơn (PR = 1,9). Giải thích hợp lý nhất về mặt thiết kế là gì?",
    "options": [
      "Do trẻ bị hen có tỷ lệ tử vong cao hơn ngay lập tức",
      "Máy lọc không khí là nguyên nhân trực tiếp gây ra cơn hen phế quản",
      "Tính nhân–quả ngược do cùng lúc khảo sát: gia đình có trẻ bị hen chủ động mua máy lọc không khí về dùng",
      "Thiết kế cắt ngang đã chứng minh 100% trình tự thời gian nhân–quả"
    ],
    "answer": 2,
    "explanation": "Nhược điểm kinh điển của cắt ngang là đo phơi nhiễm và bệnh tại cùng 1 lát cắt thời gian nên không phân định được cái nào có trước (reverse causality)."
  },
  {
    "id": "b4-77",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Thiên lệch Neyman (Prevalence–Incidence bias) trong nghiên cứu cắt ngang xảy ra khi nào?",
    "options": [
      "Khi bệnh có tỷ lệ tử vong sớm hoặc khỏi rất nhanh, mẫu cắt ngang chủ yếu thu thập được những người \"sống sót lâu với bệnh\" có đặc điểm phơi nhiễm khác ca mới mắc",
      "Khi dùng phương pháp chuẩn hóa tuổi gián tiếp thay cho trực tiếp",
      "Khi bệnh nhân từ chối ký phiếu đồng ý tham gia nghiên cứu thuần tập",
      "Khi điều tra viên chọn nhầm cỡ mẫu quá lớn so với quần thể"
    ],
    "answer": 0,
    "explanation": "Cắt ngang thu nhận các ca ĐANG tồn tại (hiện mắc) nên bỏ sót ca chết nhanh hoặc khỏi nhanh — những ca sống lâu có thể không đại diện cho căn nguyên khởi phát bệnh."
  },
  {
    "id": "b4-78",
    "lesson": 4,
    "source": "slide",
    "type": "method",
    "question": "Cho một nghiên cứu cắt ngang tìm hiểu tỷ lệ bệnh và yếu tố nguy cơ, biến phơi nhiễm nào sau đây ÍT bị sai lệch trình tự thời gian nhất trong thiết kế cắt ngang?",
    "options": [
      "Loại thuốc giảm đau bệnh nhân đang uống ở thời điểm hiện tại",
      "Thói quen ăn kiêng muối của bệnh nhân đã biết tăng huyết áp",
      "Các yếu tố cố định bẩm sinh như nhóm máu ABO, giới tính, kiểu gen HLA",
      "Số giờ tập thể dục trong 7 ngày gần đây của bệnh nhân đau khớp"
    ],
    "answer": 2,
    "explanation": "Đặc điểm bất biến suốt đời (nhóm máu, giới, kiểu gen) chắc chắn có trước khi bệnh khởi phát nên không lo nhân–quả ngược trong cắt ngang."
  },
  {
    "id": "b4-79",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Sở Y tế cần ước tính ngay trong 2 tuần tỷ lệ người cao tuổi trong thành phố chưa tiêm mũi nhắc lại vắc-xin cúm và lý do chưa tiêm để lập điểm tiêm lưu động. Thiết kế nghiên cứu nào phù hợp nhất?",
    "options": [
      "Báo cáo ca bệnh đơn lẻ tại một trạm y tế",
      "Nghiên cứu cắt ngang (Cross-sectional survey) với mẫu đại diện",
      "Nghiên cứu bệnh–chứng chọn từ bệnh viện tuyến trung ương",
      "Nghiên cứu thuần tập tương lai theo dõi 5 năm"
    ],
    "answer": 1,
    "explanation": "Điều tra nhanh thực trạng tỷ lệ hiện mắc/bao phủ tại một thời điểm để lập kế hoạch hành động là sở trường tuyệt đối của thiết kế cắt ngang."
  },
  {
    "id": "b4-80",
    "lesson": 4,
    "source": "slide",
    "type": "formula",
    "question": "Trong công thức tính cỡ mẫu ước lượng một tỷ lệ với sai số tuyệt đối d: n = Z²_(1−α/2) × p(1−p) / d². Nếu chưa biết tỷ lệ ước tính p từ y văn hoặc điều tra thử thì nên chọn p bằng bao nhiêu và vì sao?",
    "options": [
      "Chọn p = 0,5 vì tích p(1−p) đạt cực đại (= 0,25), cho cỡ mẫu an toàn tối đa",
      "Chọn p = 0 để loại bỏ sai số chuẩn trong công thức",
      "Chọn p = 0,1 để tiết kiệm tối đa kinh phí khảo sát",
      "Chọn p = 0,99 vì càng gần 1 thì mẫu càng lớn nhất"
    ],
    "answer": 0,
    "explanation": "Hàm f(p) = p(1−p) đạt cực đại tại p = 0,5 (= 0,25), bảo đảm dù p thực tế là bao nhiêu thì cỡ mẫu tính ra vẫn đủ độ chính xác yêu cầu."
  },
  {
    "id": "b4-81",
    "lesson": 4,
    "source": "exam",
    "type": "formula",
    "question": "Khi muốn giảm một nửa sai số biên tuyệt đối (d giảm 2 lần, từ ±6% xuống còn ±3%) trong điều tra cắt ngang ước lượng tỷ lệ, cỡ mẫu lý thuyết cần tăng lên như thế nào (giữ nguyên α và p)?",
    "options": [
      "Tăng gấp 2 lần",
      "Tăng gấp 4 lần (vì d nằm ở mẫu số dưới dạng bình phương d²)",
      "Giảm đi một nửa",
      "Tăng gấp √2 lần (khoảng 1,41 lần)"
    ],
    "answer": 1,
    "explanation": "Vì n tỷ lệ nghịch với d², nên d giảm 2 lần ⇒ d² giảm 4 lần ⇒ cỡ mẫu n tăng gấp 4 lần."
  },
  {
    "id": "b4-82",
    "lesson": 4,
    "source": "slide",
    "type": "formula",
    "question": "Khi ước lượng một tỷ lệ bệnh hiếm trong cộng đồng (ví dụ p ước đoán ≈ 2% = 0,02), vì sao công thức dùng sai số TƯƠNG ĐỐI ε: n = Z² × (1−p) / (p × ε²) thường thích hợp hơn sai số tuyệt đối d lớn (như d = 0,05)?",
    "options": [
      "Vì sai số tương đối không cần giá trị Z_(1−α/2)",
      "Vì p trong công thức sai số tương đối bắt buộc phải lớn hơn 0,5",
      "Vì công thức sai số tương đối luôn cho cỡ mẫu nhỏ hơn 30 người nên không cần xử lý số liệu",
      "Vì nếu p = 0,02 mà chọn d = 0,05 (> p) thì khoảng tin cậy sẽ chạm cận âm [0% – 7%] vô nghĩa; sai số tương đối ε (như 10% hoặc 20% của p) giữ độ chính xác tỷ lệ thuận với độ lớn của p"
    ],
    "answer": 3,
    "explanation": "Slide bài 4 nhấn mạnh nguyên tắc: nếu dùng sai số tuyệt đối d phải nhỏ hơn 1/4 p (hoặc 1/5 p); với bệnh hiếm p nhỏ, dùng sai số tương đối ε đảm bảo d = ε·p tương xứng với p."
  },
  {
    "id": "b4-83",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Khi thực hiện kỹ thuật chọn mẫu cụm nhiều giai đoạn (Cluster sampling) trong điều tra cắt ngang cộng đồng, ta phải nhân cỡ mẫu ngẫu nhiên đơn với hệ số nào?",
    "options": [
      "Tỷ số OR mong đợi của bệnh",
      "Sai số loại II (β) nhân với 100",
      "Hệ số thiết kế (Design Effect – DE, thường chọn DE = 1,5 hoặc 2)",
      "Hệ số tương quan chuẩn hóa gián tiếp SMR"
    ],
    "answer": 2,
    "explanation": "Cá thể trong cùng cụm (thôn/lớp/xã) thường tương đồng nhau hơn mẫu ngẫu nhiên đơn nên làm tăng phương sai ước lượng; phải nhân n với DE (≥ 1, thường = 2) để bù mất hiệu quả thống kê."
  },
  {
    "id": "b4-84",
    "lesson": 4,
    "source": "exam",
    "type": "formula",
    "question": "Nếu tính được cỡ mẫu nghiên cứu là n = 400 và dự kiến tỷ lệ không tham gia / mất phiếu trả lời ở thực địa là 20%, cần mời tối thiểu bao nhiêu đối tượng vào mẫu thực tế?",
    "options": [
      "500 người (tính theo công thức n_thực = n / (1 − 0,20) = 400 / 0,8 = 500)",
      "480 người (vì 400 + 20% của 400 = 480)",
      "420 người (chỉ cộng thêm 20 người)",
      "320 người (vì giảm bớt 20%)"
    ],
    "answer": 0,
    "explanation": "Phải chia cho tỷ lệ phản hồi dự kiến (1 − 0,20 = 0,80): 400 / 0,80 = 500, để sau khi mất 20% của 500 (tức mất 100 người) vẫn còn đúng 400 người phân tích!"
  },
  {
    "id": "b4-85",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Khi xem biểu đồ số ca mắc sốt xuất huyết theo tuần của một tỉnh trong 5 năm liên tiếp (2021–2025), nhận thấy đỉnh dịch lặp lại vào tháng 9–11 hàng năm. Đặc điểm thời gian này gọi là gì?",
    "options": [
      "Xu hướng thế kỷ (Secular trend)",
      "Biến động theo mùa / chu kỳ (Seasonal / Cyclical variation)",
      "Hiện tượng suy diễn sinh thái",
      "Dịch nguồn điểm chung (Point-source outbreak)"
    ],
    "answer": 1,
    "explanation": "Tần số bệnh tăng giảm đều đặn theo các tháng/mùa cố định trong năm (liên quan mùa mưa và mật độ muỗi) là biến động theo mùa."
  },
  {
    "id": "b4-86",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Một nghiên cứu cắt ngang ở 3 bệnh viện tính tỷ lệ đái tháo đường ở bệnh nhân gút, nhưng lại kết luận \"Tỷ lệ đái tháo đường trong toàn dân số tỉnh là 28%\". Lỗi phương pháp nghiêm trọng nhất là gì?",
    "options": [
      "Không thực hiện phân nhóm theo ngày trong tuần",
      "Mẫu nghiên cứu không đại diện cho quần thể chung (lệch do lấy mẫu từ bệnh nhân bệnh viện chuyên khoa)",
      "Không sử dụng ngẫu nhiên hóa mù đôi",
      "Dùng Z = 1,96 thay vì Z = 2,58"
    ],
    "answer": 1,
    "explanation": "Bệnh nhân tại bệnh viện (đặc biệt đang mắc bệnh nền khác như gút) hoàn toàn không đại diện cho dân số chung; giá trị ngoại suy (external validity) bị sai lệch nặng."
  },
  {
    "id": "b4-87",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Trong nghiên cứu cắt ngang chọn mẫu ngẫu nhiên hệ thống từ danh sách 2.400 hộ gia đình để lấy 120 hộ, bước nhảy k (sampling interval) cần chọn là bao nhiêu?",
    "options": [
      "k = 120",
      "k = 200",
      "k = 20 (chọn ngẫu nhiên hộ đầu từ 1 đến 20, rồi cộng dần 20)",
      "k = 12"
    ],
    "answer": 2,
    "explanation": "Bước nhảy k = N / n = 2.400 / 120 = 20."
  },
  {
    "id": "b4-88",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Phương pháp chọn mẫu nào sau đây thuộc nhóm chọn mẫu XÁC SUẤT (Probability sampling) bảo đảm suy luận thống kê cho quần thể?",
    "options": [
      "Chọn 100 người đầu tiên đi ngang qua cổng bệnh viện",
      "Ngẫu nhiên đơn, ngẫu nhiên hệ thống, ngẫu nhiên phân tầng và chọn mẫu cụm",
      "Chọn mẫu thuận tiện, chọn mẫu quả cầu tuyết (snowball) và chọn mẫu hạn ngạch (quota)",
      "Chọn mẫu theo chỉ định của bác sĩ trưởng khoa"
    ],
    "answer": 1,
    "explanation": "Mẫu xác suất gồm ngẫu nhiên đơn, hệ thống, phân tầng, cụm/nhiều giai đoạn (mỗi đơn vị đều có xác suất được chọn biết trước khác 0)."
  },
  {
    "id": "b4-89",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Một bài báo ghi nhận trên bản đồ: phần lớn trẻ em bị ngộ độc chì tập trung trong bán kính 1 km quanh một xưởng tái chế ắc quy cũ và theo chiều gió chính. Phương pháp mô tả đặc trưng \"Nơi chốn\" nào đã được sử dụng trực tiếp?",
    "options": [
      "Biểu đồ tròn phân bố nhóm tuổi",
      "Thử nghiệm mù đôi hai nhánh song song",
      "Bản đồ chấm điểm (Spot map / GIS) theo phân bố không gian thực tế",
      "Chuẩn hóa tỷ suất tử vong gián tiếp"
    ],
    "answer": 2,
    "explanation": "Bản đồ chấm điểm gắn vị trí ca bệnh với đặc điểm địa lý/nguồn ô nhiễm môi trường (tương tự bản đồ phố Broad của John Snow)."
  },
  {
    "id": "b4-90",
    "lesson": 4,
    "source": "slide",
    "type": "recall",
    "question": "Trong nghiên cứu mô tả đặc điểm \"Con người\" (Person), biến số nào sau đây thường gắn liền mạnh mẽ nhất với hầu hết mọi tỷ lệ bệnh tật và tử vong nên luôn được trình bày/hiệu chỉnh đầu tiên?",
    "options": [
      "Nhóm máu Rh dương/âm",
      "Tên đệm và tháng sinh dương lịch",
      "Tuổi (Age) và Giới tính (Sex)",
      "Màu mắt và chiều cao bàn tay"
    ],
    "answer": 2,
    "explanation": "Tuổi là yếu tố quyết định/nhiễu mạnh nhất của hầu hết bệnh tật và tử vong, đi kèm với giới tính."
  },
  {
    "id": "b4-91",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Ước lượng tỷ lệ tiêm chủng đầy đủ ở trẻ em với độ tin cậy 95% (Z = 1,96), tỷ lệ dự kiến từ y văn p = 0,80 và sai số tuyệt đối d = 0,04. Tính cỡ mẫu tối thiểu (làm tròn lên số nguyên gần nhất)?",
    "options": [
      "385 người",
      "615 người",
      "96 người",
      "246 người"
    ],
    "answer": 0,
    "explanation": "n = 1,96² × 0,8 × 0,2 / 0,04² = 3,8416 × 0,16 / 0,0016 = 384,16 → làm tròn lên = 385 người."
  },
  {
    "id": "b4-92",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Chưa biết tỷ lệ ước tính trước nên đặt p = 0,5; chọn mức tin cậy 95% (Z = 1,96) và sai số tuyệt đối d = 0,05. Cỡ mẫu ngẫu nhiên đơn tối thiểu là bao nhiêu?",
    "options": [
      "196 người",
      "385 người",
      "600 người",
      "246 người"
    ],
    "answer": 1,
    "explanation": "n = 1,96² × 0,25 / 0,0025 = 0,9604 / 0,0025 = 384,16 → 385 người (mốc rất kinh điển!)."
  },
  {
    "id": "b4-93",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Vẫn chưa biết tỷ lệ ước tính (p = 0,5) với mức tin cậy 95% (Z = 1,96), nhưng muốn sai số tuyệt đối chặt hơn còn d = 0,025 (giảm một nửa so với 0,05). Tính cỡ mẫu tối thiểu?",
    "options": [
      "385 người",
      "769 người",
      "1.068 người",
      "1.537 người"
    ],
    "answer": 3,
    "explanation": "n = 3,8416 × 0,25 / 0,000625 = 1.536,64 → 1.537 người (gấp 4 lần 384,16!)."
  },
  {
    "id": "b4-94",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Ước lượng tỷ lệ mang gen bệnh hiếm với p dự kiến = 0,04 (4%), mức tin cậy 95% (Z = 1,96) và sai số TƯƠNG ĐỐI ε = 0,20 (tức 20% của p). Tính cỡ mẫu tối thiểu?",
    "options": [
      "2.401 người",
      "2.305 người",
      "577 người",
      "1.500 người"
    ],
    "answer": 1,
    "explanation": "n = Z² × (1 − p) / (p × ε²) = 3,8416 × 0,96 / (0,04 × 0,04) = 3,6879 / 0,0016 = 2.304,96 → 2.305 người."
  },
  {
    "id": "b4-95",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Cũng bài ước lượng p = 0,04 nhưng muốn nâng độ chính xác với mức tin cậy 99% (Z = 2,576, lấy Z² ≈ 6,635), sai số tương đối ε = 0,25. Tính cỡ mẫu tối thiểu (dùng Z = 2,58)?",
    "options": [
      "3.842 người",
      "1.476 người",
      "2.557 người",
      "999 người"
    ],
    "answer": 2,
    "explanation": "n = 2,58² × 0,96 / (0,04 × 0,0625) = 6,6564 × 0,96 / 0,0025 = 2.556,06 → 2.557 người."
  },
  {
    "id": "b4-96",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Ước lượng trung bình huyết áp tâm thu ở người trưởng thành với độ lệch chuẩn ước tính s = 15 mmHg, độ tin cậy 95% (Z = 1,96) và sai số cho phép d = 3 mmHg. Cỡ mẫu tối thiểu là bao nhiêu?",
    "options": [
      "49 người",
      "196 người",
      "385 người",
      "97 người"
    ],
    "answer": 3,
    "explanation": "n = Z² × s² / d² = 3,8416 × 225 / 9 = 3,8416 × 25 = 96,04 → 97 người."
  },
  {
    "id": "b4-97",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Nghiên cứu khác đo cholesterol máu trung bình (s = 1,2 mmol/L), muốn sai số không quá d = 0,15 mmol/L với tin cậy 95% (Z = 1,96). Tính cỡ mẫu?",
    "options": [
      "62 người",
      "385 người",
      "123 người",
      "246 người"
    ],
    "answer": 3,
    "explanation": "n = 3,8416 × 1,44 / 0,0225 = 3,8416 × 64 = 245,86 → 246 người."
  },
  {
    "id": "b4-98",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Tính được cỡ mẫu ngẫu nhiên đơn n₀ = 385 người. Khi chuyển sang chọn mẫu cụm nhiều giai đoạn với hệ số thiết kế DE = 1,8 và cộng thêm tỷ lệ dự phòng bỏ cuộc 10% (chia cho 0,9), cỡ mẫu cuối cùng cần mời là bao nhiêu?",
    "options": [
      "847 người",
      "770 người",
      "693 người",
      "428 người"
    ],
    "answer": 1,
    "explanation": "Nhân DE: 385 × 1,8 = 693. Cộng dự phòng mất mẫu 10%: 693 / 0,90 = 770 người."
  },
  {
    "id": "b4-99",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Công thức hiệu chỉnh quần thể hữu hạn n = n₀ / (1 + n₀ / N): nếu cỡ mẫu vô hạn n₀ = 400 nhưng tổng quần thể bác sĩ toàn tỉnh chỉ có N = 600 người, cỡ mẫu hiệu chỉnh cần khảo sát là bao nhiêu?",
    "options": [
      "241 người",
      "400 người",
      "320 người",
      "150 người"
    ],
    "answer": 0,
    "explanation": "n = 400 / (1 + 400/600) = 400 / 1,6667 = 240 người."
  },
  {
    "id": "b4-100",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Độ tin cậy yêu cầu tăng từ 95% (Z = 1,96) lên 99% (Z = 2,58) với các thông số p = 0,20 và d = 0,04 giữ nguyên. Cỡ mẫu là bao nhiêu?",
    "options": [
      "500 người",
      "999 người",
      "385 người",
      "666 người"
    ],
    "answer": 3,
    "explanation": "n = 2,58² × 0,16 / 0,0016 = 6,6564 × 100 = 665,64 → 666 người (tăng mạnh so với 385 khi dùng Z=1,96)."
  },
  {
    "id": "b4-101",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một cuộc điều tra sơ bộ dự kiến tỷ lệ mắc gan nhiễm mỡ p = 0,25. Nếu chấp nhận sai số tuyệt đối d = 0,05 và mức tin cậy 95% (Z = 1,96), cỡ mẫu ngẫu nhiên đơn cần thiết là bao nhiêu?",
    "options": [
      "385 người",
      "246 người",
      "144 người",
      "289 người"
    ],
    "answer": 3,
    "explanation": "n = 3,8416 × 0,1875 / 0,0025 = 288,12 → 289 người."
  },
  {
    "id": "b4-102",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Trong điều tra hộ gia đình ở 30 cụm thôn, nếu tổng cỡ mẫu cần là 600 trẻ em (làm tròn đều), mỗi cụm thôn cần chọn bao nhiêu trẻ?",
    "options": [
      "30 người",
      "15 người",
      "25 người",
      "20 người"
    ],
    "answer": 3,
    "explanation": "600 / 30 = 20 trẻ mỗi cụm."
  },
  {
    "id": "b4-103",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu cắt ngang chọn mẫu thuận tiện 500 bệnh nhân vào khám ngoại trú, có 400 người đồng ý tham gia, kết quả thấy 120 người bị loãng xương. Tỷ lệ hiện mắc loãng xương trong mẫu phân tích là bao nhiêu (lưu ý tỷ lệ phản hồi là 80%)?",
    "options": [
      "80 %",
      "30 %",
      "37,5 %",
      "24 %"
    ],
    "answer": 1,
    "explanation": "Tỷ lệ hiện mắc trong 400 người tham gia hoàn thành = 120 / 400 = 30,0% (không chia cho 500 vì 100 người từ chối không có số đo loãng xương, nhưng cần bàn luận sai lệch không phản hồi)."
  },
  {
    "id": "b4-104",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Đo nồng độ hemoglobin trung bình với s = 12 g/L, muốn khoảng tin cậy 95% có sai số biên d = 2 g/L (Z = 1,96), đồng thời áp dụng mẫu cụm DE = 1,5. Cỡ mẫu tối thiểu sau nhân DE là bao nhiêu?",
    "options": [
      "139 người",
      "144 người",
      "277 người",
      "209 người"
    ],
    "answer": 3,
    "explanation": "n₀ = 3,8416 × 144 / 4 = 138,3 → 139. Nhân DE = 1,5: 139 × 1,5 = 208,5 → 209 người (hoặc 138,3×1,5 = 207,45 → 208)."
  },
  {
    "id": "b4-105",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Cỡ mẫu tối thiểu phân tích đạt n = 360 người. Để bù lại ước tính 25% số người được mời sẽ vắng mặt hoặc từ chối phỏng vấn, cần phát thư mời ít nhất bao nhiêu người?",
    "options": [
      "540 người",
      "385 người",
      "480 người",
      "450 người"
    ],
    "answer": 2,
    "explanation": "360 / (1 − 0,25) = 360 / 0,75 = 480 người."
  },
  {
    "id": "b4-106",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Tính Tỷ số tỷ lệ hiện mắc (PR) béo phì giữa nhóm có tập thể dục đều so với nhóm không tập đều?",
    "options": [
      "0,75",
      "2",
      "0,46",
      "0,5"
    ],
    "answer": 3,
    "explanation": "P₁ = 30/400 = 7,5%; P₀ = 90/600 = 15,0% → PR = 7,5% / 15,0% = 0,50.",
    "table": {
      "caption": "Kết quả điều tra cắt ngang ở 1.000 người trưởng thành tại một xã",
      "headers": [
        "Thói quen tập thể dục ≥ 150 phút/tuần",
        "Béo phì (+)",
        "Không béo phì (−)",
        "Tổng"
      ],
      "rows": [
        [
          "Có tập đều",
          "30",
          "370",
          "400"
        ],
        [
          "Không tập đều",
          "90",
          "510",
          "600"
        ]
      ]
    }
  },
  {
    "id": "b4-107",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Với cùng bảng cắt ngang tập thể dục – béo phì trên (30/400 vs 90/600), tính Tỷ số chênh hiện mắc (POR)?",
    "options": [
      "0,5",
      "2,18",
      "2",
      "0,46"
    ],
    "answer": 3,
    "explanation": "POR = (30 × 510) / (370 × 90) = 15.300 / 33.300 = 0,46 (xa giá trị 1 hơn nhẹ so với PR = 0,50)."
  },
  {
    "id": "b4-108",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Khảo sát tỷ lệ sâu răng ước lượng p = 0,60 với sai số tương đối ε = 0,10 (tức d = 10% của 0,60 = 0,06) và độ tin cậy 95% (Z = 1,96). Tính cỡ mẫu?",
    "options": [
      "1.024 người",
      "385 người",
      "257 người",
      "96 người"
    ],
    "answer": 2,
    "explanation": "n = Z² × (1−p) / (p × ε²) = 3,8416 × 0,40 / (0,60 × 0,01) = 1,53664 / 0,006 = 256,11 → 257 người."
  },
  {
    "id": "b4-109",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu cộng đồng có 2 nhóm tuổi phân tích độc lập cần mỗi nhóm đủ 246 người để ước lượng riêng tỷ lệ bệnh theo nhóm tuổi (sai số bằng nhau). Tổng cỡ mẫu tối thiểu cho cả nghiên cứu là bao nhiêu?",
    "options": [
      "246 người",
      "385 người",
      "738 người",
      "492 người"
    ],
    "answer": 3,
    "explanation": "Khi cần ước lượng chính xác riêng cho từng phân nhóm (domain), cỡ mẫu tối thiểu nhân theo số phân nhóm: 246 × 2 = 492 người."
  },
  {
    "id": "b4-110",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Tính cỡ mẫu ước lượng một tỷ lệ hiếm p = 0,01 với mức tin cậy 95% (Z = 1,96) và sai số tuyệt đối chặt d = 0,005 (bằng nửa p, nhưng tạm chấp nhận độ rộng ±0,5%). Cỡ mẫu tối thiểu là bao nhiêu?",
    "options": [
      "3.842 người",
      "761 người",
      "385 người",
      "1.522 người"
    ],
    "answer": 3,
    "explanation": "n = 3,8416 × 0,0099 / 0,000025 = 0,03803 / 0,000025 = 1.521,3 → 1.522 người."
  },
  {
    "id": "b4-111",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Điều kiện nào của tài liệu dạy nhấn mạnh khi dùng công thức sai số tuyệt đối d để tính cỡ mẫu ước lượng tỷ lệ?",
    "options": [
      "Chọn d lớn hơn p càng nhiều càng tốt",
      "Nên chọn d < 1/4 p (hoặc ≤ 1/5 p) để tránh khoảng tin cậy quá rộng hoặc chứa giá trị âm",
      "Chỉ cần giữ d × p = 1",
      "Luôn cố định d = 0,20 cho mọi giá trị p dù p rất nhỏ"
    ],
    "answer": 1,
    "explanation": "Slide bài 4 lưu ý d nên nhỏ hơn 1/4 p (ví dụ p = 0,20 thì d ≤ 0,05) để khoảng ước lượng không quá rộng hay chạm 0."
  },
  {
    "id": "b4-112",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu tương quan trên dữ liệu của 20 nước thấy hệ số tương quan r = +0,82 giữa số lượng xe hơi bình quân/1.000 dân và tỷ lệ tử vong do ung thư đại trực tràng. Kết luận đúng đắn nhất là gì?",
    "options": [
      "Sở hữu xe hơi là nguyên nhân sinh học gây đột biến niêm mạc đại tràng",
      "Cần cấm sử dụng xe hơi để xóa sổ ung thư đại trực tràng",
      "Chỉ là mối tương quan cấp độ quốc gia có thể do nhiều yếu tố nhiễu chung (như thu nhập cao, ăn nhiều thịt đỏ, tuổi thọ cao); không thể suy ra lái xe gây ung thư đại trực tràng",
      "Kết quả chứng minh người đi xe đạp miễn dịch hoàn toàn với ung thư đại trực tràng"
    ],
    "answer": 2,
    "explanation": "Đây là ví dụ kinh điển minh họa nhiễu cấp quần thể và sai lầm sinh thái trong nghiên cứu tương quan."
  },
  {
    "id": "b4-113",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Đường cong biểu diễn số ca mắc mới mỗi ngày của một vụ ngộ độc thực phẩm tăng vọt thành một đỉnh duy nhất nhọn hoắt sau bữa ăn chung 14 giờ rồi nhanh chóng giảm về 0 trong 2 ngày. Đây là dạng dịch gì?",
    "options": [
      "Xu hướng thế kỷ dài hạn (Secular trend)",
      "Dịch lưu hành địa phương ổn định (Endemic)",
      "Dịch từ nguồn điểm chung (Point-source epidemic)",
      "Dịch lây truyền liên tiếp từ người sang người (Propagated)"
    ],
    "answer": 2,
    "explanation": "Một nguồn phơi nhiễm ngắn duy nhất gây các ca bệnh tập trung trong một khoảng thời gian bằng một chu kỳ ủ bệnh quanh cùng thời điểm."
  },
  {
    "id": "b4-114",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Khi nào nghiên cứu cắt ngang lặp lại nhiều đợt (Repeated cross-sectional / Serial surveys trên các mẫu độc lập khác nhau qua các năm) đặc biệt hữu ích?",
    "options": [
      "Theo dõi xu hướng thay đổi tỷ lệ hiện mắc và hành vi sức khỏe trong cộng đồng theo thời gian (ví dụ tỷ lệ hút thuốc năm 2015, 2020, 2025)",
      "Thay thế hoàn toàn thử nghiệm lâm sàng so sánh hai thuốc mới",
      "Tính trực tiếp tỷ số mật độ mới mắc trên năm-người của cùng một cá nhân",
      "Đo chính xác thời điểm phát bệnh của từng cá nhân được theo dõi liên tục"
    ],
    "answer": 0,
    "explanation": "Cắt ngang lặp lại theo dõi xu hướng quần thể (như điều tra GATS về thuốc lá, STEPS về bệnh không lây) mà không tốn công theo dõi dọc từng cá nhân."
  },
  {
    "id": "b4-115",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Bốn thiết kế được xếp vào nhóm Dịch tễ học mô tả cơ bản theo slide bài 4 gồm những gì?",
    "options": [
      "Thử nghiệm thực địa, Thử nghiệm cộng đồng, Phân tích tổng hợp và Đánh giá kinh tế y tế",
      "Thử nghiệm mù đôi, Giả dược đối chứng, Thiết kế bắt chéo và Thiết kế cụm",
      "Thuần tập tương lai, Thuần tập hồi cứu, Bệnh–chứng và Thử nghiệm lâm sàng",
      "Nghiên cứu tương quan (sinh thái), Báo cáo ca bệnh, Loạt ca bệnh và Nghiên cứu cắt ngang (mô tả)"
    ],
    "answer": 3,
    "explanation": "Nghiên cứu mô tả gồm: Tương quan, Báo cáo ca bệnh (Case report), Loạt ca bệnh (Case series) và Cắt ngang (Cross-sectional — vừa có nhánh mô tả, vừa có nhánh phân tích sơ bộ)."
  },
  {
    "id": "b4-116",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu cắt ngang của Hennekens về việc sử dụng thuốc giảm đau (như aspirin/phenacetin) và bệnh viêm khớp hoặc nhức đầu, vấn đề lớn nhất minh họa nhược điểm thiết kế cắt ngang là gì?",
    "options": [
      "Không phân biệt được người uống thuốc gây bệnh hay chính triệu chứng bệnh khiến người đó uống nhiều thuốc hơn",
      "Thuốc luôn làm tăng tuổi thọ của mọi bệnh nhân",
      "Mẫu nghiên cứu quá nhỏ dưới 5 người",
      "Không đo được tuổi của người tham gia"
    ],
    "answer": 0,
    "explanation": "Ví dụ Hennekens trong bài giảng nhấn mạnh sự mơ hồ về chiều nhân–quả trong cắt ngang khi khảo sát hành vi dùng thuốc giảm triệu chứng."
  },
  {
    "id": "b4-117",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Phân biệt nhanh: Báo cáo 1 bệnh nhân trẻ phát hiện ung thư thanh quản rất hiếm kèm tiền sử hút thuốc lá điện tử nồng độ cao là [X]; tập hợp 32 trường hợp tổn thương phổi cấp giống nhau liên quan tinh dầu thuốc lá điện tử (EVALI) công bố cùng đặc điểm là [Y]. [X] và [Y] là gì?",
    "options": [
      "[X] Báo cáo ca bệnh (Case report) — [Y] Loạt ca bệnh (Case series)",
      "[X] Tương quan — [Y] Phân tích gộp",
      "[X] Thuần tập hồi cứu — [Y] Bệnh–chứng lồng ghép",
      "[X] Cắt ngang — [Y] Thử nghiệm cộng đồng"
    ],
    "answer": 0,
    "explanation": "1 trường hợp điển hình bất thường = Case report; từ 2 ca (thường vài ca đến vài chục ca) có chung hội chứng/phơi nhiễm = Case series."
  },
  {
    "id": "b4-118",
    "lesson": 4,
    "source": "exam",
    "type": "method",
    "question": "Tại sao khi nghiên cứu tỷ lệ hiện mắc một bệnh theo mùa (ví dụ bệnh tiêu chảy trẻ em hoặc viêm đường hô hấp), thời điểm tiến hành khảo sát cắt ngang rất quan trọng?",
    "options": [
      "Vì độ lệch chuẩn của biến tuổi thay đổi theo mùa",
      "Vì sai số hệ thống bằng 0 vào mùa thu",
      "Vì cắt ngang chỉ chụp \"ảnh tĩnh\" tại thời điểm điều tra nên kết quả tỷ lệ hiện mắc sẽ bị cao hoặc thấp giả tạo tùy đang ở mùa cao điểm hay thấp điểm dịch",
      "Vì nghiên cứu cắt ngang không được phép thực hiện vào mùa hè"
    ],
    "answer": 2,
    "explanation": "Snapshot tại đỉnh dịch hay cuối dịch sẽ cho tỷ lệ hiện mắc hoàn toàn khác nhau đối với các bệnh có tính mùa vụ."
  },
  {
    "id": "b4-119",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Trong công thức cỡ mẫu ước lượng một tỷ lệ bằng sai số tuyệt đối n = Z²·p(1−p)/d², yếu tố nào nằm trên TỬ SỐ (nếu tăng lên sẽ làm tăng cỡ mẫu)?",
    "options": [
      "Bình phương giá trị ngưỡng Z²_(1−α/2) và phương sai tỷ lệ p(1−p)",
      "Tỷ lệ phản hồi của đối tượng nghiên cứu",
      "Bình phương sai số tuyệt đối d²",
      "Tổng dân số N theo hệ số hiệu chỉnh hữu hạn ở mẫu số"
    ],
    "answer": 0,
    "explanation": "Càng đòi hỏi độ tin cậy cao (Z tăng) hoặc phương sai p(1−p) lớn nhất (p gần 0,5) thì cỡ mẫu càng tăng; còn d nhỏ (độ chính xác cao) làm cỡ mẫu tăng vì d² ở mẫu số."
  },
  {
    "id": "b4-120",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Một cuộc điều tra chọn mẫu ngẫu nhiên phân tầng theo giới ở trường có 1.200 học sinh (720 nữ, 480 nam) để lấy tổng cỡ mẫu tỷ lệ chuẩn là 200 học sinh. Số học sinh nữ và nam cần chọn lần lượt là bao nhiêu?",
    "options": [
      "150 nữ và 50 nam",
      "100 nữ và 100 nam",
      "120 nữ và 80 nam",
      "140 nữ và 60 nam"
    ],
    "answer": 2,
    "explanation": "Tỷ lệ nữ = 720/1.200 = 60% → 60% × 200 = 120 nữ; tỷ lệ nam = 40% → 40% × 200 = 80 nam."
  },
  {
    "id": "b4-121",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Khi lập kế hoạch nghiên cứu cắt ngang tại trường đại học, nhóm sinh viên chỉ phát link Google Form trên group lớp chuyên toán vì tiện đường phát bảng hỏi và gọi đó là \"nghiên cứu đại diện toàn trường\". Sai lệch nào đã xảy ra?",
    "options": [
      "Hiệu ứng Hawthorne trong thử nghiệm mù đôi",
      "Sai lệch do dùng máy đo huyết áp bị hỏng",
      "Sai lệch nhớ lại hồi cứu do hỏi quá khứ 30 năm",
      "Sai lệch chọn mẫu do chọn mẫu thuận tiện / tình nguyện (Volunteer / Selection bias), không đại diện cho toàn trường"
    ],
    "answer": 3,
    "explanation": "Mẫu thuận tiện không xác suất trên một nhóm chuyên ngành không phản ánh đúng cấu trúc toàn bộ trường đại học."
  },
  {
    "id": "b4-122",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Biến số \"Tầng lớp kinh tế – xã hội\" (thu nhập, học vấn, nghề nghiệp) thường ảnh hưởng đến tình trạng bệnh tật theo hướng nào trong dịch tễ học mô tả?",
    "options": [
      "Hoàn toàn không có bất kỳ mối liên quan nào đến tỷ lệ tử vong hay bệnh tật",
      "Nhóm nghèo luôn có tuổi thọ cao hơn nhóm giàu ở mọi thời kỳ",
      "Chỉ ảnh hưởng đến các bệnh di truyền đơn gen lặn",
      "Có sự phân tầng rõ rệt (gradient xã hội): nhóm thu nhập/học vấn thấp thường có gánh nặng bệnh truyền nhiễm, tử vong sớm và hành vi nguy cơ cao hơn ở nhiều quốc gia"
    ],
    "answer": 3,
    "explanation": "Yếu tố xã hội của sức khỏe (Social determinants) tạo chênh lệch rõ về tiếp cận y tế, dinh dưỡng, điều kiện lao động và hành vi nguy cơ."
  },
  {
    "id": "b4-123",
    "lesson": 4,
    "source": "exam",
    "type": "calc",
    "question": "Trong điều tra trung bình cân nặng sơ sinh: nhóm A dự kiến độ lệch chuẩn s = 400 g, nhóm B đồng nhất hơn nên s = 200 g. Giữ nguyên α và sai số d, cỡ mẫu ước lượng trung bình cho nhóm A lớn gấp mấy lần nhóm B?",
    "options": [
      "Gấp 8 lần",
      "Gấp 4 lần (vì (400/200)² = 4)",
      "Bằng nhau vì cùng Z và d",
      "Gấp 2 lần"
    ],
    "answer": 1,
    "explanation": "Trong n = Z²·s²/d², cỡ mẫu tỷ lệ thuận với s². s tăng 2 lần ⇒ n tăng 2² = 4 lần."
  },
  {
    "id": "b4-124",
    "lesson": 4,
    "source": "exam",
    "type": "recall",
    "question": "Ưu điểm lớn nhất khiến Nghiên cứu tương quan (Ecological) vẫn thường được dùng rộng rãi trong bước đầu tìm kiếm giả thuyết trên quy mô lớn là gì?",
    "options": [
      "Rất nhanh, ít tốn kém vì tận dụng sẵn số liệu thống kê tổng hợp cấp vùng/quốc gia và bao phủ độ biến thiên phơi nhiễm rộng",
      "Loại bỏ được hoàn toàn yếu tố nhiễu cấp cá thể",
      "Có giá trị bằng chứng cao hơn thử nghiệm lâm sàng ngẫu nhiên (RCT)",
      "Đo được trực tiếp thời gian từ lúc phơi nhiễm đến lúc mắc bệnh của từng người"
    ],
    "answer": 0,
    "explanation": "Tận dụng dữ liệu thứ cấp có sẵn ở cấp quần thể giúp khảo sát nhanh với chi phí thấp, đặc biệt khi biến phơi nhiễm (như độ cứng nước uống, ô nhiễm không khí) khó đo ở từng cá thể."
  },
  {
    "id": "b4-125",
    "lesson": 4,
    "source": "exam",
    "type": "case",
    "question": "Khảo sát một công ty có 800 nhân viên thấy tỷ lệ đau cổ vai gáy hiện mắc là 35%. Kết quả này cung cấp trực tiếp số đo nào dưới đây cho bộ phận y tế cơ quan?",
    "options": [
      "Tỷ lệ hiện mắc (Prevalence) phục vụ lập kế hoạch vật lý trị liệu, ghế công thái học và truyền thông ngay cho công ty",
      "Tỷ suất mật độ mới mắc hàng năm của bệnh đau cổ vai gáy",
      "Tỷ số mật độ mới mắc (IRR) giữa 2 nhóm nhân viên",
      "Hiệu quả tuyệt đối (ARR) của một thuốc giãn cơ mới"
    ],
    "answer": 0,
    "explanation": "Cắt ngang một thời điểm chỉ đo được Prevalence (35%) để xác định quy mô gánh nặng nhu cầu chăm sóc hiện tại, không đo được Incidence."
  }
];
