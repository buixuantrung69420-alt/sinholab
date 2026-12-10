/* ==========================================================================
   SinHoLab v2.0 — Curriculum, Knowledge Base, Easter Eggs & Quiz Bank
   Aligned with KHTN 9 Kết nối tri thức (Bài 26, Bài 27, Bài 29)
   ========================================================================== */

const SVG_ICONS = {
  play: `<svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>`,
  pause: `<svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>`,
  check: `<svg width="18" height="18" style="color:var(--emerald);flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><path d="M9 12l2 2 4-4"></path></svg>`,
  circlePending: `<svg width="18" height="18" style="opacity:0.32;flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle></svg>`,
  lock: `<svg width="17" height="17" style="opacity:0.6;flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>`,
  lockSm: `<svg width="13" height="13" style="flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>`,
  quizCheck: `<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>`,
  trophy: `<svg width="18" height="18" style="color:var(--amber);flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>`,
  info: `<svg width="18" height="18" style="color:var(--accent);flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>`,
  warn: `<svg width="18" height="18" style="color:var(--amber);flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
  shield: `<svg width="18" height="18" style="color:var(--accent);flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
  arrowRight: `<svg width="15" height="15" style="flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`
};

function getCryingCharacterSketchSVG() {
  return `
    <div style="display:inline-flex;align-items:center;justify-content:center;padding:16px;border-radius:24px;border:1px solid var(--divider);background:var(--surface-card);">
      <svg width="160" height="160" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="110" cy="204" rx="58" ry="6" fill="currentColor" fill-opacity="0.08"/>
        <path d="M52 198 C50 168, 62 152, 84 146 L136 146 C158 152, 170 168, 168 198" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.82"/>
        <path d="M88 145 L103 162 L110 153 L117 162 L132 145" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.75"/>
        <path d="M68 92 C66 118, 78 138, 106 142 C132 144, 149 124, 151 94" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-opacity="0.8"/>
        <path d="M54 94 C52 52, 76 26, 110 26 C145 26, 168 52, 166 94 C172 104, 177 111, 182 115 C171 119, 162 116, 157 110 C155 122, 150 132, 144 139" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.88"/>
        <path d="M54 94 C48 103, 43 111, 38 115 C49 119, 58 116, 63 110" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.85"/>
        <path d="M65 82 L66 112 L79 112 L82 84 M84 82 L84 114 L98 113 L103 74 L112 108 L124 109 L126 80 M128 80 L130 113 L144 112 L146 82" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.86"/>
        <path d="M79 102 C85 104, 92 104, 98 102 M121 102 C127 104, 134 104, 140 102" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.88"/>
        <ellipse cx="83" cy="107" rx="3.4" ry="2.4" stroke="#0284c7" stroke-width="1.7" fill="#38bdf8" fill-opacity="0.35"/>
        <ellipse cx="137" cy="107" rx="3.4" ry="2.4" stroke="#0284c7" stroke-width="1.7" fill="#38bdf8" fill-opacity="0.35"/>
        <path d="M82 110 C80 117, 79 122, 81 126 M138 110 C140 116, 141 120, 139 124" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" stroke-opacity="0.75"/>
      </svg>
    </div>`;
}

// =========================================================================
// EASTER EGGS / ACHIEVEMENTS (13 TOTAL ACROSS BÀI 26, BÀI 27, BÀI 29)
// =========================================================================
const EASTER_EGGS = [
  // Bài 26 (8)
  {
    id: 'lighter_in_fire', lesson: 'Bài 26',
    title: 'Pháo hoa bất đắc dĩ',
    hint: 'Bài 26 (TN1): Đưa bật lửa vào bát cồn đang cháy thì sao?',
    desc: 'Bình gas nén gặp nhiệt độ cao sẽ tăng áp suất đột ngột và phát nổ rất nguy hiểm.'
  },
  {
    id: 'pour_on_fire', lesson: 'Bài 26',
    title: 'Đổ thêm dầu vào lửa',
    hint: 'Bài 26 (TN1): Thử rót thêm cồn khi bát sứ đang bốc cháy...',
    desc: 'Hơi cồn bốc lên gặp ngọn lửa sẽ cháy lan ngược thẳng vào miệng chai cồn!'
  },
  {
    id: 'crack_thermo', lesson: 'Bài 26',
    title: 'Quá tải thủy tinh',
    hint: 'Bài 26 (TN1): Nhiệt kế chỉ đo tối đa 100°C, nếu hơ trực tiếp lửa bật lửa?',
    desc: 'Bầu nhiệt kế vượt ngưỡng 100°C làm chất lỏng giãn nở quá mức và nổ vỡ ống thủy tinh.'
  },
  {
    id: 'alcohol_neck_flash', lesson: 'Bài 26',
    title: 'Chớp xanh miệng chai',
    hint: 'Bài 26: Chai cồn mở nắp mà đưa lửa lại sát miệng chai...',
    desc: 'Hơi cồn thoát ra từ miệng chai đang mở bắt lửa chớp xanh ngay lập tức. Hãy luôn đậy nắp ngay sau khi rót.'
  },
  {
    id: 'sodium_oil_flare', lesson: 'Bài 26',
    title: 'Dầu hỏa bùng cháy',
    hint: 'Bài 26 (TN2): Lọ Natri mở nắp chứa dầu hỏa — thử đưa lửa lại gần?',
    desc: 'Dầu hỏa bảo quản Natri rất dễ bắt lửa khi tiếp xúc nguồn nhiệt hoặc que đóm cháy!'
  },
  {
    id: 'dry_tube_clink', lesson: 'Bài 26',
    title: 'Tiếng keng chờ đợi',
    hint: 'Bài 26 (TN2): Thả mẩu Natri vào ống nghiệm khi chưa có cồn...',
    desc: 'Keng! Không có ethylic alcohol, mẩu Natri chỉ nằm im dưới đáy ống nghiệm khô.'
  },
  {
    id: 'tube_alcohol_overflow', lesson: 'Bài 26',
    title: 'Tràn ly cồn khan',
    hint: 'Bài 26 (TN2): Thử dốc chai cồn khan quá lâu vào ống nghiệm?',
    desc: 'Ống nghiệm chỉ chứa tối đa ~6 mL. Rót quá tay làm cồn khan tràn qua miệng ống ra mặt bàn!'
  },
  {
    id: 'tube_heated_boil', lesson: 'Bài 26',
    title: 'Đun nóng xúc tác',
    hint: 'Bài 26 (TN2): Hơ bật lửa dưới đáy ống nghiệm chứa cồn khan...',
    desc: 'Nhiệt độ gần 78°C làm cồn sôi sục, tăng tốc phản ứng với Natri và dễ cháy hơi cồn ở miệng ống.'
  },
  // Bài 27 (3)
  {
    id: 'cuo_no_heat', lesson: 'Bài 27',
    title: 'Kiên nhẫn hay đun nhẹ?',
    hint: 'Bài 27 (Phép thử 3): Cho CuO vào acetic acid mà quên đun nóng...',
    desc: 'Ở nhiệt độ thường, bột CuO phản ứng với acetic acid rất chậm! Cần hơ nhẹ trên ngọn lửa đèn cồn để dung dịch chuyển xanh rõ rệt.'
  },
  {
    id: 'phenolph_in_acid', lesson: 'Bài 27',
    title: 'Vô hình trong acid',
    hint: 'Bài 27 (Phép thử 4): Nhỏ phenolphthalein khi trong ống chưa có NaOH (hoặc chỉ có acid)...',
    desc: 'Phenolphthalein chỉ chuyển hồng trong môi trường kiềm (base như NaOH), còn trong môi trường acid hoặc trung tính thì vẫn không màu!'
  },
  {
    id: 'acid_excess_fizz', lesson: 'Bài 27',
    title: 'Bí quyết tẩy cặn ấm nước',
    hint: 'Bài 27 (Phép thử 5): Hòa tan hoàn toàn đá vôi CaCO₃ bằng acetic acid...',
    desc: 'Giấm ăn (chứa acetic acid) phản ứng hòa tan lớp cặn CaCO₃ bám lâu ngày trong ấm đun nước thành muối tan và khí CO₂!'
  },
  // Bài 29 (2)
  {
    id: 'silver_no_nh3', lesson: 'Bài 29',
    title: 'Thiếu thuốc thử Tollens',
    hint: 'Bài 29: Thử cho glucose vào AgNO₃ khi chưa hòa tan kết tủa bằng NH₃...',
    desc: 'Cần thêm từ từ NH₃ 5% để hòa tan hoàn toàn kết tủa nâu xám Ag₂O tạo phức [Ag(NH₃)₂]OH trước khi tráng bạc!'
  },
  {
    id: 'silver_mirror_master', lesson: 'Bài 29',
    title: 'Nghệ nhân tráng gương',
    hint: 'Bài 29: Đun cách thủy ống nghiệm trong cốc nước nóng 70–80°C đủ 5 phút...',
    desc: 'Thành ống nghiệm đã phủ lớp bạc kim loại (Ag) sáng bóng như gương — đây chính là nguyên lý sản xuất gương soi và ruột phích!'
  }
];

// =========================================================================
// CURRICULUM METADATA (BÀI 26, BÀI 27, BÀI 29 ALL READY!)
// =========================================================================
const CURRICULUM = {
  labLessons: [
    { id: 'bai18', code: 'Bài 18', title: 'Tính chất chung của kim loại', expCount: '2 thí nghiệm', status: 'wip' },
    { id: 'bai19', code: 'Bài 19', title: 'Dãy hoạt động hóa học', expCount: '3 thí nghiệm', status: 'wip' },
    { id: 'bai23', code: 'Bài 23', title: 'Alkane', expCount: '1 thí nghiệm', status: 'wip' },
    { id: 'bai24', code: 'Bài 24', title: 'Alkene', expCount: '1 thí nghiệm', status: 'wip' },
    {
      id: 'bai26', code: 'Bài 26', title: 'Ethylic alcohol', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Phản ứng cháy', fullLabel: 'Thí nghiệm 1 · Phản ứng cháy', quizKey: 'bai26_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Tác dụng Na', fullLabel: 'Thí nghiệm 2 · Tác dụng Natri', quizKey: 'bai26_tn2' }
      ]
    },
    {
      id: 'bai27', code: 'Bài 27', title: 'Acetic acid', expCount: '5 phép thử', status: 'ready',
      experiments: [
        { id: 't1', shortLabel: '1. Quỳ tím', fullLabel: 'Phép thử 1 · Giấy quỳ tím', quizKey: 'bai27' },
        { id: 't2', shortLabel: '2. + Mg', fullLabel: 'Phép thử 2 · Tác dụng kim loại Mg', quizKey: 'bai27' },
        { id: 't3', shortLabel: '3. + CuO', fullLabel: 'Phép thử 3 · Tác dụng bột CuO (đun nhẹ)', quizKey: 'bai27' },
        { id: 't4', shortLabel: '4. + NaOH', fullLabel: 'Phép thử 4 · Trung hòa NaOH + Phenolphthalein', quizKey: 'bai27' },
        { id: 't5', shortLabel: '5. + Đá vôi', fullLabel: 'Phép thử 5 · Tác dụng đá vôi CaCO₃', quizKey: 'bai27' }
      ]
    },
    {
      id: 'bai29', code: 'Bài 29', title: 'Carbohydrate · Glucose', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 't1', shortLabel: 'Tráng bạc (AgNO₃ / NH₃)', fullLabel: 'Phản ứng tráng bạc của Glucose', quizKey: 'bai29' }
      ]
    },
    { id: 'bai30', code: 'Bài 30', title: 'Tinh bột và Cellulose', expCount: '2 thí nghiệm', status: 'wip' },
    { id: 'bai31', code: 'Bài 31', title: 'Protein', expCount: '1 thí nghiệm', status: 'wip' }
  ],
  theoryLessons: [
    { id: 'bai1', code: 'Bài 1', title: 'Nhận biết dụng cụ, hóa chất & Quy tắc an toàn' },
    { id: 'bai20', code: 'Bài 20', title: 'Tách kim loại và việc sử dụng hợp kim' },
    { id: 'bai21', code: 'Bài 21', title: 'Sự khác nhau cơ bản giữa phi kim và kim loại' },
    { id: 'bai22', code: 'Bài 22', title: 'Giới thiệu về hợp chất hữu cơ' },
    { id: 'bai25', code: 'Bài 25', title: 'Nguồn nhiên liệu' },
    { id: 'bai28', code: 'Bài 28', title: 'Lipid' },
    { id: 'bai32', code: 'Bài 32', title: 'Polymer' },
    { id: 'bai33', code: 'Bài 33', title: 'Sơ lược hóa học vỏ Trái Đất & khai thác tài nguyên' },
    { id: 'bai34', code: 'Bài 34', title: 'Khai thác đá vôi. Công nghiệp silicate' },
    { id: 'bai35', code: 'Bài 35', title: 'Nhiên liệu hóa thạch & Chu trình carbon' }
  ]
};

// =========================================================================
// 4-OPTION MCQ QUIZ BANK (BÀI 26, BÀI 27, BÀI 29)
// =========================================================================
const QUIZ_BANK = {
  bai26_tn1: {
    subtitle: 'Bài 26 · Thí nghiệm 1: Phản ứng cháy của ethylic alcohol',
    conclusion: 'Ethylic alcohol dễ cháy trong không khí với ngọn lửa màu xanh lam nhạt, tỏa nhiều nhiệt, tạo thành khí CO₂ và hơi nước H₂O.',
    nextAction: { lesson: 'bai26', exp: 'tn2', label: 'Sang TN 2: Tác dụng với Natri' },
    questions: [
      {
        q: 'Khi đốt cháy khoảng 1 mL ethylic alcohol trong bát sứ, hiện tượng nào sau đây là chính xác?',
        options: [
          'Ngọn lửa màu vàng rực, có nhiều khói đen và làm lạnh không khí xung quanh.',
          'Ngọn lửa màu xanh lam nhạt và tỏa nhiệt, làm nhiệt độ xung quanh tăng lên.',
          'Không cháy được ở điều kiện thường, phải đun nóng mạnh mới bốc khói trắng.',
          'Cháy với ngọn lửa màu tím và tạo kết tủa trắng đọng lại trong bát sứ.'
        ],
        correct: 1,
        explain: 'Ethylic alcohol (C₂H₅OH) cháy với ngọn lửa màu xanh lam nhạt, không khói đen và tỏa nhiều nhiệt (nhiệt kế tăng mạnh khi đưa lại gần).'
      },
      {
        q: 'Khi đốt cháy hoàn toàn trong không khí, ethylic alcohol phản ứng với oxygen theo PTHH nào?',
        options: [
          'C₂H₅OH + O₂ → 2CO + 3H₂',
          'C₂H₅OH + O₂ → 2C + 3H₂O',
          'C₂H₅OH + 3O₂ —(t°)→ 2CO₂ + 3H₂O',
          'C₂H₅OH + O₂ → CH₃COOH + H₂O'
        ],
        correct: 2,
        explain: 'Đốt cháy hoàn toàn ethylic alcohol tạo ra khí carbon dioxide (CO₂) và hơi nước (H₂O): C₂H₅OH + 3O₂ —(t°)→ 2CO₂ + 3H₂O.'
      },
      {
        q: 'Vì sao chỉ nên lấy khoảng 1 mL ethylic alcohol và không dùng bật lửa đốt trực tiếp?',
        options: [
          'Vì ethylic alcohol dễ bay hơi và dễ cháy, lấy nhiều hoặc đốt trực tiếp rất dễ gây bỏng và hỏa hoạn.',
          'Vì nếu lấy nhiều hơn 1 mL thì ethylic alcohol sẽ không bắt lửa.',
          'Vì ethylic alcohol ăn mòn bát sứ khi lấy lượng lớn.',
          'Vì bật lửa làm đổi màu ngọn lửa cồn.'
        ],
        correct: 0,
        explain: 'Ethylic alcohol bay hơi nhanh và rất dễ bắt lửa; dùng lượng nhỏ (~1 mL) và châm bằng que đóm dài đảm bảo khoảng cách an toàn.'
      }
    ]
  },

  bai26_tn2: {
    subtitle: 'Bài 26 · Thí nghiệm 2: Phản ứng giữa natri và ethylic alcohol',
    conclusion: 'Kim loại natri phản ứng với ethylic alcohol tuyệt đối, tan dần và giải phóng khí H₂ do nguyên tử H trong nhóm –OH bị thay thế bởi nguyên tử Na.',
    nextAction: { lesson: 'bai27', exp: 't1', label: 'Sang Bài 27: Acetic acid' },
    questions: [
      {
        q: 'Khi dùng panh thả mẩu natri (Na) vào ống nghiệm chứa 5 mL ethylic alcohol tuyệt đối, hiện tượng là gì?',
        options: [
          'Mẩu natri không tan, chìm xuống đáy và không có hiện tượng gì.',
          'Dung dịch chuyển sang màu xanh lam đậm và có kết tủa nâu đỏ.',
          'Mẩu natri tan dần và xuất hiện bọt khí không màu H₂ thoát ra.',
          'Ống nghiệm lập tức đóng băng và tạo lớp bạc sáng bám trên thành ống.'
        ],
        correct: 2,
        explain: 'Mẩu natri chìm xuống, tan dần và sủi bọt khí không màu H₂ liên tục (đưa que đóm cháy vào miệng ống nghe tiếng "PỐP!").'
      },
      {
        q: 'Nguyên nhân nào giúp ethylic alcohol phản ứng được với kim loại natri?',
        options: [
          'Do phân tử có liên kết đôi C=C kém bền.',
          'Do nguyên tử hydrogen trong nhóm –OH của phân tử ethylic alcohol bị thay thế bởi nguyên tử natri.',
          'Do tất cả nguyên tử H trong gốc –C₂H₅ đều phản ứng với Na.',
          'Do dầu hỏa bám ngoài mẩu natri làm xúc tác.'
        ],
        correct: 1,
        explain: 'Chỉ có nguyên tử H liên kết trực tiếp với nguyên tử O trong nhóm –OH linh động nên bị nguyên tử Na thay thế.'
      },
      {
        q: 'Phương trình hóa học nào biểu diễn đúng phản ứng giữa ethylic alcohol và natri?',
        options: [
          'C₂H₅OH + Na → C₂H₅Na + OH',
          'C₂H₅OH + 2Na → C₂H₅ONa₂ + H₂',
          'C₂H₅OH + Na → CH₃COONa + H₂',
          'C₂H₅OH + Na → C₂H₅ONa + ½H₂↑'
        ],
        correct: 3,
        explain: 'Phản ứng tạo thành sodium ethoxide (C₂H₅ONa) và giải phóng khí hydrogen: C₂H₅OH + Na → C₂H₅ONa + ½H₂↑.'
      }
    ]
  },

  bai27: {
    subtitle: 'Bài 27 · Tính chất hóa học của Acetic acid (CH₃COOH)',
    conclusion: 'Acetic acid có nhóm chức –COOH nên mang đầy đủ tính chất của một acid: làm quỳ tím hóa đỏ, tác dụng với kim loại (Mg), oxide kim loại (CuO), base (NaOH) và muối carbonate (CaCO₃).',
    nextAction: { lesson: 'bai29', exp: 't1', label: 'Sang Bài 29: Glucose tráng bạc' },
    questions: [
      {
        q: 'Nhóm chức nào trong phân tử acetic acid (CH₃COOH) quyết định tính chất acid của chất này?',
        options: [
          'Nhóm –OH gắn với gốc hydrocarbon no.',
          'Nhóm carboxyl –COOH gắn trực tiếp với nguyên tử carbon.',
          'Liên kết đôi C=C giữa hai nguyên tử carbon.',
          'Gốc –CH₃ ở đầu mạch carbon.'
        ],
        correct: 1,
        explain: 'So với ethane (C₂H₆), acetic acid có nhóm –COOH (carboxyl) — chính nhóm này quyết định tính chất acid đặc trưng.'
      },
      {
        q: 'Khi đun nhẹ hỗn hợp bột CuO màu đen với dung dịch acetic acid 10%, hiện tượng quan sát được là gì?',
        options: [
          'Bột CuO không tan và không đổi màu.',
          'Xuất hiện kết tủa trắng và khí mùi hắc bay ra.',
          'Bột CuO màu đen tan dần, tạo thành dung dịch màu xanh lam.',
          'Dung dịch chuyển màu hồng đậm và sủi bọt khí H₂.'
        ],
        correct: 2,
        explain: '2CH₃COOH + CuO —(t°)→ (CH₃COO)₂Cu + H₂O. Muối copper(II) acetate tan trong nước tạo dung dịch màu xanh lam đặc trưng.'
      },
      {
        q: 'Nhỏ từ từ dung dịch acetic acid 10% vào ống nghiệm chứa NaOH 10% có vài giọt phenolphthalein thì thấy hiện tượng nào?',
        options: [
          'Dung dịch mất màu hồng chuyển thành không màu do phản ứng trung hòa tạo muối và nước.',
          'Dung dịch chuyển từ không màu sang màu đỏ thẫm.',
          'Xuất hiện bọt khí CO₂ thoát ra mạnh.',
          'Tạo lớp kim loại màu trắng bạc bám vào thành ống.'
        ],
        correct: 0,
        explain: 'NaOH làm phenolphthalein có màu hồng; khi thêm CH₃COOH xảy ra phản ứng CH₃COOH + NaOH → CH₃COONa + H₂O nên màu hồng nhạt dần rồi mất hẳn.'
      },
      {
        q: 'Vì sao giấm ăn (chứa acetic acid) được dùng để tẩy lớp cặn bám trong ấm đun nước lâu ngày?',
        options: [
          'Vì giấm ăn làm đông tụ lớp cặn để dễ bóc ra.',
          'Vì acetic acid phản ứng hòa tan CaCO₃ trong lớp cặn thành muối tan và khí CO₂ thoát ra.',
          'Vì giấm ăn làm nóng chảy CaCO₃ ở nhiệt độ phòng.',
          'Vì acetic acid phản ứng với nước tạo nhiệt lượng rất lớn.'
        ],
        correct: 1,
        explain: 'Lớp cặn ấm nước chứa CaCO₃: 2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca (tan) + CO₂↑ + H₂O.'
      }
    ]
  },

  bai29: {
    subtitle: 'Bài 29 · Carbohydrate: Phản ứng tráng bạc của Glucose',
    conclusion: 'Glucose có phản ứng hóa học với dung dịch silver nitrate (AgNO₃) trong ammonia (NH₃) khi đun nóng nhẹ (70–80°C) tạo thành bạc kim loại (Ag) sáng bóng bám trên thành ống nghiệm — ứng dụng làm gương soi.',
    nextAction: { lesson: 'bai26', exp: 'tn1', label: 'Quay lại Bài 26: Ethylic alcohol' },
    questions: [
      {
        q: 'Trong thí nghiệm tráng bạc (SGK trang 132), vì sao phải nhỏ từ từ dung dịch NH₃ 5% vào ống nghiệm đựng AgNO₃ 1% và lắc đều?',
        options: [
          'Để làm lạnh dung dịch AgNO₃ xuống 0°C.',
          'Để hòa tan hoàn toàn kết tủa ban đầu, tạo dung dịch trong suốt chứa phức bạc–ammonia.',
          'Để tạo ra lớp kết tủa đen dày đặc ở đáy ống nghiệm.',
          'Để biến đổi dung dịch sang màu hồng tím dễ quan sát.'
        ],
        correct: 1,
        explain: 'Khi nhỏ NH₃ vào AgNO₃ ban đầu xuất hiện kết tủa nâu xám, nhỏ tiếp NH₃ và lắc đều thì kết tủa tan hoàn toàn tạo dung dịch trong suốt (thuốc thử Tollens).'
      },
      {
        q: 'Sau khi thêm dung dịch glucose 10% và đặt ống nghiệm vào cốc nước nóng (70–80°C) khoảng 5 phút, hiện tượng quan sát được là gì?',
        options: [
          'Xuất hiện lớp kim loại bạc (Ag) sáng bóng như gương bám trên thành ống nghiệm.',
          'Dung dịch sôi bùng lên và chuyển thành màu xanh tím.',
          'Có ngọn lửa xanh lam cháy trên miệng ống nghiệm.',
          'Dung dịch mất màu hồng và sủi bọt khí CO₂.'
        ],
        correct: 0,
        explain: 'Glucose phản ứng với AgNO₃ trong dung dịch NH₃ khi đun nóng nhẹ (70–80°C) tạo ra bạc kim loại (Ag) bám sáng bóng trên thành thủy tinh.'
      },
      {
        q: 'Phản ứng của glucose với AgNO₃ trong dung dịch NH₃ được ứng dụng trực tiếp vào lĩnh vực nào sau đây?',
        options: [
          'Tẩy lớp cặn đá vôi trong ấm đun nước.',
          'Sản xuất nhiên liệu sinh học thay thế xăng.',
          'Tráng gương soi, tráng ruột phích (ngoài ra glucose & saccharose dùng trong thực phẩm, bánh kẹo, dịch truyền).',
          'Điều chế trực tiếp khí chlorine trong công nghiệp.'
        ],
        correct: 2,
        explain: 'Nhờ tạo lớp bạc kim loại sáng bóng bám đều lên thủy tinh, phản ứng tráng bạc của glucose được ứng dụng để tráng gương soi và ruột phích.'
      }
    ]
  }
};
