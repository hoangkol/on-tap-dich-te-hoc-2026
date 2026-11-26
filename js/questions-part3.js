// Bài 5 & Bài 6 (250 câu) - Ôn tập Dịch tễ học 2026 (250 câu)
export const QUESTIONS_PART_3 = [
  {
    "id": "b5-01",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Theo tháp mức độ bằng chứng khoa học trong bài giảng (Trang 69), thứ tự tăng dần giá trị bằng chứng của các thiết kế nghiên cứu nào sau đây là ĐÚNG?",
    "options": [
      "Báo cáo loạt ca → Thuần tập → Cắt ngang → Bệnh chứng → RCT",
      "Bệnh chứng → Cắt ngang → Thử nghiệm lâm sàng → Thuần tập → Báo cáo ca bệnh",
      "Thử nghiệm trên súc vật → Bệnh chứng → Cắt ngang → Thuần tập → RCT",
      "Cắt ngang → Bệnh chứng → Thuần tập → Thử nghiệm lâm sàng ngẫu nhiên (RCT) → Tổng quan hệ thống / Phân tích gộp"
    ],
    "answer": 3,
    "explanation": "Tháp bằng chứng (Trang 69): In vitro → Động vật → Ý kiến chuyên gia → Báo cáo ca → Loạt ca → Cắt ngang → Bệnh chứng → Thuần tập → RCT → Tổng quan hệ thống / Meta-analysis."
  },
  {
    "id": "b5-02",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Nghiên cứu thuần tập (Cohort study) còn được gọi bằng những tên nào khác trong tài liệu tiếng Anh? (Trang 70)",
    "options": [
      "Follow-up study, incidence study, longitudinal study",
      "Ecological study, cross-sectional study, survey",
      "Experimental study, clinical trial, field trial",
      "Case-referent, retrospective, prevalence study"
    ],
    "answer": 0,
    "explanation": "Cohort xuất phát từ đơn vị lính La Mã (300–600 người), chỉ một tập hợp người có chung đặc điểm; còn gọi là follow-up (theo dõi), incidence (mới mắc), longitudinal study (nghiên cứu dọc)."
  },
  {
    "id": "b5-03",
    "lesson": 5,
    "source": "slide",
    "type": "method",
    "question": "Phân biệt ba loại nghiên cứu thuần tập theo chiều thời gian (Tiến cứu, Hồi cứu, Hai chiều – Trang 71–72): Đặc trưng của Nghiên cứu thuần tập hồi cứu là gì?",
    "options": [
      "Tại thời điểm bắt đầu nghiên cứu (t₁), cả phơi nhiễm (E) trong quá khứ lẫn kết cục bệnh (D) đều đã xảy ra; nhà nghiên cứu xếp nhóm dựa trên hồ sơ phơi nhiễm quá khứ (t₀) và truy tìm bệnh đến hiện tại",
      "Xuất phát từ nhóm bệnh nhân hiện có và hỏi ngược tiền sử phơi nhiễm",
      "Đo lường bệnh và phơi nhiễm đồng thời tại một thời điểm duy nhất",
      "Bắt đầu từ hôm nay và chờ 20 năm sau mới có ca bệnh"
    ],
    "answer": 0,
    "explanation": "Khác với bệnh chứng (xuất phát từ bệnh D), thuần tập hồi cứu vẫn xuất phát từ PHƠI NHIỄM trong quá khứ (E+/E− qua hồ sơ cũ tại t₀) rồi truy tìm kết cục bệnh xảy ra đến thời điểm bắt đầu nghiên cứu."
  },
  {
    "id": "b5-04",
    "lesson": 5,
    "source": "slide",
    "type": "method",
    "question": "Khi yếu tố phơi nhiễm cần nghiên cứu là HIẾM trong cộng đồng (ví dụ tiếp xúc hóa chất độc hại trong nhà máy hoặc phóng xạ nghề nghiệp), ta nên chọn nhóm phơi nhiễm ở đâu?",
    "options": [
      "Lấy mẫu ngẫu nhiên trong dân số chung",
      "Không thể thực hiện nghiên cứu thuần tập đối với phơi nhiễm hiếm",
      "Chỉ chọn bệnh nhân nằm tại khoa hồi sức tích cực",
      "Chọn nhóm đặc biệt có tỷ lệ phơi nhiễm cao (ví dụ công nhân nhà máy, quân nhân từng tiếp xúc)"
    ],
    "answer": 3,
    "explanation": "Trang 73 & 78: Thuần tập rất thích hợp nghiên cứu PHƠI NHIỄM HIẾM bằng cách chọn nhóm đặc biệt có tỷ lệ phơi nhiễm cao; nếu phơi nhiễm không hiếm mới chọn trong dân số chung."
  },
  {
    "id": "b5-05",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Nghiên cứu tim mạch Framingham (bắt đầu năm 1948 trên 5.209 người trưởng thành) là ví dụ kinh điển cho việc chọn nhóm so sánh theo kiểu nào?",
    "options": [
      "Nhóm so sánh bên ngoài từ dữ liệu tử vong quốc gia",
      "Không có nhóm so sánh",
      "Nhóm so sánh bên trong (chia đối tượng thành 5 nhóm theo mức cholesterol, huyết áp ngay trong cùng đoàn hệ ổn định rồi so sánh với nhau)",
      "Nhóm chứng bệnh viện mắc bệnh khác"
    ],
    "answer": 2,
    "explanation": "Trang 74: Trong nghiên cứu Framingham, từ các đối tượng được chọn, nhà nghiên cứu đo cholesterol, huyết áp và chia thành 5 nhóm để so sánh nguy cơ bệnh mạch vành nội bộ (nhóm so sánh bên trong)."
  },
  {
    "id": "b5-06",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Khi sử dụng \"Nhóm so sánh bên ngoài\" là dân số chung để đối chiếu với một nhóm công nhân phơi nhiễm nghề nghiệp, hiện tượng sai lệch đặc trưng nào thường làm giảm tỷ suất chết quan sát ở nhóm công nhân so với dân số chung?",
    "options": [
      "Ngụy biện sinh thái",
      "Hiệu ứng công nhân khỏe mạnh (Healthy worker effect)",
      "Sai lệch hồi tưởng",
      "Hiệu ứng Hawthorne"
    ],
    "answer": 1,
    "explanation": "Trang 74: Khi dùng dân số chung làm nhóm so sánh bên ngoài cho một đoàn hệ lao động, dễ gặp \"hiệu ứng công nhân khỏe mạnh\" (người đi làm khỏe mạnh hơn mặt bằng dân số chung gồm cả người ốm đau), dẫn đến ước lượng non nguy cơ."
  },
  {
    "id": "b5-07",
    "lesson": 5,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 76 - Phân tích RISK): Theo dõi 2 năm ghi nhận trong 482 phụ nữ dùng thuốc ngừa thai có 27 ca nhiễm trùng tiểu; trong 1.908 phụ nữ không dùng thuốc có 77 ca nhiễm trùng tiểu. Tính Nguy cơ tương đối (RR):",
    "table": {
      "caption": "Thuốc ngừa thai và Nhiễm trùng tiểu trong 2 năm (Trang 76)",
      "headers": [
        "Thuốc ngừa thai",
        "Nhiễm trùng tiểu Có",
        "Không",
        "Tổng"
      ],
      "rows": [
        [
          "Có (E+)",
          "27",
          "455",
          "482"
        ],
        [
          "Không (E−)",
          "77",
          "1.831",
          "1.908"
        ],
        [
          "Tổng",
          "104",
          "2.286",
          "2.390"
        ]
      ]
    },
    "options": [
      "RR = 1,41",
      "RR = 1,38",
      "RR = 0,72",
      "RR = 2,10"
    ],
    "answer": 1,
    "explanation": "r₁ = 27/482 = 0,0560; r₀ = 77/1.908 = 0,0404. RR = r₁/r₀ = 0,0560 / 0,0404 = 1,388 ≈ 1,38."
  },
  {
    "id": "b5-08",
    "lesson": 5,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 77 - Phân tích RATE): Nhóm Cholesterol 5,2–6,2 mµ/L có 26 ca tử vong trên 36.581 năm-người; nhóm ≤ 5,1 mµ/L có 14 ca tử vong trên 68.239 năm-người. Tính Tỷ số tỷ suất (Rate Ratio RR):",
    "options": [
      "RR = 0,29",
      "RR = 1,86",
      "RR = 3,5 (3,46)",
      "RR = 2,60"
    ],
    "answer": 2,
    "explanation": "r₁ = 26 / 36.581 = 0,0007108; r₀ = 14 / 68.239 = 0,0002052. RR = r₁/r₀ = 0,0007108 / 0,0002052 = 3,46 ≈ 3,5."
  },
  {
    "id": "b5-09",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Trong nghiên cứu thuần tập tiến cứu, tỷ lệ mất dấu theo dõi (loss to follow-up) vượt quá ngưỡng nào được nêu trong bài giảng (Trang 78) sẽ ảnh hưởng đáng kể đến tính giá trị của kết quả?",
    "options": [
      "> 1%",
      "> 50%",
      "> 10%",
      "> 5%"
    ],
    "answer": 2,
    "explanation": "Trang 78 (Điểm yếu của nghiên cứu thuần tập): \"Dễ bị mất dấu theo dõi (nếu > 10% sẽ ảnh hưởng)\"."
  },
  {
    "id": "b5-10",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Ưu điểm vượt trội nào sau đây KHÔNG thuộc về nghiên cứu thuần tập?",
    "options": [
      "Thay thế cho nghiên cứu can thiệp khi yếu tố phơi nhiễm mang tính độc hại (phi đạo đức)",
      "Rất hiệu quả, nhanh chóng và ít tốn kém khi nghiên cứu các BỆNH HIẾM có thời gian tiềm ẩn dài",
      "Trình tự thời gian của mối quan hệ nhân–quả rõ ràng (E có trước D)",
      "Đo lường trực tiếp nguy cơ mắc bệnh (CI) và tỷ suất mới mắc (ID)"
    ],
    "answer": 1,
    "explanation": "Nghiên cứu thuần tập KHÔNG phù hợp cho bệnh hiếm (vì phải theo dõi cỡ mẫu khổng lồ rất lâu để chờ đủ ca bệnh); ngược lại, thuần tập rất hợp cho PHƠI NHIỄM HIẾM và có thể khảo sát nhiều hậu quả cùng lúc."
  },
  {
    "id": "b5-11",
    "lesson": 5,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng (Trang 79): Theo dõi 300 phụ nữ mang thai có điện thoại iPhone 15 thấy tỷ lệ sinh trẻ nhẹ cân là 5%; 300 phụ nữ mang thai không có iPhone 15 có tỷ lệ sinh trẻ nhẹ cân là 10%. Tính được RR = 0,5. Bạn có nên khuyến cáo \"mua iPhone 15 để phòng sinh nhẹ cân\" không và vì sao?",
    "options": [
      "Không, vì mối liên quan thống kê này rất có thể do YẾU TỐ GÂY NHIỄU (tình trạng kinh tế–xã hội, dinh dưỡng, chăm sóc thai kỳ tốt hơn ở người đủ điều kiện mua iPhone 15)",
      "Có, vì RR = 0,5 chứng tỏ iPhone 15 là yếu tố bảo vệ thực sự",
      "Có, vì cỡ mẫu mỗi nhóm là 300 người đã đủ lớn",
      "Không, vì đây là nghiên cứu bệnh chứng"
    ],
    "answer": 0,
    "explanation": "Trang 79–80 đặt tình huống này ngay cạnh ví dụ hút thuốc lá (RR = 2,0) để nhắc nhở: trước khi kết luận nhân quả hoặc khuyến cáo từ một giá trị RR, phải xét Chance (cơ hội), Confounder (nhiễu – như điều kiện kinh tế) và Bias (sai lệch)."
  },
  {
    "id": "b5-12",
    "lesson": 5,
    "source": "slide",
    "type": "case",
    "question": "Bài tập lớn (Trang 79–81): Nghiên cứu xem xe loại A có an toàn hơn xe loại B không trên 800 chủ xe B và 800 chủ xe A theo dõi 1 năm: Xe B có 210 tai nạn (170 ở nhóm < 25 tuổi/400 người; 40 ở nhóm 25+/400 người); Xe A có 100 tai nạn (50 ở nhóm < 25 tuổi/120 người; 50 ở nhóm 25+/680 người). Thiết kế nghiên cứu và cặp Phơi nhiễm – Kết cuộc là gì?",
    "table": {
      "caption": "Tai nạn giao thông theo loại xe và nhóm tuổi sau 1 năm (Trang 81)",
      "headers": [
        "Loại xe",
        "Tất cả (D+ / Tổng)",
        "Tuổi < 25 (D+ / Tổng)",
        "Tuổi 25+ (D+ / Tổng)"
      ],
      "rows": [
        [
          "Xe B (E+)",
          "210 / 800",
          "170 / 400",
          "40 / 400"
        ],
        [
          "Xe A (E−)",
          "100 / 800",
          "50 / 120",
          "50 / 680"
        ]
      ]
    },
    "options": [
      "Nghiên cứu bệnh chứng; Phơi nhiễm: Tai nạn; Kết cuộc: Loại xe",
      "Nghiên cứu thuần tập tiến cứu; Phơi nhiễm: Loại xe sử dụng (xe B vs xe A); Kết cuộc: Tai nạn giao thông sau 1 năm",
      "Nghiên cứu cắt ngang; Phơi nhiễm: Tuổi lái xe; Kết cuộc: Doanh số bán xe",
      "Thử nghiệm lâm sàng ngẫu nhiên; Phơi nhiễm: Xe A; Kết cuộc: Tuổi < 25"
    ],
    "answer": 1,
    "explanation": "Chọn 800 chủ xe mỗi loại (đoàn hệ theo loại xe – Phơi nhiễm) rồi theo dõi 1 năm để ghi nhận tai nạn (Kết cuộc) → Nghiên cứu thuần tập tiến cứu."
  },
  {
    "id": "b5-13",
    "lesson": 5,
    "source": "slide",
    "type": "calc",
    "question": "Từ số liệu bài toán Xe B vs Xe A ở trên: RR thô (cRR) của xe B so với xe A là 2,10. Khi phân tầng theo tuổi, RR tầng < 25 tuổi là 1,02; RR tầng 25+ tuổi là 1,36 và RR hiệu chỉnh Mantel–Haenszel (RR_MH) = 1,13. Nên báo cáo giá trị RR nào và vì sao?",
    "options": [
      "Không báo cáo số nào vì hai tầng có RR bằng 1",
      "Báo cáo RR thô = 2,10 vì cỡ mẫu toàn phần lớn hơn từng tầng",
      "Báo cáo RR hiệu chỉnh (RR_MH = 1,13) vì |cRR − adRR| / adRR = |2,10 − 1,13| / 1,13 = 85,8% > 10%, chứng tỏ Tuổi là yếu tố gây nhiễu mạnh",
      "Báo cáo RR_MH = 1,02 vì đây là tầng có nhiều tai nạn hơn"
    ],
    "answer": 2,
    "explanation": "Trang 81–82: Xe B có nhiều người trẻ < 25 tuổi (400/800) hơn xe A (120/800), mà tuổi trẻ lại hay bị tai nạn hơn → Tuổi gây nhiễu thổi phồng RR thô lên 2,10. Độ lệch tương đối = 85,8% > 10% → Phải báo cáo RR_MH = 1,13!"
  },
  {
    "id": "b5-14",
    "lesson": 5,
    "source": "slide",
    "type": "formula",
    "question": "Công thức tính Nguy cơ tương đối hiệu chỉnh Mantel–Haenszel (RR_MH) qua các tầng i (với N₁ᵢ = aᵢ+bᵢ, N₀ᵢ = cᵢ+dᵢ, Nᵢ = tổng tầng i) là:",
    "options": [
      "RR_MH = Σ(aᵢ·N₀ᵢ / Nᵢ) / Σ(cᵢ·N₁ᵢ / Nᵢ)",
      "RR_MH = Σ(aᵢ·dᵢ / Nᵢ) / Σ(bᵢ·cᵢ / Nᵢ)",
      "RR_MH = Σaᵢ / Σcᵢ",
      "RR_MH = (RR₁ + RR₂) / 2"
    ],
    "answer": 0,
    "explanation": "Trang 80–81: RR_MH = Σ(aᵢ·N₀ᵢ/Nᵢ) / Σ(cᵢ·N₁ᵢ/Nᵢ) (hay viết theo r₀ᵢ = cᵢ/N₀ᵢ và r₁ᵢ = aᵢ/N₁ᵢ). Còn Σ(aᵢdᵢ/Nᵢ)/Σ(bᵢcᵢ/Nᵢ) là công thức của OR_MH."
  },
  {
    "id": "b5-15",
    "lesson": 5,
    "source": "slide",
    "type": "formula",
    "question": "Trong quy trình kiểm soát nhiễu bằng phân tầng (Trang 81–82), điều kiện nhận diện biến C là yếu tố gây nhiễu dựa trên độ thay đổi tương đối (%Δ) giữa số đo thô và số đo hiệu chỉnh là:",
    "options": [
      "%Δ = |Measure_crude − Measure_adj| < 1%",
      "Measure_crude × Measure_adj > 10",
      "%Δ = |Measure_crude − Measure_adj| / Measure_adj ≥ 10%",
      "Measure_crude − Measure_adj = 0"
    ],
    "answer": 2,
    "explanation": "Trang 82: %Δ = |Measure_crude − Measure_adj| / Measure_adj. Quy ước: nếu %Δ < 10% → không phải confounder; nếu %Δ ≥ 10% → được coi là confounder."
  },
  {
    "id": "b5-16",
    "lesson": 5,
    "source": "slide",
    "type": "calc",
    "question": "Ví dụ bài giảng (Trang 83 - Cỡ mẫu NC thuần tập): Nghiên cứu mối liên quan giữa mẹ mang thai hít khói thuốc và sinh con nhẹ cân (< 2.500 g). Tỷ lệ sinh nhẹ cân ở nhóm không phơi nhiễm p₂ = 5%, nhóm phơi nhiễm nguy cơ gấp 3 lần (p₁ = 15%), α = 0,05 (Z = 1,96), sai lầm loại II β = 0,10 (Power = 90%, Z = 1,282). Cỡ mẫu tối thiểu cho MỖI NHÓM là:",
    "options": [
      "n = 263 người mỗi nhóm",
      "n = 187 người mỗi nhóm",
      "n = 94 người mỗi nhóm",
      "n = 374 người mỗi nhóm"
    ],
    "answer": 1,
    "explanation": "Với p₁=0,15, p₂=0,05 → P̄=(0,15+0,05)/2=0,10. n = [1,96√(2×0,1×0,9) + 1,282√(0,15×0,85 + 0,05×0,95)]² / (0,15 − 0,05)² = (0,8316 + 0,5363)² / 0,01 = 187,1 → 187 cho mỗi nhóm (tổng 374 người cho 2 nhóm)."
  },
  {
    "id": "b5-17",
    "lesson": 5,
    "source": "slide",
    "type": "case",
    "question": "Trong nghiên cứu thuần tập hồi cứu của Zilberberg và cs. (BMC Pulmonary Medicine 2008 – Trang 77) trên bệnh nhân viêm phổi có hạ natri máu (n=7.316) so với không hạ natri máu (n=64.965), nhóm hạ natri máu có tỷ lệ phải thở máy cao hơn (10,0% vs 6,3%, p < 0,001) và thời gian nằm viện dài hơn (7,6 vs 7,0 ngày, p < 0,001). Điều này cho thấy nghiên cứu thuần tập còn ứng dụng trong lâm sàng để khảo sát:",
    "options": [
      "Tỷ suất mắc ung thư theo từng quốc gia",
      "Các yếu tố tiên lượng lâm sàng (phác đồ, giá trị XN ban đầu) dẫn đến các kết cục điều trị như tử vong, di chứng, thời gian nằm ICU, chi phí",
      "Can thiệp điều trị mới bằng phân bổ ngẫu nhiên",
      "Nguyên nhân bùng phát dịch ngộ độc tiệc cưới trong 24h"
    ],
    "answer": 1,
    "explanation": "Trang 77 minh họa ứng dụng của thuần tập lâm sàng: Phơi nhiễm (E) có thể là phác đồ điều trị, thủ thuật hoặc chỉ số XN ban đầu (như hạ natri máu), theo dõi đến nhiều kết cục (D) như thở máy, nằm ICU, nằm viện, tử vong, chi phí."
  },
  {
    "id": "b5-18",
    "lesson": 5,
    "source": "exam",
    "type": "formula",
    "question": "Trong công thức cỡ mẫu nghiên cứu thuần tập (Trang 82), các giá trị Z_(1−β) tương ứng với độ mạnh (Power = 1 − β) lần lượt là 0,80 ; 0,85 ; 0,90 ; 0,95 là:",
    "options": [
      "7,9 ; 10,5 ; 13,0 ; 17,8",
      "0,500 ; 0,842 ; 1,036 ; 1,282",
      "1,645 ; 1,960 ; 2,326 ; 2,576",
      "0,842 ; 1,036 ; 1,282 ; 1,645"
    ],
    "answer": 3,
    "explanation": "Bảng trang 82: Power 0,80 → 0,842; 0,85 → 1,036; 0,90 → 1,282; 0,95 → 1,645 (vì đây là Z một phía cho β)."
  },
  {
    "id": "b5-19",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Nếu một nhà nghiên cứu muốn khảo sát đồng thời TẤT CẢ các hậu quả sức khỏe lâu dài (nhồi máu cơ tim, đột quỵ, đái tháo đường, ung thư phổi) của thói quen hút thuốc lá điện tử trong 10 năm tới, thiết kế nào thích hợp nhất?",
    "options": [
      "Nghiên cứu tương quan",
      "Nghiên cứu bệnh chứng",
      "Nghiên cứu thuần tập tiến cứu",
      "Báo cáo 1 ca bệnh"
    ],
    "answer": 2,
    "explanation": "Thuần tập cho phép xuất phát từ một yếu tố phơi nhiễm (hút thuốc lá điện tử) và theo dõi phát hiện ĐỒNG THỜI NHIỀU HẬU QUẢ (bệnh) khác nhau theo thời gian (ngược lại, bệnh chứng xuất phát từ 1 bệnh và khảo sát nhiều phơi nhiễm)."
  },
  {
    "id": "b5-20",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Vì sao không thể tiến hành thử nghiệm lâm sàng ngẫu nhiên (RCT) để chứng minh hút thuốc lá gây ung thư phổi ở người, mà phải dựa vào thiết kế thuần tập?",
    "options": [
      "Vì RCT không tính được RR",
      "Vì ung thư phổi chỉ gặp ở nữ giới",
      "Vì thuần tập rẻ tiền hơn cắt ngang",
      "Vì thử nghiệm bắt người tham gia hút thuốc lá là vi phạm Y đức, nên thuần tập là thiết kế thay thế có giá trị cao nhất để theo dõi phơi nhiễm độc hại tự nhiên"
    ],
    "answer": 3,
    "explanation": "Trang 78: Một trong những điểm mạnh quan trọng của nghiên cứu thuần tập là \"Thay thế nghiên cứu can thiệp phi đạo đức (thuốc lá)\"."
  },
  {
    "id": "b5-21",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Khi thu thập số liệu trong nghiên cứu thuần tập, hai nhóm (phơi nhiễm và không phơi nhiễm) cần được áp dụng phương pháp theo dõi và chẩn đoán kết cục như thế nào để tránh sai lệch thông tin?",
    "options": [
      "Áp dụng quy trình và công cụ thu thập số liệu giống hệt nhau cho cả hai nhóm PN và không PN",
      "Chỉ phỏng vấn nhóm có biểu hiện bệnh",
      "Nhóm phơi nhiễm cần được xét nghiệm kỹ và thường xuyên hơn nhóm không phơi nhiễm",
      "Dùng nguồn số liệu sơ cấp cho nhóm PN và nguồn thứ cấp cho nhóm chứng"
    ],
    "answer": 0,
    "explanation": "Trang 75: \"Áp dụng giống nhau cho cả hai nhóm: PN và không PN\". Nếu theo dõi nhóm PN kỹ hơn sẽ làm phát hiện nhiều ca bệnh giả tạo hơn → sai lệch quan sát/chẩn đoán."
  },
  {
    "id": "b5-22",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu thuần tập theo dõi 5 năm trên 1.000 người chưa mắc tăng huyết áp (400 người ăn mặn và 600 người không ăn mặn). Kết quả có 60 ca mới mắc tăng huyết áp ở nhóm ăn mặn và 30 ca ở nhóm không ăn mặn. Tính RR và AR (trong 5 năm):",
    "options": [
      "RR = 3,0 ; AR = 10% (100/1.000)",
      "RR = 1,5 ; AR = 10% (100/1.000)",
      "RR = 2,0 ; AR = 5% (50/1.000)",
      "RR = 3,0 ; AR = 15% (150/1.000)"
    ],
    "answer": 0,
    "explanation": "r₁ = 60/400 = 0,15 (15%); r₀ = 30/600 = 0,05 (5%). RR = 0,15/0,05 = 3,0. AR = 0,15 − 0,05 = 0,10 (10% hay 100/1.000 trong 5 năm)."
  },
  {
    "id": "b5-23",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Xét hai tầng dữ liệu trong một nghiên cứu thuần tập: Tầng 1 (Nam): E+ có a₁=20, N₁₁=100; E− có c₁=10, N₀₁=100; N₁=200. Tầng 2 (Nữ): E+ có a₂=30, N₁₂=300; E− có c₂=10, N₀₂=200; N₂=500. Tính RR_MH:",
    "options": [
      "RR_MH = 2,20",
      "RR_MH = 1,50",
      "RR_MH = 2,00",
      "RR_MH = 1,80"
    ],
    "answer": 2,
    "explanation": "Tử số RR_MH = (20×100/200) + (30×200/500) = 10 + 12 = 22. Mẫu số RR_MH = (10×100/200) + (10×300/500) = 5 + 6 = 11. RR_MH = 22 / 11 = 2,00."
  },
  {
    "id": "b5-24",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Một bệnh viện muốn tận dụng hồ sơ quản lý thai sản lưu trữ đầy đủ từ 2015–2020 để phân nhóm các thai phụ đã từng được chẩn đoán tiền sản giật (E+) và không tiền sản giật (E−) năm 2015, rồi đối chiếu hồ sơ bệnh án tim mạch từ 2015–2025 để xem tỷ suất tăng huyết áp mạn tính sau sinh. Đây là thiết kế nào?",
    "options": [
      "Nghiên cứu bệnh chứng",
      "Thuần tập hồi cứu",
      "Thử nghiệm lâm sàng có nhóm chứng",
      "Nghiên cứu cắt ngang lặp lại"
    ],
    "answer": 1,
    "explanation": "Xuất phát từ hồ sơ phơi nhiễm trong quá khứ (tiền sản giật năm 2015) rồi theo dấu bệnh phát sinh về sau đến 2025 dựa vào dữ liệu thứ cấp có sẵn → Thuần tập hồi cứu."
  },
  {
    "id": "b5-25",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Hạn chế đặc trưng khi thực hiện nghiên cứu thuần tập HỒI CỨU sử dụng số liệu thứ cấp (như bệnh án cũ, sổ chấm công) là gì? (Trang 75 & 78)",
    "options": [
      "Không xác định được phơi nhiễm có trước bệnh",
      "Phụ thuộc vào tính sẵn có và độ đầy đủ của số liệu cũ; dễ xếp lộn nhóm và thiếu thông tin về các biến nhiễu",
      "Tốn thời gian chờ đợi hàng chục năm để bệnh xuất hiện",
      "Không tính được tỷ suất mới mắc"
    ],
    "answer": 1,
    "explanation": "Trang 75 & 78: Số liệu thứ cấp trong thuần tập hồi cứu có thể không sẵn có, dễ xếp lộn nhóm phơi nhiễm và khó thu thập đủ biến số gây nhiễu."
  },
  {
    "id": "b5-26",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Thứ tự 4 bước cơ bản tiến hành một nghiên cứu thuần tập (cũng tương đồng với khung các bước của nghiên cứu cắt ngang, bệnh chứng và can thiệp) là:",
    "options": [
      "Tính cỡ mẫu → Phân tầng Mantel-Haenszel → Chọn câu hỏi nghiên cứu → Viết báo cáo",
      "Chọn nhóm bệnh → Chọn nhóm chứng → Đo hiện mắc → Xác định đường cong chữ U",
      "Câu hỏi nghiên cứu → Chọn nhóm nghiên cứu → Thu thập số liệu → Phân tích và phiên giải kết quả",
      "Thu thập số liệu → Đặt giả thuyết → Chọn nhóm chứng → Phân bổ ngẫu nhiên"
    ],
    "answer": 2,
    "explanation": "Cả 4 bài NC (Cắt ngang trang 60, Thuần tập trang 73, Bệnh chứng trang 87, Can thiệp trang 97) đều chuẩn hóa theo 4 bước: (1) Câu hỏi nghiên cứu, (2) Chọn nhóm nghiên cứu, (3) Thu thập số liệu, (4) Phân tích và phiên giải kết quả."
  },
  {
    "id": "b5-27",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong Nghiên cứu thuần tập 2 chiều (Ambidirectional cohort study – Trang 72), nhà nghiên cứu kết hợp theo dõi như thế nào?",
    "options": [
      "Lấy nửa mẫu làm bệnh chứng, nửa mẫu làm cắt ngang",
      "Vừa can thiệp thuốc vừa không dùng nhóm chứng",
      "Đo bệnh trước rồi mới đo phơi nhiễm sau",
      "Đánh giá phơi nhiễm trong quá khứ để tìm bệnh đến hiện tại (hồi cứu), đồng thời tiếp tục theo dõi đoàn hệ đó vào tương lai (tiến cứu)"
    ],
    "answer": 3,
    "explanation": "Sơ đồ trang 72: Ambidirectional cohort vừa truy hồi dữ liệu phơi nhiễm và bệnh từ quá khứ đến thời điểm bắt đầu, vừa tiếp tục theo dõi xuôi chiều về tương lai."
  },
  {
    "id": "b5-28",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Trong ví dụ bài giảng về cỡ mẫu thuần tập (Trang 83: p₂ = 0,05, p₁ = 0,15), nếu người nghiên cứu giữ nguyên p₁, p₂ và α = 0,05, nhưng giảm độ mạnh của nghiên cứu (Power) từ 90% xuống còn 80% (Z_(1−β) giảm từ 1,282 xuống 0,842), thì cỡ mẫu cần thiết sẽ thay đổi ra sao?",
    "options": [
      "Giảm một nửa còn đúng 93 mỗi nhóm",
      "Giảm xuống nhỏ hơn 187 mỗi nhóm (còn khoảng 141 mỗi nhóm)",
      "Tăng lên lớn hơn 187 mỗi nhóm",
      "Giữ nguyên bằng 187 mỗi nhóm"
    ],
    "answer": 1,
    "explanation": "Khi giảm Power (chấp nhận β lớn hơn từ 0,10 lên 0,20), Z_(1−β) giảm nên tử số nhỏ hơn → cỡ mẫu giảm xuống: (0,8316 + 0,3523)²/0,01 ≈ 141 người/nhóm."
  },
  {
    "id": "b5-29",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Một doanh nghiệp có 2.000 công nhân tiếp xúc dung môi hữu cơ được theo dõi 15 năm. Để tránh \"hiệu ứng công nhân khỏe mạnh\" khi chọn nhóm so sánh, lựa chọn nào sau đây là TỐT NHẤT?",
    "options": [
      "Chọn bệnh nhân cao tuổi nằm tại viện dưỡng lão",
      "Dùng tỷ suất tử vong chung của dân số toàn quốc làm chuẩn bên ngoài",
      "Chọn nhóm so sánh bên trong gồm các công nhân làm việc tại cùng doanh nghiệp/ngành nghề nhưng ở bộ phận không tiếp xúc dung môi hữu cơ",
      "Không cần nhóm so sánh"
    ],
    "answer": 2,
    "explanation": "Nhóm so sánh bên trong (hoặc một nhóm lao động tương đương không phơi nhiễm) có trạng thái sức khỏe lao động, thu nhập và điều kiện sống tương đồng nhất với nhóm phơi nhiễm, khắc phục hiệu ứng công nhân khỏe mạnh."
  },
  {
    "id": "b5-30",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu thuần tập thu được RR_thô = 1,80. Sau khi phân tầng theo độ tuổi, tính được RR_MH = 1,72. Kết luận đúng theo quy tắc %Δ là:",
    "options": [
      "Tuổi chắc chắn là yếu tố gây nhiễu mạnh, phải loại bỏ kết quả nghiên cứu",
      "Phải nhân 1,80 với 1,72 để ra RR cuối cùng",
      "%Δ = |1,80 − 1,72| / 1,72 = 4,65% < 10%, nên tuổi KHÔNG phải là yếu tố gây nhiễu đáng kể trong nghiên cứu này",
      "Nghiên cứu mắc sai lệch chọn lựa nặng"
    ],
    "answer": 2,
    "explanation": "%Δ = |1,80 − 1,72| / 1,72 = 0,08 / 1,72 = 4,65% < 10%. Theo quy ước trang 82: Nếu %Δ < 10% → không phải confounder."
  },
  {
    "id": "b5-31",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Nghiên cứu tim mạch Framingham (Trang 74) bắt đầu năm 1948 trên 5.209 người trưởng thành đã phát hiện những yếu tố nguy cơ/bảo vệ kinh điển nào qua các thập niên?",
    "options": [
      "Chỉ duy nhất nhóm máu ABO liên quan nhồi máu cơ tim",
      "Thập niên 1960: Hút thuốc, tăng Cholesterol, tăng huyết áp, béo phì tăng nguy cơ & vận động thể lực giảm nguy cơ; 1970: THA tăng đột quỵ, hậu mãn kinh tăng nguy cơ; 1980: HDL cao giảm nguy cơ tim mạch",
      "Khẳng định phụ nữ tiền mãn kinh có nguy cơ tim mạch cao hơn nam giới",
      "Khẳng định HDL-cholesterol cao làm tăng đột quỵ"
    ],
    "answer": 1,
    "explanation": "Trang 74 tóm tắt các phát hiện lịch sử của Framingham thập niên 1960, 1970, 1980 và đến nay đã theo dõi tới thế hệ thứ 3."
  },
  {
    "id": "b5-32",
    "lesson": 5,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 79 - Tình huống 1): Theo dõi 300 phụ nữ mang thai CÓ hút thuốc lá thấy tỷ lệ sinh trẻ nhẹ cân là 10%; theo dõi 300 phụ nữ mang thai KHÔNG hút thuốc lá thấy tỷ lệ sinh trẻ nhẹ cân là 5%. Tính RR, AR và nêu khuyến cáo phù hợp:",
    "options": [
      "RR = 1,5 ; AR = 2% → Không liên quan",
      "RR = 2,0 ; AR = 5% (50/1.000 ca) → Khuyến cáo phụ nữ mang thai không hút thuốc lá để giảm một nửa nguy cơ sinh con nhẹ cân",
      "RR = 5,0 ; AR = 10% → Chỉ tính được OR",
      "RR = 0,5 ; AR = −5% → Hút thuốc là yếu tố bảo vệ"
    ],
    "answer": 1,
    "explanation": "r₁ = 10% = 0,10; r₀ = 5% = 0,05. RR = 0,10/0,05 = 2,0; AR = 0,10 − 0,05 = 0,05 (5%); AR% = 50%."
  },
  {
    "id": "b5-33",
    "lesson": 5,
    "source": "slide",
    "type": "calc",
    "question": "Trong bài tập Xe B vs Xe A phân tầng theo tuổi (Trang 81), tính tỷ lệ tai nạn ở Xe B và Xe A trong từng tầng Tuổi < 25 (Xe B: 170/400; Xe A: 50/120) và Tuổi 25+ (Xe B: 40/400; Xe A: 50/680) để kiểm chứng RR từng tầng:",
    "options": [
      "Cả hai tầng đều có RR = 2,10",
      "Tầng < 25: 42,5% vs 41,7% (RR₁ = 1,02) ; Tầng 25+: 10,0% vs 7,35% (RR₂ = 1,36)",
      "Tầng < 25: 26,3% vs 12,5% (RR₁ = 2,10) ; Tầng 25+: 42,5% vs 10,0% (RR₂ = 4,25)",
      "Tầng < 25: 42,5% vs 7,35% (RR₁ = 5,78) ; Tầng 25+: 10,0% vs 41,7% (RR₂ = 0,24)"
    ],
    "answer": 1,
    "explanation": "Trang 81: Tuổi < 25: r₁ = 170/400 = 0,425, r₀ = 50/120 = 0,4167 → RR₁ = 1,02. Tuổi 25+: r₁ = 40/400 = 0,10, r₀ = 50/680 = 0,0735 → RR₂ = 1,36."
  },
  {
    "id": "b5-34",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Trong quy trình kiểm soát nhiễu bằng phân tầng (Trang 81 – Chuẩn bị & nhận diện), ba bước thứ tự thực hiện tại phần B (\"Phương pháp cơ bản: PHÂN TẦNG\") là:",
    "options": [
      "(1) Chuyển sang nghiên cứu bệnh chứng; (2) Tính OR ghép cặp b/c",
      "(1) Tính measure theo từng tầng RRᵢ hoặc ORᵢ; (2) Tính measure chung điều chỉnh bằng Mantel–Haenszel (RR_MH hoặc OR_MH); (3) So sánh giá trị thô (crude) với giá trị điều chỉnh (MH) qua %Δ",
      "(1) Chia đôi mẫu ngẫu nhiên; (2) Tính Z; (3) Kết luận p < 0,05",
      "(1) Bỏ bớt 1 tầng có cỡ mẫu lớn; (2) Lấy trung bình cộng đơn giản; (3) Tính CFR"
    ],
    "answer": 1,
    "explanation": "Trang 81 mục B: (1) Tính measure từng tầng, (2) Tính RR_MH hoặc OR_MH, (3) So sánh crude vs MH bằng %Δ."
  },
  {
    "id": "b5-35",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Khi sử dụng Nhóm so sánh bên ngoài là Dân số chung (Trang 74), những hạn chế nào cần phải lường trước?",
    "options": [
      "Khả năng ước lượng non nguy cơ, hiệu ứng công nhân khỏe mạnh, và khó thu thập thông tin về các biến số gây nhiễu (dù dữ kiện chết/ung thư sẵn có)",
      "Không có bất kỳ số liệu tử vong nào trong dân số chung",
      "Bắt buộc phải đo trực tiếp huyết áp cho cả toàn quốc",
      "Luôn thổi phồng tỷ suất tử vong của công nhân cao hơn thật"
    ],
    "answer": 0,
    "explanation": "Trang 74 liệt kê 4 ý cho Nhóm so sánh bên ngoài (Dân số chung): Dữ kiện sẵn có (chết, ung thư); Khả năng ước lượng non; Hiệu ứng công nhân khỏe mạnh; Biến số gây nhiễu khó thu thập."
  },
  {
    "id": "b5-36",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Trong bảng tổng kết lý giải kết quả nghiên cứu thuần tập (Trang 78), ba yếu tố phải xem xét lần lượt và công cụ tương ứng để kiểm soát/đánh giá là:",
    "options": [
      "Chỉ có duy nhất sai lệch hồi tưởng",
      "Tỉ số, tỉ lệ và tỉ suất",
      "Cơ hội/Chance (Kiểm định thống kê); Yếu tố gây nhiễu/Confounder (Phân tầng); Sai lệch/Bias (Xếp lộn nhóm PN, mất dấu)",
      "Mù đơn, mù đôi và mù ba"
    ],
    "answer": 2,
    "explanation": "Trang 78: Cơ hội (Kiểm định thống kê), Yếu tố gây nhiễu (Phân tầng), Sai lệch (xếp lộn nhóm PN, mất dấu)."
  },
  {
    "id": "b5-37",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Tính cỡ mẫu nghiên cứu thuần tập (Trang 82): So sánh tỷ lệ mắc bệnh giữa nhóm phơi nhiễm dự kiến p₁ = 0,20 và nhóm không phơi nhiễm p₂ = 0,10, với α = 0,05 (Z = 1,96) và độ mạnh Power = 80% (Z_(1−β) = 0,842). Cỡ mẫu tối thiểu cho MỖI NHÓM là:",
    "options": [
      "n = 329 mỗi nhóm",
      "n = 120 mỗi nhóm",
      "n = 187 mỗi nhóm",
      "n = 200 mỗi nhóm"
    ],
    "answer": 3,
    "explanation": "P̄ = (0,20+0,10)/2 = 0,15. n = [1,96√(2×0,15×0,85) + 0,842√(0,20×0,80 + 0,10×0,90)]² / (0,20 − 0,10)² = [0,9898 + 0,4210]² / 0,01 = 199,04 ≈ 200 mỗi nhóm."
  },
  {
    "id": "b5-38",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Với cùng bài toán thuần tập trên (p₁ = 0,20; p₂ = 0,10; α = 0,05), nếu nhà nghiên cứu muốn tăng độ mạnh Power lên 95% (Z_(1−β) = 1,645), cỡ mẫu tối thiểu cho mỗi nhóm tăng lên bao nhiêu?",
    "options": [
      "n = 263 mỗi nhóm",
      "n = 450 mỗi nhóm",
      "n = 329 mỗi nhóm",
      "n = 200 mỗi nhóm"
    ],
    "answer": 2,
    "explanation": "n = [1,96√(2×0,15×0,85) + 1,645√(0,16 + 0,09)]² / 0,01 = [0,9898 + 0,8225]² / 0,01 = 328,44 ≈ 329 người mỗi nhóm."
  },
  {
    "id": "b5-39",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Một nhóm điều tra muốn biết liệu những người từng bị phơi nhiễm phóng xạ sau sự cố nhà máy điện (một phơi nhiễm rất hiếm gặp trong cộng đồng) có tăng tỷ suất ung thư tuyến giáp, ung thư máu và đục thủy tinh thể sau 15 năm không. Thiết kế tối ưu nhất là:",
    "options": [
      "Nghiên cứu thuần tập (xuất phát từ nhóm phơi nhiễm đặc biệt – công nhân/cư dân vùng sự cố và nhóm không phơi nhiễm tương đương)",
      "Báo cáo 1 ca bệnh",
      "Nghiên cứu cắt ngang một lần",
      "Nghiên cứu tương quan theo tỉnh"
    ],
    "answer": 0,
    "explanation": "Thuần tập là thiết kế ưu việt nhất khi PHƠI NHIỄM HIẾM và cần theo dõi ĐỒNG THỜI NHIỀU HẬU QUẢ sức khỏe."
  },
  {
    "id": "b5-40",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu thuần tập theo dõi 1.000 người ban đầu (500 E+, 500 E−) trong 10 năm, kết quả chỉ còn theo dõi được 380 người ở nhóm E+ (mất dấu 24%) và 480 người ở nhóm E− (mất dấu 4%). Vấn đề phương pháp luận nghiêm trọng nhất ở đây là gì?",
    "options": [
      "Sai lệch do dùng mẫu số năm-người",
      "Sai số cơ hội do cỡ mẫu ban đầu không tròn số",
      "Sai lệch chọn lựa do mất dấu theo dõi quá cao (> 10%) và chênh lệch giữa hai nhóm, đe dọa tính giá trị của RR",
      "Không có vấn đề gì vì vẫn còn 860 người"
    ],
    "answer": 2,
    "explanation": "Tỷ lệ mất dấu > 10% (nhất là mất dấu khác biệt giữa nhóm E+ 24% và E− 4%) dễ gây sai lệch lựa chọn nghiêm trọng trong nghiên cứu thuần tập."
  },
  {
    "id": "b5-41",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu thuần tập tìm mối liên quan giữa Béo phì và Nhồi máu cơ tim, nếu có người đề xuất phân tầng theo \"Tăng huyết áp\" để kiểm soát nhiễu. Tuy nhiên Tăng huyết áp nằm trên con đường cơ chế bệnh sinh: Béo phì → Tăng huyết áp → Nhồi máu cơ tim. Vậy Tăng huyết áp là gì?",
    "options": [
      "Sai lệch hồi tưởng",
      "Yếu tố trung gian (không phải yếu tố gây nhiễu; không nên hiệu chỉnh như nhiễu thông thường)",
      "Yếu tố gây nhiễu điển hình cần ghép cặp",
      "Sai số ngẫu nhiên do cỡ mẫu nhỏ"
    ],
    "answer": 1,
    "explanation": "Theo tiêu chuẩn trang 81 & 125: Biến nhiễu KHÔNG được nằm trên đường nhân quả E → D. Nếu hiệu chỉnh biến trung gian sẽ làm mất/che lấp tác động thật của E lên D."
  },
  {
    "id": "b5-42",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu thuần tập ghi nhận RR_thô = 3,00. Khi phân tầng theo giới tính, thu được RR_MH = 2,10. Tính độ thay đổi tương đối %Δ và cho biết giới tính có phải là yếu tố gây nhiễu không:",
    "options": [
      "%Δ = |3,00 − 2,10| / 3,00 = 30% nhưng vẫn báo cáo RR_thô",
      "%Δ = 0,90% < 10% → Không phải nhiễu",
      "Không thể kết luận vì chưa tính OR",
      "%Δ = |3,00 − 2,10| / 2,10 = 42,9% ≥ 10% → Có yếu tố gây nhiễu, phải báo cáo RR_MH = 2,10"
    ],
    "answer": 3,
    "explanation": "Công thức trang 82: %Δ = |Measure_crude − Measure_adj| / Measure_adj = |3,00 − 2,10| / 2,10 = 0,90 / 2,10 = 42,86% ≥ 10% → Giới tính là yếu tố gây nhiễu."
  },
  {
    "id": "b5-43",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Nghiên cứu đoàn hệ về xơ gan ở người nhiễm viêm gan virus B: Nhóm nhiễm VGB (400 người) theo dõi 5 năm có 32 ca xơ gan; Nhóm không nhiễm VGB (800 người) theo dõi 5 năm có 8 ca xơ gan. Tính nguy cơ tích lũy 5 năm ở 2 nhóm và RR:",
    "options": [
      "r₁ = 8,0% ; r₀ = 1,0% ; RR = 8,0",
      "r₁ = 3,2% ; r₀ = 0,8% ; RR = 4,0",
      "r₁ = 4,0% ; r₀ = 1,0% ; RR = 4,0",
      "r₁ = 8,0% ; r₀ = 2,0% ; RR = 4,0"
    ],
    "answer": 0,
    "explanation": "r₁ = 32/400 = 0,08 (8%); r₀ = 8/800 = 0,01 (1%). RR = 0,08 / 0,01 = 8,0."
  },
  {
    "id": "b5-44",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "So sánh về \"tính phù hợp giữa bệnh hiếm và phơi nhiễm hiếm\": Nghiên cứu thuần tập và Nghiên cứu bệnh chứng trái ngược nhau như thế nào?",
    "options": [
      "Cả hai đều phù hợp với bệnh cực hiếm như nhau",
      "Cả hai đều không nghiên cứu được phơi nhiễm hiếm",
      "Thuần tập phù hợp PHƠI NHIỄM HIẾM, kém hiệu quả với bệnh hiếm; Bệnh chứng phù hợp BỆNH HIẾM, kém hiệu quả với phơi nhiễm hiếm",
      "Thuần tập phù hợp bệnh hiếm; Bệnh chứng phù hợp phơi nhiễm hiếm"
    ],
    "answer": 2,
    "explanation": "Đây là nguyên tắc chọn thiết kế cực kỳ hay thi: Thuần tập chọn theo phơi nhiễm (rất hợp khi phơi nhiễm hiếm ở nhóm đặc biệt); Bệnh chứng chọn theo bệnh (rất hợp khi bệnh hiếm)."
  },
  {
    "id": "b5-45",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Một người mới nhập viện điều trị nhồi máu cơ tim được đưa nhầm vào nhóm \"chưa có bệnh tim mạch\" ở thời điểm xuất phát t₀ của nghiên cứu thuần tập. Sai sót này gây ra loại sai lệch nào?",
    "options": [
      "Sai lệch do không chuẩn hóa gián tiếp",
      "Sai số cơ hội do Z = 1,96",
      "Hiệu ứng công nhân khỏe mạnh",
      "Sai lệch phân loại / xếp lộn nhóm (nếu xếp nhầm tình trạng bệnh hoặc nhóm phơi nhiễm lúc ban đầu)"
    ],
    "answer": 3,
    "explanation": "Nếu tại t₀ không sàng lọc loại trừ kỹ những người đã mắc bệnh hoặc xếp lộn nhóm PN, sẽ gây sai lệch phân loại (misclassification bias)."
  },
  {
    "id": "b5-46",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu thuần tập về chế độ ăn giàu chất xơ và nguy cơ ung thư đại trực tràng, các đối tượng khỏe mạnh lúc ban đầu được đo khẩu phần ăn bằng nhật ký 7 ngày (tiến cứu) rồi theo dõi 12 năm. Cách thu thập số liệu phơi nhiễm này thuộc nguồn nào và ưu điểm gì so với bệnh chứng?",
    "options": [
      "Số liệu sinh thái tổng hợp theo quốc gia",
      "Số liệu sơ cấp đo trước khi phát bệnh, giúp loại trừ sai lệch hồi tưởng do bệnh nhân nhớ nhầm sau khi biết mình bị ung thư",
      "Số liệu dễ gây sai lệch hồi tưởng hơn bệnh chứng",
      "Số liệu thứ cấp lấy từ giấy chứng tử"
    ],
    "answer": 1,
    "explanation": "Thuần tập tiến cứu đo phơi nhiễm bằng số liệu sơ cấp trước khi bệnh xuất hiện nên tránh được sai lệch hồi tưởng và đảm bảo trình tự thời gian nhân–quả rõ ràng."
  },
  {
    "id": "b5-47",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Theo dõi đoàn hệ theo thời gian-người: Nhóm uống rượu nhiều có 18 ca viêm tụy cấp trên 3.000 năm-người; Nhóm không uống rượu có 12 ca trên 6.000 năm-người. Tính Rate Ratio (RR) và số ca tăng thêm trên 1.000 năm-người (AR):",
    "options": [
      "RR = 3,0 ; AR = 4,0 / 1.000 năm-người",
      "RR = 1,5 ; AR = 2,0 / 1.000 năm-người",
      "RR = 3,0 ; AR = 6,0 / 1.000 năm-người",
      "RR = 2,0 ; AR = 4,0 / 1.000 năm-người"
    ],
    "answer": 0,
    "explanation": "r₁ = 18/3.000 = 6/1.000 năm-người; r₀ = 12/6.000 = 2/1.000 năm-người. RR = 6/2 = 3,0; AR = 6 − 2 = 4,0 / 1.000 năm-người."
  },
  {
    "id": "b5-48",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Nghiên cứu sức khỏe điều dưỡng (Nurses’ Health Study, bắt đầu năm 1976) được nêu trong slide trang 71 thuộc loại thiết kế nào?",
    "options": [
      "Báo cáo loạt ca bệnh hiếm",
      "Nghiên cứu thuần tập (Cohort study)",
      "Nghiên cứu tương quan sinh thái",
      "Thử nghiệm thực địa không nhóm chứng"
    ],
    "answer": 1,
    "explanation": "Trang 71 liệt kê 3 nghiên cứu thuần tập kinh điển: Nghiên cứu sức khỏe điều dưỡng (1976), Nghiên cứu tim mạch Framingham (1948), Nghiên cứu thuần tập 2000."
  },
  {
    "id": "b5-49",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Khi phân tích kết quả một nghiên cứu thuần tập trên công nhân hầm mỏ, bạn thấy tất cả công nhân được đưa vào nghiên cứu đều khỏe mạnh lúc tuyển dụng. Nếu dùng dân số chung cả nước làm nhóm đối chứng bên ngoài và thấy SMR tử vong chung của thợ mỏ = 0,85, bạn cần nghĩ ngay đến khả năng nào?",
    "options": [
      "Do dùng phân bổ ngẫu nhiên",
      "Hiệu ứng công nhân khỏe mạnh che lấp một phần nguy cơ nghề nghiệp thật sự (vì người lao động khỏe hơn mặt bằng dân số chung)",
      "Làm việc trong hầm mỏ giúp kéo dài tuổi thọ",
      "Do tính nhầm công thức của OR"
    ],
    "answer": 1,
    "explanation": "Hiệu ứng công nhân khỏe mạnh thường làm tỷ suất tử vong ở nhóm lao động thấp hơn dân số chung (SMR < 1), dễ gây ước lượng non tác hại nghề nghiệp."
  },
  {
    "id": "b5-50",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Khi bạn có hai nhóm đoàn hệ (có phơi nhiễm và không phơi nhiễm) nhưng số lượng đối tượng vào ra và thời gian theo dõi của từng cá thể rất khác nhau, bạn phải lập bảng 2×2 phân tích theo chỉ số nào?",
    "options": [
      "Tỷ suất mật độ mới mắc theo Tổng thời gian-người (PY₁ và PY₀) để tính Rate Ratio (RR)",
      "Tỷ suất chết trẻ em IMR",
      "Tỷ lệ hiện mắc thời điểm tại cuối năm",
      "Tỷ số số chênh ghép cặp b/c"
    ],
    "answer": 0,
    "explanation": "Khi thời gian theo dõi từng người không đồng nhất (dân số mở), bắt buộc dùng mẫu số thời gian-người (Person-Years / Person-Days) để tính Rate và Rate Ratio."
  },
  {
    "id": "b5-51",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Trong sơ đồ \"Phân loại thiết kế nghiên cứu\" tổng hợp ở trang 70, ba thiết kế thuộc nhóm DTH Phân tích và DTH Can thiệp lần lượt là:",
    "options": [
      "Phân tích: Tương quan và Cắt ngang; Can thiệp: Báo cáo ca bệnh",
      "Phân tích: Báo cáo loạt ca; Can thiệp: Bệnh–Chứng",
      "Phân tích: Thử nghiệm lâm sàng; Can thiệp: Thuần tập",
      "Phân tích: Bệnh–Chứng và Thuần tập; Can thiệp: Thử nghiệm lâm sàng, Thử nghiệm thực địa và Can thiệp cộng đồng"
    ],
    "answer": 3,
    "explanation": "Bảng trang 70: Mô tả (Tương quan, Báo cáo một ca, Loạt ca, Cắt ngang mô tả); Phân tích (Bệnh-Chứng, Thuần tập); Can thiệp (Thử nghiệm lâm sàng, Thử nghiệm thực địa, Can thiệp cộng đồng)."
  },
  {
    "id": "b5-52",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Trong tháp mức độ bằng chứng khoa học (Trang 69), đứng ngay trên Thử nghiệm lâm sàng ngẫu nhiên (RCTs) ở đỉnh tháp có giá trị cao nhất là thiết kế nào?",
    "options": [
      "Nghiên cứu thuần tập",
      "Nghiên cứu trong phòng thí nghiệm (In Vitro)",
      "Tổng quan hệ thống / Phân tích gộp (Systematic Reviews / Meta-Analyses)",
      "Nghiên cứu bệnh chứng"
    ],
    "answer": 2,
    "explanation": "Trang 69: Đỉnh tháp bằng chứng là Systematic Reviews / Meta-Analyses, ngay dưới là RCTs, rồi đến Cohort Studies."
  },
  {
    "id": "b5-53",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong bài tập Xe B vs Xe A (Trang 79–81): Tại sao khi gộp chung không phân tầng thì Xe B có tỷ lệ tai nạn cao gấp 2,10 lần Xe A (RR_crude = 2,10), nhưng khi tách riêng hai tầng tuổi (< 25 và 25+) thì RR mỗi tầng chỉ còn 1,02 và 1,36 (RR_MH = 1,13)?",
    "options": [
      "Vì Xe B được người trẻ < 25 tuổi lái rất nhiều (400/800 = 50% so với Xe A chỉ 120/800 = 15%), mà nhóm < 25 tuổi vốn có tỷ lệ tai nạn rất cao (~42%) bất kể chạy xe nào → Tuổi gây nhiễu thổi phồng RR của Xe B",
      "Vì xe A chỉ bán cho người dưới 25 tuổi",
      "Vì số lượng chủ xe B ban đầu nhiều hơn xe A",
      "Vì xe B có phanh kém hơn ở tuổi 25+ gấp 5 lần"
    ],
    "answer": 0,
    "explanation": "Tuổi < 25 vừa liên quan loại xe (hay đi Xe B hơn) vừa là yếu tố nguy cơ mạnh gây tai nạn → đáp ứng đủ tiêu chuẩn yếu tố nhiễu."
  },
  {
    "id": "b5-54",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Một bệnh viện muốn đánh giá xem bệnh nhân suy tim có rung nhĩ khi nhập viện (E+) so với không rung nhĩ (E−) có tỷ lệ tái nhập viện và tử vong sau 2 năm cao hơn hay không. Trong 4 thiết kế sau, thiết kế nào phù hợp và cho biết trực tiếp nguy cơ tích lũy 2 năm?",
    "options": [
      "Nghiên cứu cắt ngang một thời điểm",
      "Báo cáo 1 ca bệnh",
      "Nghiên cứu tương quan sinh thái",
      "Nghiên cứu thuần tập tiến cứu (hoặc hồi cứu nếu hồ sơ 2 năm đã hoàn tất)"
    ],
    "answer": 3,
    "explanation": "Theo dõi 2 nhóm bệnh nhân (E+ rung nhĩ và E− không rung nhĩ) trong 2 năm để đo tỷ lệ biến cố tái nhập viện/tử vong là thiết kế Thuần tập lâm sàng."
  },
  {
    "id": "b5-55",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu thuần tập về phơi nhiễm chì nghề nghiệp và suy thận mạn ở công nhân nhà máy ắc quy, nhóm phơi nhiễm (những người tiếp xúc chì nồng độ cao) là \"nhóm đặc biệt\". Nếu tác giả chọn nhóm so sánh là dân số nam giới toàn thành phố làm nhóm so sánh bên ngoài, nhược điểm lớn nào dễ xảy ra?",
    "options": [
      "Công nhân ắc quy luôn yếu hơn người bệnh nằm liệt giường trong thành phố",
      "Làm biến mất hoàn toàn kết cục suy thận",
      "Hiệu ứng công nhân khỏe mạnh và khó thu thập/chuẩn hóa các yếu tố gây nhiễu như hút thuốc, uống rượu hay chế độ khám sức khỏe định kỳ giữa công nhân và dân số chung",
      "Không có số liệu tử vong của thành phố"
    ],
    "answer": 2,
    "explanation": "Trang 74: Nhóm so sánh bên ngoài (dân số chung) dễ bị hiệu ứng công nhân khỏe mạnh, ước lượng non và thiếu biến số gây nhiễu."
  },
  {
    "id": "b5-56",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Ưu điểm của việc sử dụng \"Nhóm so sánh bên trong\" (Internal comparison group, như chia 5 mức Cholesterol trong đoàn hệ Framingham – Trang 74) là gì?",
    "options": [
      "Các đối tượng xuất phát từ cùng một quần thể, được đo lường và theo dõi bằng cùng một quy trình/công cụ, giảm tối đa sai lệch chọn lựa và hiệu ứng công nhân khỏe mạnh",
      "Không cần thu thập thông tin về phơi nhiễm",
      "Không cần tính RR",
      "Luôn tiết kiệm thời gian hơn nghiên cứu cắt ngang"
    ],
    "answer": 0,
    "explanation": "Trang 74–75: Nhóm so sánh bên trong giúp đạt độ tương đồng cao nhất về mọi yếu tố ngoại trừ mức độ phơi nhiễm."
  },
  {
    "id": "b5-57",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Hai nghiên cứu thuần tập tìm hiểu mối liên quan giữa làm việc ca đêm và đái tháo đường: Nghiên cứu A theo dõi tiến cứu từ 2026–2036; Nghiên cứu B dựa vào hồ sơ chấm công năm 2010–2015 và hồ sơ bảo hiểm y tế đến 2025. Nhận định nào đúng khi so sánh A và B?",
    "options": [
      "Cả hai đều không tính được RR",
      "Nghiên cứu A là thử nghiệm lâm sàng có đối chứng",
      "Nghiên cứu A (tiến cứu) tốn thời gian và tiền bạc hơn nhưng chất lượng số liệu tốt và ít sai lệch xếp lộn nhóm hơn; Nghiên cứu B (hồi cứu) nhanh và rẻ hơn nhưng phụ thuộc tính sẵn có/đầy đủ của hồ sơ cũ",
      "Nghiên cứu B là nghiên cứu bệnh chứng"
    ],
    "answer": 2,
    "explanation": "Trang 75 & 78: Tiến cứu ít sai lệch nhưng tốn tiền & thời gian; Hồi cứu nhanh hơn nhưng cần tính sẵn có của số liệu thứ cấp và dễ xếp lộn nhóm."
  },
  {
    "id": "b5-58",
    "lesson": 5,
    "source": "exam",
    "type": "formula",
    "question": "Trong công thức cỡ mẫu Nghiên cứu thuần tập (Trang 82), đại lượng P̄ (P gạch ngang) được tính bằng công thức nào?",
    "options": [
      "P̄ = √(p₁ × p₂)",
      "P̄ = (p₁ + p₂) / 2",
      "P̄ = (p₁ − p₂) / 2",
      "P̄ = p₁ × p₂"
    ],
    "answer": 1,
    "explanation": "Trang 82: P̄ = (P₁ + P₂) / 2 với P₁ là tỷ lệ bệnh nhóm có phơi nhiễm và P₂ là tỷ lệ bệnh nhóm không phơi nhiễm."
  },
  {
    "id": "b5-59",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Khi thiết kế một nghiên cứu thuần tập tìm hiểu mối liên quan giữa hút thuốc lá điện tử (E) và tổn thương phổi cấp (D), yếu tố nào sau đây cần được chọn làm tiêu chuẩn nhận vào tại thời điểm ban đầu t₀?",
    "options": [
      "Chỉ tuyển những bệnh nhân đã nhập viện vì suy hô hấp cấp",
      "Cả nhóm sử dụng thuốc lá điện tử và nhóm không sử dụng đều phải CHƯA có tổn thương phổi cấp tại thời điểm t₀",
      "Không cần kiểm tra tình trạng phổi lúc ban đầu",
      "Chỉ tuyển người không sử dụng thuốc lá điện tử"
    ],
    "answer": 1,
    "explanation": "Đặc trưng cốt lõi của thuần tập là tại t₀ tất cả đối tượng phải chưa mắc bệnh nghiên cứu để đảm bảo phát hiện CA MỚI MẮC theo trình tự thời gian."
  },
  {
    "id": "b5-60",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu thuần tập tiến cứu kéo dài 10 năm về béo phì và thoái hóa khớp gối, cứ mỗi 2 năm nhóm nghiên cứu mất liên lạc thêm khoảng 3% đối tượng (tổng cộng mất dấu 15% sau 10 năm), trong đó phần lớn người bỏ cuộc ở nhóm béo phì là do đau khớp nặng phải chuyển đi nơi khác sống với con cái. Sai lệch mất dấu này ảnh hưởng thế nào đến kết quả RR?",
    "options": [
      "Làm tăng vọt giả tạo RR lên gấp 10 lần",
      "Tự động loại bỏ được bằng cách tăng cỡ mẫu ban đầu mà không cần cải thiện theo dõi",
      "Làm đánh giá thấp giả tạo (ước lượng non) nguy cơ thoái hóa khớp ở nhóm béo phì, vì những người bỏ cuộc mang tỷ lệ bệnh thực tế cao đã không được ghi nhận vào tử số",
      "Không ảnh hưởng gì vì vẫn còn 85% mẫu"
    ],
    "answer": 2,
    "explanation": "Mất dấu > 10% và mang tính hệ thống (người bệnh nặng dễ bỏ cuộc) làm sai lệch nghiêm trọng kết quả nghiên cứu thuần tập."
  },
  {
    "id": "b5-61",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Khi đọc bảng kết quả thuần tập hồi cứu của Zilberberg và cộng sự về Viêm phổi hạ natri máu (Trang 77): Tại sao chỉ số \"Thời gian nằm ICU ± SD\" (6,3 ± 5,6 vs 5,3 ± 5,1 ngày) có giá trị p = 0,069 được xem là chưa có ý nghĩa thống kê, trong khi \"Tỉ lệ phải thở máy\" (10,0% vs 6,3%) có p < 0,001 lại có ý nghĩa thống kê?",
    "options": [
      "Vì ngưỡng bác bỏ H₀ thông thường là α = 0,05: p = 0,069 > 0,05 (chưa đủ bằng chứng bác bỏ cơ hội), còn p < 0,001 < 0,05 (có ý nghĩa thống kê rõ rệt)",
      "Vì biến thời gian nằm ICU không thể so sánh trong thuần tập",
      "Vì p càng lớn thì sự khác biệt càng mạnh",
      "Vì 10,0% nhỏ hơn 6,3%"
    ],
    "answer": 0,
    "explanation": "Áp dụng ngưỡng p < 0,05 để loại trừ vai trò của sai số cơ hội (Chance) trong nghiên cứu thuần tập."
  },
  {
    "id": "b5-62",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Trong bốn tình huống nghiên cứu dưới đây, tình huống nào PHÙ HỢP NHẤT để chọn thiết kế Thuần tập thay vì Bệnh chứng hoặc Cắt ngang?",
    "options": [
      "Điều tra nhanh tỷ lệ kiến thức – thực hành rửa tay của người dân trong 1 tuần",
      "So sánh hiệu lực hai phác đồ kháng sinh bằng phân bổ ngẫu nhiên",
      "Tìm hiểu các yếu tố liên quan một bệnh tim bẩm sinh cực hiếm có tỷ lệ 1/50.000 trẻ sinh sống",
      "Theo dõi một nhóm công nhân nhà máy lọc dầu bị phơi nhiễm benzen hiếm gặp trong 15 năm để khảo sát đồng thời nguy cơ mắc nhiều loại ung thư máu"
    ],
    "answer": 3,
    "explanation": "Phơi nhiễm hiếm (tiếp xúc benzen nghề nghiệp) + cần theo dõi nhiều kết cục mới mắc theo trình tự thời gian rõ ràng là thế mạnh tuyệt đối của Thuần tập."
  },
  {
    "id": "b5-63",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Vì sao nghiên cứu thuần tập thường KHÔNG phù hợp để nghiên cứu một bệnh cực hiếm (tỷ suất mới mắc 1/100.000/năm) có thời kỳ tiềm ẩn 20 năm?",
    "options": [
      "Vì không thể xếp nhóm theo phơi nhiễm đối với bệnh hiếm",
      "Vì phải theo dõi một đoàn hệ khổng lồ hàng trăm nghìn người trong suốt 20 năm mới hy vọng thu được vài chục ca bệnh, cực kỳ tốn kém và dễ mất dấu",
      "Vì nghiên cứu thuần tập không tính được tỷ lệ mới mắc",
      "Vì thuần tập chỉ theo dõi được tối đa 1 tháng"
    ],
    "answer": 1,
    "explanation": "Trang 78: Nhược điểm chính của Thuần tập là không phù hợp cho bệnh hiếm và tốn tiền, tốn thời gian hơn các thiết kế khác."
  },
  {
    "id": "b5-64",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Khi kiểm tra một biến C khả nghi gây nhiễu bằng phân tầng Mantel–Haenszel, nếu kết quả thu được RR_thô = 2,40; RR_tầng1 = 2,35; RR_tầng2 = 2,45 và RR_MH = 2,38, bạn rút ra kết luận gì?",
    "options": [
      "%Δ = |2,40 − 2,38| / 2,38 = 0,84% < 10%, nên biến C KHÔNG phải là yếu tố gây nhiễu; có thể báo cáo RR_thô (hoặc đều tương đương ~2,4)",
      "Biến C là yếu tố gây nhiễu cực mạnh",
      "Nghiên cứu mắc sai lệch lựa chọn",
      "Phải chia đôi RR_thô còn 1,20"
    ],
    "answer": 0,
    "explanation": "Sự khác biệt giữa RR thô (2,40) và RR hiệu chỉnh (2,38) dưới 10% (và RR từng tầng gần như giống hệt nhau) chứng tỏ C không gây nhiễu."
  },
  {
    "id": "b5-65",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong quá trình theo dõi đoàn hệ 5 năm giữa nhóm uống cà phê (E+) và không uống cà phê (E−) để xem tỷ suất rối loạn nhịp tim, bác sĩ khám định kỳ vô tình chỉ đo điện tâm đồ Holter 24h cho nhóm E+ còn nhóm E− chỉ hỏi triệu chứng lâm sàng. Sai lệch gì chắc chắn xảy ra?",
    "options": [
      "Sai lệch thông tin / chẩn đoán (không áp dụng phương pháp phát hiện bệnh giống nhau cho hai nhóm PN và không PN)",
      "Hiệu ứng công nhân khỏe mạnh",
      "Sai lệch do chọn chứng bệnh viện",
      "Ngụy biện sinh thái"
    ],
    "answer": 0,
    "explanation": "Trang 75 nhấn mạnh khi thu thập số liệu thuần tập phải \"Áp dụng giống nhau cho cả hai nhóm: PN và không PN\". Đo Holter kỹ hơn cho nhóm E+ sẽ phát hiện nhiều ca rối loạn nhịp thầm lặng hơn giả tạo."
  },
  {
    "id": "b5-66",
    "lesson": 5,
    "source": "exam",
    "type": "formula",
    "question": "Trong công thức cỡ mẫu thuần tập trang 82: khi hiệu số kỳ vọng giữa hai nhóm (p₁ - p₂) TĂNG lên gấp đôi (ví dụ từ 0,10 lên 0,20, tức sự khác biệt giữa 2 nhóm rõ rệt hơn nhiều), cỡ mẫu tối thiểu cần cho mỗi nhóm thay đổi như thế nào?",
    "options": [
      "Giữ nguyên không đổi",
      "Tăng lên gấp 4 lần",
      "Giảm đi rõ rệt (khoảng 3–4 lần vì (p₁ - p₂)² nằm ở mẫu số)",
      "Tăng gấp đôi"
    ],
    "answer": 2,
    "explanation": "Khoảng cách (p₁ - p₂) càng lớn thì càng dễ phát hiện khác biệt nên cần cỡ mẫu ít hơn nhiều."
  },
  {
    "id": "b5-67",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Ý nghĩa thực sự của khái niệm \"Thuần tập\" (Cohort) bắt nguồn từ từ gốc Latinh nào trong bài giảng (Trang 70)?",
    "options": [
      "Một loại bệnh dịch hạch ở La Mã",
      "Một bảng số ngẫu nhiên",
      "Một phương pháp tiêm chủng",
      "Đơn vị quân đội La Mã cổ đại gồm 300–600 người lính cùng tiến bước — trong dịch tễ chỉ một tập hợp người có chung một đặc điểm cùng được theo dõi qua thời gian"
    ],
    "answer": 3,
    "explanation": "Trang 70: Hình ảnh lính La Mã (300–600 người) minh họa ý nghĩa Cohort = Thuần tập / Đoàn hệ."
  },
  {
    "id": "b5-68",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu thuần tập về sử dụng thuốc tránh thai và huyết khối tĩnh mạch sâu, một phụ nữ lúc đầu thuộc nhóm không sử dụng (E−), sau 2 năm chuyển sang dùng thuốc (E+) nhưng bảng phân tích vẫn cố định xếp người này ở E− suốt 10 năm. Nếu có nhiều người chuyển trạng thái như vậy, cách tính chính xác hơn là:",
    "options": [
      "Xếp cả hai khoảng thời gian vào E+",
      "Phân tích theo thời gian-người phơi nhiễm (đóng góp năm-người vào nhóm E− trong 2 năm đầu và vào nhóm E+ trong 8 năm sau) để tránh sai lệch xếp lộn nhóm phơi nhiễm",
      "Chuyển sang dùng hệ số mùa dịch",
      "Loại bỏ hết tất cả phụ nữ khỏi nghiên cứu"
    ],
    "answer": 1,
    "explanation": "Tính năm-người phơi nhiễm động giúp khắc phục tình trạng đối tượng thay đổi phơi nhiễm trong quá trình theo dõi dài hạn."
  },
  {
    "id": "b5-69",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Nếu trong cùng một bài toán thuần tập, tầng 1 (Nam) có RR₁ = 3,5 còn tầng 2 (Nữ) có RR₂ = 0,8 (ngược chiều nhau hoàn toàn), bên cạnh việc tính RR_MH ta cần lưu ý khái niệm gì?",
    "options": [
      "Do sai lệch hồi tưởng ở nữ giới",
      "Chứng tỏ biến giới tính không liên quan gì",
      "Có sự tương tác / biến đổi hiệu quả (effect modification) theo giới tính — nên trình bày riêng kết quả theo từng tầng Nam và Nữ thay vì chỉ gộp chung một con số duy nhất",
      "Phải cộng hai số lại chia đôi"
    ],
    "answer": 2,
    "explanation": "Khi mức độ/chiều hướng kết hợp RR ở các tầng khác biệt rõ rệt (effect modification), việc báo cáo tách riêng từng tầng mang lại thông tin lâm sàng chính xác hơn gộp một số MH."
  },
  {
    "id": "b5-70",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Nhìn sơ đồ thuần tập tiến cứu (Trang 71): Dân số nghiên cứu chưa mắc bệnh chia làm PN+ và PN−, theo dõi từ t₀ đến t₁ thu được 4 nhóm kết quả (B+ và B− trong mỗi nhánh). Tỷ số nào sau đây dùng để tính RR của nghiên cứu này?",
    "options": [
      "Tổng số B+ chia cho tổng dân số nghiên cứu",
      "Tỷ lệ B+ trong nhánh PN+ chia cho tỷ lệ B+ trong nhánh PN−",
      "Số ca B− chia cho số ca B+",
      "Tỷ lệ PN+ trong nhóm B+ chia cho tỷ lệ PN+ trong nhóm B−"
    ],
    "answer": 1,
    "explanation": "Trang 71: P(D+|E+) ~ P(D+|E-) → RR = r₁ / r₀ (nguy cơ bệnh ở nhánh PN+ chia nguy cơ bệnh ở nhánh PN−)."
  },
  {
    "id": "b5-71",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Chiều hướng nghiên cứu đặc trưng của Nghiên cứu Thuần tập (Cohort study) đi từ điểm nào đến điểm nào?",
    "options": [
      "Đi từ Bệnh (Bệnh và Chứng) hỏi ngược về tiền sử Phơi nhiễm trong quá khứ",
      "Đo cả Phơi nhiễm và Bệnh tại đúng một thời điểm duy nhất không theo dõi",
      "Đi từ Phơi nhiễm (E+ và E−) theo dõi theo thời gian để ghi nhận Bệnh/Hậu quả (D+ và D−)",
      "Can thiệp điều trị ngẫu nhiên ngay tại phòng thí nghiệm động vật"
    ],
    "answer": 2,
    "explanation": "Thuần tập (dù tương lai hay hồi cứu) đều phân nhóm theo tình trạng phơi nhiễm ban đầu ở người chưa mắc bệnh, rồi theo dõi hướng tới tương lai xem ai phát sinh bệnh."
  },
  {
    "id": "b5-72",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Sự khác biệt duy nhất giữa Thuần tập tương lai (Prospective cohort) và Thuần tập hồi cứu (Retrospective/Historical cohort) là gì?",
    "options": [
      "Thuần tập hồi cứu đi từ nhóm bệnh và nhóm chứng nên chỉ tính được OR",
      "Thuần tập tương lai không thể tính được RR mà chỉ tính được AR",
      "Thuần tập hồi cứu luôn có sai lệch chọn mẫu thấp hơn thuần tập tương lai",
      "Ở thuần tập hồi cứu, cả phơi nhiễm quá khứ và bệnh đến hiện tại đều đã xảy ra trước khi nhà nghiên cứu bắt đầu thu thập số liệu (nhưng chiều phân tích vẫn từ phơi nhiễm → bệnh)"
    ],
    "answer": 3,
    "explanation": "Cả hai đều là thiết kế thuần tập (tính được tỷ suất mới mắc và RR). Khác biệt chỉ ở thời điểm khởi đầu nghiên cứu so với thời gian thực của sự kiện phơi nhiễm/bệnh."
  },
  {
    "id": "b5-73",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Nghiên cứu Tim mạch Framingham (Framingham Heart Study, bắt đầu năm 1948 với > 5.200 cư dân khỏe mạnh) thuộc thiết kế nào và đã phát hiện các yếu tố nguy cơ kinh điển của bệnh gì?",
    "options": [
      "Thử nghiệm lâm sàng pha III; chứng minh hiệu quả thuốc chẹn beta",
      "Nghiên cứu cắt ngang 1 ngày; đo tỷ lệ suy dinh dưỡng trẻ em",
      "Thuần tập tương lai (Prospective cohort); xác định tăng huyết áp, cholesterol cao, hút thuốc lá, ĐTĐ là yếu tố nguy cơ bệnh mạch vành (BMV)",
      "Bệnh–chứng hồi cứu; phát hiện virus viêm gan B gây xơ gan"
    ],
    "answer": 2,
    "explanation": "Framingham Heart Study là nghiên cứu thuần tập tương lai kinh điển nhất trong lịch sử y học tim mạch."
  },
  {
    "id": "b5-74",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Nghiên cứu Sức khỏe Điều dưỡng (Nurses’ Health Study, 1976 với 121.700 nữ điều dưỡng ở Mỹ) chọn nghề điều dưỡng làm đoàn hệ nghiên cứu chủ yếu nhằm lợi ích kỹ thuật nào?",
    "options": [
      "Vì điều dưỡng không chịu ảnh hưởng của yếu tố nhiễu tuổi tác",
      "Vì chi phí khám bệnh của điều dưỡng bằng 0 hoàn toàn",
      "Vì chỉ duy nhất nghề điều dưỡng mới mắc bệnh ung thư vú và tim mạch",
      "Họ có kiến thức y khoa nên khai báo thông tin bệnh tật, dùng thuốc và tuân thủ theo dõi dài hạn chính xác, giảm tỷ lệ mất dấu"
    ],
    "answer": 3,
    "explanation": "Chọn quần thể nghề nghiệp có trình độ y khoa (như British Doctors, Nurses’ Health Study) giúp giảm sai lệch thông tin và tỷ lệ mất theo dõi."
  },
  {
    "id": "b5-75",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Khi nào nghiên cứu Thuần tập được ưu tiên lựa chọn hơn nghiên cứu Bệnh–Chứng?",
    "options": [
      "Khi cần khám phá cùng lúc 25 yếu tố phơi nhiễm khác nhau cho 1 bệnh hiếm",
      "Khi phơi nhiễm HIẾM gặp (ví dụ tiếp xúc phóng xạ, hóa chất đặc biệt), cần đánh giá nhiều hậu quả bệnh từ cùng một phơi nhiễm, hoặc cần tính trực tiếp tỷ suất mới mắc và thiết lập rõ trình tự thời gian",
      "Khi bệnh CỰC KỲ HIẾM gặp với thời gian ủ bệnh 30 năm và ngân sách rất hạn hẹp",
      "Khi muốn có kết quả nhanh trong vòng 2 tuần cho một bệnh mạn tính mới xuất hiện"
    ],
    "answer": 1,
    "explanation": "Thuần tập rất mạnh với phơi nhiễm hiếm (nhờ chủ động tuyển nhóm phơi nhiễm), khảo sát đa hậu quả, chứng minh tính thời gian và tính trực tiếp Incidence/RR/AR."
  },
  {
    "id": "b5-76",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Một nhà nghiên cứu chọn 1.000 công nhân sản xuất hóa chất công nghiệp để theo dõi 15 năm, rồi so sánh tỷ lệ tử vong chung của họ với dân số cả nước cùng độ tuổi và thấy SMR = 78% (thấp hơn dân số chung). Hiện tượng sai lệch đặc trưng này là gì?",
    "options": [
      "Thiên lệch Berkson tại bệnh viện chuyên khoa",
      "Sai lệch nhớ lại hồi cứu do công nhân quên tiền sử phơi nhiễm",
      "Hiệu ứng Rosenthal của người phỏng vấn",
      "Hiệu ứng công nhân khỏe mạnh (Healthy Worker Effect) do so sánh với nhóm chứng ngoại tại (dân số chung vốn gồm cả người bệnh nặng không đi làm được)"
    ],
    "answer": 3,
    "explanation": "Để đi làm nhà máy, công nhân ban đầu phải khỏe mạnh hơn mặt bằng dân số chung. Dùng nhóm chứng nội bộ (công nhân bộ phận không tiếp xúc hóa chất cùng nhà máy) sẽ tránh được sai lệch này."
  },
  {
    "id": "b5-77",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Ba nguồn chọn nhóm KHÔNG phơi nhiễm (nhóm so sánh) trong nghiên cứu thuần tập bao gồm những loại nào?",
    "options": [
      "Chỉ thân nhân cùng huyết thống và hàng xóm của ca bệnh đã mắc",
      "Mẫu ngẫu nhiên các thuốc giả dược ở nhà thuốc",
      "Nhóm so sánh nội bộ (Internal), Nhóm so sánh ngoại tại cùng đặc điểm nghề nghiệp/xã hội (External cohort), và Dân số chung (General population)",
      "Chỉ duy nhất bệnh nhân tử vong tại khoa hồi sức"
    ],
    "answer": 2,
    "explanation": "Nhóm nội bộ (cùng quần thể, ví dụ trong Framingham chia người hút thuốc vs không hút thuốc) thường ít sai lệch nhất; dân số chung dễ vướng Healthy Worker Effect."
  },
  {
    "id": "b5-78",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Theo khuyến cáo trong bài giảng, tỷ lệ mất theo dõi (Loss to follow-up) ở mức nào bắt đầu đe dọa nghiêm trọng đến tính giá trị nội tại của một nghiên cứu thuần tập?",
    "options": [
      "Chỉ khi mất theo dõi trên 90% mới ảnh hưởng đến RR",
      "Mất theo dõi không bao giờ ảnh hưởng nếu dùng năm-người",
      "Mất theo dõi > 10% (đặc biệt khi > 20% hoặc tỷ lệ mất khác nhau giữa nhóm phơi nhiễm và không phơi nhiễm)",
      "Mất theo dõi chỉ cần dưới 50% là luôn vô hại"
    ],
    "answer": 2,
    "explanation": "Mất theo dõi > 10% làm giảm cỡ mẫu và gây sai lệch chọn lọc nghiêm trọng nếu lý do mất dấu liên quan cả phơi nhiễm lẫn nguy cơ mắc bệnh."
  },
  {
    "id": "b5-79",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong thuần tập theo dõi phụ nữ dùng thuốc tránh thai đường uống (OC+) và không dùng (OC−), bác sĩ siêu âm kiểm tra kỹ hơn nhiều cho nhóm dùng thuốc vì lo tác dụng phụ huyết khối tĩnh mạch sâu, dẫn đến phát hiện thêm các ca huyết khối nhẹ ở nhóm OC+. Đây là loại sai lệch nào?",
    "options": [
      "Sai lệch tương quan sinh thái",
      "Sai lệch do bệnh hiếm gặp",
      "Sai lệch giám sát / phát hiện (Surveillance / Detection bias — thuộc sai lệch thông tin)",
      "Hiệu ứng công nhân khỏe mạnh"
    ],
    "answer": 2,
    "explanation": "Khi hai nhóm không được theo dõi và chẩn đoán với cùng mức độ kỹ lưỡng (cùng quy trình kiểm tra mù với tình trạng phơi nhiễm), nhóm được soi kỹ hơn sẽ cho RR tăng giả."
  },
  {
    "id": "b5-80",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Vì sao trước khi đưa đối tượng vào đoàn hệ ban đầu của nghiên cứu thuần tập (ví dụ nghiên cứu thuốc lá và ung thư phổi), bước sàng lọc bắt buộc đầu tiên là gì?",
    "options": [
      "Loại bỏ tất cả người hút thuốc lá nặng để làm sạch mẫu",
      "Chọn 50% ca bệnh và 50% người chứng không bệnh ngay từ đầu",
      "Loại bỏ toàn bộ những người ĐÃ mắc bệnh đang nghiên cứu (ung thư phổi) tại thời điểm ban đầu để đảm bảo mọi ca ghi nhận sau này đều là ca MỚI MẮC",
      "Đảm bảo mọi người đều đã từng mắc ung thư phổi trước đó"
    ],
    "answer": 2,
    "explanation": "Thuần tập chỉ theo dõi quần thể CÓ NGUY CƠ (Disease-free at baseline) để tính mới mắc tích lũy hoặc mật độ mới mắc và khẳng định trình tự phơi nhiễm có trước bệnh."
  },
  {
    "id": "b5-81",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Trong phân tích phân tầng theo phương pháp Mantel–Haenszel, công thức kiểm tra một biến thứ ba có phải là Yếu tố nhiễu (Confounder) đáng kể hay không dựa trên độ chênh phần trăm %Δ nào?",
    "options": [
      "%Δ < 1%",
      "Tổng số người ở tầng 1 bằng tổng số người ở tầng 2",
      "RR₁ và RR₂ ở hai tầng phải ngược chiều nhau hoàn toàn",
      "%Δ = |RR_thô − RR_MH| / RR_MH × 100% ≥ 10% (chú ý các tầng có RR tương đồng nhau)"
    ],
    "answer": 3,
    "explanation": "Nếu RR các tầng tương đồng (không có thay đổi hiệu ứng) và %Δ = |RR_crude − RR_MH| / RR_MH ≥ 10%, biến phân tầng là yếu tố nhiễu quan trọng cần báo cáo giá trị hiệu chỉnh RR_MH."
  },
  {
    "id": "b5-82",
    "lesson": 5,
    "source": "slide",
    "type": "case",
    "question": "Khi phân tầng mối liên quan giữa một phơi nhiễm E và bệnh D theo giới tính, thu được RR_nam = 4,2 (KTC 95%: 2,9–6,1) và RR_nữ = 0,7 (KTC 95%: 0,4–1,1). Có nên gộp hai giá trị này thành một con số RR_MH duy nhất để kết luận cho cả hai giới không?",
    "options": [
      "CÓ — chỉ cần lấy trung bình cộng (4,2 + 0,7)/2 = 2,45",
      "CÓ — bắt buộc luôn gộp thành RR_MH duy nhất dù hai tầng khác nhau bao nhiêu",
      "KHÔNG — phải xóa toàn bộ dữ liệu nhóm nữ khỏi bài báo",
      "KHÔNG — đây là Thay đổi hiệu ứng / Tương tác (Effect modification) rõ rệt; phải báo cáo tách riêng RR cho nam và nữ"
    ],
    "answer": 3,
    "explanation": "Khi RR giữa các tầng khác biệt rõ về độ lớn hoặc ngược chiều nhau (tương tác sinh học / effect modification), một chỉ số gộp MH sẽ che lấp bản chất và mất ý nghĩa."
  },
  {
    "id": "b5-83",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Một hãng hàng không muốn điều tra ngay hôm nay xem các phi công làm việc giai đoạn 1995–2005 (có hồ sơ giờ bay bức xạ vũ trụ lưu trữ rất đầy đủ) có tỷ lệ mắc u hắc tố da tính đến năm 2025 cao hơn nhân viên mặt đất cùng hãng giai đoạn đó hay không. Thiết kế nào tối ưu nhất?",
    "options": [
      "Thử nghiệm lâm sàng ngẫu nhiên phân bổ bức xạ vũ trụ cho phi công",
      "Nghiên cứu thuần tập tương lai chờ thêm 20 năm tới năm 2045",
      "Nghiên cứu cắt ngang chỉ hỏi phi công mới tuyển năm 2025",
      "Nghiên cứu thuần tập hồi cứu (Retrospective cohort)"
    ],
    "answer": 3,
    "explanation": "Hồ sơ phơi nhiễm trong quá khứ (1995–2005) và kết cục bệnh (đến 2025) đều đã có sẵn đầy đủ → Thuần tập hồi cứu giúp thu được kết quả như nghiên cứu 20–30 năm chỉ trong vài tháng!"
  },
  {
    "id": "b5-84",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Ưu điểm độc đáo của Nghiên cứu Thuần tập vừa hồi cứu vừa tương lai (Ambidirectional cohort, ví dụ công nhân sau sự cố hóa chất 2015 tiếp tục theo dõi đến 2035) là gì?",
    "options": [
      "Không cần có nhóm chứng không phơi nhiễm",
      "Chỉ dùng cho nghiên cứu bệnh truyền nhiễm ủ bệnh dưới 24 giờ",
      "Đánh giá được cả hậu quả cấp/trung hạn đã xuất hiện từ 2015 đến nay lẫn các bệnh ung thư/mạn tính thời gian tiềm ẩn dài sẽ phát sinh tiếp trong tương lai",
      "Loại bỏ hoàn toàn chi phí theo dõi bệnh nhân"
    ],
    "answer": 2,
    "explanation": "Thiết kế kết hợp tận dụng hồ sơ phơi nhiễm lịch sử và tiếp tục theo dõi dọc cho bệnh mạn tính có độ trễ dài."
  },
  {
    "id": "b5-85",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Trong tháp bằng chứng dịch tễ học quan sát (Observational studies: Tương quan, Cắt ngang, Bệnh–chứng, Thuần tập), thiết kế nào có mức độ bằng chứng nhân–quả cao nhất?",
    "options": [
      "Nghiên cứu bệnh–chứng (Case-control study)",
      "Nghiên cứu thuần tập (Cohort study)",
      "Nghiên cứu cắt ngang (Cross-sectional study)",
      "Nghiên cứu tương quan (Ecological study)"
    ],
    "answer": 1,
    "explanation": "Trong nhóm nghiên cứu quan sát không can thiệp, Thuần tập xác lập rõ trình tự thời gian và đo trực tiếp mới mắc nên đứng trên Bệnh–chứng, Cắt ngang và Mô tả."
  },
  {
    "id": "b5-86",
    "lesson": 5,
    "source": "slide",
    "type": "case",
    "question": "Trong nghiên cứu thuần tập Zilberberg (2008) đã học trên slide (theo dõi bệnh nhân ICU về mở khí quản kéo dài / nhiễm khuẩn và kết cục), nhược điểm hoặc thách thức thường gặp nhất khi phân tích bệnh nhân nằm viện hồi cứu là gì?",
    "options": [
      "Không thể ghi nhận được tuổi của bệnh nhân",
      "Không thể lập bảng 2×2 giữa hai nhóm",
      "Sự hiện diện của các yếu tố nhiễu theo chỉ định (confounding by indication — bệnh nhân nặng hơn dễ được can thiệp hơn) và thiếu dữ liệu hồ sơ không chuẩn hóa",
      "Số ca tử vong nội viện không bao giờ được lưu hồ sơ"
    ],
    "answer": 2,
    "explanation": "Trong thuần tập quan sát lâm sàng, người bệnh nặng hơn dễ nhận điều trị/thủ thuật tích cực hơn → cần hiệu chỉnh đa biến hoặc phân tầng mức độ nặng."
  },
  {
    "id": "b5-87",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Một đoàn hệ nghiên cứu bệnh tim mạch theo dõi 10 năm; cứ mỗi 2 năm các nhà nghiên cứu đo lại tình trạng hút thuốc lá vì nhiều người đã bỏ thuốc giữa chừng. Điều này giúp xử lý hạn chế nào của thuần tập cổ điển?",
    "options": [
      "Giảm sai lệch phân loại phơi nhiễm do tình trạng phơi nhiễm thay đổi theo thời gian (time-varying exposure)",
      "Làm giảm kích thước bảng 2×2 xuống 1 ô",
      "Cho phép bỏ qua hoàn toàn người mất dấu",
      "Biến nghiên cứu thuần tập thành nghiên cứu bệnh chứng"
    ],
    "answer": 0,
    "explanation": "Chỉ đo phơi nhiễm 1 lần lúc ban đầu sẽ phân loại sai những người bỏ thuốc hoặc mới hút trong quá trình theo dõi 10 năm."
  },
  {
    "id": "b5-88",
    "lesson": 5,
    "source": "exam",
    "type": "formula",
    "question": "Trong công thức cỡ mẫu cho nghiên cứu thuần tập với hai tỷ lệ bằng nhau (p₁ ở nhóm phơi nhiễm, p₂ ở nhóm không phơi nhiễm, p̄ = (p₁+p₂)/2): yếu tố nào tăng lên sẽ làm GIẢM cỡ mẫu cần thiết ở mỗi nhóm?",
    "options": [
      "Hiệu số mong đợi |p₁ − p₂| càng lớn (tức sự khác biệt nguy cơ giữa hai nhóm càng rõ rệt)",
      "Tỷ lệ mất dấu dự kiến tăng từ 5% lên 25%",
      "Lực mẫu thống kê (Power = 1 − β) tăng từ 80% lên 95%",
      "Mức ý nghĩa α siết chặt từ 0,05 xuống 0,01"
    ],
    "answer": 0,
    "explanation": "(p₁ − p₂)² nằm ở mẫu số của công thức cỡ mẫu thuần tập: hiệu ứng càng mạnh (chênh lệch p₁ và p₂ lớn) thì càng dễ phát hiện nên cần ít mẫu hơn!"
  },
  {
    "id": "b5-89",
    "lesson": 5,
    "source": "slide",
    "type": "case",
    "question": "Trong bài toán ví dụ \"Xe B vs Xe A\" ở bài 5 về tỷ lệ tai nạn theo giới tính/kinh nghiệm lái xe, mục tiêu minh họa chính của ví dụ này là gì?",
    "options": [
      "Cách phát hiện và kiểm soát yếu tố nhiễu bằng phương pháp phân tầng Mantel–Haenszel so với phân tích thô chưa phân tầng",
      "Cách vẽ bản đồ chấm điểm trong dịch tả",
      "Cách chọn chứng bệnh viện theo tỷ lệ 1:4",
      "Cách tính cỡ mẫu nghiên cứu thử nghiệm vắc-xin"
    ],
    "answer": 0,
    "explanation": "Ví dụ Xe B vs Xe A minh họa RR thô khác RR hiệu chỉnh Mantel–Haenszel do sự phân bố không đều yếu tố nhiễu giữa hai nhóm xe."
  },
  {
    "id": "b5-90",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Hạn chế lớn nhất của thiết kế Nghiên cứu thuần tập tương lai so với Nghiên cứu bệnh–chứng là gì?",
    "options": [
      "Chi phí cao, thời gian theo dõi kéo dài, dễ mất dấu theo dõi, và rất kém hiệu quả nếu bệnh có tỷ lệ mới mắc quá hiếm hoặc thời gian ủ bệnh nhiều thập kỷ",
      "Không đo được nguy cơ tuyệt đối và nguy cơ quy thuộc AR",
      "Bắt buộc phải tự ý gây phơi nhiễm độc hại cho người tham gia",
      "Không xác định được phơi nhiễm xảy ra trước hay sau bệnh"
    ],
    "answer": 0,
    "explanation": "Thuần tập tương lai tốn kém thời gian/kinh phí lớn, không khả thi với bệnh rất hiếm (ví dụ 1/100.000 đòi hỏi theo dõi hàng triệu người), và chịu ảnh hưởng mất theo dõi."
  },
  {
    "id": "b5-91",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Thuần tập theo dõi 5 năm: nhóm công nhân phơi nhiễm dung môi hữu cơ gồm 400 người có 48 ca tổn thương gan mới; nhóm văn phòng (không phơi nhiễm) gồm 800 người có 24 ca mới. Tính RR?",
    "options": [
      "2",
      "4",
      "0,25",
      "4,41"
    ],
    "answer": 1,
    "explanation": "R₁ = 48/400 = 12%; R₀ = 24/800 = 3% → RR = 12% / 3% = 4,0."
  },
  {
    "id": "b5-92",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Một thuần tập động ghi nhận: nhóm uống rượu mạnh thường xuyên tích lũy 5.000 năm-người với 55 ca tăng huyết áp mới; nhóm không uống tích lũy 15.000 năm-người với 66 ca tăng huyết áp mới. Tính Tỷ số mật độ mới mắc (IRR)?",
    "options": [
      "0,83",
      "1,5",
      "3,33",
      "2,5"
    ],
    "answer": 3,
    "explanation": "ID₁ = 55/5.000 = 11,0 / 1.000 PY; ID₀ = 66/15.000 = 4,4 / 1.000 PY → IRR = 11,0 / 4,4 = 2,50."
  },
  {
    "id": "b5-93",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Dựa vào bảng trên, tính %Δ = |RR_thô − RR_MH| / RR_MH × 100% để đánh giá mức độ nhiễu của biến Tuổi?",
    "options": [
      "60 %",
      "23,1 %",
      "30 %",
      "2 %"
    ],
    "answer": 2,
    "explanation": "%Δ = |2,60 − 2,00| / 2,00 × 100% = 0,60 / 2,00 = 30,0% (≥ 10% ⇒ Tuổi là yếu tố nhiễu đáng kể làm thổi phồng RR thô từ 2,00 lên 2,60!).",
    "table": {
      "caption": "Phân tích phân tầng theo tuổi của một nghiên cứu thuần tập",
      "headers": [
        "Tầng phân tích",
        "RR trong tầng",
        "Số liệu tổng hợp"
      ],
      "rows": [
        [
          "Số đo thô (chưa phân tầng)",
          "RR_thô = 2,60",
          "Gộp chung toàn mẫu"
        ],
        [
          "Tầng Trẻ (< 50 tuổi)",
          "RR₁ = 1,98",
          "Không tương tác rõ"
        ],
        [
          "Tầng Già (≥ 50 tuổi)",
          "RR₂ = 2,02",
          "Hiệu chỉnh MH: RR_MH = 2,00"
        ]
      ]
    }
  },
  {
    "id": "b5-94",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Một biến thứ ba được kiểm tra phân tầng cho kết quả: RR_thô = 1,85 và RR_MH = 1,80 (với RR₁ = 1,79 và RR₂ = 1,81). Tính %Δ để quyết định có cần coi biến này là yếu tố nhiễu chính hay không?",
    "options": [
      "27,8 %",
      "10 %",
      "2,8 %",
      "5 %"
    ],
    "answer": 2,
    "explanation": "%Δ = |1,85 − 1,80| / 1,80 = 0,05 / 1,80 ≈ 2,8% (< 10% nên biến này không gây nhiễu đáng kể)."
  },
  {
    "id": "b5-95",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Tính RR Mantel–Haenszel theo công thức RR_MH = Σ(aᵢ·n₀ᵢ / Nᵢ) / Σ(cᵢ·n₁ᵢ / Nᵢ) dựa vào bảng 2 tầng trên?",
    "options": [
      "1,5",
      "3",
      "2,5",
      "2"
    ],
    "answer": 3,
    "explanation": "Tử số = (20×100/200) + (10×400/500) = 10 + 8 = 18. Mẫu số = (10×100/200) + (20×100/500) = 5 + 4 = 9. Vậy RR_MH = 18 / 9 = 2,00 (trong khi RR_thô = (30/200)/(30/500) = 2,50!).",
    "table": {
      "caption": "Số liệu phân tầng theo giới của nghiên cứu thuần tập E → D (trọng số MH đơn giản)",
      "headers": [
        "Tầng",
        "a (E+D+)",
        "n₁ (Tổng E+)",
        "c (E−D+)",
        "n₀ (Tổng E−)",
        "N_tầng"
      ],
      "rows": [
        [
          "Nam",
          "20",
          "100",
          "10",
          "100",
          "200"
        ],
        [
          "Nữ",
          "10",
          "100",
          "20",
          "400",
          "500"
        ]
      ]
    }
  },
  {
    "id": "b5-96",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Tính cỡ mẫu cho mỗi nhóm trong nghiên cứu thuần tập (hai nhóm bằng nhau): nhóm phơi nhiễm dự kiến p₁ = 0,20, nhóm không phơi nhiễm dự kiến p₂ = 0,10 (tức RR = 2, p̄ = 0,15), α = 0,05 hai phía (Z_{1−α/2} = 1,96), Power = 80% (Z_{1−β} = 0,842). (Gợi ý: [1,96√(2×0,15×0,85) + 0,842√(0,2×0,8 + 0,1×0,9)]² / 0,10²)",
    "options": [
      "100 người / nhóm",
      "199 người / nhóm",
      "200 người / nhóm",
      "385 người / nhóm"
    ],
    "answer": 2,
    "explanation": "p̄ = 0,15, q̄ = 0,85 ⇒ √(2×0,15×0,85) = √0,255 = 0,505. √(0,16 + 0,09) = √0,25 = 0,50. Tử = (1,96×0,505 + 0,842×0,50)² = (0,9898 + 0,421)² = 1,4108² = 1,990. n = 1,990 / 0,01 = 199,0 → 200 người/nhóm (hay 199 nếu dùng Z_β = 0,84)."
  },
  {
    "id": "b5-97",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Từ kết quả cỡ mẫu mỗi nhóm n = 199 người (thuần tập 2 nhóm bằng nhau, chưa mất dấu), nếu dự kiến mất theo dõi trong 5 năm là 20% (chia cho 0,80), TỔNG số người ở CẢ HAI NHÓM cần tuyển ban đầu là bao nhiêu?",
    "options": [
      "398 người tổng cộng",
      "249 người tổng cộng",
      "498 người tổng cộng",
      "478 người tổng cộng"
    ],
    "answer": 2,
    "explanation": "Mỗi nhóm điều chỉnh mất mẫu: 199 / 0,80 = 248,75 → 249 người/nhóm. Tổng 2 nhóm = 249 × 2 = 498 người."
  },
  {
    "id": "b5-98",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Thuần tập bắt đầu với 1.000 người chưa mắc bệnh ở nhóm phơi nhiễm và 1.000 người ở nhóm chứng; tỷ lệ mất theo dõi của nhóm phơi nhiễm là 15% (giả sử đều xảy ra ở đúng nửa kỳ 5 năm nên vẫn đóng góp 2,5 năm/người, còn lại 850 người theo dõi đủ 5 năm). Tổng số năm-người của nhóm phơi nhiễm là bao nhiêu?",
    "options": [
      "5.000 ca",
      "4.000 ca",
      "4.250 ca",
      "4.625 ca"
    ],
    "answer": 3,
    "explanation": "850 × 5 + 150 × 2,5 = 4.250 + 375 = 4.625 năm-người (làm rõ ưu thế của mẫu số năm-người khi có mất theo dõi từng phần)."
  },
  {
    "id": "b5-99",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Một đoàn hệ có tỷ suất mật độ mới mắc ở nhóm dùng thuốc bảo vệ là 12 / 10.000 năm-người, ở nhóm không dùng thuốc là 30 / 10.000 năm-người. Tính IRR?",
    "options": [
      "0,6",
      "0,4",
      "1,8",
      "2,5"
    ],
    "answer": 1,
    "explanation": "IRR = 12 / 30 = 0,40 (< 1, giảm 60% tốc độ mắc mới)."
  },
  {
    "id": "b5-100",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Trong đoàn hệ 1.200 người bắt đầu khỏe mạnh, sau 4 năm theo dõi có 300 người không còn liên lạc được trước khi kết thúc nghiên cứu. Tỷ lệ mất theo dõi (Loss to follow-up rate) là bao nhiêu?",
    "options": [
      "33,3 %",
      "25 %",
      "75 %",
      "15 %"
    ],
    "answer": 1,
    "explanation": "Tỷ lệ mất theo dõi = 300 / 1.200 = 25,0% (rất cao, vượt ngưỡng 10–20% nên nguy cơ sai lệch chọn lọc nghiêm trọng)."
  },
  {
    "id": "b5-101",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Trong thuần tập về béo phì (E+) và suy tim (D+): tổng 2.000 người theo dõi 8 năm; R₁ = 8%, R₀ = 2%. Nếu nghiên cứu thu nhận 500 người béo phì và 1.500 người không béo phì, tổng số ca suy tim mới dự kiến ghi nhận được ở cả hai nhóm là bao nhiêu ca?",
    "options": [
      "70 ca",
      "100 ca",
      "40 ca",
      "120 ca"
    ],
    "answer": 0,
    "explanation": "Nhóm E+: 500 × 8% = 40 ca. Nhóm E−: 1.500 × 2% = 30 ca. Tổng cộng = 70 ca suy tim mới."
  },
  {
    "id": "b5-102",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Nếu trong nghiên cứu thuần tập có 2 mức độ phơi nhiễm: Không hút (ID₀ = 1/1.000 PY), Hút < 1 gói/ngày (ID₁ = 4/1.000 PY), Hút ≥ 1 gói/ngày (ID₂ = 9/1.000 PY). IRR ở nhóm hút ≥ 1 gói/ngày so với nhóm không hút là bao nhiêu?",
    "options": [
      "9",
      "4",
      "5",
      "2,25"
    ],
    "answer": 0,
    "explanation": "IRR(≥1 gói vs 0) = 9 / 1 = 9,0 (đồng thời thể hiện rõ mối tương quan liều–đáp ứng: 1 → 4 → 9)."
  },
  {
    "id": "b5-103",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Công nhân tiếp xúc tiếng ồn ≥ 85 dB ghi nhận 60 ca giảm thính lực trên 3.000 năm-người; nhóm nhân viên văn phòng ghi nhận 10 ca trên 2.000 năm-người. Tính IRR?",
    "options": [
      "4",
      "2",
      "0,25",
      "6"
    ],
    "answer": 0,
    "explanation": "ID₁ = 60/3.000 = 20 / 1.000 PY; ID₀ = 10/2.000 = 5 / 1.000 PY → IRR = 20 / 5 = 4,0."
  },
  {
    "id": "b5-104",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Với bài tiếng ồn – giảm thính lực trên (ID₁ = 20 và ID₀ = 5 ca/1.000 PY), có bao nhiêu phần trăm số ca giảm thính lực ở nhóm công nhân tiếng ồn thực sự quy thuộc vào tiếng ồn nghề nghiệp (AR%)?",
    "options": [
      "25 %",
      "75 %",
      "15 %",
      "80 %"
    ],
    "answer": 1,
    "explanation": "AR% = (20 − 5) / 20 = 75,0% (cũng bằng (IRR − 1)/IRR = 3/4 = 75%)."
  },
  {
    "id": "b5-105",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Trong công thức cỡ mẫu thuần tập, nếu thu hẹp hiệu số mong đợi |p₁ − p₂| từ 0,20 xuống còn 0,10 (giảm một nửa hiệu ứng cần phát hiện) mà giữ nguyên các thành phần tử số gần tương đương, cỡ mẫu cần thiết sẽ thay đổi xấp xỉ gấp mấy lần?",
    "options": [
      "4 lần",
      "8 lần",
      "2 lần",
      "16 lần"
    ],
    "answer": 0,
    "explanation": "Do (p₁ − p₂)² ở mẫu số nên chênh lệch giảm 2 lần làm (p₁ − p₂)² giảm 4 lần → cỡ mẫu tăng xấp xỉ gấp 4 lần."
  },
  {
    "id": "b5-106",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Trong nghiên cứu thuần tập điều tra hậu quả của phơi nhiễm dioxin lên nhiều kết cục sức khỏe khác nhau ở cựu chiến binh, đâu là ưu thế thiết kế quan trọng nhất của thuần tập?",
    "options": [
      "Cho phép hỏi trực tiếp hồi cứu khi đã quên hết ngày phơi nhiễm",
      "Chỉ khảo sát được tối đa 1 bệnh duy nhất cho mỗi nghiên cứu",
      "Luôn hoàn thành trong chưa đầy 1 tháng",
      "Một đoàn hệ theo dõi một lần có thể đánh giá đồng thời NHIỀU bệnh/kết cục khác nhau (ung thư, dị tật, đái tháo đường, tim mạch) xuất phát từ cùng một phơi nhiễm hiếm gặp"
    ],
    "answer": 3,
    "explanation": "Thuần tập lý tưởng để khảo sát 1 phơi nhiễm (đặc biệt phơi nhiễm hiếm như hóa chất, bức xạ) gây ra đa dạng nhiều hậu quả sức khỏe."
  },
  {
    "id": "b5-107",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Một đoàn hệ nghiên cứu tác động của stress nghề nghiệp lên bệnh mạch vành nhận thấy những người bỏ theo dõi ở nhóm stress cao phần lớn đều đã chuyển việc vì đau ngực nặng hoặc đột tử ngoài viện chưa kịp ghi nhận. Tình huống này dẫn đến sai lệch hướng nào cho RR?",
    "options": [
      "Chuyển nghiên cứu thuần tập thành thử nghiệm ngẫu nhiên",
      "Đánh giá THẤP giả (underestimate) nguy cơ thật ở nhóm phơi nhiễm (làm RR thiên về 1 hoặc nhỏ hơn 1)",
      "Không ảnh hưởng gì vì người mất dấu tự loại khỏi mẫu số",
      "Thổi phồng RR tăng cao gấp nhiều lần so với thực tế"
    ],
    "answer": 1,
    "explanation": "Mất theo dõi chọn lọc (Differential loss to follow-up): các ca mắc bệnh thuộc nhóm E+ bị rớt mất nhiều hơn khiến R₁ quan sát bị thấp giả so với R₁ thực."
  },
  {
    "id": "b5-108",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Trong phân biệt giữa \"Nghiên cứu thuần tập hồi cứu\" và \"Nghiên cứu bệnh–chứng\" (cả hai đều nhìn về dữ liệu quá khứ), điểm phân biệt mang tính nguyên tắc thiết kế là gì?",
    "options": [
      "Bệnh–chứng luôn cho kết quả RR trực tiếp chính xác hơn thuần tập hồi cứu",
      "Thuần tập hồi cứu không dùng hồ sơ bệnh án cũ",
      "Thuần tập hồi cứu chọn/phân nhóm theo PHƠI NHIỄM (E+ vs E−) rồi lần tìm bệnh sau đó; Bệnh–chứng chọn/phân nhóm theo BỆNH (D+ vs D−) rồi truy tìm phơi nhiễm trước đó",
      "Thuần tập hồi cứu chỉ làm ở bệnh viện, Bệnh–chứng chỉ làm ở cộng đồng"
    ],
    "answer": 2,
    "explanation": "Tiêu chí phân loại thiết kế không nằm ở \"tính quá khứ\" mà ở trục khởi đầu chọn nhóm: trục Phơi nhiễm (Cohort) vs trục Kết cục/Bệnh (Case-control)."
  },
  {
    "id": "b5-109",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Một nhà nghiên cứu chọn công nhân tiếp xúc benzen theo dõi 10 năm nhưng trong 2 năm đầu có nhiều ca bệnh bạch cầu cấp đã chết hoặc nghỉ việc không được ghi nhận trước mốc kiểm tra đầu tiên (Left truncation / Survivor bias trong thuần tập công việc hiện hành). Khắc phục tốt nhất là gì?",
    "options": [
      "Xây dựng đoàn hệ nhập viện/tuyển dụng từ người MỚI BẮT ĐẦU phơi nhiễm (Inception cohort) thay vì chỉ tuyển công nhân đang làm việc lâu năm",
      "Chỉ tuyển những công nhân đã làm trên 20 năm khỏe mạnh",
      "Chuyển sang điều tra cắt ngang 1 ngày",
      "Loại bỏ nhóm chứng không tiếp xúc benzen"
    ],
    "answer": 0,
    "explanation": "Inception cohort theo dõi từ thời điểm mới bắt đầu phơi nhiễm/chẩn đoán tránh bỏ sót những người bị ảnh hưởng sớm đã rời nhóm (survivor bias)."
  },
  {
    "id": "b5-110",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Điều kiện nào giúp xác định một biến Z trên sơ đồ chuỗi nhân–quả E → Z → D KHÔNG được hiệu chỉnh như một yếu tố nhiễu (ví dụ: Đường huyết tăng nằm giữa Béo phì và Tổn thương võng mạc)?",
    "options": [
      "Z là biến trung gian (Intermediate variable) trên con đường nhân–quả; nếu hiệu chỉnh theo Z sẽ xóa mất hiệu ứng thật của E lên D (Overadjustment bias)",
      "Z là biến định tính nhị giá nên không bao giờ được phân tầng",
      "Z luôn gây ra hiệu ứng công nhân khỏe mạnh",
      "Z bắt buộc phải hiệu chỉnh bằng Mantel–Haenszel trong mọi nghiên cứu"
    ],
    "answer": 0,
    "explanation": "Một trong 3 điều kiện bắt buộc của yếu tố nhiễu là KHÔNG được nằm trên đường nhân–quả giữa phơi nhiễm và bệnh."
  },
  {
    "id": "b5-111",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Theo bảng so sánh các thiết kế nghiên cứu (slide bài 5), nhược điểm của thiết kế Thuần tập so với Can thiệp ngẫu nhiên (RCT) khi nghiên cứu tác dụng của một loại thuốc/lối sống tự chọn là gì?",
    "options": [
      "Không có phân bổ ngẫu nhiên nên các nhóm tự lựa chọn phơi nhiễm có thể khác biệt sẵn về nhiều yếu tố nhiễu chưa đo được (confounding)",
      "Thuần tập không bao giờ tính được Tỷ số nguy cơ RR",
      "Thuần tập chỉ theo dõi được tối đa 7 ngày",
      "Thuần tập không có nhóm chứng không phơi nhiễm"
    ],
    "answer": 0,
    "explanation": "Vì là nghiên cứu quan sát, người tự chọn ăn chay/tập thể dục/uống thuốc thường khác biệt về học vấn, thu nhập, ý thức sức khỏe so với nhóm đối chứng."
  },
  {
    "id": "b5-112",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu thuần tập về chất ô nhiễm nước sinh hoạt và bệnh thận mạn, nếu sai số đo lường bệnh thận ở cả hai nhóm phơi nhiễm và không phơi nhiễm là hoàn toàn như nhau (sai số không phân biệt – non-differential misclassification) ở biến phân loại nhị giá, kết quả RR thu được thường có xu hướng lệch về phía nào?",
    "options": [
      "Lệch về phía giá trị vô hiệu 1,0 (làm mờ nhạt mối liên kết thực sự – bias toward the null)",
      "Làm tăng vọt ý nghĩa thống kê (p < 0,00001)",
      "Phóng đại RR lên gấp 10 lần giá trị thật",
      "Đảo ngược dấu từ yếu tố nguy cơ thành yếu tố bảo vệ chắc chắn"
    ],
    "answer": 0,
    "explanation": "Khi sai số phân loại xảy ra ngẫu nhiên với tỷ lệ giống hệt nhau ở hai nhóm (non-differential), sự pha trộn làm hai nhóm trông giống nhau hơn ⇒ RR bị kéo về gần 1."
  },
  {
    "id": "b5-113",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Để đo lường chính xác hơn phơi nhiễm ánh nắng mặt trời trong đoàn hệ phòng chống ung thư da mà không lệ thuộc trí nhớ chủ quan, biện pháp đo lường khách quan nào nên ưu tiên trong thuần tập tương lai?",
    "options": [
      "Dùng cảm biến UV cá nhân / nhật ký hàng tuần hoặc chỉ dấu sinh học định lượng kết hợp khám da liễu chuẩn hóa (mù với nhóm phơi nhiễm)",
      "Dùng mức thu nhập hộ gia đình làm thước đo tia UV",
      "Đợi 20 năm sau mới hỏi hồi cứu bệnh nhân xem hồi trẻ đi nắng mấy giờ",
      "Phỏng vấn riêng bệnh nhân ung thư da kỹ hơn gấp 5 lần nhóm khỏe"
    ],
    "answer": 0,
    "explanation": "Thuần tập tương lai cho phép đo phơi nhiễm trực tiếp, khách quan và mù trước khi bệnh khởi phát."
  },
  {
    "id": "b5-114",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Khi dùng phân tích sống còn (Kaplan–Meier / Hồi quy Cox) trong nghiên cứu thuần tập dài hạn khi có dữ liệu bị kiểm duyệt (censored data — người mất dấu hoặc hết nghiên cứu chưa mắc bệnh), hệ số nguy cơ đầu ra của Cox thường gọi là gì?",
    "options": [
      "Tỷ số nguy hại (Hazard Ratio – HR)",
      "Hệ số tương quan tuyến tính Pearson r",
      "Tỷ số chênh ghép cặp McNemar (b/c)",
      "Tỷ lệ tử vong tương ứng (PMR)"
    ],
    "answer": 0,
    "explanation": "Mô hình Cox phân tích thời gian đến biến cố (time-to-event) với kiểm duyệt phải tính Hazard Ratio (HR), mang ý nghĩa tương đồng IRR tức thời."
  },
  {
    "id": "b5-115",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu thuần tập ghi nhận nhóm E+ có 2.000 người, R₁ = 5% sau 2 năm; nhóm E− có 2.000 người, R₀ = 2% sau 2 năm. Tuy nhiên, kiểm tra lại cho thấy trong 2.000 người E+ lúc ban đầu thực ra đã có 40 người đang mắc sẵn bệnh âm thầm không được sàng lọc loại trừ! Nếu loại đúng 40 người này ra khỏi cả tử và mẫu, RR thực sự của ca MỚI MẮC sẽ thay đổi thế nào?",
    "options": [
      "Giữ nguyên bằng 2,50 không thay đổi",
      "Giảm xuống (từ 2,50 xuống còn ≈ 1,53) vì 40 người đã bệnh từ trước không phải ca mới mắc do phơi nhiễm trong 2 năm qua",
      "Tăng vọt lên gấp đôi",
      "Chuyển thành âm tính"
    ],
    "answer": 1,
    "explanation": "Tử số E+ thực sự chỉ có 100 − 40 = 60 ca mới trên 1.960 người nguy cơ ⇒ R₁ mới = 60/1.960 = 3,06%; RR mới = 3,06%/2% = 1,53. Không loại ca hiện mắc lúc đầu gây thổi phồng giả!"
  },
  {
    "id": "b5-116",
    "lesson": 5,
    "source": "slide",
    "type": "recall",
    "question": "Trong nghiên cứu thuần tập có hai nhóm phơi nhiễm (E+) và không phơi nhiễm (E−), yếu tố nào được dùng làm \"nhóm tham chiếu\" (Reference group) ở mẫu số của RR?",
    "options": [
      "Nhóm có phơi nhiễm cao nhất",
      "Chỉ những người đã tử vong",
      "Tổng toàn bộ mẫu nghiên cứu",
      "Nhóm không phơi nhiễm (Unexposed group, R₀ = c/(c+d))"
    ],
    "answer": 3,
    "explanation": "RR = R_exposed / R_unexposed; nhóm không phơi nhiễm (hay mức phơi nhiễm thấp nhất) được gán RR = 1,0 làm mốc tham chiếu."
  },
  {
    "id": "b5-117",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Tính số lượng nhóm so sánh cần thiết nếu thiết kế thuần tập chọn tỷ lệ nhóm chứng : nhóm phơi nhiễm = 2 : 1 (r = 2), biết nhóm phơi nhiễm có 150 người với dự kiến 30 ca bệnh (20%), nhóm chứng có 300 người với dự kiến 15 ca bệnh (5%). Khi đó RR dự kiến là bao nhiêu?",
    "explanation": "Tỷ lệ ghép nhóm chứng 2:1 chỉ đổi quy mô mẫu số từ 150 lên 300, không làm thay đổi nguy cơ R₀ = 15/300 = 5% và R₁ = 30/150 = 20% ⇒ RR = 20%/5% = 4,0.",
    "options": [
      "1,5",
      "2",
      "8",
      "4"
    ],
    "answer": 3
  },
  {
    "id": "b5-118",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Khi tỷ lệ phơi nhiễm hiếm (chỉ 0,2% dân số sống gần khu công nghiệp phát xạ A), cách tiếp cận tuyển mẫu nào cho nghiên cứu thuần tập là thực tế nhất?",
    "options": [
      "Chọn ngẫu nhiên 500 người từ toàn quốc (sẽ chỉ trúng khoảng 1 người phơi nhiễm!)",
      "Đợi xảy ra đại dịch toàn cầu rồi điều tra cắt ngang",
      "Chọn 100 bệnh nhân ung thư ở bệnh viện",
      "Chọn chủ đích toàn bộ cư dân vùng có phơi nhiễm A làm nhóm E+, rồi chọn nhóm cư dân tương đồng không gần vùng A làm nhóm E− (Oversampling exposed group)"
    ],
    "answer": 3,
    "explanation": "Nếu chọn ngẫu nhiên toàn quốc với phơi nhiễm 0,2% thì gần như không có người phơi nhiễm để so sánh; thuần tập khắc phục bằng cách tuyển riêng nhóm phơi nhiễm hiếm đủ lớn."
  },
  {
    "id": "b5-119",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Một đoàn hệ 10 năm kết luận \"Hút thuốc lá điện tử làm tăng nguy cơ hen suyễn (IRR = 1,8; p < 0,05)\". Nhưng kết quả phụ cho thấy những người dùng thuốc lá điện tử trong nhóm E+ đồng thời hút thuốc lá điếu nhiều gấp 5 lần nhóm E− và nghiên cứu chưa hiệu chỉnh theo hút thuốc lá điếu. Vấn đề lớn nhất ở đây là gì?",
    "options": [
      "Hút thuốc lá điếu là yếu tố nhiễu (Confounder) chưa được kiểm soát làm nhiễu mối liên hệ quan sát",
      "Lỗi sử dụng IRR thay cho tỷ số chênh ghép cặp",
      "Mẫu nghiên cứu bị thiếu giá trị p",
      "Sai lệch nhớ lại của bệnh nhân hen suyễn"
    ],
    "answer": 0,
    "explanation": "Thuốc lá điếu vừa liên quan mật thiết với thuốc lá điện tử, vừa là nguyên nhân độc lập gây bệnh hô hấp nên gây nhiễu mạnh nếu không phân tầng hay hiệu chỉnh."
  },
  {
    "id": "b5-120",
    "lesson": 5,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu thuần tập thu được bảng 2×2 ở tầng Nam (RR₁ = 3,0) và tầng Nữ (RR₂ = 3,0), trong khi RR_thô khi gộp lại chỉ là 1,5. Hãy nhận xét cặp hiện tượng này?",
    "explanation": "RR₁ = RR₂ = 3,0 (tác động giống hệt nhau ở cả hai giới ⇒ không tương tác), nhưng |1,5 − 3,0|/3,0 = 50% (≥ 10%) ⇒ giới tính là yếu tố nhiễu mạnh che lấp độ lớn thật của RR!",
    "options": [
      "RR_thô 1,5 chính xác hơn nên cần giữ nguyên 1,5",
      "Giới tính là Yếu tố nhiễu âm (Negative confounding — làm RR thô bị kéo thấp xuống 1,5 thay vì giá trị thật 3,0) và KHÔNG phải biến tương tác",
      "Không tồn tại yếu tố nhiễu vì %Δ nhỏ hơn 10%",
      "Giới tính là biến thay đổi hiệu ứng (Effect modifier) vì RR₁ khác RR₂"
    ],
    "answer": 1
  },
  {
    "id": "b5-121",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "So với phương pháp phân tầng Mantel–Haenszel, khi cần kiểm soát CÙNG LÚC 6–8 yếu tố nhiễu (gồm cả biến liên tục như tuổi, BMI, huyết áp và biến định tính), phương pháp phân tích nào mạnh và phổ biến hơn?",
    "options": [
      "Chia bảng 2×2 thành 256 bảng con thủ công",
      "Sử dụng biểu đồ tròn đơn biến",
      "Chuẩn hóa trực tiếp trên 1 biến tuổi duy nhất",
      "Mô hình hồi quy đa biến (Multivariable regression: Logistic, Poisson/Log-binomial, hoặc Cox)"
    ],
    "answer": 3,
    "explanation": "Phân tầng MH bị rã mẫu (\"sparse cells\") khi kiểm soát quá nhiều biến nhiễu cùng lúc; hồi quy đa biến kiểm soát đồng thời nhiều biến liên tục và phân loại."
  },
  {
    "id": "b5-122",
    "lesson": 5,
    "source": "exam",
    "type": "method",
    "question": "Nếu trong nghiên cứu thuần tập có Tỷ số nguy cơ của phơi nhiễm là RR = 3,0 và bạn nâng tỷ số ghép nhóm chứng/phơi nhiễm từ 1:1 lên 4:1 để tăng lực thống kê khi nhóm phơi nhiễm có hạn, điều gì xảy ra với RR kỳ vọng và khoảng tin cậy?",
    "explanation": "Tăng cỡ mẫu nhóm chứng (tới khoảng 1:4) làm giảm sai số chuẩn của ln(RR), thu hẹp KTC 95% và tăng Power, còn bản chất tỷ số nguy cơ RR không đổi.",
    "options": [
      "Ước lượng điểm RR vẫn quanh 3,0 (không đổi bản chất), nhưng khoảng tin cậy 95% của RR hẹp lại và lực thống kê (Power) tăng lên",
      "Nghiên cứu chuyển từ thuần tập sang nghiên cứu tương quan",
      "Giá trị điểm RR tự động tăng gấp 4 lần lên thành 12,0",
      "Giá trị điểm RR giảm đi 4 lần xuống còn 0,75"
    ],
    "answer": 0
  },
  {
    "id": "b5-123",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Đoàn hệ theo dõi 1.000 người béo phì (E+) và 1.000 người bình thường (E−) trong 5 năm: E+ có 100 ca thoái hóa khớp gối mới, E− có 40 ca. Ngoài ra E+ còn có 60 ca gan nhiễm mỡ mới, E− có 15 ca. Khả năng tính được RR cho cả 2 bệnh cùng lúc chứng minh ưu điểm nào của thuần tập?",
    "options": [
      "Không cần theo dõi dọc theo thời gian",
      "Đánh giá 20 phơi nhiễm trên 1 bệnh hiếm bằng tiền sử nhớ lại",
      "Luôn cho RR nhỏ hơn 1",
      "Đánh giá nhiều hậu quả (multiple outcomes) từ một yếu tố phơi nhiễm (RR khớp = 2,5; RR gan nhiễm mỡ = 4,0)"
    ],
    "answer": 3,
    "explanation": "Chỉ thuần tập (và RCT) mới theo dõi đa kết cục song song từ một phơi nhiễm xác định."
  },
  {
    "id": "b5-124",
    "lesson": 5,
    "source": "exam",
    "type": "recall",
    "question": "Trong nghiên cứu thuần tập, để tránh \"sai lệch quan sát viên\" (Observer/Interviewer bias) khi đánh giá kết cục bệnh, quy trình lý tưởng nhất cần áp dụng là gì?",
    "options": [
      "Làm mù người đánh giá kết cục bệnh (Outcome assessor blinding) để họ không biết đối tượng thuộc nhóm phơi nhiễm hay không phơi nhiễm",
      "Chỉ kiểm tra xét nghiệm cho nhóm phơi nhiễm và bỏ qua nhóm chứng",
      "Loại bỏ nhóm chứng ngoại tại khỏi dữ liệu thô",
      "Để bác sĩ trực tiếp hỏi người bệnh có hút thuốc không rồi mới tự quyết định chẩn đoán nhẹ hay nặng"
    ],
    "answer": 0,
    "explanation": "Làm mù người đọc phim/xét nghiệm/chẩn đoán kết cục đối với tình trạng phơi nhiễm giúp loại trừ thiên kiến kỳ vọng khi đánh giá bệnh."
  },
  {
    "id": "b5-125",
    "lesson": 5,
    "source": "exam",
    "type": "calc",
    "question": "Theo dõi thuần tập 6 năm trên 500 công nhân phơi nhiễm thủy ngân và 1.000 người chứng: cuối nghiên cứu nhóm phơi nhiễm mất theo dõi 50 người và 450 người còn lại có 45 ca bệnh thần kinh ngoại biên; nhóm chứng mất theo dõi 100 người và 900 người còn lại có 18 ca. Tính RR dựa trên số hoàn thành theo dõi (Complete-case)?",
    "explanation": "R₁ = 45/450 = 10%; R₀ = 18/900 = 2% → RR = 10% / 2% = 5,0 (đồng thời tỷ lệ mất dấu 10% tương đồng ở cả hai nhóm giúp giảm nhẹ sai lệch chọn lọc).",
    "options": [
      "1,8",
      "4",
      "5",
      "2,5"
    ],
    "answer": 2
  },
  {
    "id": "b6-01",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Hai đặc điểm chính định danh bản chất của Nghiên cứu bệnh chứng (Case-Control Study – Trang 84) là gì?",
    "options": [
      "Đi từ Nguyên nhân → Hậu quả và không cần nhóm chứng",
      "Đi từ Hậu quả → Nguyên nhân và cần ít nhất một nhóm chứng để ủng hộ hay bác bỏ mối liên quan nhân quả",
      "Phân bổ ngẫu nhiên thuốc mới và giả dược cho bệnh nhân",
      "Đo bệnh và phơi nhiễm đồng thời tại một thời điểm và tính PR"
    ],
    "answer": 1,
    "explanation": "Trang 84–85: NC bệnh chứng là nghiên cứu Quan sát – Phân tích, xuất phát từ nhóm CÓ bệnh (D+) và KHÔNG bệnh (D−), đi từ Hậu quả → Nguyên nhân, so sánh tỷ lệ phơi nhiễm P(E+|D+) với P(E+|D−)."
  },
  {
    "id": "b6-02",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Nghiên cứu bệnh chứng kinh điển năm 1971 của Herbst và cộng sự đã phát hiện mối liên quan giữa yếu tố phơi nhiễm nào ở người mẹ và bệnh lý nào hiếm gặp ở con gái?",
    "options": [
      "Hút thuốc lá → Ung thư phổi (Doll & Hill 1950)",
      "Uống cà phê → Ung thư tuyến tụy (MacMahon 1981)",
      "Dùng băng vệ sinh → Hội chứng sốc nhiễm độc (Davis 1978)",
      "Sử dụng Diethylstilbestrol (DES) trong thai kỳ → Ung thư âm đạo (Herbst 1971)"
    ],
    "answer": 3,
    "explanation": "Trang 85 liệt kê 6 NC bệnh chứng nổi tiếng: Lane-Clayton 1926 (sinh sản → K vú), Sartwell 1947 (truyền máu → VGB), Doll & Hill 1950 (thuốc lá → K phổi), Herbst 1971 (DES → UT âm đạo), Davis 1978 (băng vệ sinh → sốc nhiễm độc), MacMahon 1981 (cà phê → UT tụy)."
  },
  {
    "id": "b6-03",
    "lesson": 6,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 86): Trong quần thể gốc 10.000 người có 520 ca bệnh (trong đó 400 có E+, 120 có E−) và 9.480 người không bệnh (3.600 E+, 5.880 E−) cho OR = 5,4. Nếu thực hiện nghiên cứu bệnh chứng chọn toàn bộ 520 ca bệnh và 520 ca chứng đại diện từ nhóm không bệnh với đúng OR = 5,4, số ca chứng có phơi nhiễm (b) và không phơi nhiễm (d) sẽ là bao nhiêu?",
    "options": [
      "b = 400 ; d = 120",
      "b = 323 ; d = 197",
      "b = 260 ; d = 260",
      "b = 197 ; d = 323"
    ],
    "answer": 3,
    "explanation": "Từ quần thể 9.480 người D−, tỷ lệ E+ là 3.600/9.480 = 37,97%. Trong 520 chứng: b = 520 × (3.600/9.480) = 197,4 ≈ 197; d = 520 − 197 = 323. Kiểm tra lại: OR = (400×323)/(197×120) = 129.200/23.640 = 5,46 ≈ 5,4."
  },
  {
    "id": "b6-04",
    "lesson": 6,
    "source": "slide",
    "type": "method",
    "question": "Khi chọn nhóm bệnh trong nghiên cứu bệnh chứng (Trang 87), nên ưu tiên chọn \"ca bệnh mới mắc\" (incident cases) hay \"ca bệnh hiện mắc\" (prevalent cases), và cần lưu ý tiêu chuẩn hợp lệ gì?",
    "options": [
      "Chọn bất kỳ bệnh nhân nào miễn là đến phòng khám vào thứ Hai",
      "Ưu tiên ca hiện mắc lâu năm vì dễ phỏng vấn",
      "Ưu tiên ca mới mắc (tránh sai lệch do thời gian sống sót và biến đổi thói quen sau chẩn đoán), xác lập định nghĩa bệnh cụ thể từ trước và chỉ đưa vào những ca có khả năng phơi nhiễm",
      "Không cần định nghĩa tiêu chuẩn chẩn đoán bệnh trước khi thu thập số liệu"
    ],
    "answer": 2,
    "explanation": "Trang 87: Cần định nghĩa bệnh xác lập trước, cụ thể; chọn ca mới mắc tốt hơn hiện mắc; đảm bảo hợp lệ (ví dụ nghiên cứu thuốc ngừa thai gây UT nội mạc tử cung thì không chọn phụ nữ đã cắt tử cung vào nhóm chứng)."
  },
  {
    "id": "b6-05",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Nguyên tắc cốt lõi khi lựa chọn NHÓM CHỨNG trong nghiên cứu bệnh chứng (Trang 88) được phát biểu như thế nào?",
    "options": [
      "Nhóm chứng phải hoàn toàn khỏe mạnh tuyệt đối và khác biệt về tuổi với nhóm bệnh",
      "Nếu một người trong nhóm chứng phát triển căn bệnh đang nghiên cứu, họ chắc chắn sẽ được đưa vào làm \"ca bệnh\" trong chính nghiên cứu này",
      "Nhóm chứng phải có cỡ mẫu nhỏ hơn nhóm bệnh ít nhất 2 lần",
      "Nhóm chứng nên chọn các bệnh nhân có cùng yếu tố phơi nhiễm với nhóm bệnh"
    ],
    "answer": 1,
    "explanation": "Trang 88: Nhóm chứng phải đến từ cùng quần thể nguồn với nhóm bệnh, có cùng tiêu chí đưa vào/loại ra: nếu mắc bệnh nghiên cứu thì chắc chắn họ sẽ trở thành ca bệnh của nghiên cứu này."
  },
  {
    "id": "b6-06",
    "lesson": 6,
    "source": "slide",
    "type": "method",
    "question": "Khi chọn nhóm chứng là các bệnh nhân khác tại BỆNH VIỆN (chứng bệnh viện), điều cấm kỵ quan trọng nhất cần tránh là gì? (Trang 89)",
    "options": [
      "Không chọn chứng bệnh viện vì tốn kém hơn chứng dân số chung",
      "Phải luôn chọn tỷ lệ bệnh : chứng là 1 : 10",
      "Không chọn những bệnh nhân mắc bệnh khác nhưng CÓ CÙNG yếu tố phơi nhiễm đang nghiên cứu (ví dụ nghiên cứu thuốc lá gây K phổi thì không lấy bệnh nhân bệnh mạch vành hoặc COPD làm chứng)",
      "Không chọn chứng bệnh viện cùng độ tuổi với nhóm bệnh"
    ],
    "answer": 2,
    "explanation": "Trang 88–89: Chứng bệnh viện sẵn có, ít tốn kém, giảm sai lệch hồi tưởng nhưng không đại diện quần thể chung và ĐẶC BIỆT lưu ý không chọn bệnh có cùng yếu tố phơi nhiễm làm nhóm chứng (sẽ làm loãng/đánh giá thấp OR)."
  },
  {
    "id": "b6-07",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Trong nghiên cứu bệnh chứng, tỷ lệ Bệnh : Chứng thông thường là 1 : 1, nhưng khi gặp BỆNH HIẾM (khó kiếm đủ ca bệnh) người ta thường tăng số chứng lên tỷ lệ nào để tăng lực mẫu hiệu quả? (Trang 89)",
    "options": [
      "1 : 20",
      "4 : 1",
      "1 : 2 đến 1 : 4",
      "1 : 100"
    ],
    "answer": 2,
    "explanation": "Trang 89: Tỉ số Bệnh : Chứng chuẩn là 1 : 1; nếu bệnh hiếm thì chọn 1 : 2 (tối đa khoảng 1 : 4, vì tăng hơn 4 chứng cho 1 bệnh gần như không tăng thêm lực thống kê đáng kể)."
  },
  {
    "id": "b6-08",
    "lesson": 6,
    "source": "slide",
    "type": "calc",
    "question": "Ví dụ bài giảng (Trang 91 - HPV và Ung thư cổ tử cung): 30 bệnh nhân ung thư CTC có 22 ca HPV (+); 60 sản phụ chứng cùng tuổi không UT CTC có 10 ca HPV (+). Tính Tỷ số số chênh (OR):",
    "table": {
      "caption": "Kết quả xét nghiệm PCR HPV ở bệnh nhân UT CTC và nhóm chứng (Trang 91)",
      "headers": [
        "HPV (PCR)",
        "Ung thư CTC (+)",
        "Ung thư CTC (−)"
      ],
      "rows": [
        [
          "HPV (+)",
          "a = 22",
          "b = 10"
        ],
        [
          "HPV (−)",
          "c = 8",
          "d = 50"
        ]
      ]
    },
    "options": [
      "OR = 13,8",
      "OR = 8,25",
      "OR = 2,2",
      "OR = 4,4"
    ],
    "answer": 0,
    "explanation": "Lưu ý: Trên slide trang 91, văn bản viết \"10/60 (16,6%) sản phụ không bị UT CTC có HPV (+)\" nhưng trong bảng nhỏ bên dưới lại ghi nhầm b=8, d=50 (tổng 58) để tính OR = (22×50)/(8×10) = 1.100/80 = 13,75 ≈ 13,8 (nếu đúng b=10, d=50 thì OR = 11,0). Đáp án chuẩn theo slide là OR = 13,8 (KTC 95%: 4,3–45,5)."
  },
  {
    "id": "b6-09",
    "lesson": 6,
    "source": "slide",
    "type": "formula",
    "question": "Công thức tính Khoảng tin cậy 95% của Tỷ số số chênh (OR) theo phương pháp Woolf trên trang 90 là:",
    "options": [
      "95% CI = (a×d)/(b×c) ± 1,96×(p(1−p)/n)",
      "95% CI = OR ± 1,96√(1/a + 1/b + 1/c + 1/d)",
      "95% CI = OR × e^(± 2,576 / (a+b+c+d))",
      "95% CI = OR × e^(± 1,96√v) với v = 1/a + 1/b + 1/c + 1/d"
    ],
    "answer": 3,
    "explanation": "Trang 90: Phương sai của ln(OR) là v = 1/a + 1/b + 1/c + 1/d, do đó 95% CI của OR là OR × exp(± 1,96 × √v)."
  },
  {
    "id": "b6-10",
    "lesson": 6,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng (Trang 92): Leprosy (bệnh phong) là bệnh lây do Mycobacterium leprae có thời gian ủ bệnh kéo dài nhiều năm và số mới mắc rất thấp (chỉ 108 ca mới/năm tại quốc gia A). Để đánh giá sự kết hợp một số yếu tố phơi nhiễm với bệnh phong, bạn chọn thiết kế nào?",
    "options": [
      "Nghiên cứu cắt ngang",
      "Nghiên cứu bệnh chứng",
      "Nghiên cứu thuần tập",
      "Nghiên cứu can thiệp"
    ],
    "answer": 1,
    "explanation": "Vì bệnh phong vừa HIẾM (108 ca/năm trên cả quốc gia) vừa có THỜI GIAN Ủ BỆNH DÀI nhiều năm → Nghiên cứu bệnh chứng là lựa chọn tối ưu nhất."
  },
  {
    "id": "b6-11",
    "lesson": 6,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 92 - Nghiên cứu bệnh chứng tại Đắk Lắk): Chọn 500 bà mẹ sinh non (90 người có phơi nhiễm thuốc trừ sâu khi mang thai) và 1.000 bà mẹ không sinh non làm chứng (50 người phơi nhiễm thuốc trừ sâu). Tính OR và phiên giải kết quả:",
    "options": [
      "OR = 0,24 → Thuốc trừ sâu là yếu tố bảo vệ",
      "OR = 1,80 → Thuốc trừ sâu không liên quan sinh non",
      "OR = 3,60 → Nguy cơ sinh non tăng 3,6 lần",
      "OR = 4,17 → Bà mẹ sinh non có odds từng phơi nhiễm thuốc trừ sâu trong thai kỳ cao gấp 4,17 lần bà mẹ không sinh non"
    ],
    "answer": 3,
    "explanation": "Bảng 2×2: a = 90, c = 500 − 90 = 410; b = 50, d = 1.000 − 50 = 950. OR = (a×d)/(b×c) = (90×950)/(50×410) = 85.500 / 20.500 = 4,17."
  },
  {
    "id": "b6-12",
    "lesson": 6,
    "source": "slide",
    "type": "case",
    "question": "Tiếp tục bài tập sinh non và thuốc trừ sâu tại Đắk Lắk (500 ca bệnh – 1.000 ca chứng): Để đảm bảo tính hợp lệ (cùng quần thể nguồn), nên chọn nhóm bệnh và nhóm chứng ở đâu?",
    "options": [
      "Chọn nhóm chứng là các bà mẹ bị sẩy thai",
      "Chọn nhóm chứng là phụ nữ không mang thai",
      "Chọn các bà mẹ sinh non (nhóm bệnh) tại các khoa sản/bệnh viện hoặc cộng đồng ở Đắk Lắk và chọn nhóm chứng là các bà mẹ sinh đủ tháng tại CÙNG các khoa sản/cộng đồng Đắk Lắk đó trong cùng khoảng thời gian",
      "Chọn nhóm bệnh tại bệnh viện tỉnh Đắk Lắk và nhóm chứng là nữ sinh viên đại học ở TP.HCM"
    ],
    "answer": 2,
    "explanation": "Nhóm chứng phải đến từ cùng quần thể nguồn với nhóm bệnh (cùng cơ sở sản khoa hoặc cùng cộng đồng tỉnh Đắk Lắk trong cùng thời kỳ) sao cho nếu họ sinh non thì chắc chắn đã lọt vào nhóm bệnh."
  },
  {
    "id": "b6-13",
    "lesson": 6,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng (Trang 92 & 126): Một BS chọn 42 người bệnh viêm loét DDTT (22 nam) và 62 người không bệnh (22 nam), hỏi tiền sử hút thuốc lá thấy 28/42 người bệnh và 17/62 người chứng từng hút thuốc, rồi kết luận \"người hút thuốc có nguy cơ bị VLDDTT gấp 5 lần người không hút\". Nhận xét nào đúng về kết luận này?",
    "options": [
      "Sai vì cỡ mẫu phải bằng 1.000 mới tính được OR",
      "Chưa chính xác vì hai điểm: (1) Thiết kế bệnh chứng chỉ tính được OR (= 5,29) chứ không tính trực tiếp nguy cơ RR; (2) Có NHIỄU GIỚI TÍNH rõ rệt do tỷ lệ nam ở nhóm bệnh (22/42 = 52,4%) cao hơn hẳn nhóm chứng (22/62 = 35,5%) trong khi nam hút thuốc nhiều hơn nữ",
      "Kết luận hoàn toàn chính xác, không có vấn đề phương pháp luận",
      "Sai vì 28/42 và 17/62 cho OR = 1,65 chứ không phải ≈ 5"
    ],
    "answer": 1,
    "explanation": "Tính thô: OR = (28×45)/(14×17) = 5,29 (≈ 5). Tuy nhiên: (1) NC bệnh chứng đo OR chứ không đo nguy cơ trực tiếp RR, (2) Phân bố giới giữa bệnh (52,4% nam) và chứng (35,5% nam) mất cân đối nghiêm trọng → Cần phân tầng/hiệu chỉnh theo giới!"
  },
  {
    "id": "b6-14",
    "lesson": 6,
    "source": "slide",
    "type": "case",
    "question": "Bài tập bài giảng (Trang 93 & 123): Một BS sản khoa chọn 30 phụ nữ thuyên tắc tĩnh mạch (TTTM) mà ông biết họ có uống thuốc ngừa thai (UTNT) và 30 phụ nữ không TTTM làm nhóm so sánh; sau đó tập trung khai thác kỹ tiền sử UTNT ở nhóm TTTM và ít quan tâm ở nhóm chứng. Kết quả: nhóm TTTM có 15 người UTNT, nhóm chứng có 5 người UTNT. OR bằng bao nhiêu và có những sai phạm (bias) nào xảy ra?",
    "options": [
      "OR = 3,0 ; Chỉ mắc sai số cơ hội do cỡ mẫu nhỏ",
      "OR = 5,0 ; Hoàn toàn không có sai lệch nào",
      "OR = 5,0 ; Sai lệch lựa chọn (chọn ca bệnh vì biết phơi nhiễm) và Sai lệch thông tin/quan sát (hỏi kỹ nhóm bệnh hơn nhóm chứng)",
      "OR = 9,0 ; Chỉ mắc nhiễu tuổi"
    ],
    "answer": 2,
    "explanation": "Bảng 2×2: a=15, c=15, b=5, d=25 → OR = (15×25)/(15×5) = 375/75 = 5,0. Hai sai lệch kinh điển: (1) Sai lệch lựa chọn (Selection bias) do chọn ca bệnh dựa vào việc biết trước phơi nhiễm UTNT; (2) Sai lệch quan sát/thông tin (Information/Observer bias) do khai thác không đồng đều giữa 2 nhóm."
  },
  {
    "id": "b6-15",
    "lesson": 6,
    "source": "slide",
    "type": "calc",
    "question": "Bài tập bài giảng (Trang 93 - Rượu của mẹ và trẻ sinh nhẹ cân; bệnh hiếm 7%): So sánh 100 trẻ nhẹ cân và 300 trẻ bình thường: Mức uống Vừa–Nhiều (10 nhẹ cân / 20 bình thường); Nhẹ–Đôi khi (54 / 150); Không uống (36 / 130). Tính OR của \"mẹ có uống rượu (gộp 2 mức)\" và \"mức Vừa–Nhiều\" so với nhóm Không uống rượu:",
    "table": {
      "caption": "Tình trạng sơ sinh theo mức độ uống rượu của mẹ (Trang 93)",
      "headers": [
        "Mức độ uống rượu của mẹ",
        "Nhẹ cân (D+)",
        "Bình thường (D−)",
        "Tổng"
      ],
      "rows": [
        [
          "Vừa – Nhiều",
          "10",
          "20",
          "30"
        ],
        [
          "Nhẹ – Đôi khi",
          "54",
          "150",
          "204"
        ],
        [
          "Không uống",
          "36",
          "130",
          "166"
        ],
        [
          "Tổng",
          "100",
          "300",
          "400"
        ]
      ]
    },
    "options": [
      "Uống chung OR = 1,81 ; Vừa–Nhiều OR = 1,36",
      "Uống chung OR = 2,50 ; Vừa–Nhiều OR = 3,60",
      "Uống chung OR = 1,36 ; Vừa–Nhiều OR = 1,81 (và Nhẹ–Đôi khi OR = 1,30)",
      "Uống chung OR = 0,74 ; Vừa–Nhiều OR = 0,55"
    ],
    "answer": 2,
    "explanation": "Uống rượu chung: a = 10+54 = 64, b = 20+150 = 170, c = 36, d = 130 → OR = (64×130)/(36×170) = 8.320/6.120 = 1,36. Mức Vừa–Nhiều vs Không: OR = (10×130)/(36×20) = 1.300/720 = 1,81. Mức Nhẹ–Đôi khi vs Không: OR = (54×130)/(36×150) = 1,30 (gợi ý xu hướng liều–đáp ứng)."
  },
  {
    "id": "b6-16",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Ưu điểm lớn nhất khiến Nghiên cứu bệnh chứng vượt trội hơn Thuần tập trong một số bối cảnh nghiên cứu là gì? (Trang 91)",
    "options": [
      "Không bao giờ mắc sai lệch hồi tưởng",
      "Rất hiệu quả để nghiên cứu các phơi nhiễm hiếm",
      "Tính trực tiếp được tỷ lệ mới mắc và tỷ suất mật độ mới mắc",
      "Nhanh, ít tốn kém, cỡ mẫu nhỏ, rất hữu ích cho BỆNH HIẾM, bệnh có thời kỳ tiềm ẩn dài và khảo sát cùng lúc nhiều nguyên nhân"
    ],
    "answer": 3,
    "explanation": "Trang 91: Ưu điểm của NC bệnh chứng: thực hiện nhanh, ít tốn, không đòi hỏi cỡ mẫu lớn, hữu ích cho bệnh hiếm, bệnh thời kỳ tiềm ẩn dài, khảo sát nhiều nguyên nhân. Nhược điểm: không hợp phơi nhiễm hiếm, không tính được số mới mắc, khó rõ quan hệ thời gian, dễ sai lệch hồi tưởng và lựa chọn."
  },
  {
    "id": "b6-17",
    "lesson": 6,
    "source": "slide",
    "type": "formula",
    "question": "Trong công thức tính cỡ mẫu cho Nghiên cứu bệnh chứng (Trang 94), khi biết tỷ lệ phơi nhiễm ở nhóm chứng là p₀ và tỷ số số chênh kỳ vọng là OR, tỷ lệ phơi nhiễm ước tính ở nhóm bệnh p₁ được tính theo công thức nào?",
    "options": [
      "p₁ = (p₀ × OR) / [1 + p₀(OR − 1)]",
      "p₁ = (p₀ + OR) / 2",
      "p₁ = p₀ × OR",
      "p₁ = 1 − p₀ × OR"
    ],
    "answer": 0,
    "explanation": "Trang 94: Từ định nghĩa OR = [p₁/(1−p₁)] / [p₀/(1−p₀)], giải ra p₁ = (p₀·OR) / [1 + p₀(OR − 1)]."
  },
  {
    "id": "b6-18",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Áp dụng công thức trang 94: Nếu tỷ lệ phơi nhiễm ở nhóm chứng là p₀ = 0,20 và kỳ vọng phát hiện OR = 2,5, giá trị tỷ lệ phơi nhiễm dự kiến ở nhóm bệnh p₁ và trung bình p = (p₁ + p₀)/2 lần lượt xấp xỉ:",
    "options": [
      "p₁ = 0,250 và p = 0,225",
      "p₁ = 0,385 và p = 0,292",
      "p₁ = 0,400 và p = 0,300",
      "p₁ = 0,500 và p = 0,350"
    ],
    "answer": 1,
    "explanation": "p₁ = (0,20 × 2,5) / [1 + 0,20×(2,5 − 1)] = 0,50 / (1 + 0,30) = 0,50 / 1,30 = 0,3846 ≈ 0,385. Trung bình p = (0,3846 + 0,20)/2 = 0,2923 ≈ 0,292."
  },
  {
    "id": "b6-19",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu bệnh chứng tìm hiểu mối liên quan giữa chế độ ăn thực phẩm chế biến sẵn và dị tật bẩm sinh, các bà mẹ sinh con bị dị tật thường cố gắng nhớ lại rất kỹ mọi thứ đã ăn trong thai kỳ và dễ khai báo có ăn nhiều hơn so với các bà mẹ sinh con khỏe mạnh. Đây là loại sai lệch nào?",
    "options": [
      "Hiệu ứng Hawthorne",
      "Sai lệch mất dấu theo dõi",
      "Sai lệch hồi tưởng (Recall bias)",
      "Hiệu ứng công nhân khỏe mạnh"
    ],
    "answer": 2,
    "explanation": "Sai lệch hồi tưởng xảy ra đặc trưng trong nghiên cứu bệnh chứng khi nhóm bệnh nhớ và báo cáo tiền sử phơi nhiễm khác hệ thống so với nhóm chứng (người khỏe thường ít chú ý nhớ lại các yếu tố nghi ngờ)."
  },
  {
    "id": "b6-20",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Nếu một bệnh viện muốn tìm hiểu nguyên nhân của một bệnh ung thư rất hiếm gặp (tần suất 2 ca/1 triệu dân/năm) có liên quan đến nhiều yếu tố môi trường, thói quen sinh hoạt khác nhau, thiết kế nghiên cứu nào phù hợp và khả thi nhất?",
    "options": [
      "Nghiên cứu bệnh chứng",
      "Nghiên cứu cắt ngang trên cộng đồng",
      "Nghiên cứu thuần tập tiến cứu",
      "Thử nghiệm thực địa"
    ],
    "answer": 0,
    "explanation": "Bệnh cực hiếm và đa yếu tố phơi nhiễm nghi ngờ → Nghiên cứu bệnh chứng là thiết kế khả thi và tối ưu nhất (có thể ghép tỷ lệ 1 bệnh : 3–4 chứng)."
  },
  {
    "id": "b6-21",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Trong các thiết kế nghiên cứu sau, thiết kế nào KHÔNG cho phép tính được tỷ lệ mới mắc ở nhóm phơi nhiễm (r₁) hay tỷ lệ mới mắc ở nhóm không phơi nhiễm (r₀)?",
    "options": [
      "Nghiên cứu thuần tập hồi cứu",
      "Nghiên cứu thuần tập tiến cứu",
      "Thử nghiệm lâm sàng ngẫu nhiên có đối chứng",
      "Nghiên cứu bệnh chứng"
    ],
    "answer": 3,
    "explanation": "Trong NC bệnh chứng, nhà nghiên cứu tự ấn định trước số ca bệnh (a+c) và số ca chứng (b+d) theo tỷ lệ 1:1 hoặc 1:2, nên tỷ lệ (a+c)/(a+b+c+d) là giả tạo; ta chỉ tính được P(E+|D+), P(E+|D−) và OR = ad/bc chứ không tính được r₁, r₀."
  },
  {
    "id": "b6-22",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu bệnh chứng trên 100 ca bệnh và 100 ca chứng có a = 40 (bệnh, E+), c = 60 (bệnh, E−), b = 20 (chứng, E+), d = 80 (chứng, E−). Tính OR và phương sai v = 1/a + 1/b + 1/c + 1/d để lập Khoảng tin cậy 95%:",
    "options": [
      "OR = 2,67 ; v = 0,1042 → 95% CI ≈ 1,42 – 5,02",
      "OR = 2,67 ; v = 0,2500 → 95% CI ≈ 1,00 – 7,12",
      "OR = 0,38 ; v = 0,1042 → 95% CI ≈ 0,20 – 0,70",
      "OR = 2,00 ; v = 0,0500 → 95% CI ≈ 1,29 – 3,10"
    ],
    "answer": 0,
    "explanation": "OR = (40×80)/(20×60) = 3.200/1.200 = 2,67. v = 1/40 + 1/20 + 1/60 + 1/80 = 0,025 + 0,05 + 0,0167 + 0,0125 = 0,1042. √v = 0,3227. 1,96×√v = 0,6326 → 95% CI = 2,67 × e^(±0,6326) = [1,42 ; 5,02]."
  },
  {
    "id": "b6-23",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Khi nào thì Tỷ số số chênh (OR) trong nghiên cứu bệnh chứng là một ước lượng xấp xỉ tốt cho Nguy cơ tương đối (RR)?",
    "options": [
      "OR luôn luôn bằng chính xác RR ở mọi tần số bệnh",
      "Khi cỡ mẫu chứng nhỏ hơn nhóm bệnh",
      "Khi bệnh hiếm gặp trong quần thể (thường tỷ lệ mắc < 10%) và nhóm bệnh/chứng đại diện tốt",
      "Khi bệnh có tỷ lệ mắc rất phổ biến (> 50%)"
    ],
    "answer": 2,
    "explanation": "Minh họa ở trang 86 (520/10.000 = 5,2%): RR = 5,0 và OR = 5,4 rất gần nhau khi bệnh hiếm; khi bệnh phổ biến, OR phóng đại độ mạnh hơn RR (xa 1 hơn RR)."
  },
  {
    "id": "b6-24",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu bệnh chứng ở bệnh viện tìm hiểu mối liên quan giữa uống cà phê và nhồi máu cơ tim: Nhà nghiên cứu chọn nhóm chứng là các bệnh nhân đang nằm điều trị loét dạ dày tá tràng tại cùng bệnh viện. Sai lệch nào dễ xảy ra khiến OR bị thổi phồng giả tạo?",
    "options": [
      "Sai lệch do chuẩn hóa trực tiếp",
      "Sai lệch mất dấu do theo dõi quá lâu",
      "Hiệu ứng công nhân khỏe mạnh",
      "Bệnh nhân loét dạ dày thường được bác sĩ khuyên kiêng cà phê nên tỷ lệ uống cà phê ở nhóm chứng thấp giả tạo → làm OR tăng vọt giả tạo (Sai lệch chọn nhóm chứng bệnh viện không phù hợp)"
    ],
    "answer": 3,
    "explanation": "Chọn bệnh có liên quan âm hoặc dương với yếu tố phơi nhiễm (như loét dạ dày liên quan kiêng cà phê) làm tỷ lệ phơi nhiễm ở nhóm chứng bị méo lệch hệ thống."
  },
  {
    "id": "b6-25",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Để giảm thiểu sai lệch hồi tưởng và sai lệch quan sát trong nghiên cứu bệnh chứng, biện pháp nào sau đây hiệu quả nhất khi thu thập số liệu? (Trang 90 & 124)",
    "options": [
      "Sử dụng hồ sơ ghi chép có sẵn từ trước khi mắc bệnh (số liệu thứ cấp khách quan), dùng câu hỏi đóng chuẩn hóa, và làm mù người phỏng vấn về tình trạng bệnh/chứng nếu có thể",
      "Chỉ phỏng vấn nhóm bệnh bằng câu hỏi mở, còn nhóm chứng dùng bảng câu hỏi đóng",
      "Thông báo trước giả thuyết nghiên cứu cho người trả lời phỏng vấn",
      "Tăng số lượng câu hỏi về yếu tố nguy cơ ở nhóm bệnh nhiều gấp đôi nhóm chứng"
    ],
    "answer": 0,
    "explanation": "Trang 90 & 124: Áp dụng phương pháp thu thập giống nhau cho bệnh và chứng, dùng công cụ khách quan/câu hỏi đóng, sử dụng nhiều nguồn thông tin và làm mù người thu thập."
  },
  {
    "id": "b6-26",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "So sánh giữa nhóm chứng dân số chung (ưu điểm: khả năng so sánh cao) và nhóm chứng bệnh viện (ưu điểm: sẵn có, ít tốn kém, giảm sai lệch hồi tưởng): trong một nghiên cứu bệnh chứng có 80 ca bệnh, dùng tỷ số Bệnh:Chứng = 1:3 thì cần bao nhiêu người trong nhóm chứng?",
    "options": [
      "160 người",
      "240 người",
      "80 người",
      "320 người"
    ],
    "answer": 1,
    "explanation": "Tỷ lệ Bệnh : Chứng = 1 : 3 với 80 ca bệnh → Số ca chứng cần chọn = 80 × 3 = 240 người."
  },
  {
    "id": "b6-27",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "So sánh hướng suy luận giữa ba thiết kế quan sát phổ biến (bảng tổng hợp Trang 93): Thứ tự đúng cho Cắt ngang – Thuần tập – Bệnh chứng về \"hướng nghiên cứu\" là:",
    "options": [
      "Cả ba đều đi theo hướng D → E",
      "Cắt ngang: E → D; Thuần tập: D → E; Bệnh chứng: cùng thời điểm",
      "Cả ba đều đi theo hướng E → D",
      "Cắt ngang: cùng thời điểm E & D; Thuần tập: E → D; Bệnh chứng: D → E"
    ],
    "answer": 3,
    "explanation": "Cắt ngang đo E và D cùng một thời điểm; Thuần tập đi từ Phơi nhiễm (E) → Bệnh (D); Bệnh chứng đi từ Bệnh (D) → Phơi nhiễm (E)."
  },
  {
    "id": "b6-28",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu bệnh chứng về yếu tố nguy cơ đột quỵ não có 50 ca bệnh và 50 ca chứng. Tỷ lệ tăng huyết áp ở nhóm bệnh là 70% và ở nhóm chứng là 30%. Tính OR:",
    "options": [
      "OR = 5,44",
      "OR = 2,33",
      "OR = 1,75",
      "OR = 4,00"
    ],
    "answer": 0,
    "explanation": "Số liệu tuyệt đối: a = 35, c = 15 (bệnh); b = 15, d = 35 (chứng). OR = (35×35)/(15×15) = 1.225/225 = 5,44."
  },
  {
    "id": "b6-29",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu trên tạp chí cho thấy OR = 2,8 với Khoảng tin cậy 95% là [0,95 – 8,20]. Kết luận thống kê nào là chính xác?",
    "options": [
      "Chưa có ý nghĩa thống kê (p > 0,05) vì Khoảng tin cậy 95% của OR bao gồm giá trị 1 (và khoảng rộng)",
      "Mối liên quan có ý nghĩa thống kê với p < 0,05 vì OR > 2",
      "Chứng minh được nguyên nhân tuyệt đối",
      "Phơi nhiễm là yếu tố bảo vệ vì cận dưới < 1"
    ],
    "answer": 0,
    "explanation": "Đối với số đo tỷ số (RR hoặc OR), giá trị vô hiệu (không liên quan) là 1. Vì 95% CI [0,95 – 8,20] chứa giá trị 1 nên không thể bác bỏ giả thuyết H₀ (p > 0,05)."
  },
  {
    "id": "b6-30",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Trong nghiên cứu bệnh chứng, khi đối tượng nghiên cứu mất rất nhiều thời gian từ lúc phơi nhiễm đến khi phát bệnh (thời kỳ tiềm ẩn dài, VD tiếp xúc amiăng và ung thư trung biểu mô sau 20–30 năm), hạn chế nào về \"mối quan hệ thời gian\" có thể gặp nếu yếu tố phơi nhiễm đo bằng phỏng vấn hiện tại (VD chế độ ăn hiện nay)?",
    "options": [
      "Không đo được độ tuổi hiện tại của bệnh nhân",
      "Không lập được bảng 2×2",
      "Khó xác định chắc chắn phơi nhiễm đã xảy ra trước giai đoạn khởi phát sinh học của bệnh hay thói quen bị thay đổi do bệnh (hồi cứu dễ nhầm trình tự thời gian)",
      "Làm giảm tỷ lệ bệnh trong dân số"
    ],
    "answer": 2,
    "explanation": "Trang 91: Nhược điểm của NC bệnh chứng là \"Khó xác định mối quan hệ thời gian\" khi đo hồi cứu, nhất là với yếu tố phơi nhiễm thay đổi theo thời gian hoặc bệnh khởi phát âm ỉ dài."
  },
  {
    "id": "b6-31",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Trong 6 nghiên cứu bệnh chứng lịch sử được nêu ở trang 85, nghiên cứu nào đã tìm ra mối liên quan giữa truyền máu và Viêm gan B (1947), và nghiên cứu nào về băng vệ sinh gây Hội chứng sốc nhiễm độc (1978)?",
    "options": [
      "Doll & Hill (1950) và Herbst (1971)",
      "Sartwell (1947) và Davis J.P. et al. (1978)",
      "Lane-Clayton (1926) và MacMahon (1981)",
      "John Snow (1854) và John Graunt (1662)"
    ],
    "answer": 1,
    "explanation": "Trang 85: Sartwell (1947): truyền máu → VGB; Davis (1978): Hội chứng sốc nhiễm độc → dùng băng vệ sinh."
  },
  {
    "id": "b6-32",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "So sánh nguồn chọn Nhóm bệnh từ BỆNH VIỆN và từ CỘNG ĐỒNG trong nghiên cứu bệnh chứng (Trang 88): Ưu điểm và nhược điểm của việc chọn Nhóm bệnh tại cộng đồng là gì?",
    "options": [
      "Ưu điểm: rất rẻ và sẵn có tại phòng khám; Nhược điểm: không đại diện",
      "Ưu điểm: mô tả bệnh toàn dân số và giảm sai lệch lựa chọn; Nhược điểm: tốn kém hơn chọn tại bệnh viện",
      "Chỉ thu thập được các ca bệnh nặng nhất tử vong tại ICU",
      "Không bao giờ chọn được nhóm chứng tương ứng"
    ],
    "answer": 1,
    "explanation": "Bảng trang 88: Bệnh viện (Dễ chọn, Đảm bảo cỡ mẫu); Cộng đồng (Mô tả bệnh toàn dân số, Giảm sai lệch lựa chọn, nhưng Tốn kém)."
  },
  {
    "id": "b6-33",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "So sánh việc chọn Nhóm chứng từ DÂN SỐ CHUNG với chọn Nhóm chứng từ BỆNH VIỆN (Trang 88–89), đặc điểm nào thuộc về Nhóm chứng từ dân số chung?",
    "options": [
      "Khả năng so sánh cao, nhưng tốn thời gian, tốn tiền, người khỏe ít nhiệt tình tham gia và sai lệch hồi tưởng cao",
      "Có tỷ lệ phơi nhiễm thấp giả tạo do nằm viện",
      "Không cần quan tâm đến tiêu chí đưa vào và loại ra",
      "Sẵn có ngay trong bệnh viện, ít tốn kém, giảm sai lệch hồi tưởng"
    ],
    "answer": 0,
    "explanation": "Trang 88–89: Chứng dân số chung có khả năng so sánh cao nhất nhưng tốn tiền/thời gian, ít nhiệt tình và dễ sai lệch hồi tưởng cao (người khỏe ít nhớ kỹ tiền sử phơi nhiễm bằng người bệnh)."
  },
  {
    "id": "b6-34",
    "lesson": 6,
    "source": "slide",
    "type": "calc",
    "question": "Kiểm tra ý nghĩa thống kê bài toán thuốc trừ sâu và sinh non tại Đắk Lắk (Trang 92: 500 sinh non có 90 PN, 410 không PN; 1.000 chứng có 50 PN, 950 không PN; OR = 4,17): Tính sai số chuẩn SE(ln OR) = √(1/a + 1/b + 1/c + 1/d) và Khoảng tin cậy 95% của OR:",
    "options": [
      "SE ≈ 0,050 ; 95% CI ≈ [3,80 ; 4,58]",
      "SE ≈ 0,500 ; 95% CI ≈ [0,85 ; 10,5] → Không có ý nghĩa thống kê",
      "Không tính được KTC 95% trong nghiên cứu bệnh chứng",
      "SE ≈ 0,183 ; 95% CI ≈ [2,91 ; 5,97] → Không chứa 1 nên tỷ lệ phơi nhiễm giữa bệnh và chứng thực sự khác nhau (p < 0,05)"
    ],
    "answer": 3,
    "explanation": "v = 1/90 + 1/50 + 1/410 + 1/950 = 0,0111 + 0,0200 + 0,0024 + 0,0011 = 0,0346 ⇒ SE = √0,0346 = 0,186. 95% CI = 4,17 × exp(±1,96×0,186) ≈ [2,90 ; 6,01]. KTC 95% hoàn toàn > 1 nên khác biệt có ý nghĩa thống kê rõ rệt."
  },
  {
    "id": "b6-35",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Theo bài giảng (Trang 89–90), khi thu thập số liệu phơi nhiễm trong nghiên cứu bệnh chứng, nguyên tắc bắt buộc về định nghĩa và phương pháp thu thập giữa nhóm bệnh và nhóm chứng là gì?",
    "options": [
      "Phải định nghĩa phơi nhiễm rõ ràng từ trước và áp dụng PHƯƠNG PHÁP thu thập giống nhau cho cả nhóm bệnh và nhóm chứng",
      "Dùng hồ sơ bệnh án cho nhóm bệnh và phỏng vấn điện thoại cho nhóm chứng",
      "Chỉ định nghĩa phơi nhiễm sau khi đã phỏng vấn xong hết",
      "Cho người phỏng vấn biết rõ ai là ca bệnh để hỏi kỹ hơn"
    ],
    "answer": 0,
    "explanation": "Trang 90: Định nghĩa Phơi nhiễm rõ ràng; Nguồn thứ cấp/sơ cấp; Phương pháp giống nhau cho bệnh và chứng."
  },
  {
    "id": "b6-36",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Tính cỡ mẫu nghiên cứu bệnh chứng (1:1) với p₀ = 0,30 (tỷ lệ phơi nhiễm ở nhóm chứng), OR kỳ vọng = 2,0, α = 0,05 (Z = 1,96) và độ mạnh Power = 80% (Z_(1−β) = 0,842):",
    "options": [
      "p₁ = 0,5000 ; n = 200 ca bệnh và 200 ca chứng",
      "p₁ = 0,6000 ; n = 82 ca bệnh và 82 ca chứng",
      "p₁ = 0,4615 ; n = 141 ca bệnh và 141 ca chứng",
      "p₁ = 0,3846 ; n = 187 ca bệnh và 187 ca chứng"
    ],
    "answer": 2,
    "explanation": "p₁ = (0,30×2)/(1 + 0,30×1) = 0,60/1,30 = 0,4615; p̄ = (0,4615+0,30)/2 = 0,3808. Thay vào công thức trang 94 ra n = 140,4 ≈ 141 cho mỗi nhóm."
  },
  {
    "id": "b6-37",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Trong một nghiên cứu bệnh chứng tìm hiểu mối liên quan giữa tiêm vắc-xin cúm mùa và nhập viện vì viêm phổi nặng: trong 120 ca bệnh có 20 ca đã tiêm vắc-xin; trong 240 ca chứng có 80 ca đã tiêm vắc-xin. Tính OR và nhận xét:",
    "options": [
      "OR = 0,25 → Không tính được vì 1:2",
      "OR = 0,40 → Tiêm vắc-xin cúm mùa là yếu tố bảo vệ (giảm 60% odds nhập viện vì viêm phổi nặng)",
      "OR = 2,50 → Vắc-xin làm tăng nguy cơ nhập viện",
      "OR = 0,50 → Chỉ giảm 50%"
    ],
    "answer": 1,
    "explanation": "a = 20, c = 100 (bệnh); b = 80, d = 160 (chứng). OR = (20×160)/(80×100) = 3.200/8.000 = 0,40 (< 1: bảo vệ)."
  },
  {
    "id": "b6-38",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu bệnh chứng có 80 ca bệnh và 80 ca chứng cho kết quả OR = 3,0. Biết ở nhóm bệnh có 48 người phơi nhiễm (a = 48, c = 32). Hỏi trong 80 ca chứng có bao nhiêu người phơi nhiễm (b)?",
    "options": [
      "b = 40 người",
      "b = 16 người",
      "b = 53 người",
      "b = 27 người (xấp xỉ 26,7)"
    ],
    "answer": 3,
    "explanation": "OR = (48 × (80 − b)) / (b × 32) = 3,0 ⇒ 1,5 × (80 − b) / b = 3,0 ⇒ 80 − b = 2b ⇒ 3b = 80 ⇒ b = 26,7 ≈ 27 người."
  },
  {
    "id": "b6-39",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Vì sao khi nghiên cứu yếu tố nguy cơ của một bệnh hiếm bằng phương pháp bệnh chứng, người ta thường chọn tỷ lệ Bệnh : Chứng là 1 : 2 đến 1 : 4 chứ ít khi chọn 1 : 20?",
    "options": [
      "Vì tăng số chứng giúp tăng lực thống kê khi số ca bệnh bị giới hạn, nhưng vượt quá tỷ lệ 1 : 4 thì độ tăng lực mẫu không còn đáng kể mà lại tốn rất nhiều công sức thu thập",
      "Vì tỷ lệ 1 : 20 làm cho OR đổi dấu thành âm",
      "Vì mỗi bệnh nhân chỉ được phép ghép với tối đa 1 người chứng",
      "Vì công thức OR = ad/bc không áp dụng được nếu d > 4a"
    ],
    "answer": 0,
    "explanation": "Tỷ lệ 1 : 2 đến 1 : 4 là ngưỡng tối ưu kinh tế – thống kê cho bệnh hiếm (Trang 89)."
  },
  {
    "id": "b6-40",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu bệnh chứng về yếu tố nguy cơ ung thư vú ở phụ nữ, một học viên định đưa cả nam giới vào nhóm chứng để tăng cỡ mẫu. Sai lầm này vi phạm nguyên tắc nào trong chọn nhóm chứng?",
    "options": [
      "Nguyên tắc cốt lõi chọn nhóm chứng (cùng tiêu chí đưa vào/loại ra và phải có nguy cơ mắc bệnh nghiên cứu: nam giới hầu như không thuộc quần thể nguy cơ tương đương của phụ nữ và không thỏa tiêu chí hợp lệ)",
      "Sai lệch do dùng chứng dân số chung",
      "Hiệu ứng Hawthorne",
      "Mất dấu theo dõi > 10%"
    ],
    "answer": 0,
    "explanation": "Trang 87–88: Cả nhóm bệnh và nhóm chứng phải thỏa mãn tiêu chí hợp lệ (khả năng phơi nhiễm & khả năng mắc bệnh nghiên cứu trong quần thể nguồn)."
  },
  {
    "id": "b6-41",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Khi muốn nghiên cứu xem một loại bệnh mới có liên quan đến 15 yếu tố phơi nhiễm tiềm tàng khác nhau (ăn uống, thuốc men, nghề nghiệp, di truyền, môi trường sống) trong thời gian chỉ 6 tháng với kinh phí hạn chế, thiết kế nào khả thi nhất?",
    "options": [
      "Nghiên cứu thuần tập tiến cứu",
      "Thử nghiệm thực địa 10 năm",
      "Nghiên cứu bệnh chứng",
      "Thử nghiệm lâm sàng mù đôi"
    ],
    "answer": 2,
    "explanation": "Ưu điểm trang 91: Nghiên cứu bệnh chứng thực hiện nhanh, ít tốn kém và cho phép khảo sát CÙNG LÚC NHIỀU NGUYÊN NHÂN (phơi nhiễm) cho 1 bệnh."
  },
  {
    "id": "b6-42",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Nếu tỷ lệ phơi nhiễm thật sự trong dân số rất thấp (ví dụ chỉ 0,1% dân số từng tiếp xúc với hóa chất Z), vì sao nghiên cứu bệnh chứng KHÔNG phải là thiết kế tối ưu để đánh giá tác hại của hóa chất Z?",
    "options": [
      "Vì bệnh chứng chỉ nghiên cứu được hóa chất Z ở động vật",
      "Vì hóa chất Z luôn gây sai lệch hồi tưởng dương tính",
      "Vì bệnh chứng không tính được OR",
      "Vì với phơi nhiễm cực hiếm, hầu như tất cả ca bệnh lẫn ca chứng chọn được đều không có phơi nhiễm hóa chất Z (ô a và b gần bằng 0), nên không đủ lực thống kê; lúc này thuần tập ở nhóm đặc biệt tốt hơn"
    ],
    "answer": 3,
    "explanation": "Trang 91 (Nhược điểm NC bệnh chứng): \"Không thích hợp: Phơi nhiễm hiếm\"."
  },
  {
    "id": "b6-43",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu bệnh chứng về yếu tố nguy cơ gây dị tật tim bẩm sinh, nếu chọn nhóm bệnh là tất cả các trẻ đang sống chung với dị tật tim bẩm sinh tại cộng đồng (ca hiện mắc 0–15 tuổi) thay vì các trẻ mới sinh bị dị tật (ca mới mắc), sai lệch nào dễ nảy sinh?",
    "options": [
      "Ngụy biện sinh thái",
      "Hiệu ứng placebo",
      "Hiệu ứng công nhân khỏe mạnh",
      "Sai lệch sống sót (Neyman bias): những trẻ dị tật nặng tử vong sớm không còn có mặt trong nhóm hiện mắc, khiến yếu tố nguy cơ gắn với thể nặng bị đánh giá sai lệch"
    ],
    "answer": 3,
    "explanation": "Đó là lý do trang 87 khuyên trong nghiên cứu bệnh chứng nên ưu tiên chọn ca MỚI MẮC hơn là ca hiện mắc lâu năm."
  },
  {
    "id": "b6-44",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Cho KTC 95% của một tỷ số số chênh là OR = 1,85 (95% CI: 1,20 – 2,85). Nhận định nào đúng?",
    "options": [
      "Là yếu tố bảo vệ vì cận trên < 3",
      "Không có ý nghĩa thống kê vì cận dưới < 2",
      "Có ý nghĩa thống kê (p < 0,05) vì KTC 95% không chứa giá trị 1, đồng thời ước lượng khá chụm/tin cậy",
      "Cỡ mẫu quá nhỏ nên phải bác bỏ OR"
    ],
    "answer": 2,
    "explanation": "KTC 95% [1,20 ; 2,85] nằm hoàn toàn bên phải số 1 (không chứa 1) → mối liên quan dương có ý nghĩa thống kê với p < 0,05."
  },
  {
    "id": "b6-45",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Một nghiên cứu bệnh chứng có kết quả: Bệnh nhân (n=60) có 15 người phơi nhiễm; Chứng (n=180) có 15 người phơi nhiễm. Tính OR:",
    "options": [
      "OR = 1,00",
      "OR = 3,67",
      "OR = 4,00",
      "OR = 3,00"
    ],
    "answer": 1,
    "explanation": "a = 15, c = 60 − 15 = 45; b = 15, d = 180 − 15 = 165. OR = (15 × 165) / (15 × 45) = 165 / 45 = 3,67."
  },
  {
    "id": "b6-46",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Khác biệt về mặt thống kê giữa phân tích 2 nhóm độc lập trong bệnh chứng (OR = ad/bc) và phân tích bệnh chứng ghép cặp 1:1 (OR = b/c) là gì?",
    "options": [
      "Ghép cặp luôn cho OR nhỏ hơn phân tích không ghép cặp",
      "Phân tích ghép cặp không tính được trong nghiên cứu bệnh chứng",
      "Ở ghép cặp 1:1 chỉ dùng 2 ô đồng thuận a và d để tính OR = a/d",
      "Ở ghép cặp 1:1, đơn vị phân tích là TỪNG CẶP (bệnh–chứng) và chỉ có các cặp bất đồng phơi nhiễm (b và c) đóng góp vào ước lượng OR = b/c"
    ],
    "answer": 3,
    "explanation": "Trang 129: Trong bảng 2×2 ghép cặp, a (cả 2 cùng E+) và d (cả 2 cùng E−) là các cặp tương đồng không mang thông tin khác biệt; chỉ dùng 2 ô bất đồng b và c: OR = b/c."
  },
  {
    "id": "b6-47",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Để tránh sai lệch lựa chọn khi chọn chứng bệnh viện (ví dụ nghiên cứu mối liên quan giữa nghiện rượu và viêm tụy mạn), nhóm bệnh nhân nào sau đây KHÔNG NÊN được chọn làm nhóm chứng tại bệnh viện?",
    "options": [
      "Bệnh nhân gãy xương do trượt ngã tại nhà hoàn toàn tỉnh táo",
      "Bệnh nhân nhập viện vì xơ gan do rượu hoặc tai nạn giao thông liên quan say rượu (vì có cùng yếu tố phơi nhiễm rượu)",
      "Bệnh nhân phẫu thuật thoát vị bẹn hoặc đục thủy tinh thể không liên quan rượu",
      "Bệnh nhân cắt ruột thừa cấp"
    ],
    "answer": 1,
    "explanation": "Nguyên tắc trang 89: \"không chọn bệnh có cùng yếu tố PN để làm nhóm chứng\". Nếu chọn xơ gan/chấn thương do rượu làm chứng, tỷ lệ uống rượu ở nhóm chứng bị đẩy lên cao giả tạo."
  },
  {
    "id": "b6-48",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Trong nghiên cứu bệnh chứng, ta có thể trực tiếp tính được số đo nào sau đây ngay từ bảng 2×2 của mẫu nghiên cứu (khi không có dữ kiện tỷ lệ bệnh của quần thể nguồn)?",
    "options": [
      "Tỷ lệ mới mắc tích lũy ở nhóm phơi nhiễm (r₁)",
      "Mật độ mới mắc (ID)",
      "Tỷ lệ phơi nhiễm ở nhóm bệnh P(E+|D+), tỷ lệ phơi nhiễm ở nhóm chứng P(E+|D−) và Tỷ số số chênh OR",
      "Nguy cơ quy trách dân số thực tế (PAR)"
    ],
    "answer": 2,
    "explanation": "Trang 85–86: NC bệnh chứng so sánh P(E+|D+) với P(E+|D−) và tính OR = ad/bc; không tính trực tiếp được số mới mắc r₁, r₀."
  },
  {
    "id": "b6-49",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Hai nghiên cứu bệnh chứng cùng tìm hiểu về ô nhiễm thuốc trừ sâu và ung thư máu ở nông dân: Nghiên cứu 1 dùng 100 ca bệnh – 100 chứng lấy ở bệnh viện với phỏng vấn trực tiếp; Nghiên cứu 2 dùng 100 ca bệnh – 300 chứng lấy từ sổ đăng ký hộ tịch địa phương và tra cứu hồ sơ hợp đồng mua thuốc bảo vệ thực vật từ 10 năm trước. Nghiên cứu nào hạn chế tốt hơn sai lệch hồi tưởng?",
    "options": [
      "Cả hai mắc sai lệch hồi tưởng nặng như nhau",
      "Nghiên cứu 2 không phải bệnh chứng vì có 300 chứng",
      "Nghiên cứu 2, vì sử dụng hồ sơ khách quan ghi chép từ trước (số liệu thứ cấp từ 10 năm trước) không phụ thuộc trí nhớ của người bệnh và người chứng",
      "Nghiên cứu 1, vì chứng bệnh viện hỏi trực tiếp không bao giờ sai lệch"
    ],
    "answer": 2,
    "explanation": "Dùng nguồn dữ liệu khách quan được ghi nhận trước khi bệnh xảy ra (sổ sách, hồ sơ) giúp tránh hoàn toàn sai lệch hồi tưởng từ trí nhớ chủ quan."
  },
  {
    "id": "b6-50",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Áp dụng công thức cỡ mẫu bệnh chứng (Trang 94): Nếu tỷ lệ phơi nhiễm ở nhóm chứng p₀ = 0,25 và OR kỳ vọng = 3,0, hãy tính tỷ lệ phơi nhiễm dự kiến ở nhóm bệnh p₁:",
    "options": [
      "p₁ = 0,75 (75%)",
      "p₁ = 0,50 (50%)",
      "p₁ = 0,60 (60%)",
      "p₁ = 0,33 (33%)"
    ],
    "answer": 1,
    "explanation": "p₁ = (p₀ × OR) / [1 + p₀(OR − 1)] = (0,25 × 3) / [1 + 0,25×(3 − 1)] = 0,75 / (1 + 0,50) = 0,75 / 1,50 = 0,50 (50%)."
  },
  {
    "id": "b6-51",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Nghiên cứu bệnh chứng của Doll & Hill (1950) trên trang 85 đã chọn nhóm bệnh và nhóm chứng như thế nào để phát hiện mối liên quan giữa hút thuốc lá và ung thư phổi?",
    "options": [
      "Khảo sát tiêu thụ thuốc lá theo quốc gia",
      "Chọn các bệnh nhân mắc ung thư phổi (Nhóm bệnh) và các bệnh nhân khác không mắc ung thư phổi tại bệnh viện (Nhóm chứng) rồi hỏi hồi cứu tiền sử hút thuốc lá của cả hai nhóm",
      "Chọn người khỏe mạnh rồi phát thuốc lá cho một nửa hút trong 20 năm",
      "Lập bản đồ điểm các quán bán thuốc lá ở Luân Đôn"
    ],
    "answer": 1,
    "explanation": "Năm 1950 Doll & Hill thực hiện nghiên cứu bệnh chứng kinh điển (sau đó năm 1951 họ tiếp tục làm nghiên cứu thuần tập trên 59.000 bác sĩ Anh!)."
  },
  {
    "id": "b6-52",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu bệnh chứng tìm hiểu tác dụng của dùng Aspirin liều thấp đối với giảm nguy cơ ung thư đại tràng, bạn chọn nhóm chứng từ cộng đồng là những người cùng độ tuổi. Theo nguyên tắc cốt lõi trang 88, câu kiểm tra logic nào đảm bảo nhóm chứng này hợp lệ?",
    "options": [
      "\"Nhóm chứng phải trẻ hơn nhóm bệnh ít nhất 20 tuổi\"",
      "\"Không ai trong nhóm chứng từng uống bất kỳ loại thuốc nào\"",
      "\"Nếu một người trong nhóm chứng này phát triển ung thư đại tràng trong thời gian nghiên cứu, họ chắc chắn sẽ được đưa vào làm ca bệnh trong chính nghiên cứu này\"",
      "\"Nhóm chứng phải đến từ một quốc gia khác\""
    ],
    "answer": 2,
    "explanation": "Trang 88 nêu nguyên văn nguyên tắc cốt lõi chọn nhóm chứng (Counterfactual / Study base principle)."
  },
  {
    "id": "b6-53",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Khi nghiên cứu bệnh chứng về yếu tố nguy cơ sinh non tại Bệnh viện Sản – Nhi tỉnh Đắk Lắk (lấy ca bệnh tại bệnh viện), nguồn chọn nhóm chứng nào vừa thuận tiện, ít tốn kém, vừa giảm sai lệch hồi tưởng nhất?",
    "options": [
      "Các bệnh nhân nam điều trị tại khoa Chấn thương",
      "Sinh viên đại học chưa từng mang thai",
      "Các sản phụ sinh đủ tháng (không có biến chứng liên quan phơi nhiễm thuốc trừ sâu) đến sinh tại chính Bệnh viện Sản – Nhi đó trong cùng thời gian (Chứng bệnh viện)",
      "Các nữ công nhân làm việc tại một tỉnh miền Bắc"
    ],
    "answer": 2,
    "explanation": "Chứng bệnh viện tại cùng cơ sở trong cùng thời gian sẵn có, ít tốn kém, dễ đạt cỡ mẫu và tâm lý nhớ lại tương đương ca bệnh (giảm sai lệch hồi tưởng)."
  },
  {
    "id": "b6-54",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu bệnh chứng về mối liên quan giữa hút thuốc lá và nhồi máu cơ tim cấp tại bệnh viện, nhóm bệnh là bệnh nhân nhồi máu cơ tim, còn nhóm chứng được chọn là bệnh nhân nằm tại khoa Hô hấp đang điều trị bệnh phổi tắc nghẽn mạn tính (COPD) và ung thư phổi. Kết quả cho thấy OR = 0,8. Nguyên nhân sai lệch nghiêm trọng này là:",
    "options": [
      "Do nhóm chứng quá khỏe mạnh",
      "Hút thuốc lá thực sự bảo vệ chống nhồi máu cơ tim",
      "Sai lệch chọn nhóm chứng bệnh viện có CÙNG yếu tố phơi nhiễm (hút thuốc lá rất cao ở bệnh nhân COPD/K phổi) làm tỷ lệ phơi nhiễm ở nhóm chứng tăng vọt và bóp méo OR xuống < 1",
      "Sai lệch do dùng tỷ lệ 1:2"
    ],
    "answer": 2,
    "explanation": "Trang 89: \"Lưu ý: không chọn bệnh có cùng yếu tố PN để làm nhóm chứng\"."
  },
  {
    "id": "b6-55",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Bẫy tư duy trong bài toán trang 92 (BS kết luận: \"người hút thuốc lá có nguy cơ bị VLDDTT gấp 5 lần người không hút\"): Tại sao việc nói \"nguy cơ gấp 5 lần\" từ kết quả OR = 5,29 của một nghiên cứu bệnh chứng trên bệnh phổ biến (viêm loét dạ dày tá tràng) dễ không chính xác?",
    "options": [
      "Vì bệnh chứng tính OR chứ không tính được RR; hơn nữa VLDDTT không phải bệnh hiếm nên OR thường lớn hơn RR thật (chưa kể trong ví dụ đó còn bị nhiễu giới tính nặng)",
      "Vì thuốc lá không bao giờ ảnh hưởng dạ dày",
      "Vì bệnh chứng luôn cho OR nhỏ hơn 1",
      "Vì 42 người bệnh là đủ để tính trực tiếp nguy cơ cộng đồng"
    ],
    "answer": 0,
    "explanation": "Hai lý do: OR ≠ RR khi bệnh không hiếm, và trong bài toán trang 92/126 tỷ lệ nam ở nhóm bệnh (52,4%) lệch hẳn nhóm chứng (35,5%) gây nhiễu giới tính."
  },
  {
    "id": "b6-56",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Vì sao trong nghiên cứu bệnh chứng, tỷ lệ \"Bệnh : Chứng\" được chọn tự do theo thiết kế của nhà nghiên cứu (1:1 hoặc 1:2–1:4), dẫn đến hệ quả gì khi nhìn cột Tổng (a+c) và (b+d)?",
    "options": [
      "Tỷ lệ (a+c)/(a+b+c+d) chính là tỷ lệ hiện mắc của quốc gia",
      "Tỷ lệ người mắc bệnh (a+c)/(a+b+c+d) trong bảng 2×2 là tỷ lệ giả tạo do nhà nghiên cứu ấn định trước (50% nếu 1:1, 33% nếu 1:2), hoàn toàn KHÔNG phản ánh tỷ lệ hiện mắc hay mới mắc của quần thể",
      "Tỷ lệ 1:4 làm ad/bc không tính được",
      "Số chứng tăng lên 1:4 làm giá trị OR tăng lên gấp 4 lần"
    ],
    "answer": 1,
    "explanation": "Tỷ lệ bệnh/chứng trong bảng 2×2 bệnh chứng do người thiết kế quyết định, vì vậy chỉ tính được odds phơi nhiễm và OR = ad/bc, không tính được nguy cơ mắc bệnh r₁, r₀."
  },
  {
    "id": "b6-57",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu bệnh chứng thu được bảng 2×2: a = 15, b = 5, c = 15, d = 25 (Trang 93 & 123: BS sản khoa nghiên cứu UTNT và TTTM). Kể tên đầy đủ 2 sai phạm phương pháp luận mà vị bác sĩ đó đã mắc trong mô tả nghiên cứu:",
    "options": [
      "(1) Sai lệch do chuẩn hóa trực tiếp; (2) Hiệu ứng công nhân khỏe mạnh",
      "(1) Mất dấu theo dõi > 10%; (2) Không dùng placebo",
      "(1) Sai số chọn mẫu cụm; (2) Ngụy biện sinh thái",
      "(1) Sai lệch lựa chọn (chọn 30 phụ nữ TTTM mà ông biết trước họ có dùng UTNT); (2) Sai lệch quan sát/thông tin (tập trung khai thác kỹ tình trạng phơi nhiễm ở nhóm bệnh và ít quan tâm ở nhóm chứng)"
    ],
    "answer": 3,
    "explanation": "Trang 93 & 122–123 giải thích đúng trường hợp này là minh họa kép cho Selection bias (chọn đối tượng bị ảnh hưởng bởi phơi nhiễm) và Observer/Information bias (thu thập khác nhau trên 2 nhóm)."
  },
  {
    "id": "b6-58",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Để thu thập thông tin về tiền sử ăn uống hay dùng thuốc trong nghiên cứu bệnh chứng một cách khách quan, giảm sai lệch thông tin do điều tra viên thiên vị, giải pháp tốt nhất là:",
    "options": [
      "Áp dụng \"làm mù\" người phỏng vấn (điều tra viên không biết đối tượng đang phỏng vấn thuộc nhóm bệnh hay nhóm chứng) kết hợp bộ câu hỏi đóng chuẩn hóa",
      "Dùng hai người phỏng vấn hoàn toàn khác trình độ cho hai nhóm",
      "Chỉ phỏng vấn bệnh nhân bằng câu hỏi mở không theo mẫu",
      "Cho điều tra viên biết rõ bệnh nhân nặng nhất để hỏi kỹ hơn"
    ],
    "answer": 0,
    "explanation": "Trang 124: Dùng công cụ khách quan, câu hỏi đóng, biện pháp mù và áp dụng phương pháp giống nhau cho cả 2 nhóm."
  },
  {
    "id": "b6-59",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong bài toán \"Rượu của mẹ và trẻ sinh nhẹ cân\" (Trang 93): so sánh hai nhóm uống rượu với nhóm không uống cho thấy mức Nhẹ–Đôi khi có OR = 1,30 và mức Vừa–Nhiều có OR = 1,81. Kết quả này gợi ý hiện tượng dịch tễ học quan trọng nào?",
    "options": [
      "Rượu không ảnh hưởng gì đến cân nặng sơ sinh",
      "Mức Vừa–Nhiều làm giảm nguy cơ nhẹ cân",
      "Xu hướng mối liên quan liều lượng – đáp ứng (mẹ uống rượu mức độ càng nhiều thì odds sinh con nhẹ cân càng tăng so với không uống)",
      "Uống rượu nhẹ bảo vệ thai nhi tốt hơn không uống"
    ],
    "answer": 2,
    "explanation": "OR tăng bậc theo liều (1,00 → 1,30 → 1,81) là gợi ý rõ của tiêu chí liều lượng – đáp ứng (cần kiểm định χ² xu hướng và KTC 95%)."
  },
  {
    "id": "b6-60",
    "lesson": 6,
    "source": "exam",
    "type": "formula",
    "question": "Trong công thức Khoảng tin cậy 95% của OR: 95% CI = OR × e^{± 1,96√(1/a + 1/b + 1/c + 1/d)}, nếu tăng cỡ mẫu ở cả 4 ô a, b, c, d lên gấp 4 lần (tỉ lệ các ô giữ nguyên không đổi), bề rộng của KTC 95% sẽ thay đổi như thế nào?",
    "options": [
      "Hẹp lại (tăng độ chụm / chính xác lên gấp đôi vì sai số chuẩn √v giảm đi 2 lần)",
      "Rộng ra gấp 4 lần",
      "Không đổi",
      "Giá trị OR tăng gấp 4 lần"
    ],
    "answer": 0,
    "explanation": "Khi a,b,c,d tăng 4 lần, v giảm 4 lần, √v giảm 2 lần → KTC 95% thu hẹp lại rõ rệt (kiểm soát sai số cơ hội)."
  },
  {
    "id": "b6-61",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu bệnh chứng trên bệnh nhân ung thư bàng quang ở công nhân dệt nhuộm thu được OR = 4,5 (KTC 95%: 0,7 - 28,9). Lý do khiến KTC 95% quá rộng và chứa giá trị 1 dù điểm ước lượng OR = 4,5 khá cao là gì?",
    "options": [
      "Do OR = 4,5 là yếu tố gây nhiễu",
      "Do không dùng phân bổ ngẫu nhiên",
      "Cỡ mẫu nghiên cứu quá nhỏ (có ô trong bảng 2×2 rất nhỏ làm phương sai v = 1/a+1/b+1/c+1/d rất lớn → sai số cơ hội cao)",
      "Do thuốc nhuộm là yếu tố bảo vệ"
    ],
    "answer": 2,
    "explanation": "KTC rộng chứng tỏ sai số cơ hội cao do cỡ mẫu nhỏ (trang 116–117: mức liên quan mạnh có thể chưa đạt ý nghĩa thống kê nếu cỡ mẫu nhỏ)."
  },
  {
    "id": "b6-62",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Một bệnh lý thần kinh hiếm gặp có thời kỳ tiềm ẩn 15–20 năm sau khi tiếp xúc với một dung môi công nghiệp phổ biến trước đây. Thiết kế nghiên cứu nào giúp có kết quả nhanh, ít tốn kém nhất để kiểm định giả thuyết ban đầu?",
    "options": [
      "Nghiên cứu bệnh chứng",
      "Thử nghiệm lâm sàng có đối chứng",
      "Nghiên cứu cắt ngang ở trường học",
      "Nghiên cứu thuần tập tiến cứu 20 năm"
    ],
    "answer": 0,
    "explanation": "Trang 91: Bệnh hiếm + thời kỳ tiềm ẩn dài → Nghiên cứu bệnh chứng tiết kiệm thời gian và kinh phí vượt trội."
  },
  {
    "id": "b6-63",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Trong nghiên cứu bệnh chứng, câu nói \"hạn chế những ca bệnh không có khả năng phơi nhiễm\" (tiêu chí hợp lệ – Trang 87) được minh họa rõ nhất bằng ví dụ nào?",
    "options": [
      "Chỉ tuyển người trên 90 tuổi",
      "Không đưa người biết đọc viết vào nghiên cứu",
      "Không đưa người hút thuốc vào nghiên cứu ung thư phổi",
      "Khi nghiên cứu mối liên quan giữa thuốc tránh thai uống và ung thư cổ tử cung/nội mạc tử cung, không đưa phụ nữ đã phẫu thuật cắt bỏ hoàn toàn tử cung từ nhiều năm trước vào nhóm chứng"
    ],
    "answer": 3,
    "explanation": "Những đối tượng không có khả năng mắc bệnh hoặc không có khả năng tiếp xúc phơi nhiễm mục tiêu cần được loại khỏi tiêu chí chọn mẫu."
  },
  {
    "id": "b6-64",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "So sánh nghiên cứu thuần tập và nghiên cứu bệnh chứng khi cùng điều tra một dịch ngộ độc cấp sau một bữa tiệc cưới có 300 khách mời (trong đó 60 người bị ngộ độc). Khi đã nắm danh sách toàn bộ 300 người dự tiệc và hỏi đủ cả 300 người về thực đơn đã ăn, phân tích nên ưu tiên tính số đo nào?",
    "options": [
      "Tính tỷ suất chết trẻ em IMR",
      "Tính hệ số năm dịch HSND",
      "Chỉ được phép tính OR vì đây là bệnh cấp tính",
      "Có toàn bộ dân số nguy cơ (300 khách) nên tính trực tiếp Tỷ lệ tấn công (nguy cơ mắc) ở nhóm ăn và không ăn từng món để ra RR (hoặc Attack Rate Ratio), chính xác hơn chỉ tính OR mẫu nhỏ"
    ],
    "answer": 3,
    "explanation": "Khi thu thập được toàn bộ đoàn hệ khách dự tiệc (pure cohort outbreak investigation), tính trực tiếp Attack Rate và RR."
  },
  {
    "id": "b6-65",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Tại sao nghiên cứu bệnh chứng thường dễ mắc \"Sai lệch hồi tưởng\" (Recall bias) hơn nghiên cứu thuần tập tiến cứu?",
    "options": [
      "Vì nghiên cứu bệnh chứng dùng công thức OR",
      "Vì tại thời điểm phỏng vấn, bệnh đã xảy ra nên người bệnh thường trăn trở nhớ lại quá khứ kỹ hơn (hoặc nhớ sai lệch) so với người chứng khỏe mạnh; trong khi thuần tập tiến cứu đo phơi nhiễm trước khi bệnh xuất hiện",
      "Vì nhóm bệnh luôn mất dấu > 50%",
      "Vì người khỏe mạnh không có trí nhớ"
    ],
    "answer": 1,
    "explanation": "Bản chất hồi cứu (D → E) khiến việc nhớ lại tiền sử phơi nhiễm chịu tác động tâm lý của tình trạng bệnh hiện tại."
  },
  {
    "id": "b6-66",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu bệnh chứng tuyển 100 ca bệnh đái tháo đường type 2 tại phòng khám ngoại trú và chọn 100 người chứng khỏe mạnh bằng cách đứng ở cổng công viên buổi sáng mời những người chạy bộ tham gia. Sai lệch gì dễ xảy ra?",
    "options": [
      "Không có sai lệch vì tỷ lệ là 1:1",
      "Hiệu ứng công nhân khỏe mạnh trong nhà máy",
      "Sai lệch do chuẩn hóa gián tiếp",
      "Sai lệch lựa chọn (Selection bias): người tập thể dục ở công viên có lối sống lành mạnh, ít béo phì hơn hẳn quần thể nguồn của bệnh nhân phòng khám → làm thổi phồng giả tạo OR của lười vận động và chế độ ăn"
    ],
    "answer": 3,
    "explanation": "Nhóm chứng lấy từ người chạy bộ buổi sáng không thuộc cùng quần thể nguồn đại diện cho nhóm bệnh tại phòng khám."
  },
  {
    "id": "b6-67",
    "lesson": 6,
    "source": "exam",
    "type": "formula",
    "question": "Trong nghiên cứu bệnh chứng với cỡ mẫu nhỏ, nếu OR quan sát được bằng 1,0, thì tỷ lệ phơi nhiễm ở nhóm bệnh và tỷ lệ phơi nhiễm ở nhóm chứng có mối quan hệ như thế nào?",
    "options": [
      "Bằng nhau: P(E+|D+) = P(E+|D-)",
      "Nhóm chứng gấp 10 lần nhóm bệnh",
      "Nhóm bệnh gấp đôi nhóm chứng",
      "Nhóm bệnh bằng 0%"
    ],
    "answer": 0,
    "explanation": "Vì OR = [p₁/(1-p₁)] / [p₀/(1-p₀)] = 1 ⇔ p₁ = p₀, tức tỷ lệ phơi nhiễm ở hai nhóm bằng nhau."
  },
  {
    "id": "b6-68",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu bệnh chứng của MacMahon và cộng sự (1981 – Trang 85) gợi ý uống cà phê làm tăng nguy cơ ung thư tuyến tụy (chọn chứng là các bệnh nhân khác ở cùng bệnh viện tiêu hóa, nhiều người trong đó bị loét dạ dày nên kiêng cà phê). Sau này nhiều nghiên cứu lớn khác không tìm thấy mối liên quan này. Bài học ở đây là gì?",
    "options": [
      "Không bao giờ được dùng nghiên cứu bệnh chứng cho bệnh ung thư",
      "Chọn nhóm chứng bệnh viện mắc các bệnh tiêu hóa có liên quan đến việc thay đổi thói quen phơi nhiễm (kiêng cà phê) đã gây sai lệch lựa chọn làm tăng giả tạo OR",
      "Cỡ mẫu của MacMahon quá lớn",
      "Cà phê là nguyên nhân duy nhất gây ung thư tụy"
    ],
    "answer": 1,
    "explanation": "Ví dụ lịch sử kinh điển minh họa quy tắc trang 89 về việc tránh chọn chứng bệnh viện có liên quan với yếu tố phơi nhiễm."
  },
  {
    "id": "b6-69",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Trong bảng so sánh 3 thiết kế quan sát (Trang 93), \"Đo lường chính\" của Nghiên cứu bệnh chứng, Nghiên cứu thuần tập và Nghiên cứu cắt ngang lần lượt là:",
    "options": [
      "Cả 3 đều chỉ đo P (hiện mắc)",
      "Bệnh chứng: OR ; Thuần tập: RR (CI, ID) ; Cắt ngang: P và PR (hoặc OR hiện mắc)",
      "Bệnh chứng: RR ; Thuần tập: OR ; Cắt ngang: SMR",
      "Bệnh chứng: NNT ; Thuần tập: ARR ; Cắt ngang: CFR"
    ],
    "answer": 1,
    "explanation": "Tổng hợp chuẩn xác từ bảng trang 93 và các bài 4–6."
  },
  {
    "id": "b6-70",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Nếu một bệnh nhân ung thư phổi tử vong trước khi kịp đưa vào danh sách tuyển chọn của nghiên cứu bệnh chứng (chỉ còn phỏng vấn được những người sống lâu hơn), đây thuộc nhóm sai lệch lớn nào trong 2 nhóm sai lệch chính ở trang 122?",
    "options": [
      "Sai lệch do chẩn đoán",
      "Sai số do cơ hội",
      "Sai lệch do chọn lựa (Selection bias)",
      "Sai lệch do không chuẩn hóa tuổi"
    ],
    "answer": 2,
    "explanation": "Mọi sai số liên quan đến việc ai được chọn và ai bị loại khỏi mẫu nghiên cứu (như chọn người sống sót) thuộc nhóm Sai lệch do chọn lựa."
  },
  {
    "id": "b6-71",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Điểm xuất phát (trục phân nhóm ban đầu) của một Nghiên cứu Bệnh–Chứng (Case-control study) là gì?",
    "options": [
      "Phân ngẫu nhiên bệnh nhân vào hai nhánh thuốc thật và giả dược",
      "Chọn hai nhóm theo tình trạng BỆNH hiện tại (Nhóm Bệnh = D+ và Nhóm Chứng = D−), sau đó hồi cứu lại tiền sử PHƠI NHIỄM trong quá khứ",
      "Thu thập số liệu tỷ suất tử vong cấp quốc gia mà không cần hỏi cá nhân",
      "Chọn hai nhóm theo tình trạng Phơi nhiễm (E+ và E−) rồi chờ tương lai xem ai mắc bệnh"
    ],
    "answer": 1,
    "explanation": "Nghiên cứu bệnh–chứng đi ngược từ Kết cục (Bệnh/Không bệnh) về Nguyên nhân/Phơi nhiễm trong quá khứ."
  },
  {
    "id": "b6-72",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Nghiên cứu kinh điển năm 1971 của Herbst và cộng sự phát hiện tỷ số chênh rất cao giữa việc người mẹ dùng diethylstilbestrol (DES) trong thai kỳ và ung thư âm đạo tế bào sáng hiếm gặp ở con gái tuổi thiếu niên thuộc thiết kế nào?",
    "options": [
      "Nghiên cứu bệnh–chứng (với chỉ 8 ca bệnh và 32 ca chứng tỉ lệ 1:4!)",
      "Nghiên cứu thuần tập theo dõi 1 triệu phụ nữ mang thai trong 30 năm",
      "Nghiên cứu cắt ngang đại diện toàn nước Mỹ",
      "Thử nghiệm lâm sàng có đối chứng mù đôi"
    ],
    "answer": 0,
    "explanation": "Herbst (1971) chỉ cần 8 ca bệnh ung thư âm đạo cực hiếm và 32 chứng phù hợp (7/8 mẹ nhóm bệnh dùng DES vs 0/32 mẹ nhóm chứng!) đã khẳng định mối liên quan kinh điển."
  },
  {
    "id": "b6-73",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Trong điều tra nhanh một vụ ngộ độc thực phẩm hoặc tìm nguyên nhân một bệnh ung thư cực hiếm có thời kỳ tiềm ẩn 25 năm, thiết kế nào là lựa chọn TỐI ƯU nhất?",
    "options": [
      "Báo cáo 1 ca bệnh đơn lẻ không nhóm chứng",
      "Nghiên cứu thuần tập tương lai 25 năm",
      "Nghiên cứu tương quan sinh thái",
      "Nghiên cứu bệnh–chứng (Case-control)"
    ],
    "answer": 3,
    "explanation": "Bệnh–chứng là sở trường tối thượng cho bệnh hiếm, bệnh có thời kỳ tiềm ẩn rất dài, điều tra nhiều yếu tố nghi ngờ cùng lúc (nhiều món ăn trong vụ dịch) với thời gian ngắn và chi phí thấp."
  },
  {
    "id": "b6-74",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Vì sao nghiên cứu bệnh–chứng thông thường KHÔNG tính trực tiếp được Tỷ suất mới mắc (Incidence) và Tỷ số nguy cơ (RR) thực sự của bệnh?",
    "options": [
      "Vì OR luôn bằng 0 khi bệnh hiếm",
      "Vì nghiên cứu bệnh–chứng không bao giờ có công thức toán học để tính OR",
      "Vì tỷ lệ giữa số Ca bệnh và Ca chứng (thường 1:1 hoặc 1:2) do nhà nghiên cứu chủ động ấn định chứ không phản ánh tỷ lệ phát bệnh tự nhiên của quần thể phơi nhiễm",
      "Vì các ca bệnh trong bệnh–chứng luôn không có thông tin về phơi nhiễm"
    ],
    "answer": 2,
    "explanation": "Trong bảng 2×2 của bệnh–chứng, (a+c) và (b+d) do người nghiên cứu chọn; ta không biết toàn bộ quần thể (a+b) hay (c+d) có bao nhiêu người, nên không tính được a/(a+b) hay c/(c+d) mà phải dùng OR."
  },
  {
    "id": "b6-75",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Nguyên tắc VÀNG quan trọng nhất khi chọn Nhóm Chứng (Controls) trong nghiên cứu bệnh–chứng là gì?",
    "options": [
      "Nhóm chứng phải sống ở một quốc gia khác hoàn toàn với nhóm bệnh",
      "Nhóm chứng bắt buộc phải hoàn toàn khỏe mạnh như vận động viên Olympic và không được mắc bất kỳ bệnh nào khác",
      "Nhóm chứng phải được chọn từ CÙNG QUẦN THỂ NGUỒN (Study base) đã sinh ra nhóm bệnh, sao cho nếu họ mắc bệnh thì họ cũng sẽ được đưa vào danh sách Ca bệnh",
      "Nhóm chứng phải có tỷ lệ phơi nhiễm thấp hơn nhóm bệnh một cách có chủ đích"
    ],
    "answer": 2,
    "explanation": "Controls represent the exposure distribution of the source population that gave rise to cases. Nếu chọn sai nguồn chứng (khác khu vực địa lý hay tầng lớp tiếp cận bệnh viện), OR sẽ bị méo mó."
  },
  {
    "id": "b6-76",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Một nghiên cứu bệnh–chứng đánh giá mối liên quan giữa hút thuốc lá và nhồi máu cơ tim tại bệnh viện. Nhà nghiên cứu chọn Nhóm Chứng là các bệnh nhân đang nằm điều trị bệnh phổi tắc nghẽn mạn tính (COPD) và ung thư phổi cùng bệnh viện. Sai lệch gì sẽ xảy ra với OR ước lượng?",
    "options": [
      "Nghiên cứu sẽ trở thành nghiên cứu thuần tập tương lai",
      "OR sẽ bị phóng đại cao vọt lên trên 50",
      "Không có sai lệch gì vì cả hai đều là bệnh nhân cùng bệnh viện",
      "OR sẽ bị THẤP GIẢ (thiên về 1 hoặc thậm chí < 1) vì nhóm chứng mắc bệnh liên quan chặt chẽ với thuốc lá nên tỷ lệ hút thuốc ở nhóm chứng cao bất thường"
    ],
    "answer": 3,
    "explanation": "Cấm chọn nhóm chứng bệnh viện đang mắc các bệnh có cùng yếu tố nguy cơ (hút thuốc) với bệnh nghiên cứu, vì làm tăng giả phơi nhiễm trong nhóm chứng và làm mờ nhạt OR!"
  },
  {
    "id": "b6-77",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Trong nghiên cứu bệnh–chứng, khi chọn Nhóm Bệnh (Cases), vì sao các nhà dịch tễ học luôn ưu tiên tuyển \"Ca bệnh MỚI MẮC\" (Incident cases) thay vì \"Ca bệnh HIỆN MẮC lâu năm\" (Prevalent cases)?",
    "options": [
      "Ca mới mắc giảm sai lệch sống sót (Neyman bias), ít bị thay đổi hành vi phơi nhiễm sau chẩn đoán, và trí nhớ về tiền sử gần đây chính xác hơn",
      "Ca hiện mắc không có hồ sơ bệnh án",
      "Ca mới mắc luôn có cỡ mẫu lớn gấp 10 lần ca hiện mắc",
      "Ca mới mắc cho phép tính trực tiếp tỷ số mật độ mới mắc trên năm-người"
    ],
    "answer": 0,
    "explanation": "Ca hiện mắc bỏ sót người chết sớm và dễ nhớ sai/thay đổi thói quen sau thời gian dài mang bệnh; dùng ca mới chẩn đoán khắc phục tốt hơn."
  },
  {
    "id": "b6-78",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Khi số lượng Ca bệnh rất ít (bệnh hiếm chỉ tìm được 25 ca), tại sao các nhà dịch tễ học thường chọn tỷ lệ Chứng : Bệnh từ 2:1 đến tối đa 4:1 chứ không chọn 20:1?",
    "options": [
      "Vì phần mềm thống kê chỉ chấp nhận tối đa 4 người chứng",
      "Vì nhóm chứng từ người thứ 5 trở đi luôn mắc sai lệch Berkson",
      "Tăng số chứng mỗi ca từ 1 lên 4 giúp tăng mạnh lực thống kê (Power); nhưng vượt quá tỷ lệ 1:4 thì lợi ích thống kê tăng thêm rất nhỏ trong khi chi phí thu thập lại tăng vọt",
      "Vì nếu chọn hơn 4 chứng thì OR luôn bằng 1"
    ],
    "answer": 2,
    "explanation": "Đây là quy luật thực hành kinh điển trong slide bài 6: tỷ lệ 1:2 đến 1:4 là tối ưu về hiệu quả/chi phí khi ca bệnh khan hiếm."
  },
  {
    "id": "b6-79",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu bệnh–chứng về dị tật bẩm sinh tim ở trẻ sơ sinh, các bà mẹ có con bị dị tật cố gắng vắt óc nhớ lại từng lần uống thuốc cảm hay tiếp xúc thuốc trừ sâu trong thai kỳ và báo cáo chi tiết hơn nhiều so với các bà mẹ sinh con bình thường. Đây là ví dụ điển hình của sai lệch nào?",
    "options": [
      "Sai lệch nhớ lại (Recall bias — một dạng sai lệch thông tin phân biệt)",
      "Sai lầm sinh thái (Ecological fallacy)",
      "Hiệu ứng công nhân khỏe mạnh",
      "Sai lệch do ghép cặp quá mức theo giới tính"
    ],
    "answer": 0,
    "explanation": "Người mang kết cục bất lợi (ca bệnh/mẹ có con dị tật) có động cơ tìm lý giải nên nhớ và báo cáo phơi nhiễm quá khứ khác với người chứng khỏe mạnh ⇒ phóng đại OR giả."
  },
  {
    "id": "b6-80",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Biện pháp nào hiệu quả nhất để hạn chế \"Sai lệch nhớ lại\" (Recall bias) và \"Sai lệch người phỏng vấn\" trong nghiên cứu bệnh–chứng?",
    "options": [
      "Gợi ý trực tiếp cho nhóm bệnh biết giả thuyết nghiên cứu trước khi hỏi",
      "Loại bỏ nhóm chứng khỏi nghiên cứu",
      "Dùng chứng từ nguồn hồ sơ bệnh án/tiêm chủng ghi sẵn từ trước khi mắc bệnh (prospective records), dùng bảng hỏi chuẩn hóa và làm mù người phỏng vấn về tình trạng bệnh/chứng",
      "Chỉ phỏng vấn nhóm bệnh thật kỹ còn nhóm chứng phát giấy tự điền"
    ],
    "answer": 2,
    "explanation": "Hồ sơ ghi trước khi phát bệnh, phỏng vấn viên mù tình trạng bệnh/chứng, hoặc dùng nhóm chứng bệnh viện mắc bệnh nghiêm trọng tương đương (tránh chứng quá khỏe nếu cần) giúp cân bằng trí nhớ."
  },
  {
    "id": "b6-81",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Sai lệch Berkson (Berkson’s bias) là một dạng sai lệch chọn mẫu đặc trưng xảy ra khi nào?",
    "options": [
      "Khi nghiên cứu cắt ngang thực hiện ở cộng đồng nông thôn",
      "Khi làm mù ba trong thử nghiệm lâm sàng ngẫu nhiên",
      "Khi dùng phương pháp chuẩn hóa tuổi gián tiếp",
      "Khi cả Ca bệnh và Ca chứng đều được chọn từ BỆNH VIỆN, vì xác suất nhập viện của người mang đồng thời cả phơi nhiễm E và bệnh D khác với cộng đồng chung"
    ],
    "answer": 3,
    "explanation": "Berkson (1946) chứng minh hai bệnh/yếu tố hoàn toàn độc lập trong cộng đồng có thể tạo mối liên hệ giả trong mẫu bệnh viện do khác biệt xác suất nhập viện."
  },
  {
    "id": "b6-82",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "\"Ghép cặp quá mức\" (Overmatching) trong nghiên cứu bệnh–chứng gây ra hậu quả tai hại gì?",
    "options": [
      "Giúp biến số đã ghép cặp trở thành kết quả chính có ý nghĩa thống kê p < 0,001",
      "Làm tăng gấp 10 lần độ mạnh của OR",
      "Tự động loại bỏ sai lệch nhớ lại hoàn toàn",
      "Ghép cặp theo một yếu tố trung gian hoặc yếu tố liên quan quá chặt với phơi nhiễm sẽ làm hai nhóm Bệnh và Chứng giống hệt nhau về phơi nhiễm → kéo OR sai lệch về 1 và làm mất hiệu lực nghiên cứu (không phân tích được yếu tố đã ghép cặp)"
    ],
    "answer": 3,
    "explanation": "Một khi đã ghép cặp theo biến X (ví dụ: nơi cư trú rất hẹp cùng tầng chung cư khi nghiên cứu ô nhiễm nguồn nước chung cư), không thể đánh giá tác động của X nữa và dễ làm mờ phơi nhiễm thật!"
  },
  {
    "id": "b6-83",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Nghiên cứu \"Bệnh–chứng lồng ghép\" (Nested case-control study) kết hợp hai thiết kế nào và khắc phục được nhược điểm nào của bệnh–chứng truyền thống?",
    "options": [
      "Ghép hai nghiên cứu cắt ngang ở hai tỉnh khác nhau",
      "Chọn toàn bộ Ca bệnh và một mẫu Chứng ngay bên trong một ĐOÀN HỆ thuần tập đang theo dõi sẵn → khắc phục sai lệch nhớ lại (vì phơi nhiễm đo từ trước khi bệnh xảy ra) và tiết kiệm chi phí xét nghiệm mẫu lưu trữ",
      "Chỉ khảo sát những người đã tử vong",
      "Thực hiện thử nghiệm thuốc mới rồi chọn chứng từ người từ chối ký giấy tham gia"
    ],
    "answer": 1,
    "explanation": "Nested case-control tận dụng mẫu sinh học/dữ liệu đã lưu từ đầu đoàn hệ thuần tập: không bị sai lệch nhớ lại, xác lập rõ tính thời gian, lại không phải phân tích tốn kém cho hàng vạn người khỏe!"
  },
  {
    "id": "b6-84",
    "lesson": 6,
    "source": "slide",
    "type": "formula",
    "question": "Trong nghiên cứu Bệnh–Chứng GHÉP CẶP 1:1 (Matched 1:1), 4 ô phân loại các cặp (Bệnh+, Bệnh−) × (Phơi nhiễm+, Phơi nhiễm−) là a, b, c, d. Công thức tính Tỷ số chênh ghép cặp (OR_matched) chỉ phụ thuộc vào hai ô nào?",
    "options": [
      "OR_matched = (a × d) / (b × c)",
      "OR_matched = a / d (chỉ dùng các cặp tương đồng)",
      "OR_matched = (a + b) / (c + d)",
      "OR_matched = b / c (chỉ dùng các cặp BẤT TƯƠNG ĐỒNG: b = Bệnh E+/Chứng E−; c = Bệnh E−/Chứng E+)"
    ],
    "answer": 3,
    "explanation": "Các cặp tương đồng (a: cả hai đều E+; d: cả hai đều E−) không phân biệt được phơi nhiễm nên bị triệt tiêu trong phân tích ghép cặp McNemar; chỉ cặp bất tương đồng b và c quyết định OR = b/c!"
  },
  {
    "id": "b6-85",
    "lesson": 6,
    "source": "slide",
    "type": "formula",
    "question": "Trong công thức Khoảng tin cậy 95% của OR theo phương pháp Woolf (KTC 95% = exp[ln(OR) ± 1,96 × SE]), độ lệch chuẩn của ln(OR) tức SE[ln(OR)] được tính bằng công thức nào?",
    "options": [
      "SE[ln(OR)] = √(1/a + 1/b + 1/c + 1/d)",
      "SE[ln(OR)] = 1/a × 1/b × 1/c × 1/d",
      "SE[ln(OR)] = √(a + b + c + d)",
      "SE[ln(OR)] = √[p(1 − p) / n]"
    ],
    "answer": 0,
    "explanation": "Phương sai v = Var[ln(OR)] = 1/a + 1/b + 1/c + 1/d → SE = √v. Vì vậy ô có tần số càng nhỏ (ví dụ a=2) làm v rất lớn và KTC 95% rất rộng!"
  },
  {
    "id": "b6-86",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Tính Tỷ số chênh (OR) mắc ung thư dạ dày liên quan đến ăn thực phẩm muối chua thường xuyên?",
    "options": [
      "2",
      "6",
      "0,17",
      "4"
    ],
    "answer": 1,
    "explanation": "OR = (a × d) / (b × c) = (80 × 60) / (40 × 20) = 4.800 / 800 = 6,0.",
    "table": {
      "caption": "Nghiên cứu bệnh–chứng về thói quen ăn thực phẩm muối chua và ung thư dạ dày",
      "headers": [
        "Ăn dưa muối/cá muối thường xuyên",
        "Ca Bệnh (UT dạ dày)",
        "Ca Chứng (Không UT)"
      ],
      "rows": [
        [
          "Có ăn thường xuyên",
          "80",
          "40"
        ],
        [
          "Không/hiếm khi ăn",
          "20",
          "60"
        ]
      ]
    }
  },
  {
    "id": "b6-87",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Trong bảng bệnh–chứng trên (80/100 Bệnh có phơi nhiễm và 40/100 Chứng có phơi nhiễm), tại sao KHÔNG được lấy 80/(80+40) = 66,7% gọi là \"nguy cơ mắc ung thư dạ dày\" ở người ăn dưa muối?",
    "options": [
      "Vì số người ăn dưa muối quá nhỏ dưới 1.000 người",
      "Vì có thể lấy 80/100 = 80% làm tỷ lệ mới mắc hàng năm thay thế",
      "Vì đây chính là công thức chuẩn xác nhất của Tỷ lệ hiện mắc",
      "Vì tỷ lệ 100 Bệnh và 100 Chứng (tỷ lệ 1:1) do nhà nghiên cứu tự chọn; con số 80/(80+40) thay đổi hoàn toàn nếu chọn 400 Chứng nên không phải nguy cơ thực sự"
    ],
    "answer": 3,
    "explanation": "Trong bệnh–chứng chỉ so sánh tỷ lệ phơi nhiễm (hoặc chênh phơi nhiễm) trong Bệnh (80/20 = 4,0) vs Chứng (40/60 = 0,667) → OR = 6,0, tuyệt đối không cộng hàng ngang a+b."
  },
  {
    "id": "b6-88",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Tính Tỷ số chênh ghép cặp (OR_matched) giữa dùng thuốc A và hội chứng Stevens–Johnson?",
    "options": [
      "0,25",
      "6",
      "1,38",
      "4"
    ],
    "answer": 3,
    "explanation": "Chỉ dùng cặp bất tương đồng b = 36 (Bệnh+, Chứng−) và c = 9 (Bệnh−, Chứng+) → OR_matched = b / c = 36 / 9 = 4,0.",
    "table": {
      "caption": "Nghiên cứu bệnh–chứng ghép cặp 1:1 tìm hiểu thuốc A và hội chứng Stevens–Johnson (100 cặp)",
      "headers": [
        "Ca Bệnh",
        "Ca Chứng: Có dùng thuốc A",
        "Ca Chứng: Không dùng thuốc A"
      ],
      "rows": [
        [
          "Có dùng thuốc A",
          "12 cặp (a)",
          "36 cặp (b)"
        ],
        [
          "Không dùng thuốc A",
          "9 cặp (c)",
          "43 cặp (d)"
        ]
      ]
    }
  },
  {
    "id": "b6-89",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Từ cùng bảng ghép cặp 1:1 trên (b = 36, c = 9), tính giá trị thống kê kiểm định McNemar hiệu chỉnh liên tục χ² = (|b − c| − 1)² / (b + c)?",
    "options": [
      "7,29",
      "15,02",
      "16,2",
      "4"
    ],
    "answer": 1,
    "explanation": "χ²_McNemar = (|36 − 9| − 1)² / (36 + 9) = 26² / 45 = 676 / 45 = 15,02 (vượt ngưỡng 3,84 nên p < 0,001, rất có ý nghĩa thống kê)."
  },
  {
    "id": "b6-90",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Tính Tỷ số chênh (OR) cho dữ liệu bệnh–chứng không ghép cặp về sử dụng mũ bảo hiểm đạt chuẩn và chấn thương sọ não nặng khi ngã xe: trong 100 ca chấn thương sọ não có 20 ca đội mũ đạt chuẩn; trong 200 ca chứng không chấn thương sọ não có 100 ca đội mũ đạt chuẩn.",
    "options": [
      "2,5",
      "4",
      "0,4",
      "0,25"
    ],
    "answer": 3,
    "explanation": "Lập bảng: Bệnh & Đội mũ = 20 (a), Chứng & Đội mũ = 100 (b), Bệnh & Không đội = 80 (c), Chứng & Không đội = 100 (d). OR = (20×100)/(100×80) = 2.000/8.000 = 0,25 (đội mũ giảm 75% chênh chấn thương!)."
  },
  {
    "id": "b6-91",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Nếu bảng 2×2 bệnh–chứng có a = 40, b = 20, c = 10, d = 50: tính phương sai v = 1/a + 1/b + 1/c + 1/d của ln(OR)?",
    "options": [
      "0,195",
      "0,085",
      "0,15",
      "0,44"
    ],
    "answer": 0,
    "explanation": "v = 1/40 + 1/20 + 1/10 + 1/50 = 0,025 + 0,050 + 0,100 + 0,020 = 0,195 (còn SE = √0,195 ≈ 0,4416)."
  },
  {
    "id": "b6-92",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Tiếp tục dữ liệu trên (a=40, b=20, c=10, d=50 ⇒ OR = 10,0; ln(10) ≈ 2,3026; SE ≈ 0,4416). Khoảng tin cậy 95% của OR xấp xỉ khoảng nào sau đây?",
    "options": [
      "1,44 – 3,17 (chưa chuyển hàm exp)",
      "9,13 – 10,87 (rất hẹp)",
      "0,82 – 12,18 (chứa 1, không có ý nghĩa)",
      "4,21 – 23,76 (không chứa 1, có ý nghĩa thống kê)"
    ],
    "answer": 3,
    "explanation": "Cận ln = 2,3026 ± 1,96×0,4416 = 2,3026 ± 0,8655 ⇒ [1,4371 ; 3,1681]. Lấy e mũ: e^1,4371 ≈ 4,21 và e^3,1681 ≈ 23,76."
  },
  {
    "id": "b6-93",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Trong nghiên cứu bệnh–chứng khảo sát nguồn lây vụ dịch tả (80 Bệnh, 80 Chứng): 64 ca Bệnh và 16 ca Chứng uống nước đá cây tại quán Z. Tính OR giữa uống nước đá cây tại quán Z và mắc tả?",
    "options": [
      "4",
      "16",
      "2",
      "8"
    ],
    "answer": 1,
    "explanation": "Bệnh: E+=64 (a), E−=16 (c). Chứng: E+=16 (b), E−=64 (d). OR = (64×64)/(16×16) = 4² = 16,0."
  },
  {
    "id": "b6-94",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Với một bệnh hiếm có Tỷ số chênh thu được trong nghiên cứu bệnh–chứng đại diện là OR = 5,0. Ước lượng gần đúng tỷ lệ ca bệnh ở nhóm phơi nhiễm thực sự quy cho yếu tố phơi nhiễm (AR% ≈ (OR−1)/OR)?",
    "options": [
      "80 %",
      "20 %",
      "75 %",
      "50 %"
    ],
    "answer": 0,
    "explanation": "Khi bệnh hiếm (OR ≈ RR), AR% ≈ (OR − 1) / OR = 4 / 5 = 80,0%."
  },
  {
    "id": "b6-95",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Trong nghiên cứu bệnh–chứng đại diện cộng đồng về bệnh hiếm, nhóm Chứng có tỷ lệ phơi nhiễm p₀ = 25% (đại diện tỷ lệ phơi nhiễm quần thể) và OR = 3,0. Ước lượng PAR% trong quần thể?",
    "options": [
      "50 %",
      "33,3 %",
      "66,7 %",
      "25 %"
    ],
    "answer": 1,
    "explanation": "Vì bệnh hiếm OR ≈ RR = 3,0 và p ≈ p₀ = 0,25 ⇒ PAR% ≈ [0,25×(3−1)] / [0,25×(3−1) + 1] = 0,5 / 1,5 = 33,3%."
  },
  {
    "id": "b6-96",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Nghiên cứu bệnh–chứng có tỷ lệ phơi nhiễm ở nhóm Chứng là p₀ = 0,20 và ở nhóm Bệnh là p₁ = 0,50. Không cần biết tổng cỡ mẫu cụ thể, giá trị Tỷ số chênh (OR) hoàn toàn xác định là bao nhiêu?",
    "options": [
      "1,5",
      "3",
      "2,5",
      "4"
    ],
    "answer": 3,
    "explanation": "OR = [p₁/(1−p₁)] / [p₀/(1−p₀)] = (0,50/0,50) / (0,20/0,80) = 1,0 / 0,25 = 4,0."
  },
  {
    "id": "b6-97",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Tính cỡ mẫu cho mỗi nhóm trong nghiên cứu bệnh–chứng (tỷ lệ 1:1): dự kiến tỷ lệ phơi nhiễm ở nhóm chứng p₀ = 0,20; muốn phát hiện OR = 3,0 (suy ra p₁ = 0,4286, p̄ ≈ 0,314), dùng α = 0,05 hai phía (Z_{α/2} = 1,96) và Power = 80% (Z_β = 0,842). Áp công thức 2 tỷ lệ, mỗi nhóm cần khoảng bao nhiêu người?",
    "options": [
      "64 cặp hoặc mỗi nhóm",
      "210 cặp hoặc mỗi nhóm",
      "385 cặp hoặc mỗi nhóm",
      "30 cặp hoặc mỗi nhóm"
    ],
    "answer": 0,
    "explanation": "p₁ = (OR·p₀)/(1 + (OR−1)p₀) = 0,60/1,40 = 0,4286; p̄ = 0,3143. Tử số ≈ (1,96×0,6566 + 0,842×0,6363)² = 1,8227² = 3,322. Mẫu số = (0,2286)² = 0,05225 → n = 63,6 ≈ 64 (hoặc ~65 người/nhóm)."
  },
  {
    "id": "b6-98",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Biết công thức liên hệ p₁ = (OR × p₀) / [1 + p₀(OR − 1)] dùng khi tính cỡ mẫu bệnh–chứng. Nếu p₀ = 0,25 và mục tiêu OR = 4,0 thì tỷ lệ phơi nhiễm kỳ vọng ở nhóm Bệnh (p₁) là bao nhiêu %?",
    "options": [
      "75 %",
      "50 %",
      "100 %",
      "57 %"
    ],
    "answer": 3,
    "explanation": "p₁ = (4 × 0,25) / [1 + 0,25 × 3] = 1,00 / 1,75 = 57,1% (làm tròn 57%)."
  },
  {
    "id": "b6-99",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Trong vụ dịch tiêu chảy tại trường nội trú: 100% các bạn trong nhóm Bệnh đều có triệu chứng, nhưng tổng 50 Bệnh và 100 Chứng (tỷ lệ 1:2) cho kết quả: Bệnh ăn gà rán là 40/50, Chứng ăn gà rán là 30/100. Tính OR của việc ăn gà rán?",
    "options": [
      "6",
      "9,33",
      "4",
      "2,67"
    ],
    "answer": 1,
    "explanation": "Bệnh: a=40, c=10. Chứng: b=30, d=70. OR = (40×70)/(30×10) = 2.800 / 300 = 9,33."
  },
  {
    "id": "b6-100",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Khi chuyển vị trí nhóm Chứng từ hàng dưới lên hàng trên hoặc đổi ngược Bệnh với Chứng không làm sai bảng? Thực tế một bạn sinh viên tính nhầm lấy (b × c) / (a × d) được 0,125 thay vì (a × d) / (b × c). Vậy giá trị OR đúng bằng bao nhiêu?",
    "options": [
      "4",
      "1,13",
      "8",
      "0,88"
    ],
    "answer": 2,
    "explanation": "Nghịch đảo lại: 1 / 0,125 = 8,0."
  },
  {
    "id": "b6-101",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Nghiên cứu lịch sử năm 1926 của Janet Lane-Claypon về ung thư vú (so sánh 500 ca ung thư vú và 500 ca chứng bệnh viện cùng tuổi về tiền sử sinh đẻ/cho con bú) được xem là cột mốc gì?",
    "options": [
      "Một trong những nghiên cứu bệnh–chứng có hệ thống đầu tiên của dịch tễ học hiện đại (phát hiện yếu tố nội tiết – sinh sản với ung thư vú)",
      "Thử nghiệm lâm sàng ngẫu nhiên đầu tiên về vắc-xin thủy đậu",
      "Báo cáo ca bệnh đơn lẻ đầu tiên về bụi phổi",
      "Nghiên cứu thuần tập đầu tiên ở bác sĩ Anh"
    ],
    "answer": 0,
    "explanation": "Lane-Claypon (1926) thiết lập bộ câu hỏi chuẩn hóa và nhóm chứng bệnh viện so sánh các yếu tố nguy cơ ung thư vú."
  },
  {
    "id": "b6-102",
    "lesson": 6,
    "source": "slide",
    "type": "recall",
    "question": "Trong nghiên cứu về Hút thuốc lá và Ung thư niệu đạo/bàng quang (hoặc ví dụ Đắk Lắk hóa chất BVTV OR = 4,17; HPV OR = 13,8 trên slide bài 6), ưu điểm khi chọn các nghiên cứu này theo thiết kế bệnh–chứng là gì?",
    "options": [
      "Thay thế hoàn toàn bước khám lâm sàng giải phẫu bệnh",
      "Loại bỏ 100% sai số do ghép cặp quá mức",
      "Thu nhận nhanh hàng trăm ca ung thư/ngộ độc mạn tính tương đối hiếm tại bệnh viện chuyên khoa và khảo sát cùng lúc nhiều yếu tố phơi nhiễm",
      "Đo được ngay tỷ suất tử vong thô toàn tỉnh"
    ],
    "answer": 2,
    "explanation": "Các bệnh ung thư đường tiết niệu, ung thư cổ tử cung hay dị tật liên quan phơi nhiễm hóa chất BVTV có thời kỳ tiềm ẩn lâu và tỷ lệ dân số thấp nên bệnh–chứng rất hiệu quả."
  },
  {
    "id": "b6-103",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Tại sao nếu mục tiêu muốn kiểm tra đồng thời 10 yếu tố nguy cơ giả định khác nhau (ăn mặn, hút thuốc, nghề nghiệp, tiền sử gia đình, thuốc, bức xạ...) của bệnh ung thư tụy, ta phải dùng thiết kế Bệnh–chứng chứ không phải Thuần tập?",
    "options": [
      "Thuần tập không thể thu thập thông tin nghề nghiệp và thói quen ăn uống",
      "Bệnh–chứng chỉ cần 10 người tham gia cho mọi câu hỏi",
      "Bệnh–chứng cho phép khảo sát ĐỒNG THỜI nhiều yếu tố phơi nhiễm khác nhau của cùng MỘT bệnh hiếm",
      "Thuần tập chỉ được phép dùng cho bệnh truyền nhiễm cấp"
    ],
    "answer": 2,
    "explanation": "1 bệnh + nhiều phơi nhiễm nghi ngờ = Bệnh–chứng; ngược lại, 1 phơi nhiễm hiếm + nhiều bệnh hậu quả = Thuần tập."
  },
  {
    "id": "b6-104",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong một nghiên cứu bệnh–chứng về bệnh thận mạn chưa rõ nguyên nhân, nhóm Bệnh được tuyển tại khoa Thận bệnh viện tỉnh (tiếp nhận chủ yếu nông dân vùng sâu chuyển lên), còn nhóm Chứng được tuyển từ nhân viên ngân hàng tại trung tâm thành phố. Vấn đề nghiêm trọng nhất của nhóm chứng này là gì?",
    "options": [
      "Không có vấn đề gì vì nhân viên ngân hàng biết chữ tốt",
      "Cần nâng tỷ lệ nhân viên ngân hàng lên 10:1 là hết sai lệch",
      "Nhân viên ngân hàng quá giàu nên tỷ lệ bệnh hiếm thấp",
      "Nhóm chứng KHÔNG cùng quần thể nguồn (study base) với nhóm bệnh → sai lệch chọn mẫu nặng do chênh lệch vùng miền, nghề nghiệp và tiếp cận y tế"
    ],
    "answer": 3,
    "explanation": "Vi phạm nguyên tắc chọn chứng cùng nguồn dân cư/lưu vực tiếp cận bệnh viện như ca bệnh."
  },
  {
    "id": "b6-105",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Ưu điểm và nhược điểm chính khi chọn Nhóm Chứng từ CỘNG ĐỒNG (Population controls, ví dụ chọn ngẫu nhiên từ danh sách dân cư cùng xã/quận) so với Nhóm Chứng BỆNH VIỆN là gì?",
    "options": [
      "Ưu: Đại diện tốt hơn cho quần thể nguồn, tránh sai lệch Berkson và tránh chọn nhầm bệnh liên quan phơi nhiễm; Nhược: Tốn kém hơn, khó tiếp cận và tỷ lệ từ chối/sai lệch nhớ lại có thể khác bệnh nhân",
      "Chứng cộng đồng bắt buộc phải đang nằm viện nội trú",
      "Chứng cộng đồng luôn cho kết quả OR chính xác bằng đúng 1,0",
      "Ưu: Rẻ hơn nhiều và không ai từ chối bao giờ; Nhược: Dễ mắc sai lệch Berkson nặng nhất"
    ],
    "answer": 0,
    "explanation": "Chứng cộng đồng mang tính đại diện quần thể nguồn rất tốt nhưng khó triển khai, chi phí cao, động lực tham gia/trí nhớ thấp hơn bệnh nhân đang nằm viện."
  },
  {
    "id": "b6-106",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Khi sử dụng Nhóm Chứng là ANH CHỊ EM RUỘT hoặc BẠN BÈ của ca bệnh trong nghiên cứu bệnh–chứng, mục đích chính là để kiểm soát các yếu tố nhiễu nào?",
    "options": [
      "Tầng lớp kinh tế–xã hội, thói quen sống tương đồng hoặc nền tảng di truyền/môi trường gia đình (với anh chị em), nhưng lưu ý nguy cơ ghép cặp quá mức nếu họ chia sẻ cùng phơi nhiễm môi trường",
      "Loại bỏ 100% sai số do người phỏng vấn",
      "Chuyển bệnh hiếm thành bệnh phổ biến",
      "Tăng số lượng trẻ đẻ sống trong cộng đồng"
    ],
    "answer": 0,
    "explanation": "Chứng bạn bè/họ hàng kiểm soát tốt nền tảng xã hội/gen tương đồng nhưng phải cảnh giác overmatching với thói quen sống giống nhau (như hút thuốc, uống rượu chung nhóm bạn)."
  },
  {
    "id": "b6-107",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Có hai loại thiết kế ghép cặp (Matching) trong bệnh–chứng: \"Ghép cặp cá thể\" (Individual/Pair matching) và \"Ghép cặp theo tần số\" (Frequency matching). Ghép cặp theo tần số thực hiện thế nào?",
    "options": [
      "Mỗi ca bệnh chỉ được phép ghép với đúng 1 người chứng cùng ngày sinh nhật",
      "Đo tần số tim của từng bệnh nhân để ghép đôi",
      "Bảo đảm phân bố tỷ lệ các nhóm tuổi/giới của tập Nhóm Chứng giống với phân bố tỷ lệ của tập Nhóm Bệnh (ví dụ cả hai nhóm đều có 60% nam, 40% trên 60 tuổi) mà không cần ghép từng cặp 1–1",
      "Phải phân tích bằng công thức McNemar b/c bắt buộc"
    ],
    "answer": 2,
    "explanation": "Frequency matching cân bằng phân bố tầng (như tuổi, giới) ở mức tập hợp và phân tích bằng phân tầng hoặc logistic thông thường (không dùng b/c)."
  },
  {
    "id": "b6-108",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Khi đã thực hiện \"Ghép cặp cá thể 1:1\" theo biến Tuổi và Giới trong nghiên cứu bệnh–chứng, nếu phân tích bằng công thức bảng 2×2 không ghép cặp thông thường (ad/bc) thay vì phân tích ghép cặp (b/c hoặc hồi quy logistic có điều kiện), điều gì thường xảy ra?",
    "options": [
      "Có thể làm ước lượng OR bị lệch về 1 và mất kiểm soát chính xác cấu trúc ghép cặp đã tạo ra trong khâu thiết kế",
      "Kết quả luôn chính xác tuyệt đối hơn phương pháp ghép cặp",
      "OR tự động biến thành RR chính xác",
      "Bắt buộc phải xóa toàn bộ các cặp bất tương đồng b và c"
    ],
    "answer": 0,
    "explanation": "Thiết kế ghép cặp cá thể tạo tương đồng nên khâu phân tích phải đi kèm phân tích ghép cặp (McNemar / Conditional logistic regression)."
  },
  {
    "id": "b6-109",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Một nghiên cứu bệnh–chứng tìm thấy mối liên quan giữa việc mẹ uống cà phê nhiều và sẩy thai với OR = 2,4 (p < 0,01). Tuy nhiên sau đó các chuyên gia phát hiện đa số phụ nữ không bị nghén mới uống cà phê bình thường, còn thai khỏe thường gây ốm nghén nặng khiến thai phụ tự ghét mùi và bỏ cà phê! Đây là hiện tượng gì?",
    "options": [
      "Nhân–quả ngược (Reverse causality / Protopathic bias): chính tình trạng thai yếu ít nghén ảnh hưởng tới việc uống cà phê chứ không phải cà phê gây sẩy thai",
      "Sai số ngẫu nhiên loại I",
      "Sai lệch sống sót Neyman",
      "Hiệu ứng công nhân khỏe mạnh"
    ],
    "answer": 0,
    "explanation": "Ví dụ kinh điển cho thấy khó khăn khi xác lập trình tự thời gian và tác động của triệu chứng tiền triệu lên hành vi phơi nhiễm trong nghiên cứu bệnh–chứng."
  },
  {
    "id": "b6-110",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Trong nghiên cứu bệnh–chứng sử dụng thiết kế \"Case–cohort\" hoặc lấy mẫu chứng theo mật độ nguy cơ (Incidence-density sampling: mỗi khi xuất hiện 1 ca bệnh mới tại thời điểm t, chọn ngay người chứng từ những người VẪN CÒN NGUY CƠ ở thời điểm t đó), giá trị OR tính được là ước lượng không chệch của chỉ số nào MÀ KHÔNG CẦN giả định bệnh hiếm?",
    "options": [
      "Tỷ lệ chết/mắc (CFR)",
      "Tỷ lệ hiện mắc điểm (Point Prevalence)",
      "Thời gian ủ bệnh trung bình (d)",
      "Tỷ số mật độ mới mắc (Incidence Rate Ratio – IRR)"
    ],
    "answer": 3,
    "explanation": "Risk-set / Incidence-density sampling chọn chứng theo năm-người nguy cơ thực tế ở thời điểm xuất hiện ca bệnh nên OR ước lượng trực tiếp IRR mà không cần bệnh phải hiếm (<10%)!"
  },
  {
    "id": "b6-111",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Trong một nghiên cứu bệnh–chứng đánh giá rượu và ung thư thực quản: lấy 2 nhóm Chứng cùng cỡ với Bệnh; ở nhóm Bệnh có 90 người uống rượu và 10 người không uống; ở nhóm Chứng có 50 người uống và 50 người không uống. Tính OR?",
    "explanation": "OR = (90 × 50) / (50 × 10) = 4.500 / 500 = 9,0.",
    "options": [
      "1,8",
      "18",
      "9",
      "5"
    ],
    "answer": 2
  },
  {
    "id": "b6-112",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Nếu có 40 cặp ghép 1:1 hoàn chỉnh: trong đó 10 cặp cả Bệnh và Chứng cùng phơi nhiễm; 15 cặp cả hai cùng không phơi nhiễm; 12 cặp Bệnh phơi nhiễm nhưng Chứng không phơi nhiễm; số cặp còn lại thì Chứng phơi nhiễm còn Bệnh không phơi nhiễm. Tính OR ghép cặp?",
    "explanation": "Tổng số cặp = 40 ⇒ số cặp c = 40 − (10 + 15 + 12) = 3 cặp. OR_matched = b / c = 12 / 3 = 4,0.",
    "options": [
      "1,5",
      "4",
      "3",
      "0,25"
    ],
    "answer": 1
  },
  {
    "id": "b6-113",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Khi phân tích kết quả một nghiên cứu bệnh–chứng, thu được OR = 0,40 (KTC 95%: 0,25 – 0,64) cho việc ăn nhiều rau xanh hàng ngày và ung thư đại tràng. Tỷ lệ giảm chênh mắc bệnh liên quan đến thói quen ăn nhiều rau xanh xấp xỉ bao nhiêu %?",
    "explanation": "OR = 0,40 (< 1, KTC 95% dưới 1) biểu thị yếu tố bảo vệ, giảm khoảng (1 − 0,40) = 60% chênh mắc bệnh so với nhóm ít ăn rau.",
    "options": [
      "25",
      "150",
      "40",
      "60"
    ],
    "answer": 3
  },
  {
    "id": "b6-114",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Trong nghiên cứu bệnh–chứng có OR = 2,10 với KTC 95%: [0,95 – 4,64]. Kết luận thống kê nào sau đây là chuẩn xác nhất ở mức ý nghĩa α = 0,05?",
    "explanation": "Với tỷ số (RR hoặc OR), nếu KTC 95% đi xuyên qua giá trị không 1,0 thì không bác bỏ được H₀ ở mức α = 0,05 (p > 0,05).",
    "options": [
      "Có ý nghĩa thống kê mạnh vì điểm ước lượng OR = 2,10 > 2,0",
      "Cỡ mẫu nghiên cứu chắc chắn quá lớn dẫn đến KTC chứa 1",
      "Chưa đủ bằng chứng khẳng định mối liên quan có ý nghĩa thống kê (p > 0,05) vì khoảng tin cậy 95% chứa giá trị 1,0",
      "Phơi nhiễm chắc chắn bảo vệ khỏi bệnh vì cận dưới < 1,0"
    ],
    "answer": 2
  },
  {
    "id": "b6-115",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Điều kiện nào của Bệnh nghiên cứu dễ tạo sai lệch nhất nếu ta sử dụng dữ liệu tử vong (những ca đã chết – dead cases) trong nghiên cứu bệnh–chứng rồi hỏi thông tin từ người thân thay thế (Proxy respondents)?",
    "options": [
      "Vì OR sẽ luôn lớn hơn 100 khi dùng người đại diện",
      "Vì người thân luôn cung cấp thông tin chính xác 100% hơn bản thân bệnh nhân",
      "Người thân thường không biết chính xác các thói quen kín đáo/lâu năm của người đã mất, đồng thời nhóm chứng sống lại tự trả lời trực tiếp tạo ra sai số thông tin bất đối xứng",
      "Vì không thể dùng bảng 2×2 khi có người đã mất"
    ],
    "answer": 2,
    "explanation": "Proxy respondents gây sai lệch thông tin đáng kể nếu chỉ dùng người nhà cho nhóm bệnh (đã chết) mà nhóm chứng tự trả lời."
  },
  {
    "id": "b6-116",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Trong các câu dưới đây, câu nào phát biểu ĐÚNG về việc định nghĩa \"Ca bệnh\" (Case definition) trong một nghiên cứu bệnh–chứng?",
    "options": [
      "Chỉ tuyển các ca bệnh nặng nhất có phơi nhiễm rõ mới đưa vào nghiên cứu",
      "Thay đổi tiêu chuẩn ca bệnh tùy theo kết quả hỏi tiền sử phơi nhiễm của bệnh nhân",
      "Phải xây dựng định nghĩa ca bệnh khách quan, rõ ràng và đồng nhất bằng tiêu chuẩn chẩn đoán xác định trước khi thu thập số liệu để tránh đưa nhầm người không bệnh vào nhóm bệnh",
      "Càng nới lỏng tiêu chuẩn chẩn đoán cho lẫn nhiều bệnh khác nhau vào nhóm bệnh thì OR càng chính xác"
    ],
    "answer": 2,
    "explanation": "Định nghĩa ca chính xác và độc lập hoàn toàn với thông tin phơi nhiễm ngăn ngừa phân loại sai (misclassification) và thiên lệch chẩn đoán."
  },
  {
    "id": "b6-117",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Trong một nghiên cứu bệnh–chứng có tổng cộng 60 Bệnh và 120 Chứng: ở nhóm Bệnh có 30 người có tiền sử gia đình mắc bệnh; ở nhóm Chứng có 20 người có tiền sử gia đình mắc bệnh. Tính OR?",
    "explanation": "a=30, c=30 (60−30); b=20, d=100 (120−20). OR = (30 × 100) / (20 × 30) = 3.000 / 600 = 5,0.",
    "options": [
      "4",
      "3",
      "5",
      "2,5"
    ],
    "answer": 2
  },
  {
    "id": "b6-118",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Nếu trong một nghiên cứu bệnh–chứng ghép cặp 1:1 (50 cặp) nhận thấy tất cả 20 cặp bất tương đồng đều rơi vào ô b = 20 và c = 0 (không có cặp nào Bệnh−/Chứng+), tính ước lượng McNemar hiệu chỉnh Haldane (hoặc nhận xét về giá trị OR)?",
    "explanation": "Giống ví dụ c = 0 trong slide bài 6/bài 3: OR thô → ∞ nhưng kiểm định McNemar (|20−0|−1)² / 20 = 18,05 (p < 0,001) vẫn đánh giá chính xác ý nghĩa thống kê.",
    "options": [
      "Mẫu số c = 0 khiến OR không xác định (+∞), gợi ý mối liên kết rất mạnh; có thể dùng χ² McNemar (= 18,05) hoặc cộng hiệu chỉnh 0,5 vào mỗi ô để tính KTC",
      "Nghiên cứu thất bại hoàn toàn và không thể kiểm định ý nghĩa thống kê",
      "OR bằng 0 vì nhân hay chia với 0 đều ra 0",
      "Cặp tương đồng a sẽ thay thế vào mẫu số thay cho c"
    ],
    "answer": 0
  },
  {
    "id": "b6-119",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Trong nghiên cứu bệnh–chứng nhiều mức phơi nhiễm (ví dụ: không hút thuốc, hút 1–10 điếu/ngày, hút > 10 điếu/ngày), nhóm nào thường được dùng làm nhóm tham chiếu (OR = 1,00) để kiểm định xu hướng liều–đáp ứng?",
    "options": [
      "Nhóm không hút thuốc (nhóm không phơi nhiễm)",
      "Tổng cộng toàn bộ nhóm Chứng",
      "Nhóm hút nhiều nhất (> 10 điếu/ngày)",
      "Nhóm hút trung bình 1–10 điếu/ngày"
    ],
    "answer": 0,
    "explanation": "Đặt nhóm không phơi nhiễm làm mốc OR = 1,00 giúp nhìn thấy xu hướng tăng dần OR qua từng bậc liều (1,00 → 1,80 → 4,20) và kiểm định χ² cho xu hướng."
  },
  {
    "id": "b6-120",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "table": {
      "caption": "Đánh giá mối liên hệ liều–đáp ứng trong nghiên cứu bệnh–chứng ung thư thanh quản",
      "headers": [
        "Mức uống rượu (ly/ngày)",
        "Số Bệnh",
        "Số Chứng"
      ],
      "rows": [
        [
          "0 ly (tham chiếu)",
          "20",
          "100"
        ],
        [
          "1–2 ly/ngày",
          "30",
          "60"
        ],
        [
          "≥ 3 ly/ngày",
          "40",
          "40"
        ]
      ]
    },
    "question": "Tính Tỷ số chênh OR ở nhóm uống 1–2 ly/ngày và nhóm uống ≥ 3 ly/ngày so với nhóm tham chiếu (0 ly)?",
    "explanation": "OR(1–2 ly vs 0) = (30×100)/(60×20) = 2,50; OR(≥3 ly vs 0) = (40×100)/(40×20) = 5,00.",
    "options": [
      "OR(1–2 ly) = 5,00 và OR(≥ 3 ly) = 2,50",
      "OR(1–2 ly) = 1,50 và OR(≥ 3 ly) = 2,00",
      "OR(1–2 ly) = 2,50 và OR(≥ 3 ly) = 5,00 (xu hướng liều–đáp ứng rõ)",
      "OR(1–2 ly) = 0,40 và OR(≥ 3 ly) = 0,20"
    ],
    "answer": 2
  },
  {
    "id": "b6-121",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Vì sao trong thực tế, nghiên cứu bệnh–chứng kém phù hợp nếu yếu tố phơi nhiễm CỰC KỲ HIẾM gặp (ví dụ chỉ 0,05% dân số tiếp xúc với một hóa chất mới)?",
    "options": [
      "Vì phơi nhiễm hiếm chỉ tính được tỷ số nguy cơ RR chứ không tính được OR",
      "Vì ngay cả trong hàng trăm ca bệnh lẫn hàng trăm ca chứng cũng có thể không tìm thấy ai từng phơi nhiễm với hóa chất cực hiếm đó → mất lực thống kê hoàn toàn",
      "Vì bệnh–chứng cấm chọn nhóm chứng tại cộng đồng",
      "Vì OR sẽ luôn âm tính khi phơi nhiễm hiếm"
    ],
    "answer": 1,
    "explanation": "Nhớ quy tắc đối xứng: Bệnh hiếm → Bệnh–chứng; Phơi nhiễm hiếm → Thuần tập (chủ động gom người phơi nhiễm hiếm)."
  },
  {
    "id": "b6-122",
    "lesson": 6,
    "source": "exam",
    "type": "case",
    "question": "Nghiên cứu bệnh–chứng có 100 Bệnh và 200 Chứng cho OR thô = 3,2. Tuy nhiên phân tích sâu thấy bác sĩ khi hỏi bệnh nhân ung thư phổi luôn gặng hỏi rất kỹ về phơi nhiễm khói bếp than tổ ong (tăng tỷ lệ khai có lên cao), còn khi hỏi nhóm chứng thì chỉ hỏi lướt qua. Cần xử lý gì ở khâu kết luận?",
    "options": [
      "Nhân OR với 1,96 để triệt tiêu sai lệch phỏng vấn viên",
      "Chỉ cần tăng cỡ mẫu nhóm chứng lên 1.000 là tự động hết sai lệch phỏng vấn viên",
      "Đổi tên thiết kế thành thử nghiệm ngẫu nhiên mù đôi",
      "Thừa nhận khả năng sai lệch người phỏng vấn (Interviewer bias) làm phóng đại giả OR và không thể hiệu chỉnh triệt để bằng thống kê nếu không có đo lường khách quan bổ sung"
    ],
    "answer": 3,
    "explanation": "Sai lệch thông tin/phỏng vấn là sai số hệ thống trong thu thập dữ liệu: tăng cỡ mẫu KHÔNG sửa được sai lệch hệ thống, phải khắc phục từ thiết kế (làm mù phỏng vấn viên)."
  },
  {
    "id": "b6-123",
    "lesson": 6,
    "source": "exam",
    "type": "method",
    "question": "Nếu có 4 ô đều nhân gấp đôi cùng tỷ lệ (từ a=15, b=5, c=15, d=25 lên a=30, b=10, c=30, d=50), giá trị điểm OR và độ rộng KTC 95% thay đổi thế nào?",
    "explanation": "OR = (2a×2d)/(2b×2c) = ad/bc (giữ nguyên). Nhưng v = 1/2a + 1/2b + 1/2c + 1/2d giảm còn 1/2 v ⇒ SE giảm √2 lần ⇒ độ chính xác tăng lên!",
    "options": [
      "Độ rộng KTC 95% mở rộng ra gấp đôi",
      "Giá trị điểm OR giữ nguyên (= 5,0), nhưng phương sai v giảm một nửa nên SE giảm √2 lần và KTC 95% thu hẹp lại",
      "Cả OR lẫn KTC 95% đều giữ nguyên hoàn toàn không đổi",
      "Giá trị điểm OR tăng gấp đôi từ 5,0 lên 10,0"
    ],
    "answer": 1
  },
  {
    "id": "b6-124",
    "lesson": 6,
    "source": "exam",
    "type": "recall",
    "question": "Ở nghiên cứu bệnh–chứng thực hiện tại bệnh viện, nếu sử dụng nhiều hơn 1 nhóm chứng (ví dụ 1 nhóm chứng bệnh viện + 1 nhóm chứng hàng xóm cộng đồng) nhằm mục đích gì?",
    "options": [
      "Để tăng gấp đôi giá trị điểm OR thu được",
      "Kiểm tra tính nhất quán của OR qua hai nguồn chứng khác nhau để phát hiện xem có sai lệch chọn mẫu riêng của chứng bệnh viện (như Berkson) hay sai lệch nhớ lại hay không",
      "Để bỏ qua bước kiểm soát yếu tố nhiễu tuổi và giới",
      "Vì bắt buộc mọi nghiên cứu bệnh–chứng phải có ít nhất 3 nhóm chứng trở lên mới được công bố"
    ],
    "answer": 1,
    "explanation": "Dùng đa nguồn chứng giúp kiểm chứng chéo: nếu cả chứng bệnh viện lẫn chứng cộng đồng đều cho OR tương đương nhau, độ tin cậy kết quả tăng lên rất mạnh."
  },
  {
    "id": "b6-125",
    "lesson": 6,
    "source": "exam",
    "type": "calc",
    "question": "Khảo sát một vụ dịch nhiễm khuẩn bệnh viện ở khoa sơ sinh: 15 trẻ mắc bệnh (12 trẻ có đặt catheter tĩnh mạch trung tâm, 3 trẻ không) và 30 trẻ chứng cùng khoa (6 trẻ có đặt catheter, 24 trẻ không). Tính OR?",
    "explanation": "a=12, c=3; b=6, d=24. OR = (12 × 24) / (6 × 3) = 288 / 18 = 16,0.",
    "options": [
      "2",
      "4",
      "16",
      "8"
    ],
    "answer": 2
  }
];
