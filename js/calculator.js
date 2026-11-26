// Interactive Epidemiology Calculator (Bảng 2x2, Cỡ mẫu, Phân tầng MH, DTH BTN)

const Z_ALPHA = {
  '0.10': 1.645,
  '0.05': 1.960,
  '0.02': 2.326,
  '0.01': 2.576
};

const Z_POWER = {
  '0.80': 0.842,
  '0.85': 1.036,
  '0.90': 1.282,
  '0.95': 1.645
};

const F_MATRIX = {
  '0.10': { '0.05': 10.8, '0.10': 8.6, '0.20': 6.2, '0.50': 2.7 },
  '0.05': { '0.05': 13.0, '0.10': 10.5, '0.20': 7.9, '0.50': 3.8 },
  '0.02': { '0.05': 15.8, '0.10': 13.0, '0.20': 10.0, '0.50': 5.4 },
  '0.01': { '0.05': 17.8, '0.10': 14.9, '0.20': 11.7, '0.50': 6.6 }
};

function fmt(num, digits = 3) {
  if (!Number.isFinite(num)) return '—';
  return num.toLocaleString('vi-VN', { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

function fmtPct(num, digits = 2) {
  if (!Number.isFinite(num)) return '—';
  return (num * 100).toLocaleString('vi-VN', { maximumFractionDigits: digits, minimumFractionDigits: 1 }) + '%';
}

export function renderCalculator(container) {
  container.innerHTML = `
    <div class="calc-card">
      <div class="calc-head">
        <div>
          <h3>Máy tính Dịch tễ học tương tác</h3>
          <p class="muted-text">Thử nghiệm trực tiếp các công thức bài giảng hoặc nạp nhanh ví dụ từ slide để kiểm tra kết quả.</p>
        </div>
        <div class="calc-tabs" role="tablist">
          <button type="button" class="chip is-active" data-calc-tab="table2x2">Bảng 2×2 &amp; Tác động</button>
          <button type="button" class="chip" data-calc-tab="samplesize">Tính cỡ mẫu</button>
          <button type="button" class="chip" data-calc-tab="stratify">Phân tầng &amp; Nhiễu (MH)</button>
          <button type="button" class="chip" data-calc-tab="idcalc">DTH Truyền nhiễm (R₀)</button>
        </div>
      </div>

      <!-- TAB 1: BẢNG 2x2 -->
      <div class="calc-pane is-active" data-calc-pane="table2x2">
        <div class="preset-row">
          <span class="preset-label">Nạp nhanh ví dụ slide:</span>
          <button type="button" class="btn-subtle btn-xs" data-preset-2x2="chol">Cholesterol &amp; BMV (Tr. 33–41)</button>
          <button type="button" class="btn-subtle btn-xs" data-preset-2x2="hpv">HPV &amp; UT CTC (Tr. 91)</button>
          <button type="button" class="btn-subtle btn-xs" data-preset-2x2="remdesivir">Remdesivir COVID-19 (Tr. 109)</button>
          <button type="button" class="btn-subtle btn-xs" data-preset-2x2="pesticide">Thuốc trừ sâu Đắk Lắk (Tr. 92)</button>
        </div>

        <div class="calc-grid-2">
          <div>
            <table class="epi-input-table">
              <thead>
                <tr>
                  <th>Phơi nhiễm / Can thiệp</th>
                  <th>Bệnh / Kết cuộc (+)</th>
                  <th>Không bệnh (−)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Có (E+ / CT+)</th>
                  <td><input type="number" min="0" step="1" id="c2_a" class="num-input" value="51"></td>
                  <td><input type="number" min="0" step="1" id="c2_b" class="num-input" value="371"></td>
                </tr>
                <tr>
                  <th>Không (E− / CT−)</th>
                  <td><input type="number" min="0" step="1" id="c2_c" class="num-input" value="16"></td>
                  <td><input type="number" min="0" step="1" id="c2_d" class="num-input" value="438"></td>
                </tr>
              </tbody>
            </table>
            <div class="calc-inline-field">
              <label for="c2_p">Tỷ lệ phơi nhiễm dân số <code>p</code> (để tính PAR / PAR%, tùy chọn từ 0–1):</label>
              <input type="number" min="0" max="1" step="0.01" id="c2_p" class="num-input num-sm" value="0.33">
            </div>
          </div>
          <div class="calc-output" id="c2_output"></div>
        </div>
      </div>

      <!-- TAB 2: CỠ MẪU -->
      <div class="calc-pane" data-calc-pane="samplesize">
        <div class="calc-inline-field">
          <label for="ss_design"><strong>Chọn công thức thiết kế:</strong></label>
          <select id="ss_design" class="select-input">
            <option value="cs_prop">Cắt ngang – Ước lượng 1 tỷ lệ (sai số tuyệt đối d)</option>
            <option value="cs_rel">Cắt ngang – Ước lượng 1 tỷ lệ (sai số tương đối ε)</option>
            <option value="cs_mean">Cắt ngang – Ước lượng 1 trung bình (SD, d)</option>
            <option value="cohort">Thuần tập – So sánh 2 tỷ lệ (p₁, p₂)</option>
            <option value="case_ctrl">Bệnh chứng – 2 nhóm độc lập 1:1 (p₀, OR)</option>
            <option value="rct_bin">Can thiệp (RCT) – Biến nhị phân dùng F(α,β)</option>
            <option value="rct_cont">Can thiệp (RCT) – Biến liên tục dùng F(α,β)</option>
          </select>
        </div>

        <div class="preset-row">
          <span class="preset-label">Nạp nhanh ví dụ slide:</span>
          <button type="button" class="btn-subtle btn-xs" data-preset-ss="smoke">Hút thuốc lá (Tr. 66 → n=246)</button>
          <button type="button" class="btn-subtle btn-xs" data-preset-ss="preg">Tăng trọng thai kỳ (Tr. 67 → n=865)</button>
          <button type="button" class="btn-subtle btn-xs" data-preset-ss="cohort">Khói thuốc &amp; nhẹ cân (Tr. 83 → n=187)</button>
          <button type="button" class="btn-subtle btn-xs" data-preset-ss="cipro">Ceftriaxon vs Cipro (Tr. 100 → n=263)</button>
          <button type="button" class="btn-subtle btn-xs" data-preset-ss="bp">Thuốc hạ áp (Tr. 101 → n=48)</button>
        </div>

        <div class="calc-grid-2">
          <div id="ss_inputs" class="ss-inputs-box"></div>
          <div class="calc-output" id="ss_output"></div>
        </div>
      </div>

      <!-- TAB 3: PHÂN TẦNG MH -->
      <div class="calc-pane" data-calc-pane="stratify">
        <div class="preset-row">
          <span class="preset-label">Nạp nhanh ví dụ slide:</span>
          <button type="button" class="btn-subtle btn-xs" data-preset-mh="cars">Xe B vs Xe A theo tuổi (Tr. 81)</button>
          <button type="button" class="btn-subtle btn-xs" data-preset-mh="dementia">Mất trí nhớ &amp; sống cùng vợ (Tr. 127)</button>
        </div>
        <div class="calc-grid-2">
          <div class="mh-tables-wrap">
            <div class="mh-layer">
              <div class="mh-title">Tầng 1 (ví dụ: Tuổi &lt; 25 / 60–69)</div>
              <table class="epi-input-table compact">
                <thead><tr><th></th><th>D+</th><th>D−</th></tr></thead>
                <tbody>
                  <tr><th>E+</th><td><input type="number" min="0" id="mh_a1" class="num-input num-xs" value="170"></td><td><input type="number" min="0" id="mh_b1" class="num-input num-xs" value="230"></td></tr>
                  <tr><th>E−</th><td><input type="number" min="0" id="mh_c1" class="num-input num-xs" value="50"></td><td><input type="number" min="0" id="mh_d1" class="num-input num-xs" value="70"></td></tr>
                </tbody>
              </table>
            </div>
            <div class="mh-layer">
              <div class="mh-title">Tầng 2 (ví dụ: Tuổi 25+ / 70–79)</div>
              <table class="epi-input-table compact">
                <thead><tr><th></th><th>D+</th><th>D−</th></tr></thead>
                <tbody>
                  <tr><th>E+</th><td><input type="number" min="0" id="mh_a2" class="num-input num-xs" value="40"></td><td><input type="number" min="0" id="mh_b2" class="num-input num-xs" value="360"></td></tr>
                  <tr><th>E−</th><td><input type="number" min="0" id="mh_c2" class="num-input num-xs" value="50"></td><td><input type="number" min="0" id="mh_d2" class="num-input num-xs" value="630"></td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="calc-output" id="mh_output"></div>
        </div>
      </div>

      <!-- TAB 4: DTH TRUYỀN NHIỄM -->
      <div class="calc-pane" data-calc-pane="idcalc">
        <div class="calc-grid-2">
          <div class="ss-inputs-box">
            <div class="field-row">
              <label for="id_r0">Hệ số lây nhiễm cơ bản <code>R₀</code>:</label>
              <input type="number" min="0.1" step="0.1" id="id_r0" class="num-input num-sm" value="5">
            </div>
            <div class="field-row">
              <label for="id_f">Tỷ lệ miễn dịch hiện tại <code>f</code> (0–1):</label>
              <input type="number" min="0" max="1" step="0.01" id="id_f" class="num-input num-sm" value="0.7">
            </div>
            <hr class="divider">
            <div class="field-row">
              <label for="id_cyear">Ca mới năm nay / Ca nhiều năm / Số tháng:</label>
              <div class="triple-input">
                <input type="number" min="0" id="id_cyear" class="num-input num-xs" value="960" title="Ca trong năm">
                <input type="number" min="0" id="id_cmulti" class="num-input num-xs" value="3000" title="Ca nhiều năm">
                <input type="number" min="1" id="id_months" class="num-input num-xs" value="60" title="Tổng số tháng">
              </div>
            </div>
            <div class="field-row">
              <label for="id_cmonth">Ca tháng đang xét / Số ngày trong tháng:</label>
              <div class="triple-input">
                <input type="number" min="0" id="id_cmonth" class="num-input num-xs" value="124" title="Ca trong tháng">
                <input type="number" min="28" max="31" id="id_mdays" class="num-input num-xs" value="31" title="Số ngày của tháng">
                <input type="number" min="1" id="id_cy2" class="num-input num-xs" value="730" title="Tổng ca cả năm">
              </div>
            </div>
          </div>
          <div class="calc-output" id="id_output"></div>
        </div>
      </div>
    </div>
  `;

  // Tab switching
  container.querySelectorAll('[data-calc-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.calcTab;
      container.querySelectorAll('[data-calc-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      container.querySelectorAll('[data-calc-pane]').forEach((p) => p.classList.toggle('is-active', p.dataset.calcPane === target));
    });
  });

  // 2x2 logic
  const update2x2 = () => {
    const a = Number(container.querySelector('#c2_a').value) || 0;
    const b = Number(container.querySelector('#c2_b').value) || 0;
    const c = Number(container.querySelector('#c2_c').value) || 0;
    const d = Number(container.querySelector('#c2_d').value) || 0;
    const pPop = Number(container.querySelector('#c2_p').value);

    const n1 = a + b;
    const n0 = c + d;
    const r1 = n1 > 0 ? a / n1 : NaN;
    const r0 = n0 > 0 ? c / n0 : NaN;
    const rr = r0 > 0 ? r1 / r0 : NaN;
    const or = b * c > 0 ? (a * d) / (b * c) : NaN;

    let ciOrStr = '—';
    if (a > 0 && b > 0 && c > 0 && d > 0 && Number.isFinite(or)) {
      const seOr = Math.sqrt(1 / a + 1 / b + 1 / c + 1 / d);
      const lo = or * Math.exp(-1.96 * seOr);
      const hi = or * Math.exp(1.96 * seOr);
      ciOrStr = `[${fmt(lo, 2)} ; ${fmt(hi, 2)}]`;
    }

    let ciRrStr = '—';
    if (a > 0 && c > 0 && n1 > 0 && n0 > 0 && r1 < 1 && r0 < 1 && Number.isFinite(rr)) {
      const seRr = Math.sqrt((1 - r1) / a + (1 - r0) / c);
      const lo = rr * Math.exp(-1.96 * seRr);
      const hi = rr * Math.exp(1.96 * seRr);
      ciRrStr = `[${fmt(lo, 2)} ; ${fmt(hi, 2)}]`;
    }

    const ar = r1 - r0;
    const arp = r1 > 0 ? ar / r1 : NaN;
    const hasP = !Number.isNaN(pPop) && pPop >= 0 && pPop <= 1;
    const par = hasP ? pPop * ar : NaN;
    const rPop = hasP ? pPop * r1 + (1 - pPop) * r0 : NaN;
    const parp = hasP && rPop > 0 ? par / rPop : NaN;

    const arr = r0 - r1;
    const rrr = 1 - rr;
    const nnt = arr > 0 ? 1 / arr : NaN;

    const out = container.querySelector('#c2_output');
    out.innerHTML = `
      <div class="calc-res-grid">
        <div class="res-box"><span>Nguy cơ E+ (r₁)</span><strong>${fmtPct(r1)}</strong><small>${a}/${n1}</small></div>
        <div class="res-box"><span>Nguy cơ E− (r₀)</span><strong>${fmtPct(r0)}</strong><small>${c}/${n0}</small></div>
        <div class="res-box accent"><span>RR = r₁/r₀</span><strong>${fmt(rr, 3)}</strong><small>95% CI: ${ciRrStr}</small></div>
        <div class="res-box accent"><span>OR = ad/bc</span><strong>${fmt(or, 3)}</strong><small>95% CI: ${ciOrStr}</small></div>
        <div class="res-box"><span>AR = r₁ − r₀</span><strong>${fmtPct(ar)}</strong><small>${fmt(ar * 10000, 1)} / 10.000</small></div>
        <div class="res-box"><span>AR% = AR/r₁</span><strong>${fmtPct(arp, 1)}</strong><small>Trong nhóm E+</small></div>
        <div class="res-box"><span>PAR = p(r₁−r₀)</span><strong>${fmtPct(par)}</strong><small>${fmt(par * 100000, 0)} / 100.000</small></div>
        <div class="res-box"><span>PAR%</span><strong>${fmtPct(parp, 1)}</strong><small>Trong dân số (p=${pPop})</small></div>
      </div>
      ${arr > 0 ? `<div class="calc-rct-bar">Nếu là <strong>Can thiệp (RCT)</strong> giảm biến cố: <strong>ARR</strong> = ${fmtPct(arr)} · <strong>RRR</strong> = ${fmtPct(rrr, 1)} · <strong>NNT</strong> = ${fmt(nnt, 1)} (≈ ${Math.ceil(nnt)} người)</div>` : ''}
    `;
  };

  ['c2_a', 'c2_b', 'c2_c', 'c2_d', 'c2_p'].forEach((id) => {
    container.querySelector(`#${id}`).addEventListener('input', update2x2);
  });

  container.querySelectorAll('[data-preset-2x2]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.getAttribute('data-preset-2x2');
      const presets = {
        chol: { a: 51, b: 371, c: 16, d: 438, pop: 0.33 },
        hpv: { a: 22, b: 8, c: 10, d: 50, pop: 0.2 },
        remdesivir: { a: 67, b: 933, c: 119, d: 881, pop: 0.5 },
        pesticide: { a: 90, b: 50, c: 410, d: 950, pop: 0.05 }
      };
      const v = presets[p];
      container.querySelector('#c2_a').value = v.a;
      container.querySelector('#c2_b').value = v.b;
      container.querySelector('#c2_c').value = v.c;
      container.querySelector('#c2_d').value = v.d;
      container.querySelector('#c2_p').value = v.pop;
      update2x2();
    });
  });

  // Sample Size logic
  const ssDesign = container.querySelector('#ss_design');
  const ssInputs = container.querySelector('#ss_inputs');
  const ssOutput = container.querySelector('#ss_output');

  const renderSsInputs = (mode, customVals = {}) => {
    const alphaSel = `
      <div class="field-row">
        <label for="ss_alpha">Mức ý nghĩa α:</label>
        <select id="ss_alpha" class="select-input select-sm">
          <option value="0.05" ${(customVals.alpha || '0.05') === '0.05' ? 'selected' : ''}>0,05 (tin cậy 95% → Z = 1,960)</option>
          <option value="0.01" ${customVals.alpha === '0.01' ? 'selected' : ''}>0,01 (tin cậy 99% → Z = 2,576)</option>
          <option value="0.02" ${customVals.alpha === '0.02' ? 'selected' : ''}>0,02 (tin cậy 98% → Z = 2,326)</option>
          <option value="0.10" ${customVals.alpha === '0.10' ? 'selected' : ''}>0,10 (tin cậy 90% → Z = 1,645)</option>
        </select>
      </div>`;
    const betaPowerSel = `
      <div class="field-row">
        <label for="ss_power">Độ mạnh (1 − β):</label>
        <select id="ss_power" class="select-input select-sm">
          <option value="0.80" ${customVals.power === '0.80' ? 'selected' : ''}>0,80 (β = 0,20 → Z = 0,842)</option>
          <option value="0.85" ${customVals.power === '0.85' ? 'selected' : ''}>0,85 (β = 0,15 → Z = 1,036)</option>
          <option value="0.90" ${(customVals.power || '0.90') === '0.90' ? 'selected' : ''}>0,90 (β = 0,10 → Z = 1,282)</option>
          <option value="0.95" ${customVals.power === '0.95' ? 'selected' : ''}>0,95 (β = 0,05 → Z = 1,645)</option>
        </select>
      </div>`;
    const betaFSel = `
      <div class="field-row">
        <label for="ss_beta">Sai lầm loại II (β) để tra F(α,β):</label>
        <select id="ss_beta" class="select-input select-sm">
          <option value="0.05" ${customVals.beta === '0.05' ? 'selected' : ''}>0,05 (Power 95%)</option>
          <option value="0.10" ${(customVals.beta || '0.10') === '0.10' ? 'selected' : ''}>0,10 (Power 90%)</option>
          <option value="0.20" ${customVals.beta === '0.20' ? 'selected' : ''}>0,20 (Power 80%)</option>
          <option value="0.50" ${customVals.beta === '0.50' ? 'selected' : ''}>0,50 (Power 50%)</option>
        </select>
      </div>`;

    let body = alphaSel;
    if (mode === 'cs_prop') {
      body += `
        <div class="field-row"><label for="ss_p">Tỷ lệ ước tính <code>p</code> (0–1):</label><input id="ss_p" type="number" step="0.01" min="0.001" max="0.999" class="num-input num-sm" value="${customVals.p ?? 0.2}"></div>
        <div class="field-row"><label for="ss_d">Sai số tuyệt đối <code>d</code>:</label><input id="ss_d" type="number" step="0.005" min="0.001" class="num-input num-sm" value="${customVals.d ?? 0.05}"></div>
        <div class="field-row"><label for="ss_de">Hệ số thiết kế cụm <code>DE</code> (mặc định 1):</label><input id="ss_de" type="number" step="0.1" min="1" class="num-input num-sm" value="${customVals.de ?? 1}"></div>
        <div class="field-row"><label for="ss_resp">Tỷ lệ tham gia dự kiến (0–1):</label><input id="ss_resp" type="number" step="0.05" min="0.1" max="1" class="num-input num-sm" value="${customVals.resp ?? 1}"></div>`;
    } else if (mode === 'cs_rel') {
      body += `
        <div class="field-row"><label for="ss_p">Tỷ lệ ước tính <code>p</code> (0–1):</label><input id="ss_p" type="number" step="0.01" min="0.001" max="0.999" class="num-input num-sm" value="${customVals.p ?? 0.1}"></div>
        <div class="field-row"><label for="ss_eps">Sai số tương đối <code>ε</code> (VD 0,1 = 10% của p):</label><input id="ss_eps" type="number" step="0.01" min="0.01" class="num-input num-sm" value="${customVals.eps ?? 0.1}"></div>`;
    } else if (mode === 'cs_mean') {
      body += `
        <div class="field-row"><label for="ss_s">Độ lệch chuẩn <code>s</code>:</label><input id="ss_s" type="number" step="0.1" min="0.01" class="num-input num-sm" value="${customVals.s ?? 3}"></div>
        <div class="field-row"><label for="ss_d">Sai số cho phép <code>d</code>:</label><input id="ss_d" type="number" step="0.05" min="0.001" class="num-input num-sm" value="${customVals.d ?? 0.2}"></div>`;
    } else if (mode === 'cohort') {
      body += betaPowerSel + `
        <div class="field-row"><label for="ss_p1">Tỷ lệ bệnh nhóm PN <code>p₁</code>:</label><input id="ss_p1" type="number" step="0.01" min="0.001" max="0.999" class="num-input num-sm" value="${customVals.p1 ?? 0.15}"></div>
        <div class="field-row"><label for="ss_p2">Tỷ lệ bệnh nhóm không PN <code>p₂</code>:</label><input id="ss_p2" type="number" step="0.01" min="0.001" max="0.999" class="num-input num-sm" value="${customVals.p2 ?? 0.05}"></div>`;
    } else if (mode === 'case_ctrl') {
      body += betaPowerSel + `
        <div class="field-row"><label for="ss_p0">Tỷ lệ phơi nhiễm nhóm chứng <code>p₀</code>:</label><input id="ss_p0" type="number" step="0.01" min="0.001" max="0.999" class="num-input num-sm" value="${customVals.p0 ?? 0.2}"></div>
        <div class="field-row"><label for="ss_or">Tỷ số số chênh kỳ vọng <code>OR</code>:</label><input id="ss_or" type="number" step="0.1" min="0.1" class="num-input num-sm" value="${customVals.or ?? 2.5}"></div>`;
    } else if (mode === 'rct_bin') {
      body += betaFSel + `
        <div class="field-row"><label for="ss_p1">Hiệu lực phác đồ 1 <code>p₁</code>:</label><input id="ss_p1" type="number" step="0.01" min="0.001" max="0.999" class="num-input num-sm" value="${customVals.p1 ?? 0.8}"></div>
        <div class="field-row"><label for="ss_p2">Hiệu lực phác đồ 2 <code>p₂</code>:</label><input id="ss_p2" type="number" step="0.01" min="0.001" max="0.999" class="num-input num-sm" value="${customVals.p2 ?? 0.9}"></div>`;
    } else if (mode === 'rct_cont') {
      body += betaFSel + `
        <div class="field-row"><label for="ss_sd">Độ lệch chuẩn <code>SD</code>:</label><input id="ss_sd" type="number" step="0.5" min="0.01" class="num-input num-sm" value="${customVals.sd ?? 15}"></div>
        <div class="field-row"><label for="ss_diff">Khác biệt trung bình mong muốn <code>|x̄₁−x̄₂|</code>:</label><input id="ss_diff" type="number" step="0.5" min="0.01" class="num-input num-sm" value="${customVals.diff ?? 10}"></div>`;
    }
    ssInputs.innerHTML = body;
    ssInputs.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', updateSs));
    updateSs();
  };

  const updateSs = () => {
    const mode = ssDesign.value;
    const alpha = container.querySelector('#ss_alpha')?.value || '0.05';
    const zA = Z_ALPHA[alpha];
    let nRaw = NaN;
    let formulaText = '';
    let extraNote = '';

    if (mode === 'cs_prop') {
      const p = Number(container.querySelector('#ss_p').value);
      const d = Number(container.querySelector('#ss_d').value);
      const de = Number(container.querySelector('#ss_de').value) || 1;
      const resp = Number(container.querySelector('#ss_resp').value) || 1;
      if (p > 0 && p < 1 && d > 0) {
        nRaw = (zA * zA * p * (1 - p)) / (d * d);
        const nAdj = (nRaw * de) / resp;
        formulaText = `n = (${zA}² × ${p} × ${fmt(1 - p, 2)}) / ${d}² = ${fmt(nRaw, 2)}`;
        extraNote = `Làm tròn lên: <strong>${Math.ceil(nRaw)}</strong> người` +
          ((de !== 1 || resp !== 1) ? `<br>Sau nhân DE=${de} và chia tỷ lệ tham gia ${resp}: <strong>${Math.ceil(nAdj)}</strong> người` : '');
      }
    } else if (mode === 'cs_rel') {
      const p = Number(container.querySelector('#ss_p').value);
      const eps = Number(container.querySelector('#ss_eps').value);
      if (p > 0 && p < 1 && eps > 0) {
        nRaw = (zA * zA * p * (1 - p)) / Math.pow(p * eps, 2);
        formulaText = `n = (${zA}² × ${p} × ${fmt(1 - p, 2)}) / (${p} × ${eps})² = ${fmt(nRaw, 2)}`;
        extraNote = `Làm tròn lên: <strong>${Math.ceil(nRaw)}</strong> người`;
      }
    } else if (mode === 'cs_mean') {
      const s = Number(container.querySelector('#ss_s').value);
      const d = Number(container.querySelector('#ss_d').value);
      if (s > 0 && d > 0) {
        nRaw = (zA * zA * s * s) / (d * d);
        formulaText = `n = (${zA}² × ${s}²) / ${d}² = ${fmt(nRaw, 2)}`;
        extraNote = `Làm tròn lên: <strong>${Math.ceil(nRaw)}</strong> người`;
      }
    } else if (mode === 'cohort') {
      const power = container.querySelector('#ss_power').value;
      const zB = Z_POWER[power];
      const p1 = Number(container.querySelector('#ss_p1').value);
      const p2 = Number(container.querySelector('#ss_p2').value);
      if (p1 > 0 && p1 < 1 && p2 > 0 && p2 < 1 && p1 !== p2) {
        const pbar = (p1 + p2) / 2;
        const num = zA * Math.sqrt(2 * pbar * (1 - pbar)) + zB * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
        nRaw = (num * num) / Math.pow(p1 - p2, 2);
        formulaText = `P̄ = ${fmt(pbar, 3)} | n = ${fmt(nRaw, 2)}`;
        extraNote = `Mỗi nhóm cần tối thiểu: <strong>${Math.ceil(nRaw)}</strong> người (Tổng 2 nhóm: ${Math.ceil(nRaw) * 2})`;
      }
    } else if (mode === 'case_ctrl') {
      const power = container.querySelector('#ss_power').value;
      const zB = Z_POWER[power];
      const p0 = Number(container.querySelector('#ss_p0').value);
      const or = Number(container.querySelector('#ss_or').value);
      if (p0 > 0 && p0 < 1 && or > 0 && or !== 1) {
        const p1 = (p0 * or) / (1 + p0 * (or - 1));
        const pAvg = 0.5 * (p1 + p0);
        const num = zA * Math.sqrt(2 * pAvg * (1 - pAvg)) + zB * Math.sqrt(p1 * (1 - p1) + p0 * (1 - p0));
        nRaw = (num * num) / Math.pow(p1 - p0, 2);
        formulaText = `p₁ = ${fmt(p1, 4)} | p̄ = ${fmt(pAvg, 4)} | n = ${fmt(nRaw, 2)}`;
        extraNote = `Mỗi nhóm (1:1) cần: <strong>${Math.ceil(nRaw)}</strong> bệnh &amp; <strong>${Math.ceil(nRaw)}</strong> chứng`;
      }
    } else if (mode === 'rct_bin') {
      const beta = container.querySelector('#ss_beta').value;
      const F = F_MATRIX[alpha][beta];
      const p1 = Number(container.querySelector('#ss_p1').value);
      const p2 = Number(container.querySelector('#ss_p2').value);
      if (p1 > 0 && p1 < 1 && p2 > 0 && p2 < 1 && p1 !== p2) {
        nRaw = ((p1 * (1 - p1) + p2 * (1 - p2)) / Math.pow(p1 - p2, 2)) * F;
        formulaText = `F(α=${alpha}, β=${beta}) = ${F} | n = ${fmt(nRaw, 2)}`;
        extraNote = `Mỗi nhóm cần: <strong>${Math.ceil(nRaw)}</strong> bệnh nhân (Tổng 2 nhóm: ${Math.ceil(nRaw) * 2})`;
      }
    } else if (mode === 'rct_cont') {
      const beta = container.querySelector('#ss_beta').value;
      const F = F_MATRIX[alpha][beta];
      const sd = Number(container.querySelector('#ss_sd').value);
      const diff = Number(container.querySelector('#ss_diff').value);
      if (sd > 0 && diff > 0) {
        nRaw = ((2 * sd * sd) / (diff * diff)) * F;
        formulaText = `F(α=${alpha}, β=${beta}) = ${F} | n = (2×${sd}² / ${diff}²) × ${F} = ${fmt(nRaw, 2)}`;
        extraNote = `Mỗi nhóm cần: <strong>${Math.ceil(nRaw)}</strong> bệnh nhân (Tổng 2 nhóm: ${Math.ceil(nRaw) * 2})`;
      }
    }

    ssOutput.innerHTML = Number.isFinite(nRaw)
      ? `<div class="ss-result-box">
           <div class="ss-big">n = ${Math.ceil(nRaw)}</div>
           <div class="ss-formula">${formulaText}</div>
           <div class="ss-note">${extraNote}</div>
         </div>`
      : `<div class="muted-text">Vui lòng nhập các tham số hợp lệ (p₁ ≠ p₂, d &gt; 0).</div>`;
  };

  ssDesign.addEventListener('change', () => renderSsInputs(ssDesign.value));
  container.querySelectorAll('[data-preset-ss]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.presetSs;
      if (k === 'smoke') { ssDesign.value = 'cs_prop'; renderSsInputs('cs_prop', { alpha: '0.05', p: 0.2, d: 0.05, de: 1, resp: 1 }); }
      if (k === 'preg') { ssDesign.value = 'cs_mean'; renderSsInputs('cs_mean', { alpha: '0.05', s: 3, d: 0.2 }); }
      if (k === 'cohort') { ssDesign.value = 'cohort'; renderSsInputs('cohort', { alpha: '0.05', power: '0.90', p1: 0.15, p2: 0.05 }); }
      if (k === 'cipro') { ssDesign.value = 'rct_bin'; renderSsInputs('rct_bin', { alpha: '0.05', beta: '0.10', p1: 0.8, p2: 0.9 }); }
      if (k === 'bp') { ssDesign.value = 'rct_cont'; renderSsInputs('rct_cont', { alpha: '0.05', beta: '0.10', sd: 15, diff: 10 }); }
    });
  });

  // Mantel-Haenszel logic
  const updateMh = () => {
    const a1 = Number(container.querySelector('#mh_a1').value) || 0;
    const b1 = Number(container.querySelector('#mh_b1').value) || 0;
    const c1 = Number(container.querySelector('#mh_c1').value) || 0;
    const d1 = Number(container.querySelector('#mh_d1').value) || 0;
    const a2 = Number(container.querySelector('#mh_a2').value) || 0;
    const b2 = Number(container.querySelector('#mh_b2').value) || 0;
    const c2 = Number(container.querySelector('#mh_c2').value) || 0;
    const d2 = Number(container.querySelector('#mh_d2').value) || 0;

    const n1_1 = a1 + b1, n0_1 = c1 + d1, N1 = n1_1 + n0_1;
    const n1_2 = a2 + b2, n0_2 = c2 + d2, N2 = n1_2 + n0_2;

    const aTot = a1 + a2, bTot = b1 + b2, cTot = c1 + c2, dTot = d1 + d2;
    const rrCrude = ((aTot / (aTot + bTot)) / (cTot / (cTot + dTot)));
    const rr1 = ((a1 / n1_1) / (c1 / n0_1));
    const rr2 = ((a2 / n1_2) / (c2 / n0_2));
    const rrMhNum = (N1 > 0 ? (a1 * n0_1) / N1 : 0) + (N2 > 0 ? (a2 * n0_2) / N2 : 0);
    const rrMhDen = (N1 > 0 ? (c1 * n1_1) / N1 : 0) + (N2 > 0 ? (c2 * n1_2) / N2 : 0);
    const rrMh = rrMhDen > 0 ? rrMhNum / rrMhDen : NaN;
    const deltaRr = rrMh > 0 ? Math.abs(rrCrude - rrMh) / rrMh : NaN;

    const orCrude = (aTot * dTot) / (bTot * cTot);
    const or1 = (a1 * d1) / (b1 * c1);
    const or2 = (a2 * d2) / (b2 * c2);
    const orMh = ((a1 * d1) / N1 + (a2 * d2) / N2) / ((b1 * c1) / N1 + (b2 * c2) / N2);
    const deltaOr = orMh > 0 ? Math.abs(orCrude - orMh) / orMh : NaN;

    container.querySelector('#mh_output').innerHTML = `
      <div class="calc-res-grid">
        <div class="res-box"><span>RR thô / Tầng 1 / Tầng 2</span><strong>${fmt(rrCrude, 2)}</strong><small>T1: ${fmt(rr1, 2)} · T2: ${fmt(rr2, 2)}</small></div>
        <div class="res-box accent"><span>RR_MH (%Δ = ${fmtPct(deltaRr, 1)})</span><strong>${fmt(rrMh, 2)}</strong><small>${deltaRr >= 0.1 ? 'CÓ NHIỄU (≥ 10%)' : 'Không nhiễu (< 10%)'}</small></div>
        <div class="res-box"><span>OR thô / Tầng 1 / Tầng 2</span><strong>${fmt(orCrude, 2)}</strong><small>T1: ${fmt(or1, 2)} · T2: ${fmt(or2, 2)}</small></div>
        <div class="res-box accent"><span>OR_MH (%Δ = ${fmtPct(deltaOr, 1)})</span><strong>${fmt(orMh, 2)}</strong><small>${deltaOr >= 0.1 ? 'CÓ NHIỄU (≥ 10%)' : 'Không nhiễu (< 10%)'}</small></div>
      </div>
      <div class="calc-rct-bar">Quy tắc: Nếu <code>|Crude − MH| / MH ≥ 10%</code> → Phải báo cáo giá trị <strong>hiệu chỉnh Mantel–Haenszel</strong> thay cho giá trị thô.</div>
    `;
  };

  ['mh_a1', 'mh_b1', 'mh_c1', 'mh_d1', 'mh_a2', 'mh_b2', 'mh_c2', 'mh_d2'].forEach((id) => {
    container.querySelector(`#${id}`).addEventListener('input', updateMh);
  });

  container.querySelectorAll('[data-preset-mh]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.presetMh;
      const p = k === 'cars'
        ? { a1: 170, b1: 230, c1: 50, d1: 70, a2: 40, b2: 360, c2: 50, d2: 630 }
        : { a1: 25, b1: 50, c1: 75, d1: 150, a2: 120, b2: 40, c2: 30, d2: 10 };
      Object.entries(p).forEach(([key, val]) => {
        container.querySelector(`#mh_${key}`).value = val;
      });
      updateMh();
    });
  });

  // ID Calc logic
  const updateId = () => {
    const r0 = Number(container.querySelector('#id_r0').value) || 0;
    const f = Number(container.querySelector('#id_f').value) || 0;
    const fMin = r0 > 1 ? 1 - 1 / r0 : 0;
    const rEff = r0 * (1 - f);

    const cYear = Number(container.querySelector('#id_cyear').value) || 0;
    const cMulti = Number(container.querySelector('#id_cmulti').value) || 0;
    const months = Number(container.querySelector('#id_months').value) || 1;
    const hsnd = cMulti > 0 ? (cYear / 12) / (cMulti / months) : NaN;

    const cMonth = Number(container.querySelector('#id_cmonth').value) || 0;
    const mDays = Number(container.querySelector('#id_mdays').value) || 30;
    const cYear2 = Number(container.querySelector('#id_cy2').value) || 0;
    const hsmd = cYear2 > 0 ? (cMonth / mDays) / (cYear2 / 365) : NaN;

    container.querySelector('#id_output').innerHTML = `
      <div class="calc-res-grid">
        <div class="res-box accent"><span>Ngưỡng miễn dịch cộng đồng f_min</span><strong>&gt; ${fmtPct(fMin, 1)}</strong><small>f &gt; 1 − 1/R₀</small></div>
        <div class="res-box"><span>Số tái tạo thực r = R₀(1 − f)</span><strong>${fmt(rEff, 2)}</strong><small>${rEff < 1 ? 'r < 1: Dịch không bùng phát' : 'r ≥ 1: Dịch có thể tiếp tục lan'}</small></div>
        <div class="res-box"><span>Hệ số năm dịch (HSND)</span><strong>${fmt(hsnd, 2)}</strong><small>${hsnd > 1 ? '> 1: Năm dịch' : '≤ 1: Không phải năm dịch'}</small></div>
        <div class="res-box"><span>Hệ số mùa dịch (HSMD)</span><strong>${fmt(hsmd, 2)}</strong><small>${hsmd > 1 ? '> 1: Tháng dịch' : '≤ 1: Bình thường'}</small></div>
      </div>
    `;
  };
  ['id_r0', 'id_f', 'id_cyear', 'id_cmulti', 'id_months', 'id_cmonth', 'id_mdays', 'id_cy2'].forEach((id) => {
    container.querySelector(`#${id}`).addEventListener('input', updateId);
  });

  // Init
  update2x2();
  renderSsInputs('cs_prop');
  updateMh();
  updateId();
}
