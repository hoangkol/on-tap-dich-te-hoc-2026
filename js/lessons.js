export const TYPE_LABELS = {
  case: 'Tình huống bài giảng',
  method: 'Chọn phương pháp',
  formula: 'Công thức',
  calc: 'Tính toán',
  recall: 'Lý thuyết'
};

export const SOURCE_LABELS = {
  slide: 'Từ bài giảng & slide',
  exam: 'Mở rộng theo mục tiêu'
};

export const LESSONS = [
  {
    id: 1,
    code: 'Bài 1',
    title: 'Giới thiệu về Dịch tễ học',
    pages: 'Trang 1–10',
    shortDesc: 'Định nghĩa John Last 1988, lịch sử sáng lập, đối tượng, 3 mục đích – 3 chiến lược – 3 nội dung.',
    objectives: [
      'Trình bày được định nghĩa Dịch tễ học (John Last 1988) và nguồn gốc thuật ngữ Epi – Demos – Logos.',
      'Nhận diện đóng góp của các nhà sáng lập: Hippocrates, John Graunt, William Farr, John Snow.',
      'Phân biệt đối tượng và cách tiếp cận của Bác sĩ lâm sàng so với nhà Dịch tễ học.',
      'Phân loại chính xác 3 thành phần (Phân bố / Yếu tố quyết định / Ứng dụng) và 3 nội dung (Mô tả / Phân tích / Can thiệp) trong các tình huống thực tế.'
    ],
    keyPoints: [
      'Epi (về/trên) + Demos (người) + Logos (môn học).',
      'John Snow (1854 Luân Đôn): Dùng bản đồ điểm và bảng so sánh công ty cấp nước Southwark & Vauxhall (5,0/1.000) vs Lambeth (0,9/1.000) → chuyển từ DTH mô tả sang giả thuyết và DTH phân tích.',
      'Định nghĩa John Last 1988: Nghiên cứu sự PHÂN BỐ (DTH mô tả) và YẾU TỐ QUYẾT ĐỊNH (DTH phân tích) của các biến cố/tình trạng sức khỏe trong dân số xác định, và ỨNG DỤNG kiểm soát vấn đề sức khỏe (DTH can thiệp).',
      'Bác sĩ lâm sàng: từng người bệnh, tìm đến BS, không xếp nhóm, tìm cơ chế sinh bệnh. DTH: người bệnh & khỏe, xếp nhóm, một phần cơ chế sinh bệnh, kiểm định giả thuyết.'
    ]
  },
  {
    id: 2,
    code: 'Bài 2',
    title: 'Các số đo lường tần số, tử vong & Chuẩn hóa',
    pages: 'Trang 10–30',
    shortDesc: 'Tỉ số, tỉ lệ, tỉ suất; P vs I; CDR, ASDR, IMR, CSMR, CFR; 5 sai lầm và Chuẩn hóa trực tiếp – gián tiếp.',
    objectives: [
      'Phân biệt Tần số, Tỉ số (Ratio a:b), Tỉ lệ (Proportion a:(a+b)), Tỉ suất (Rate có gắn thời gian).',
      'Định nghĩa, phân biệt và tính được Số hiện mắc (thời điểm, thời khoảng) và Số mới mắc (tích lũy CI, mật độ ID), mối liên hệ P ≈ I × d.',
      'Tính và diễn giải các số đo tử vong: CDR, ASDR, IMR, CSMR, CFR.',
      'Nhận diện 5 sai lầm thường gặp khi so sánh tỷ lệ và thực hiện chuẩn hóa trực tiếp (tỷ lệ điều chỉnh) hoặc gián tiếp (SMR = QS/KV).'
    ],
    keyPoints: [
      'Hiện mắc P = Ca hiện có / Toàn bộ dân số (hiện trạng, nghiên cứu cắt ngang, lập kế hoạch CSSK). Mới mắc tích lũy CI = Ca mới / Dân số nguy cơ đầu kỳ (dân số đóng, đo NGUY CƠ).',
      'Mật độ mới mắc ID = Ca mới / Tổng thời gian-người nguy cơ (dân số mở, đo TỶ SUẤT).',
      'Liên hệ P ≈ I × d (d là thời gian bệnh trung bình).',
      'ASDR đường cong bình thường hình chữ U (thấp nhất 8–12 tuổi, 60 tuổi ≈ 0 tuổi); sức khỏe tốt chuyển chữ J; nam > nữ ở mọi tuổi.',
      'IMR nhạy cảm với ô nhiễm môi trường, dinh dưỡng, mạng lưới y tế, phát triển KT-XH. CFR = Da/Ca × 100 phản ánh độc lực/tính ác tính của bệnh.',
      '5 sai lầm: (1) mẫu số sai, (2) tử số không thống nhất, (3) chọn mẫu sai, (4) khác biệt thời gian, (5) không chuẩn hóa theo cấu trúc tuổi.'
    ]
  },
  {
    id: 3,
    code: 'Bài 3',
    title: 'Số đo kết hợp & Số đo tác động',
    pages: 'Trang 31–45',
    shortDesc: 'Bảng 2×2, RR, OR, AR, AR%, PAR, PAR% và cách phiên giải tác động nhóm phơi nhiễm vs cộng đồng.',
    objectives: [
      'Lập bảng 2×2 chuẩn (cả dạng dân số đóng a, b, c, d và dạng thời gian-người PY1, PY0).',
      'Tính và diễn giải độ mạnh kết hợp: Nguy cơ tương đối (RR = r1/r0) và Tỷ số số chênh (OR = ad/bc).',
      'Tính và diễn giải số đo tác động: Nguy cơ quy trách (AR = r1 − r0), AR% = AR/r1, Nguy cơ quy trách dân số (PAR = r − r0 = p(r1 − r0)) và PAR%.',
      'Phân biệt ý nghĩa lâm sàng/cộng đồng giữa độ mạnh kết hợp (RR) và gánh nặng quy trách (AR, PAR).'
    ],
    keyPoints: [
      'RR (OR) = 1: Không liên quan; > 1: Yếu tố nguy cơ; < 1: Yếu tố bảo vệ.',
      'AR = r1 − r0 (Risk Difference): Số ca bệnh thực sự do phơi nhiễm trong nhóm phơi nhiễm (hoặc số ca giảm được nếu loại bỏ phơi nhiễm ở nhóm E+).',
      'AR% = (r1 − r0)/r1 = (RR − 1)/RR: Tỷ lệ % ca bệnh ở nhóm phơi nhiễm là do phơi nhiễm.',
      'PAR = r − r0 = p(r1 − r0) với p là tỷ lệ phơi nhiễm trong dân số.',
      'PAR% = PAR / r = p(RR − 1) / [p(RR − 1) + 1]: Tỷ lệ % ca bệnh trong toàn bộ dân số giảm được nếu loại bỏ yếu tố phơi nhiễm.'
    ]
  },
  {
    id: 4,
    code: 'Bài 4',
    title: 'Dịch tễ học mô tả & Nghiên cứu cắt ngang',
    pages: 'Trang 45–68',
    shortDesc: '3 đặc trưng Con người – Nơi chốn – Thời gian; NC tương quan, báo cáo ca/loạt ca, cắt ngang (PR) & Cỡ mẫu.',
    objectives: [
      'Trình bày 3 đặc trưng của DTH mô tả: Con người (Ai), Nơi chốn (Ở đâu), Thời gian (Khi nào) và các quy luật biến thiên.',
      'Phân biệt ưu, nhược điểm 3 thiết kế mô tả: Nghiên cứu tương quan, Báo cáo ca/loạt ca (3 W’s), Nghiên cứu cắt ngang.',
      'Tính và phiên giải tỷ số hiện mắc PR = P1/P0 và vận dụng tiêu chí Hennekens khi suy diễn nhân quả trong NC cắt ngang.',
      'Tính cỡ mẫu NC cắt ngang cho biến định tính (tỷ lệ, tuyệt đối d hoặc tương đối ε) và biến định lượng (trung bình), kèm các hiệu chỉnh.'
    ],
    keyPoints: [
      'Con người: Tuổi là thuộc tính quan trọng nhất (dùng nhóm tuổi đủ hẹp). BMV nam > nữ, loãng xương nữ > nam (estrogen).',
      'Thời gian: Gia tăng đột ngột → chung nguồn lây, tiềm ẩn ngắn (Thalidomide 1957–61, Rely 1977–81). Chu kỳ mùa (cúm đông, tiêu chảy hè) & nhiều năm (Sởi 2–3 năm).',
      'NC tương quan dùng dữ liệu quần thể → không kết luận được ở mức cá thể (ngụy biện sinh thái) và không kiểm soát nhiễu.',
      'NC cắt ngang: đo bệnh & phơi nhiễm cùng lúc; tính P và PR = P1/P0; không hiệu quả với bệnh hiếm/PN hiếm, không tính được I, khó xác định trình tự thời gian.',
      'Cỡ mẫu cắt ngang: n = Z²·p(1−p)/d² (tỷ lệ) hoặc n = Z²·s²/d² (trung bình). Nếu n > 10% P → hiệu chỉnh n_hc = (n·P)/(n+P). Lấy mẫu cụm nhân DE = 1,5–2.'
    ]
  },
  {
    id: 5,
    code: 'Bài 5',
    title: 'Dịch tễ học phân tích & Nghiên cứu thuần tập',
    pages: 'Trang 68–83',
    shortDesc: 'Tháp bằng chứng, thuần tập tiến cứu/hồi cứu, nhóm so sánh, phân tầng Mantel-Haenszel & Cỡ mẫu thuần tập.',
    objectives: [
      'Sắp xếp đúng thứ tự giá trị bằng chứng các thiết kế nghiên cứu và mô tả cấu trúc NC thuần tập (tiến cứu, hồi cứu, hai chiều).',
      'Lựa chọn nhóm phơi nhiễm và nhóm so sánh (bên trong vs bên ngoài; nhận diện hiệu ứng công nhân khỏe mạnh).',
      'Tính RR theo Risk và Rate; kiểm soát nhiễu bằng phân tầng Mantel-Haenszel (RR_MH) và quy tắc %Δ ≥ 10%.',
      'Tính cỡ mẫu tối thiểu cho mỗi nhóm trong nghiên cứu thuần tập.'
    ],
    keyPoints: [
      'Thuần tập xuất phát từ dân số nguy cơ chưa bệnh, phân thành E+ và E−, theo dõi để phát hiện bệnh → đo trực tiếp nguy cơ (CI) và tỷ suất (ID), trình tự nhân-quả rõ ràng.',
      'Phù hợp với phơi nhiễm hiếm, khảo sát nhiều hậu quả của một phơi nhiễm, thay thế can thiệp phi đạo đức; KHÔNG phù hợp bệnh hiếm, mất dấu > 10% sẽ ảnh hưởng giá trị.',
      'Nhóm so sánh bên ngoài (dân số chung) dễ mắc hiệu ứng công nhân khỏe mạnh và ước lượng non.',
      'Kiểm soát nhiễu phân tầng: tính RR_i từng tầng, tính RR_MH, so sánh |RR_thô − RR_MH| / RR_MH ≥ 10% → Có nhiễu, phải báo cáo RR_MH.'
    ]
  },
  {
    id: 6,
    code: 'Bài 6',
    title: 'Nghiên cứu bệnh chứng',
    pages: 'Trang 83–94',
    shortDesc: 'Đi từ Hậu quả → Nguyên nhân, chọn nhóm bệnh & chứng, tính OR, KTC 95% (OR), sai lệch và cỡ mẫu.',
    objectives: [
      'Phân biệt bản chất NC bệnh chứng (xuất phát từ D+ và D−, so sánh tiền sử phơi nhiễm) với thuần tập và cắt ngang.',
      'Vận dụng nguyên tắc cốt lõi chọn nhóm chứng (bệnh viện vs cộng đồng) và tỷ lệ bệnh:chứng (1:1 hoặc 1:2–1:4 với bệnh hiếm).',
      'Tính và diễn giải Tỷ số số chênh OR = ad/bc và Khoảng tin cậy 95% của OR.',
      'Nhận diện các sai lệch đặc trưng (hồi tưởng, lựa chọn, quan sát), ưu/nhược điểm và tính cỡ mẫu NC bệnh chứng.'
    ],
    keyPoints: [
      'Bệnh chứng đi từ Hậu quả → Nguyên nhân, không tính được số mới mắc (chỉ tính OR và tỷ lệ phơi nhiễm ở 2 nhóm).',
      'Nguyên tắc chọn chứng: Nếu người trong nhóm chứng mắc bệnh đang nghiên cứu, họ chắc chắn sẽ được đưa vào làm ca bệnh trong chính nghiên cứu này. Chứng BV tránh chọn bệnh có cùng yếu tố phơi nhiễm.',
      'Ưu điểm: Nhanh, rẻ, cỡ mẫu nhỏ, rất phù hợp bệnh hiếm và bệnh thời kỳ tiềm ẩn dài, khảo sát cùng lúc nhiều nguyên nhân.',
      'Nhược điểm: Không hợp phơi nhiễm hiếm, dễ sai lệch hồi tưởng và lựa chọn, khó xác định quan hệ thời gian.',
      'OR = ad/bc; SE(ln OR) = √(1/a + 1/b + 1/c + 1/d); 95%CI = OR × e^(±1,96·SE).'
    ]
  },
  {
    id: 7,
    code: 'Bài 7',
    title: 'Nghiên cứu can thiệp & Đánh giá căn nguyên',
    pages: 'Trang 94–135',
    shortDesc: 'RCT, PICO, làm mù, ITT vs PP, ARR/RRR/NNT; Sai lệch – Nhiễu – Cơ hội – Bradford Hill & Rothman.',
    objectives: [
      'Nêu 3 đặc tính RCT, nguyên tắc y đức, 3 loại NC can thiệp, phân bổ ngẫu nhiên (block) và 3 mức độ làm mù.',
      'Phân biệt phân tích ITT vs Per-Protocol; tính và diễn giải RR, ARR, RRR, NNT và cỡ mẫu dùng F(α,β).',
      'Phân biệt 3 giải thích thay thế khi đánh giá nhân quả: Sai lệch (Bias), Nhiễu (Confounder) và Cơ hội (Chance), cùng cách đọc KTC 95%.',
      'Vận dụng 5 biện pháp kiểm soát nhiễu (bao gồm OR ghép cặp b/c), mô hình Rothman và 9 tiêu chí Bradford Hill.'
    ],
    keyPoints: [
      '3 đặc tính RCT: Có tác động, Có nhóm chứng, Phân bổ ngẫu nhiên (tiêu chuẩn vàng). Phân tích ITT giữ nguyên nhóm ban đầu để bảo toàn ngẫu nhiên.',
      'Chỉ số can thiệp: RR = R1/R0; ARR = R0 − R1; RRR = 1 − RR; NNT = 1/ARR.',
      'Đánh giá nhân quả 4 bước: Loại Sai lệch (Bias) → Loại Nhiễu (Confounder) → Loại Cơ hội (Chance) → Phán xét Bradford Hill.',
      'Tăng cỡ mẫu giảm được sai số Cơ hội nhưng KHÔNG giảm được Sai lệch (Bias).',
      '3 tiêu chuẩn yếu tố nhiễu: (1) là YTNC của bệnh, (2) liên quan phơi nhiễm nhưng không phụ thuộc phơi nhiễm, (3) không là yếu tố trung gian E → D.',
      'Ghép cặp: OR = b/c (chỉ dùng 2 ô bất đồng b và c). Trong 9 tiêu chí Bradford Hill, Mối liên hệ thời gian là điều kiện tiên quyết bắt buộc duy nhất.'
    ]
  },
  {
    id: 8,
    code: 'Bài 8',
    title: 'Dịch tễ học bệnh truyền nhiễm & Các cấp độ dự phòng',
    pages: 'Trang 136–161',
    shortDesc: 'Chỉ số tác nhân, dây chuyền lây, miễn dịch tập thể & R0, HSND/HSMD, 3 cấp dự phòng & 4 nhóm BTN.',
    objectives: [
      'Tính và phân biệt 3 đặc tính tác nhân: Khả năng gây nhiễm (tấn công thứ phát), Khả năng sinh bệnh, Độc lực (CFR).',
      'Trình bày 6 mắt xích dây chuyền lây, phân biệt người bệnh / người lành mang trùng / mang trùng mạn tính và cách thức lây trực tiếp – gián tiếp.',
      'Tính ngưỡng miễn dịch tập thể f > 1 − 1/R0, Hệ số năm dịch (HSND) và Hệ số mùa dịch (HSMD).',
      'Phân biệt 3 cấp độ dự phòng và xác định mắt xích ưu tiên phòng chống của 4 nhóm BTN (hô hấp, tiêu hóa, máu, da – niêm mạc).'
    ],
    keyPoints: [
      'Gây nhiễm = Tấn công thứ phát (ca mới ở người tiếp xúc / tổng người tiếp xúc); Sinh bệnh = Ca có triệu chứng / Tổng ca nhiễm; Độc lực = Chết / Mắc (CFR).',
      'Giọt nhỏ (< 2m: ho gà, não mô cầu, Covid-19) xếp vào lây TRỰC TIẾP; Không khí (> 2m: Sởi, bào tử nấm) xếp vào GIÁN TIẾP.',
      'Miễn dịch cộng đồng ngăn dịch: r = R0(1 − f) < 1 ⇔ f > 1 − 1/R0. HSND > 1: năm dịch; HSMD > 1: tháng dịch.',
      '4 nhóm BTN & mắt xích ưu tiên: Hô hấp → Mắt xích 3 (TCMR/vaccine); Tiêu hóa → Mắt xích 2 (trung gian phân-nước-rác-VSATTP-ruồi); Máu → Mắt xích 2 (diệt vector, an toàn tiêm truyền); Da-niêm mạc → Mắt xích 3 (truyền thông GDSK, vệ sinh, bảo hộ).'
    ]
  }
];

export const FORMULA_GROUPS = [
  {
    id: 'freq',
    title: '1. Số đo Tần số, Mắc bệnh & Tử vong',
    items: [
      {
        name: 'Tỉ số (Ratio) / Tỉ lệ (Proportion) / Tỉ suất (Rate)',
        formula: 'Tỉ số = a : b   |   Tỉ lệ = a : (a + b)   |   Tỉ suất = a : (a + b) ~ thời gian',
        note: 'Tỉ lệ: tử số là tập con của mẫu số (không có đơn vị thời gian). Tỉ suất: gắn chặt với thời gian theo dõi.'
      },
      {
        name: 'Số hiện mắc (Prevalence - P)',
        formula: 'P_thời điểm = Ca hiện có tại thời điểm / Dân số cùng thời điểm\nP_thời khoảng = Ca hiện có trong thời khoảng / Dân số trung bình',
        note: 'Đo HIỆN TRẠNG bệnh. Phục vụ lập kế hoạch CSSK, tính cỡ mẫu, nghiên cứu cắt ngang.'
      },
      {
        name: 'Số mới mắc tích lũy (CI) & Mật độ mới mắc (ID)',
        formula: 'CI (Nguy cơ) = Ca bệnh mới trong thời khoảng / Dân số nguy cơ đầu kỳ\nID (Tỷ suất) = Ca bệnh mới / Tổng thời gian-người nguy cơ (PY)',
        note: 'CI dùng cho dân số đóng; ID dùng cho dân số mở (khi có vào/ra, mất dấu, thời gian theo dõi khác nhau).'
      },
      {
        name: 'Liên hệ giữa P và I',
        formula: 'P ≈ I × d   (d: thời gian trung bình của bệnh)',
        note: 'Bệnh mạn tính kéo dài (d lớn) làm P tăng cao dù I thấp.'
      },
      {
        name: 'Các số đo tử vong chuẩn',
        formula: 'CDR = (D / P) × 1.000   |   ASDR = (D_x / P_x) × 1.000\nIMR = (D₀ / P₀) × 1.000   |   CSMR = (D_a / P) × 100.000   |   CFR = (D_a / C_a) × 100',
        note: 'IMR mẫu số là trẻ sinh sống trong năm; CFR mẫu số là số ca mắc bệnh a (đo tính ác tính).'
      },
      {
        name: 'Chuẩn hóa gián tiếp (SMR)',
        formula: 'SMR = Số chết quan sát (QS) / Số chết kỳ vọng (KV)',
        note: 'Chuẩn hóa trực tiếp áp đặt cấu trúc dân số chuẩn; gián tiếp áp đặt ASDR chuẩn lên dân số nghiên cứu.'
      }
    ]
  },
  {
    id: 'assoc',
    title: '2. Số đo Kết hợp, Tác động & Can thiệp',
    items: [
      {
        name: 'Nguy cơ tương đối (RR) & Tỷ số hiện mắc (PR)',
        formula: 'RR = r₁ / r₀ = [a/(a+b)] / [c/(c+d)]   (hoặc Rate: (a/PY₁) / (c/PY₀))\nPR = P₁ / P₀   (trong nghiên cứu cắt ngang)',
        note: '= 1: Không liên quan; > 1: Yếu tố nguy cơ; < 1: Yếu tố bảo vệ.'
      },
      {
        name: 'Tỷ số số chênh (OR) & Ghép cặp',
        formula: 'OR = (a × d) / (b × c)   |   OR ghép cặp = b / c',
        note: 'Dùng trong bệnh chứng, cắt ngang, thuần tập. Xấp xỉ RR khi bệnh hiếm (< 10%).'
      },
      {
        name: 'Nguy cơ quy trách (AR & AR%)',
        formula: 'AR = r₁ − r₀   |   AR% = AR / r₁ = (r₁ − r₀) / r₁ = (RR − 1) / RR',
        note: 'Tác động thực sự trong nhóm phơi nhiễm (E+).'
      },
      {
        name: 'Nguy cơ quy trách dân số (PAR & PAR%)',
        formula: 'PAR = r − r₀ = p(r₁ − r₀)   |   PAR% = PAR / r = p(RR − 1) / [p(RR − 1) + 1]',
        note: 'p là tỷ lệ phơi nhiễm trong dân số; r là nguy cơ chung của toàn dân số.'
      },
      {
        name: 'Chỉ số thử nghiệm lâm sàng (RCT)',
        formula: 'ARR = R₀ − R₁   |   RRR = 1 − RR = ARR / R₀   |   NNT = 1 / ARR',
        note: 'ARR: Giảm nguy cơ tuyệt đối; RRR: Hiệu lực tương đối; NNT: Số người cần điều trị để giảm 1 biến cố (làm tròn lên khi giải thích số người).'
      }
    ]
  },
  {
    id: 'bias',
    title: '3. Khoảng tin cậy 95%, Nhiễu & Cỡ mẫu',
    items: [
      {
        name: 'Khoảng tin cậy 95% (95% CI)',
        formula: 'Tỷ lệ: p ± 1,96√[p(1−p)/n]   |   Trung bình: x̄ ± 1,96·(SD/√n)\nOR: OR × e^(±1,96√(1/a+1/b+1/c+1/d))   |   RR: exp[ln(RR) ± 1,96√((1−p₁)/(n₁p₁) + (1−p₂)/(n₂p₂))]',
        note: 'Nếu KTC 95% của RR hoặc OR KHÔNG chứa 1 → có ý nghĩa thống kê (p < 0,05).'
      },
      {
        name: 'Phân tầng Mantel-Haenszel & Quy tắc nhiễu',
        formula: 'RR_MH = Σ(aᵢ·N₀ᵢ/Nᵢ) / Σ(cᵢ·N₁ᵢ/Nᵢ)   |   OR_MH = Σ(aᵢdᵢ/Nᵢ) / Σ(bᵢcᵢ/Nᵢ)\n%Δ = |Measure_crude − Measure_adj| / Measure_adj × 100%',
        note: 'Nếu %Δ ≥ 10% → Có yếu tố gây nhiễu, bắt buộc báo cáo giá trị hiệu chỉnh (MH).'
      },
      {
        name: 'Cỡ mẫu NC cắt ngang',
        formula: 'Tỷ lệ (tuyệt đối): n = Z²_(1−α/2)·p(1−p) / d²   |   (tương đối): n = Z²_(1−α/2)·p(1−p) / (p·ε)²\nTrung bình: n = Z²_(1−α/2)·s² / d²   |   Hữu hạn: n_hc = (n·P)/(n + P)',
        note: 'Z: α=0,01→2,576; α=0,02→2,326; α=0,05→1,960; α=0,10→1,645. Mẫu cụm × DE (1,5–2). Tham gia k% → chia k.'
      },
      {
        name: 'Cỡ mẫu Thuần tập & Bệnh chứng',
        formula: 'Thuần tập: n = [Z_(1−α/2)√(2P̄(1−P̄)) + Z_(1−β)√(p₁(1−p₁)+p₂(1−p₂))]² / (p₁−p₂)²\nBệnh chứng: p₁ = p₀·OR / [1 + p₀(OR − 1)], thay vào công thức trên với p̄ = (p₁+p₀)/2',
        note: 'Z_(1−β): Power 0,80→0,842; 0,85→1,036; 0,90→1,282; 0,95→1,645.'
      },
      {
        name: 'Cỡ mẫu NC Can thiệp (dùng bảng F(α,β))',
        formula: 'Nhị phân: n = [p₁(1−p₁) + p₂(1−p₂)] / (p₁−p₂)² × F(α,β)\nLiên tục: n = 2·SD² / (x̄₁ − x̄₂)² × F(α,β)',
        note: 'Ví dụ chuẩn: α=0,05 & β=0,10 → F=10,5; α=0,05 & β=0,05 → F=13,0; α=0,05 & β=0,20 → F=7,9.'
      }
    ]
  },
  {
    id: 'id',
    title: '4. Dịch tễ học Bệnh truyền nhiễm',
    items: [
      {
        name: '3 chỉ số đặc hiệu của tác nhân',
        formula: 'Gây nhiễm (Tấn công thứ phát) = (Ca mới ở người tiếp xúc / Tổng người tiếp xúc) × 100\nSinh bệnh = Ca có triệu chứng lâm sàng / Tổng ca nhiễm   |   Độc lực = Ca chết / Ca mắc (CFR)',
        note: 'Độc lực cao nhất: Dại, Đậu mùa, Lao, Phong. Gây nhiễm cao: Đậu mùa, Sởi, Thủy đậu.'
      },
      {
        name: 'Hệ số lây nhiễm cơ bản (R₀) & Miễn dịch tập thể',
        formula: 'R₀ = (Số lần tiếp xúc/đv thời gian) × (Xác suất lây/1 lần) × (Thời gian truyền nhiễm)\nr = R₀(1 − f) < 1  ⇔  f > 1 − 1/R₀',
        note: 'Với R₀ = 5, cần miễn dịch tập thể f > 80% để dập dịch.'
      },
      {
        name: 'Hệ số năm dịch (HSND) & Hệ số mùa dịch (HSMD)',
        formula: 'HSND = (Ca mới 1 năm / 12) / (Ca mới nhiều năm / Tổng số tháng)\nHSMD = (Ca mới 1 tháng / Số ngày tháng đó) / (Ca mới 1 năm / 365)',
        note: 'HSND > 1 → năm dịch. HSMD > 1 → tháng dịch (nhiều tháng liền nhau → mùa dịch).'
      }
    ]
  }
];

export const Z_ALPHA_TABLE = [
  { alpha: '0,01 (99%)', z: 2.576 },
  { alpha: '0,02 (98%)', z: 2.326 },
  { alpha: '0,05 (95%)', z: 1.960 },
  { alpha: '0,10 (90%)', z: 1.645 }
];

export const Z_POWER_TABLE = [
  { power: '0,80 (β = 0,20)', z: 0.842 },
  { power: '0,85 (β = 0,15)', z: 1.036 },
  { power: '0,90 (β = 0,10)', z: 1.282 },
  { power: '0,95 (β = 0,05)', z: 1.645 }
];

export const F_TABLE = [
  { alpha: '0,10', b05: 10.8, b10: 8.6, b20: 6.2, b50: 2.7 },
  { alpha: '0,05', b05: 13.0, b10: 10.5, b20: 7.9, b50: 3.8 },
  { alpha: '0,02', b05: 15.8, b10: 13.0, b20: 10.0, b50: 5.4 },
  { alpha: '0,01', b05: 17.8, b10: 14.9, b20: 11.7, b50: 6.6 }
];

export const DESIGN_COMPARE = [
  {
    design: 'Cắt ngang',
    start: 'Cùng 1 thời điểm (đo D & E đồng thời)',
    direction: 'Không có chiều thời gian rõ',
    measure: 'P (Hiện mắc), PR = P₁/P₀',
    strength: 'Nhanh, rẻ, tính được P, lập kế hoạch YTCC',
    weakness: 'Không hợp bệnh/PN hiếm, không tính được I, khó xác định nhân-quả'
  },
  {
    design: 'Bệnh chứng',
    start: 'Chọn theo Bệnh (D+ / D−)',
    direction: 'Đi từ Hậu quả → Nguyên nhân (hồi cứu)',
    measure: 'OR = ad/bc (ghép cặp: b/c)',
    strength: 'Tốt cho bệnh hiếm & bệnh tiềm ẩn dài, cỡ mẫu nhỏ, khảo sát nhiều PN',
    weakness: 'Không tính được I, không hợp PN hiếm, dễ sai lệch hồi tưởng & lựa chọn'
  },
  {
    design: 'Thuần tập',
    start: 'Chọn theo Phơi nhiễm (E+ / E−) chưa mắc bệnh',
    direction: 'Đi từ Nguyên nhân → Hậu quả (tiến/hồi cứu)',
    measure: 'CI, ID, RR, AR, PAR',
    strength: 'Trình tự nhân-quả rõ, đo trực tiếp nguy cơ, hợp PN hiếm, nhiều hậu quả',
    weakness: 'Không hợp bệnh hiếm, tốn thời gian/tiền, mất dấu > 10% gây sai lệch'
  },
  {
    design: 'Can thiệp (RCT)',
    start: 'Quần thể nghiên cứu → Phân bổ ngẫu nhiên CT+ / CT−',
    direction: 'Tiến cứu có tác động',
    measure: 'RR, ARR, RRR, NNT (phân tích ITT)',
    strength: 'Bằng chứng mạnh nhất (tiêu chuẩn vàng), kiểm soát cả nhiễu chưa biết',
    weakness: 'Tốn kém, ràng buộc y đức chặt chẽ, khó áp dụng yếu tố nguy cơ độc hại'
  }
];

export const BTN_GROUPS_SUMMARY = [
  {
    group: 'Đường hô hấp',
    example: 'Cúm (Myxovirus A, B, C; ủ 1–2 ngày), Sởi, Ho gà, Lao',
    feature: 'Cư trú & bài xuất niêm mạc hô hấp, trung gian không khí/giọt nhỏ, mùa lạnh, rất dễ lây, MD bền vững',
    priority: 'Mắt xích 3 (Khối cảm thụ): Tiêm chủng mở rộng / Vaccine chủ động'
  },
  {
    group: 'Đường tiêu hóa',
    example: 'Thương hàn (S. typhi; ủ 8–14 ngày), Tả, Lỵ, VHA',
    feature: 'Xâm nhập miệng, bài xuất phân/chất nôn, mùa hè, phụ thuộc ruồi/nước/thực phẩm, lan theo chiều rộng',
    priority: 'Mắt xích 2 (Đường truyền nhiễm): Xử lý phân–nước–rác, VSATTP, diệt ruồi'
  },
  {
    group: 'Đường máu',
    example: 'SXH Dengue (Flavivirus 1–4; muỗi Aedes; ủ 4–7 ngày), Sốt rét, Dịch hạch',
    feature: 'Cư trú & bài xuất từ máu, vai trò vector lớn, có tính địa phương & mùa, thường có ổ bệnh thiên nhiên',
    priority: 'Mắt xích 2 (Đường truyền nhiễm): Diệt vector/muỗi, an toàn tiêm truyền'
  },
  {
    group: 'Đường da – niêm mạc',
    example: 'Uốn ván (Clostridium tetani; ủ 1–2 tuần), Bệnh lậu, Giun móc',
    feature: 'Cư trú da/niêm mạc, không cần vector, lây tiếp xúc/đồ dùng/đất cát, cảm thụ cao nhưng MD không bền',
    priority: 'Mắt xích 3 (Khối cảm thụ): Truyền thông GDSK, vệ sinh cá nhân, bảo hộ lao động'
  }
];
