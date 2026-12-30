/* ==========================================================================
   SinHoLab v2.3 — Dữ liệu Chương trình THCS (Lớp 6–9) & Kiến thức KHTN 9
   Bám sát 100% tài liệu "Tổng hợp thí nghiệm hóa học KHTN 9 Kết nối tri thức"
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
  bulb: `<svg width="18" height="18" style="color:var(--amber);flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M12 2a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2z"></path></svg>`,
  arrowRight: `<svg width="15" height="15" style="flex-shrink:0;" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`
};

function getCryingCharacterSketchSVG() {
  return `
    <div style="display:inline-flex;align-items:center;justify-content:center;padding:18px;border-radius:24px;border:1px solid var(--divider);background:var(--surface-card);">
      <svg width="72" height="72" viewBox="0 0 64 64" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M24 10h16"></path>
        <path d="M26 10v14L14 48a5 5 0 0 0 4.4 7.4h27.2A5 5 0 0 0 50 48L38 24V10"></path>
        <path d="M19 40h26" stroke-dasharray="4 3"></path>
        <circle cx="28" cy="46" r="2.2" fill="var(--accent)" stroke="none"></circle>
        <circle cx="36" cy="43" r="1.8" fill="var(--accent)" stroke="none"></circle>
      </svg>
    </div>`;
}

// =========================================================================
// MẸO AN TOÀN & ĐIỀU THÚ VỊ (16 TÌNH HUỐNG TRONG BÀI 26, BÀI 27, BÀI 29)
// =========================================================================
const EASTER_EGGS = [
  // Bài 26 (9)
  {
    id: 'lighter_in_fire', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn1', isHazard: true,
    title: 'Nguy cơ nổ bật lửa gas',
    hint: 'Bài 26 (TN 1): Đưa bật lửa vào bát cồn đang cháy thì sao?',
    desc: 'Bật lửa gặp nhiệt độ cao sẽ làm khí gas bên trong nóng lên đột ngột và phát nổ rất nguy hiểm. Khi đốt cồn luôn dùng que đóm dài.'
  },
  {
    id: 'pour_on_fire', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn1', isHazard: true,
    title: 'Cháy lan ngược vào chai cồn',
    hint: 'Bài 26 (TN 1): Rót thêm cồn khi bát sứ đang bốc cháy...',
    desc: 'Tuyệt đối không rót thêm cồn khi đang có lửa: hơi cồn bốc lên sẽ dẫn ngọn lửa cháy ngược thẳng vào chai cồn!'
  },
  {
    id: 'crack_thermo', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn1', isHazard: true,
    title: 'Vỡ nhiệt kế do quá nóng',
    hint: 'Bài 26 (TN 1): Nhiệt kế chỉ đo tối đa 100°C, nếu hơ trực tiếp trên lửa?',
    desc: 'Vượt quá 100°C làm chất lỏng bên trong nhiệt kế giãn nở quá mức và làm vỡ ống thủy tinh.'
  },
  {
    id: 'alcohol_neck_flash', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn1', isHazard: true,
    title: 'Bắt lửa hơi cồn ở miệng chai',
    hint: 'Bài 26: Chai cồn mở nắp mà đưa lửa lại gần miệng chai...',
    desc: 'Ethylic alcohol dễ bay hơi; hơi cồn thoát ra ở miệng chai đang mở sẽ bắt lửa ngay lập tức. Hãy đậy nắp ngay sau khi rót xong.'
  },
  {
    id: 'sodium_oil_flare', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn2', isHazard: true,
    title: 'Dầu hỏa ngâm natri bốc cháy',
    hint: 'Bài 26 (TN 2): Lọ natri mở nắp có dầu hỏa — thử đưa lửa lại gần?',
    desc: 'Kim loại natri (Na) được ngâm trong dầu hỏa để tránh hơi ẩm không khí; dầu hỏa rất dễ bốc cháy nếu gặp lửa!'
  },
  {
    id: 'dry_tube_clink', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn2', isHazard: false,
    title: 'Ống nghiệm khô chưa có cồn',
    hint: 'Bài 26 (TN 2): Thả mẩu natri vào ống nghiệm khi chưa rót cồn...',
    desc: 'Chưa có ethylic alcohol tuyệt đối bên trong nên mẩu natri (Na) chỉ nằm yên dưới đáy ống nghiệm khô.'
  },
  {
    id: 'tube_alcohol_overflow', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn2', isHazard: true,
    title: 'Rót quá đầy ống nghiệm',
    hint: 'Bài 26 (TN 2): Dốc chai cồn tuyệt đối quá lâu vào ống nghiệm?',
    desc: 'Chỉ nên lấy đúng khoảng 5 mL theo sách giáo khoa. Rót quá đầy sẽ làm cồn tràn ra mặt bàn rất dễ cháy.'
  },
  {
    id: 'tube_heated_boil', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn2', isHazard: true,
    title: 'Cồn sôi nhanh ở 78,3 °C',
    hint: 'Bài 26 (TN 2): Hơ lửa dưới đáy ống nghiệm đang chứa cồn...',
    desc: 'Ethylic alcohol sôi rất sớm (78,3 °C) nên bốc hơi mạnh ra miệng ống và dễ bắt lửa. Phản ứng với natri không cần đun nóng.'
  },
  {
    id: 'bench_alcohol_spill', lesson: 'Bài 26', lessonId: 'bai26', expId: 'tn1', isHazard: true,
    title: 'Tràn cồn ra mặt bàn',
    hint: 'Bài 26: Đổ cồn tràn bát sứ hoặc đổ lệch ra mặt bàn...',
    desc: 'Vũng cồn đổ ra bàn bay hơi rất nhanh và sẽ bùng cháy lan rộng nếu gần nguồn lửa.'
  },
  // Bài 27 (4)
  {
    id: 'cuo_no_heat', lesson: 'Bài 27', lessonId: 'bai27', expId: 't3', isHazard: false,
    title: 'Cần đun nhẹ để CuO tan nhanh',
    hint: 'Bài 27 (Phép thử 3): Cho bột CuO vào acetic acid mà chưa đun nóng...',
    desc: 'Ở nhiệt độ thường, bột CuO phản ứng rất chậm. Khi đun nhẹ trên đèn cồn, bột đen tan dần tạo dung dịch màu xanh lam.'
  },
  {
    id: 'phenolph_in_acid', lesson: 'Bài 27', lessonId: 'bai27', expId: 't4', isHazard: false,
    title: 'Phenolphthalein cần gặp base NaOH mới hóa hồng',
    hint: 'Bài 27 (Phép thử 4): Nhỏ phenolphthalein khi trong ống chưa có NaOH...',
    desc: 'Phenolphthalein chỉ chuyển sang màu hồng khi gặp dung dịch base (như NaOH), còn khi chưa có NaOH sẽ không đổi màu.'
  },
  {
    id: 'acid_excess_fizz', lesson: 'Bài 27', lessonId: 'bai27', expId: 't5', isHazard: false,
    title: 'Cách dùng giấm ăn tẩy cặn ấm đun nước',
    hint: 'Bài 27 (Phép thử 5): Hòa tan hết đá vôi CaCO₃ trong acetic acid...',
    desc: 'Giấm ăn có chứa acetic acid nên hòa tan được lớp cặn đá vôi CaCO₃ bám ở đáy và thành ấm đun nước.'
  },
  {
    id: 'ester_no_h2so4', lesson: 'Bài 27', lessonId: 'bai27', expId: 't6', isHazard: false,
    title: 'Cần vài giọt H₂SO₄ đặc làm xúc tác',
    hint: 'Bài 27 (Mục 6): Đun rượu với acetic acid khi chưa nhỏ H₂SO₄ đặc...',
    desc: 'Phản ứng tạo mùi thơm ester cần vài giọt H₂SO₄ đặc làm xúc tác và đun nóng mới tạo ra mùi thơm rõ rệt.'
  },
  // Bài 29 (3)
  {
    id: 'silver_no_nh3', lesson: 'Bài 29', lessonId: 'bai29', expId: 't1', isHazard: false,
    title: 'Chưa nhỏ đủ NH₃ để kết tủa tan hết',
    hint: 'Bài 29 (TN 1): Cho glucose vào khi chưa nhỏ đủ NH₃ 5%...',
    desc: 'Phải nhỏ từ từ NH₃ 5% và lắc đều đến khi kết tủa tan hoàn toàn thành dung dịch trong suốt rồi mới thêm glucose 10%.'
  },
  {
    id: 'silver_shake_disturb', lesson: 'Bài 29', lessonId: 'bai29', expId: 't1', isHazard: false,
    title: 'Phải để yên ống nghiệm trong nước nóng',
    hint: 'Bài 29 (TN 1): Nhấc hoặc lắc ống nghiệm khi bạc đang bám lên thành ống...',
    desc: 'Sách giáo khoa lưu ý đặt ống nghiệm vào cốc nước nóng (70–80 °C) và để yên khoảng 5 phút để bạc bám đều thành lớp gương sáng.'
  },
  {
    id: 'silver_mirror_master', lesson: 'Bài 29', lessonId: 'bai29', expId: 't1', isHazard: false,
    title: 'Tráng gương bạc thành công',
    hint: 'Bài 29 (TN 1): Ngâm ống nghiệm trong nước nóng 70–80 °C cho đến khi phủ kín gương bạc...',
    desc: 'Lớp bạc kim loại sáng bóng bám đều lên thành ống nghiệm — đây là cách ứng dụng glucose để tráng gương soi!'
  }
];

// Các bài thuộc Học kì 2 theo phân phối chương trình KHTN 6–9 (Kết nối tri thức)
// Tính đến cuối tháng 12 (cuối Học kì 1), tạm khóa các bài này; có thể bật/tắt trong Cài đặt.
const HK2_LOCKED_LESSON_IDS = new Set([
  // KHTN 6 — Chương VIII: Lực trong đời sống (Bài 40–45)
  'vl6_b40', 'vl6_b42', 'vl6_b43', 'vl6_b45',
  // KHTN 7 — Chương VII: Trao đổi chất & chuyển hóa năng lượng ở sinh vật (Bài 21–32)
  'k7_b23', 'k7_hohap', 'k7_b28',
  // KHTN 8 — Chương V: Điện (Bài 20–25) & Chương VI: Nhiệt (Bài 26–29)
  'vl8_b20', 'vl8_b22', 'vl8_b23', 'vl8_b24', 'vl8_b27', 'vl8_b28_29'
  // KHTN 9 — Chương 1–10 (Vật lí & Hóa học) đều học ở Học kì 1; HK2 là Sinh học (Bài 36–51).
]);

// =========================================================================
// CHƯƠNG TRÌNH KHTN THCS (LỚP 6 – 9 · KẾT NỐI TRI THỨC)
// Gồm đầy đủ 9 bài Hóa học 9 (21 thí nghiệm), KHTN 6–8 (9 thí nghiệm) & Vật lí 7–9 (14 thí nghiệm)
// =========================================================================
const CURRICULUM = {
  grades: [
    {
      grade: 6,
      label: 'Lớp 6',
      status: 'ready',
      title: 'Khoa học tự nhiên 6 · Kết nối tri thức',
      subtitle: '3 thí nghiệm thực hành trọng tâm: Oxygen duy trì sự cháy, Dung dịch đồng nhất và Tách chất bằng cô cạn.'
    },
    {
      grade: 7,
      label: 'Lớp 7',
      status: 'ready',
      title: 'Khoa học tự nhiên 7 · Kết nối tri thức',
      subtitle: '3 thí nghiệm Hóa học & 4 thí nghiệm Vật lí (Từ học: Nam châm, Oersted, Từ phổ, Đường sức từ).'
    },
    {
      grade: 8,
      label: 'Lớp 8',
      status: 'ready',
      title: 'Khoa học tự nhiên 8 · Kết nối tri thức',
      subtitle: '3 thí nghiệm Hóa học & 6 thí nghiệm Vật lí (Mạch điện, Tác dụng dòng điện, Ampe kế & Vôn kế).'
    },
    {
      grade: 9,
      label: 'Lớp 9',
      status: 'ready',
      title: 'Khoa học tự nhiên 9 · Kết nối tri thức',
      subtitle: 'Đầy đủ 9 bài Hóa học (21 thí nghiệm), 2 bài Vật lí (4 thí nghiệm Định luật Ohm & Mạch điện) và 10 bài lý thuyết.'
    }
  ],

  labLessons: [
    // ================= KHỐI 6 (3 SẴN SÀNG + 11 ĐANG HOÀN THIỆN) =================
    {
      id: 'k6_b3', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 3–4', title: 'Sử dụng kính lúp & kính hiển vi quang học', expCount: '2 hoạt động', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'HĐ 1: Kính lúp soi gân lá', fullLabel: 'Hoạt động 1 · Dùng kính lúp cầm tay quan sát chi tiết gân lá (3×–20×)', quizKey: 'k6_b3', poeKey: 'k6_b3_tn1' },
        { id: 'tn2', shortLabel: 'HĐ 2: Kính hiển vi', fullLabel: 'Hoạt động 2 · Chỉnh nét tiêu bản tế bào vảy hành dưới kính hiển vi', quizKey: 'k6_b3', poeKey: 'k6_b3_tn2' }
      ],
      sgkRef: 'Thực hành Bài 3–4 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng quan sát gân lá bằng kính lúp cầm tay (3×–20×) và tiêu bản tế bào vảy hành dưới kính hiển vi quang học (40×–3000×).',
      wipExperiments: [
        'HĐ 1: Dùng kính lúp cầm tay quan sát chi tiết gân lá cây và các vật nhỏ trong tự nhiên.',
        'HĐ 2: Điều chỉnh ốc sơ cấp, vi cấp trên kính hiển vi quang học để quan sát rõ tế bào biểu bì vảy hành.'
      ],
      wipKnowledge: [
        'Kính lúp có độ phóng đại 3×–20×; kính hiển vi quang học có độ phóng đại 40×–3000×.'
      ]
    },
    {
      id: 'k6_b8', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 10', title: 'Các thể của chất & Sự chuyển thể', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Nóng chảy Paraffin', fullLabel: 'Thí nghiệm 1 · Đun nóng chảy và để nguội đông đặc sáp paraffin', quizKey: 'k6_b8', poeKey: 'k6_b8_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Đun sôi nước 100 °C', fullLabel: 'Thí nghiệm 2 · Đun sôi nước cất và theo dõi nhiệt kế ổn định ở 100 °C', quizKey: 'k6_b8', poeKey: 'k6_b8_tn2' }
      ],
      sgkRef: 'Hoạt động thực hành Bài 10 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện bộ thí nghiệm theo dõi sự nóng chảy của nến (paraffin) và đo nhiệt độ sôi của nước bằng nhiệt kế.',
      wipExperiments: [
        'TN 1: Đun nóng chảy paraffin (hoặc nước đá) trong bát sứ rồi để nguội → quan sát sự chuyển thể rắn ⇌ lỏng.',
        'TN 2: Đun sôi nước cất và đọc nhiệt kế thấy nhiệt độ giữ ổn định ở 100 °C trong suốt thời gian sôi.'
      ],
      wipKnowledge: [
        'Nóng chảy (rắn → lỏng), đông đặc (lỏng → rắn), bay hơi (lỏng → hơi), sôi (nước sôi ở 100 °C), ngưng tụ (hơi → lỏng) đều là biến đổi vật lí (không tạo chất mới).'
      ]
    },
    {
      id: 'k6_b11_kk', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 11', title: 'Không khí có hơi nước & % thể tích Oxygen', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Hơi nước ngưng tụ', fullLabel: 'Thí nghiệm 1 · Chứng minh không khí có hơi nước bằng ống nước đá', quizKey: 'k6_b11_kk', poeKey: 'k6_b11_kk_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: % Oxygen (Nến)', fullLabel: 'Thí nghiệm 2 · Xác định khoảng 1/5 thể tích không khí là Oxygen', quizKey: 'k6_b11_kk', poeKey: 'k6_b11_kk_tn2' }
      ],
      sgkRef: 'Thực hành Bài 11 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện 2 thí nghiệm chứng minh không khí chứa hơi nước và xác định khoảng 1/5 thể tích không khí là khí oxygen.',
      wipExperiments: [
        'TN 1 (Hơi nước trong không khí): Cho nước đá vào ống nghiệm A có nút, để ống B đối chứng → mặt ngoài ống A đọng các giọt nước ngưng tụ.',
        'TN 2 (% thể tích O₂): Đặt nến cháy trong chậu nước, úp ngược cốc thủy tinh có vạch chia → khi nến tắt, mực nước dâng lên chiếm khoảng 1/5 thể tích cốc.'
      ],
      wipKnowledge: [
        'Không khí là hỗn hợp gồm khoảng 78% nitrogen, 21% oxygen và 1% các khí khác (CO₂, hơi nước, khí hiếm).'
      ]
    },
    {
      id: 'k6_oxy', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 11', title: 'Oxygen và không khí', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Thử khí Oxygen (O₂)', fullLabel: 'Thí nghiệm · Que đóm tàn đỏ bùng cháy trong bình khí Oxygen', quizKey: 'k6_oxy', poeKey: 'k6_oxy' }
      ]
    },
    {
      id: 'k6_b12', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 12', title: 'Một số vật liệu thông dụng', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Dẫn nhiệt vật liệu', fullLabel: 'Thí nghiệm 1 · So sánh dẫn nhiệt của thìa kim loại, nhựa, gỗ, sứ', quizKey: 'k6_b12', poeKey: 'k6_b12_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Dẫn điện vật liệu', fullLabel: 'Thí nghiệm 2 · Thử tính dẫn điện của đồng, nhựa, gỗ, cao su', quizKey: 'k6_b12', poeKey: 'k6_b12_tn2' }
      ],
      sgkRef: 'Hoạt động khám phá Bài 12 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm khảo sát tính dẫn nhiệt và khả năng bị ăn mòn của kim loại, nhựa, thủy tinh, cao su, gỗ.',
      wipExperiments: [
        'TN 1: Nhúng đồng thời thìa kim loại, nhựa, gỗ, sứ vào cốc nước nóng để so sánh tính dẫn nhiệt.',
        'TN 2: Khảo sát tác động của giấm ăn/môi trường ẩm lên đinh sắt, mảnh nhựa, cao su và thủy tinh.'
      ]
    },
    {
      id: 'k6_b13', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 13', title: 'Một số nguyên liệu (Đá vôi CaCO₃)', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Đá vôi + HCl loãng', fullLabel: 'Thí nghiệm · Vạch thử độ cứng và nhỏ HCl loãng lên đá vôi CaCO₃', quizKey: 'k6_b13', poeKey: 'k6_b13_tn1' }
      ],
      sgkRef: 'Hoạt động thực hành Bài 13 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm nhận biết tính chất của nguyên liệu đá vôi khi nhỏ giọt acid loãng/giấm ăn.',
      wipExperiments: [
        'TN 1: Nhỏ vài giọt dung dịch HCl loãng (hoặc giấm ăn) lên mẫu đá vôi → bề mặt đá vôi sủi bọt khí mạnh.'
      ]
    },
    {
      id: 'k6_b15', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 15–17', title: 'Huyền phù, Nhũ tương · Lọc & Chiết', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Phương pháp lọc', fullLabel: 'Thí nghiệm 1 · Lọc hỗn hợp nước lẫn cát bằng phễu giấy lọc', quizKey: 'k6_b15', poeKey: 'k6_b15_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Phương pháp chiết', fullLabel: 'Thí nghiệm 2 · Tách riêng dầu ăn và nước bằng phễu chiết', quizKey: 'k6_b15', poeKey: 'k6_b15_tn2' }
      ],
      sgkRef: 'Thực hành Bài 16 & Bài 17 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng tách chất không tan bằng phễu lọc giấy và tách hai chất lỏng không tan vào nhau bằng phễu chiết.',
      wipExperiments: [
        'TN 1 (Phương pháp lọc): Dùng phễu và giấy lọc tách riêng bột đá/cát không tan ra khỏi nước để thu nước trong.',
        'TN 2 (Phương pháp chiết): Dùng phễu chiết mở khóa tách riêng lớp nước ở dưới và lớp dầu ăn nổi ở trên.'
      ]
    },
    {
      id: 'k6_dd', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 16', title: 'Hỗn hợp các chất & Dung dịch', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Hòa tan Thuốc tím', fullLabel: 'Thí nghiệm · Hòa tan thuốc tím KMnO₄ vào nước tạo dung dịch đồng nhất', quizKey: 'k6_dd', poeKey: 'k6_dd' }
      ]
    },
    {
      id: 'k6_tach', grade: 6, subject: 'chem', code: 'KHTN 6 · Bài 17', title: 'Tách chất khỏi hỗn hợp (Cô cạn)', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Cô cạn nước muối', fullLabel: 'Thí nghiệm · Cô cạn dung dịch muối ăn NaCl thu tinh thể muối trắng', quizKey: 'k6_tach', poeKey: 'k6_tach' }
      ]
    },

    // ================= VẬT LÍ LỚP 6 (5 BÀI ĐANG HOÀN THIỆN) =================
    {
      id: 'vl6_b5_8', grade: 6, subject: 'phys', code: 'Lí 6 · Bài 5–8', title: 'Thực hành đo chiều dài, khối lượng, thời gian, nhiệt độ', expCount: '4 hoạt động', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: '1. Đo chiều dài', fullLabel: 'Thực hành · Đo chiều dài bút chì bằng thước mm (Bài 5)', quizKey: 'vl6_b5_8', poeKey: 'vl6_b5_8_tn1' },
        { id: 'tn2', shortLabel: '2. Đo khối lượng', fullLabel: 'Thực hành · Đo khối lượng bằng cân điện tử (Bài 6)', quizKey: 'vl6_b5_8', poeKey: 'vl6_b5_8_tn2' },
        { id: 'tn3', shortLabel: '3. Đo thời gian', fullLabel: 'Thực hành · Đo thời gian chuyển động bằng đồng hồ bấm giây (Bài 7)', quizKey: 'vl6_b5_8', poeKey: 'vl6_b5_8_tn3' },
        { id: 'tn4', shortLabel: '4. Đo nhiệt độ', fullLabel: 'Thực hành · Đo nhiệt độ 3 cốc nước bằng nhiệt kế (Bài 8)', quizKey: 'vl6_b5_8', poeKey: 'vl6_b5_8_tn4' }
      ],
      sgkRef: 'Thực hành Bài 5–8 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện bộ dụng cụ đo lường cơ bản với thước mm, cân điện tử/đồng hồ, đồng hồ bấm giây và nhiệt kế.',
      wipExperiments: [
        'HĐ 1: Ước lượng, chọn thước có GHĐ và ĐCNN phù hợp, đặt mắt vuông góc vạch chia để đo chiều dài.',
        'HĐ 2: Hiệu chỉnh cân về vạch 0 và đo khối lượng các vật mẫu.',
        'HĐ 3: Sử dụng đồng hồ bấm giây để đo thời gian chuyển động.',
        'HĐ 4 (Bài 8): Cảm nhận nhiệt độ 3 cốc nước (lạnh, nguội, ấm) rồi kiểm chứng bằng nhiệt kế.'
      ],
      wipKnowledge: [
        'Đơn vị chuẩn SI: mét (m), kilôgam (kg), giây (s), độ C (°C) / Kelvin (K).'
      ]
    },
    {
      id: 'vl6_b40', grade: 6, subject: 'phys', code: 'Lí 6 · Bài 40', title: 'Nhận biết tác dụng của lực', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Tác dụng của lực', fullLabel: 'Thí nghiệm · Đẩy xe lăn, ép lò xo lá tròn, hút bi sắt bằng nam châm', quizKey: 'vl6_b40', poeKey: 'vl6_b40_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 40 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng tác dụng lực lên xe lăn, lò xo lá tròn và viên bi sắt bằng nam châm.',
      wipExperiments: [
        'TN 1: Đẩy/kéo xe lăn, ép lò xo lá tròn, đưa nam châm lại gần bi sắt để quan sát biến đổi chuyển động và biến dạng.'
      ],
      wipKnowledge: [
        'Lực có thể làm vật biến dạng hoặc thay đổi tốc độ / hướng chuyển động của vật.'
      ]
    },
    {
      id: 'vl6_b42', grade: 6, subject: 'phys', code: 'Lí 6 · Bài 42', title: 'Khảo sát độ dãn của lò xo', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Độ dãn lò xo', fullLabel: 'Thí nghiệm · Treo 1, 2, 3 quả nặng 50 g đo Δl = l − l₀', quizKey: 'vl6_b42', poeKey: 'vl6_b42_tn1' }
      ],
      sgkRef: 'Thực hành Bài 42 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện giá treo lò xo xoắn kèm thước mm và các quả nặng 50 g.',
      wipExperiments: [
        'TN 1: Đo chiều dài tự nhiên l₀; lần lượt treo 1, 2, 3 quả nặng (50 g), đo l tương ứng và tính Δl = l − l₀.'
      ],
      wipKnowledge: [
        'Trong giới hạn đàn hồi, độ dãn của lò xo Δl = l − l₀ tỉ lệ thuận với khối lượng vật treo.'
      ]
    },
    {
      id: 'vl6_b43', grade: 6, subject: 'phys', code: 'Lí 6 · Bài 43', title: 'Thực hành đo lực / trọng lượng bằng lực kế', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Đo bằng lực kế', fullLabel: 'Thực hành · Hiệu chỉnh 0 N và đo trọng lượng vật mẫu (P = 10·m)', quizKey: 'vl6_b43', poeKey: 'vl6_b43_tn1' }
      ],
      sgkRef: 'Thực hành Bài 43 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện lực kế lò xo có thể hiệu chỉnh vạch 0 để đo trọng lượng vật mẫu.',
      wipExperiments: [
        'TN 1: Hiệu chỉnh kim lực kế về vạch 0, ước lượng trọng lượng, treo vật thẳng đứng và đọc số chỉ vuông góc với bảng chia.'
      ],
      wipKnowledge: [
        'Trọng lượng P = 10 · m (đơn vị Newton, kí hiệu N).'
      ]
    },
    {
      id: 'vl6_b45', grade: 6, subject: 'phys', code: 'Lí 6 · Bài 45', title: 'Khảo sát lực cản của nước', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Lực cản của nước', fullLabel: 'Thí nghiệm · So sánh lực kéo trong không khí và trong nước', quizKey: 'vl6_b45', poeKey: 'vl6_b45_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 45 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện máng nước và 2 tấm cản có diện tích mặt cắt khác nhau kéo bằng lực kế.',
      wipExperiments: [
        'TN 1: Kéo vật chuyển động đều trong không khí và trong nước bằng lực kế; đổi tấm cản lớn hơn và so sánh số chỉ lực kế.'
      ],
      wipKnowledge: [
        'Lực cản của nước phụ thuộc diện tích mặt cản và hình dạng vật (ứng dụng thiết kế khí động học/thủy động học).'
      ]
    },

    // ================= KHỐI 7 (3 SẴN SÀNG + 3 ĐANG HOÀN THIỆN) =================
    {
      id: 'k7_ion', grade: 7, subject: 'chem', code: 'KHTN 7 · Bài 6 (Mở rộng)', title: 'Liên kết Ion & Cộng hóa trị', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Thử tính dẫn điện', fullLabel: 'Thí nghiệm mở rộng · So sánh độ dẫn điện của nước đường và nước muối NaCl', quizKey: 'k7_ion', poeKey: 'k7_ion' }
      ]
    },
    {
      id: 'k7_namcham', grade: 7, subject: 'chem', code: 'KHTN 7 · Bài 18', title: 'Nam châm & Từ tính kim loại', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Tách Sắt khỏi Lưu huỳnh', fullLabel: 'Thí nghiệm · Dùng nam châm tách riêng bột Sắt (Fe) khỏi Lưu huỳnh (S)', quizKey: 'k7_namcham', poeKey: 'k7_namcham' }
      ]
    },
    {
      id: 'k7_b20', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 20', title: 'Chế tạo nam châm điện đơn giản', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Nam châm điện', fullLabel: 'Thực hành · Đóng ngắt khóa K hút kẹp giấy & tăng số vòng dây', quizKey: 'k7_b20', poeKey: 'k7_b20_tn1' }
      ],
      sgkRef: 'Thực hành Bài 20 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng mạch nam châm điện với lõi đinh sắt, dây đồng quấn quanh và nguồn pin điều chỉnh được dòng điện.',
      wipExperiments: [
        'TN 1: Đóng khóa điện cho dòng điện chạy qua ống dây có lõi sắt non → hút được kẹp giấy; ngắt điện kẹp giấy rơi xuống. Thử tăng số vòng dây hoặc số pin để quan sát lực hút mạnh lên.'
      ],
      wipKnowledge: [
        'Nam châm điện có từ tính khi có dòng điện chạy qua, mất từ tính khi ngắt điện; lực từ tăng khi tăng cường độ dòng điện hoặc tăng số vòng dây.'
      ]
    },
    {
      id: 'k7_b23', grade: 7, subject: 'chem', code: 'KHTN 7 · Bài 24', title: 'Thực hành: Chứng minh quang hợp ở cây xanh', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Tinh bột (Iodine)', fullLabel: 'Thí nghiệm 1 · Che lá, tẩy diệp lục và thử tinh bột bằng Iodine', quizKey: 'k7_b23', poeKey: 'k7_b23_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Quang hợp thải O₂', fullLabel: 'Thí nghiệm 2 · Thu khí O₂ từ rong đuôi chó và thử que đóm tàn đỏ', quizKey: 'k7_b23', poeKey: 'k7_b23_tn2' }
      ],
      sgkRef: 'Thực hành Bài 24 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm chứng minh tinh bột được tạo thành trong quang hợp nhờ ánh sáng và thuốc thử Iodine.',
      wipExperiments: [
        'TN 1: Che kín một phần lá cây khoai lang bằng băng giấy đen, chiếu sáng, đun cách thủy lá trong cồn 90° tẩy diệp lục rồi nhỏ dung dịch Iodine → phần không bị che hóa xanh tím.',
        'TN 2: Thu khí Oxygen do cành rong đuôi chó thoát ra khi chiếu sáng và thử bằng que đóm còn tàn đỏ (bùng cháy).'
      ],
      wipKnowledge: [
        'Quang hợp tạo tinh bột (làm dung dịch iodine hóa xanh tím) và giải phóng khí O₂.'
      ]
    },
    {
      id: 'k7_hohap', grade: 7, subject: 'chem', code: 'KHTN 7 · Bài 27', title: 'Hô hấp tế bào thải khí CO₂', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Khí CO₂ từ hạt nảy mầm', fullLabel: 'Thí nghiệm · Dẫn khí từ bình hạt nảy mầm qua nước vôi trong Ca(OH)₂', quizKey: 'k7_hohap', poeKey: 'k7_hohap' }
      ]
    },
    {
      id: 'k7_b28', grade: 7, subject: 'chem', code: 'KHTN 7 · Bài 32', title: 'Thực hành: Thân vận chuyển nước và lá thoát hơi nước', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Vận chuyển nước', fullLabel: 'Thí nghiệm 1 · Cắm hoa trắng vào cốc nước màu đỏ & xanh', quizKey: 'k7_b28', poeKey: 'k7_b28_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Thoát hơi nước', fullLabel: 'Thí nghiệm 2 · Trùm túi nylon lên chậu ngắt lá và chậu còn lá', quizKey: 'k7_b28', poeKey: 'k7_b28_tn2' }
      ],
      sgkRef: 'Thực hành Bài 32 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng cắm cành hoa trắng vào cốc nước pha màu và trùm túi nylon kiểm chứng thoát hơi nước ở lá.',
      wipExperiments: [
        'TN 1: Cắm hoa trắng/cần tây vào cốc nước pha màu đỏ và xanh → cánh hoa đổi màu và lát cắt ngang thân soi kính lúp hiện rõ bó mạch gỗ nhuộm màu.',
        'TN 2: Trùm túi nylon trong suốt lên chậu A (ngắt hết lá) và chậu B (nguyên lá) → chậu B đọng hơi nước bên trong túi.'
      ],
      wipKnowledge: [
        'Nước và muối khoáng vận chuyển theo chiều từ dưới lên qua mạch gỗ; lá thực hiện quá trình thoát hơi nước.'
      ]
    },

    // ================= KHỐI 8 — HÓA HỌC (3 SẴN SÀNG + 6 ĐANG HOÀN THIỆN) =================
    {
      id: 'k8_b1_ph', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 1', title: 'Làm quen thiết bị đo pH và dụng cụ phòng TN', expCount: '1 hoạt động', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'HĐ: Máy đo pH điện tử', fullLabel: 'Thực hành · Đo pH nước chanh, nước mưa, nước máy và nước vôi trong', quizKey: 'k8_b1_ph', poeKey: 'k8_b1_ph_tn1' }
      ],
      sgkRef: 'Thực hành Bài 1 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện máy đo pH điện tử và làm quen giới hạn đo, độ chia nhỏ nhất của ampe kế, vôn kế.',
      wipExperiments: [
        'HĐ 1: Nhúng đầu đo pH vào nước máy, nước mưa, nước chanh, nước vôi trong và đọc giá trị pH hiển thị; quan sát GHĐ và ĐCNN của ampe kế, vôn kế.'
      ]
    },
    {
      id: 'k8_puhh', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 2', title: 'Phản ứng hóa học (Fe + S)', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Đun bột Fe + S → FeS', fullLabel: 'Thí nghiệm · Đun nóng hỗn hợp Sắt và Lưu huỳnh tạo chất mới FeS', quizKey: 'k8_puhh', poeKey: 'k8_puhh' }
      ]
    },
    {
      id: 'k8_b4', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 5', title: 'Định luật bảo toàn khối lượng', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: BaCl₂ + Na₂SO₄', fullLabel: 'Thí nghiệm · Kiểm chứng m₁ = m₂ khi tạo kết tủa trắng BaSO₄', quizKey: 'k8_b4', poeKey: 'k8_b4_tn1' }
      ],
      sgkRef: 'Hoạt động thực hành Bài 5 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng cân điện tử kiểm chứng tổng khối lượng các chất trước và sau phản ứng giữa BaCl₂ và Na₂SO₄.',
      wipExperiments: [
        'TN 1: Đặt 2 cốc chứa dung dịch BaCl₂ và Na₂SO₄ lên cân điện tử ghi m₁; rót trộn 2 dung dịch tạo kết tủa trắng BaSO₄ rồi cân lại ghi m₂ = m₁.'
      ],
      wipKnowledge: [
        'BaCl₂ + Na₂SO₄ → BaSO₄↓ (trắng) + 2NaCl',
        'Tổng khối lượng các chất sản phẩm bằng tổng khối lượng các chất tham gia phản ứng.'
      ]
    },
    {
      id: 'k8_xuctac', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 7', title: 'Tốc độ phản ứng & Chất xúc tác', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Xúc tác MnO₂ + H₂O₂', fullLabel: 'Thí nghiệm · MnO₂ tăng tốc phân hủy H₂O₂ giải phóng khí O₂', quizKey: 'k8_xuctac', poeKey: 'k8_xuctac' }
      ]
    },
    {
      id: 'k8_b8_kl', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 8', title: 'Tính chất của Acid loãng với Kim loại', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Zn + HCl 1 M', fullLabel: 'Thí nghiệm 1 · Mảnh kẽm (Zn) tác dụng với dung dịch HCl 1 M', quizKey: 'k8_b8_kl', poeKey: 'k8_b8_kl_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Fe + HCl 1 M', fullLabel: 'Thí nghiệm 2 · Đinh sắt (Fe) tác dụng với dung dịch HCl 1 M', quizKey: 'k8_b8_kl', poeKey: 'k8_b8_kl_tn2' }
      ],
      sgkRef: 'Hoạt động Bài 8 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm cho kim loại Kẽm (Zn) và Sắt (Fe) tác dụng với dung dịch HCl loãng giải phóng khí Hydrogen (H₂).',
      wipExperiments: [
        'TN 1: Thả mảnh kẽm (Zn) vào ống nghiệm đựng 2 mL dung dịch HCl 1 M → Zn tan dần, bọt khí H₂ thoát ra mạnh.',
        'TN 2: Thả đinh sắt sạch (Fe) vào ống nghiệm đựng 2 mL dung dịch HCl → sủi bọt khí không màu H₂.'
      ],
      wipKnowledge: [
        'Zn + 2HCl → ZnCl₂ + H₂↑',
        'Fe + 2HCl → FeCl₂ + H₂↑'
      ]
    },
    {
      id: 'k8_acidbase', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 8–9', title: 'Acid – Base & Chất chỉ thị', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Quỳ tím & Phenolphthalein', fullLabel: 'Thí nghiệm · Phân biệt dung dịch HCl và NaOH bằng chỉ thị màu', quizKey: 'k8_acidbase', poeKey: 'k8_acidbase' }
      ]
    },
    {
      id: 'k8_b10', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 9', title: 'Base & Đo thang pH', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Đo thang pH 1–14', fullLabel: 'Thực hành · Dùng giấy chỉ thị vạn năng đo 6 mẫu dung dịch đời sống', quizKey: 'k8_b10', poeKey: 'k8_b10_tn1' }
      ],
      sgkRef: 'Thực hành đo pH Bài 9 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện bộ giấy chỉ thị vạn năng và bảng màu pH 1–14 để đo 6 mẫu dung dịch đời sống.',
      wipExperiments: [
        'TN 1: Nhỏ nước chanh, giấm, nước lọc, nước ngọt, nước rửa bát, baking soda lên giấy pH rồi đối chiếu bảng màu chuẩn.'
      ],
      wipKnowledge: [
        'pH < 7: môi trường acid · pH = 7: trung tính · pH > 7: môi trường base (kiềm).'
      ]
    },
    {
      id: 'k8_b11', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 10', title: 'Tính chất hóa học của Oxide (CO₂ & CuO)', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: CO₂ + Ca(OH)₂', fullLabel: 'Thí nghiệm 1 · Sục khí CO₂ vào nước vôi trong tạo kết tủa trắng', quizKey: 'k8_b11', poeKey: 'k8_b11_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: CuO + H₂SO₄', fullLabel: 'Thí nghiệm 2 · Bột CuO đen tan trong H₂SO₄ loãng tạo dung dịch xanh', quizKey: 'k8_b11', poeKey: 'k8_b11_tn2' }
      ],
      sgkRef: 'Hoạt động thực hành Bài 10 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng phản ứng của CO₂ với nước vôi trong và bột CuO đen với dung dịch H₂SO₄ loãng.',
      wipExperiments: [
        'TN 1: Điều chế CO₂ từ đá vôi + HCl 0,1 M dẫn qua nước vôi trong Ca(OH)₂ → vẩn đục trắng CaCO₃.',
        'TN 2: Cho bột CuO đen tác dụng với 2 mL dung dịch H₂SO₄ loãng, lắc nhẹ → tạo dung dịch CuSO₄ màu xanh lam.'
      ],
      wipKnowledge: [
        'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O',
        'CuO + H₂SO₄ → CuSO₄ (xanh lam) + H₂O'
      ]
    },
    {
      id: 'k8_b12', grade: 8, subject: 'chem', code: 'KHTN 8 · Bài 11', title: 'Tính chất hóa học của Muối (4 ống nghiệm)', expCount: '4 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'Ống 1: Fe + CuSO₄', fullLabel: 'Ống 1 · Ngâm đinh sắt sạch vào dung dịch CuSO₄', quizKey: 'k8_b12', poeKey: 'k8_b12_tn1' },
        { id: 'tn2', shortLabel: 'Ống 2: BaCl₂ + H₂SO₄', fullLabel: 'Ống 2 · Trộn BaCl₂ với H₂SO₄ loãng tạo kết tủa trắng', quizKey: 'k8_b12', poeKey: 'k8_b12_tn2' },
        { id: 'tn3', shortLabel: 'Ống 3: BaCl₂ + Na₂SO₄', fullLabel: 'Ống 3 · Trộn BaCl₂ với Na₂SO₄ tạo kết tủa trắng', quizKey: 'k8_b12', poeKey: 'k8_b12_tn3' },
        { id: 'tn4', shortLabel: 'Ống 4: CuSO₄ + NaOH', fullLabel: 'Ống 4 · Trộn CuSO₄ với NaOH tạo kết tủa xanh lam', quizKey: 'k8_b12', poeKey: 'k8_b12_tn4' }
      ],
      sgkRef: 'Hoạt động thực hành Bài 11 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện cụm 4 ống nghiệm về tính chất hóa học của muối và điều kiện phản ứng trao đổi.',
      wipExperiments: [
        'Ống 1 (Muối + Kim loại): Ngâm đinh sắt sạch vào dung dịch CuSO₄ → lớp đồng đỏ bám ngoài đinh sắt.',
        'Ống 2 (Muối + Acid): BaCl₂ + H₂SO₄ loãng → kết tủa trắng BaSO₄↓.',
        'Ống 3 (Muối + Muối): BaCl₂ + Na₂SO₄ → kết tủa trắng BaSO₄↓.',
        'Ống 4 (Muối + Base): CuSO₄ + NaOH loãng → kết tủa xanh lam Cu(OH)₂↓.'
      ],
      wipKnowledge: [
        'Fe + CuSO₄ → FeSO₄ + Cu',
        'BaCl₂ + H₂SO₄ → BaSO₄↓ (trắng) + 2HCl',
        'CuSO₄ + 2NaOH → Cu(OH)₂↓ (xanh lam) + Na₂SO₄'
      ]
    },

    // ================= KHỐI 9 — HÓA HỌC (ĐỦ 9 BÀI · 14 THÍ NGHIỆM) =================
    {
      id: 'bai18', grade: 9, subject: 'chem', code: 'Bài 18', title: 'Tính chất chung của kim loại', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Na + Khí Cl₂', fullLabel: 'Thí nghiệm 1 · Natri tác dụng với khí chlorine (tr.89)', quizKey: 'bai18', poeKey: 'bai18_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Sắt + Khí Cl₂', fullLabel: 'Thí nghiệm 2 · Dây sắt nóng đỏ tác dụng với khí chlorine (tr.89)', quizKey: 'bai18', poeKey: 'bai18_tn2' }
      ]
    },
    {
      id: 'bai19', grade: 9, subject: 'chem', code: 'Bài 19', title: 'Dãy hoạt động hóa học', expCount: '3 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Na, Fe, Cu + H₂O', fullLabel: 'Thí nghiệm 1 · Khảo sát phản ứng của Na, Fe, Cu với nước (tr.92)', quizKey: 'bai19', poeKey: 'bai19_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Fe, Cu + HCl', fullLabel: 'Thí nghiệm 2 · Phản ứng của Fe, Cu với dung dịch HCl (tr.92)', quizKey: 'bai19', poeKey: 'bai19_tn2' },
        { id: 'tn3', shortLabel: 'TN 3: Cu + AgNO₃ 2%', fullLabel: 'Thí nghiệm 3 · So sánh hoạt động hóa học của Ag và Cu (tr.93)', quizKey: 'bai19', poeKey: 'bai19_tn3' }
      ]
    },
    {
      id: 'bai23', grade: 9, subject: 'chem', code: 'Bài 23', title: 'Alkane', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Đốt cháy Butane', fullLabel: 'Thí nghiệm · Đốt cháy khí butane từ bật lửa gas (tr.109)', quizKey: 'bai23_tn1', poeKey: 'bai23_tn1' }
      ]
    },
    {
      id: 'bai24', grade: 9, subject: 'chem', code: 'Bài 24', title: 'Alkene', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Điều chế & Đốt C₂H₄', fullLabel: 'Thí nghiệm 1 · Điều chế và đốt cháy khí ethylene (tr.112)', quizKey: 'bai24_tn1', poeKey: 'bai24_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: + Nước Bromine', fullLabel: 'Thí nghiệm 2 · Khí ethylene làm mất màu nước bromine (tr.112)', quizKey: 'bai24_tn2', poeKey: 'bai24_tn2' }
      ]
    },
    {
      id: 'bai26', grade: 9, subject: 'chem', code: 'Bài 26', title: 'Ethylic alcohol', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Đốt cháy cồn', fullLabel: 'Thí nghiệm 1 · Phản ứng cháy của ethylic alcohol (tr.119)', quizKey: 'bai26_tn1', poeKey: 'bai26_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: + Natri (Na)', fullLabel: 'Thí nghiệm 2 · Phản ứng giữa natri và ethylic alcohol (tr.120)', quizKey: 'bai26_tn2', poeKey: 'bai26_tn2' }
      ]
    },
    {
      id: 'bai27', grade: 9, subject: 'chem', code: 'Bài 27', title: 'Acetic acid', expCount: '5 phép thử + Ester', status: 'ready',
      experiments: [
        { id: 't1', shortLabel: '1. Quỳ tím', fullLabel: 'Phép thử 1 · Nhỏ acetic acid lên giấy quỳ tím (tr.124)', quizKey: 'bai27', poeKey: 'bai27_t1' },
        { id: 't2', shortLabel: '2. + Mg (2 mL)', fullLabel: 'Phép thử 2 · Cho 2 mL acetic acid 10% + mảnh Mg (tr.124)', quizKey: 'bai27', poeKey: 'bai27_t2' },
        { id: 't3', shortLabel: '3. + CuO (2 mL)', fullLabel: 'Phép thử 3 · 1/3 thìa bột CuO + 2 mL acid đun nhẹ (tr.124)', quizKey: 'bai27', poeKey: 'bai27_t3' },
        { id: 't4', shortLabel: '4. + NaOH (1 mL)', fullLabel: 'Phép thử 4 · 1 mL NaOH 10% + phenolphthalein + acid (tr.124)', quizKey: 'bai27', poeKey: 'bai27_t4' },
        { id: 't5', shortLabel: '5. + Đá vôi CaCO₃', fullLabel: 'Phép thử 5 · Đá vôi đập nhỏ + acetic acid (tr.124)', quizKey: 'bai27', poeKey: 'bai27_t5' },
        { id: 't6', shortLabel: '6. Tạo mùi Ester', fullLabel: 'Mở rộng tr.125–126 · Phản ứng tạo ester mùi thơm', quizKey: 'bai27', poeKey: 'bai27_t6' }
      ]
    },
    {
      id: 'bai29', grade: 9, subject: 'chem', code: 'Bài 29', title: 'Glucose & Saccharose', expCount: '1 TN + Đối chứng', status: 'ready',
      experiments: [
        { id: 't1', shortLabel: 'TN 1: Tráng bạc Glucose', fullLabel: 'Thí nghiệm · Glucose với AgNO₃ trong NH₃ ở 70–80 °C (tr.132)', quizKey: 'bai29', poeKey: 'bai29_t1' },
        { id: 't2', shortLabel: 'TN 2: So sánh Saccharose', fullLabel: 'Mở rộng · So sánh Glucose và Saccharose trong nước nóng', quizKey: 'bai29', poeKey: 'bai29_t2' }
      ]
    },
    {
      id: 'bai30', grade: 9, subject: 'chem', code: 'Bài 30', title: 'Tinh bột và cellulose', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Hồ tinh bột + I₂', fullLabel: 'Thí nghiệm 1 · Phản ứng màu của hồ tinh bột với iodine (tr.136)', quizKey: 'bai30', poeKey: 'bai30_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Thủy phân tinh bột', fullLabel: 'Thí nghiệm 2 · Thủy phân tinh bột trong môi trường acid (tr.136)', quizKey: 'bai30', poeKey: 'bai30_tn2' }
      ]
    },
    {
      id: 'bai31', grade: 9, subject: 'chem', code: 'Bài 31', title: 'Protein', expCount: '1 thí nghiệm (3 ống)', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: 3 ống lòng trắng trứng', fullLabel: 'Thí nghiệm · Tính chất của protein (lòng trắng trứng, tr.139)', quizKey: 'bai31', poeKey: 'bai31_tn1' }
      ]
    },

    // ================= VẬT LÍ LỚP 7 (2 SẴN SÀNG + 7 ĐANG HOÀN THIỆN) =================
    {
      id: 'vl7_b9', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 9', title: 'Đo tốc độ bằng đồng hồ bấm giây & cổng quang điện', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Đo tốc độ v = s/t', fullLabel: 'Thực hành · Thả bi qua 2 cổng quang điện 3 lần lấy trung bình', quizKey: 'vl7_b9', poeKey: 'vl7_b9_tn1' }
      ],
      sgkRef: 'Thực hành Bài 9 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng máng nghiêng, thước thẳng, đồng hồ bấm giây và 2 cổng quang điện hiện số.',
      wipExperiments: [
        'TN 1: Đo quãng đường s, thả vật chuyển động, đo thời gian t (lặp lại 3 lần lấy trung bình) rồi tính v = s / t.'
      ],
      wipKnowledge: ['v = s / t (1 m/s = 3,6 km/h).']
    },
    {
      id: 'vl7_b12', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 12', title: 'Sóng âm và môi trường truyền âm', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Sóng âm & truyền âm', fullLabel: 'Thí nghiệm · Âm thoa & hộp đồng hồ trong chậu nước', quizKey: 'vl7_b12', poeKey: 'vl7_b12_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 12 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm âm thoa, dây đàn và hộp kín đựng đồng hồ báo thức trong chậu nước.',
      wipExperiments: [
        'TN 1: Gảy dây đàn/gõ âm thoa quan sát sự rung động; nhúng hộp kín có đồng hồ đang reo vào chậu nước kiểm chứng truyền âm qua rắn, lỏng, khí.'
      ],
      wipKnowledge: ['v(rắn) > v(lỏng) > v(khí); sóng âm không truyền được trong chân không.']
    },
    {
      id: 'vl7_b13', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 13', title: 'Khảo sát độ to và độ cao của âm', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Biên độ & tần số', fullLabel: 'Thí nghiệm · Bật thước thép khảo sát độ to (dB) và độ cao (Hz)', quizKey: 'vl7_b13', poeKey: 'vl7_b13_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 13 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện thước thép đàn hồi gắn trên mép bàn để khảo sát biên độ và tần số dao động.',
      wipExperiments: [
        'TN 1: Bật nhẹ/mạnh thước thép so sánh biên độ – độ to; thay đổi chiều dài phần nhô ra so sánh tần số – độ cao (trầm/bổng).'
      ],
      wipKnowledge: ['Biên độ càng lớn → âm càng to (dB); tần số f (Hz) càng lớn → âm càng bổng.']
    },
    {
      id: 'vl7_b14', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 14', title: 'Phản xạ âm và vật liệu cách âm', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Vật liệu cách âm', fullLabel: 'Thí nghiệm · So sánh gỗ nhẵn, gỗ sần sùi và xốp mềm', quizKey: 'vl7_b14', poeKey: 'vl7_b14_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 14 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện hộp vật liệu cách âm với tấm gỗ nhẵn, gỗ sần sùi và tấm xốp mềm.',
      wipExperiments: [
        'TN 1: Đặt từng tấm chắn trước nguồn âm để so sánh vật phản xạ âm tốt (cứng, nhẵn) và vật hấp thụ âm tốt (mềm, xốp, gồ ghề).'
      ],
      wipKnowledge: ['Tiếng vang nghe được khi âm phản xạ tới tai chậm hơn âm trực tiếp ít nhất 1/15 s.']
    },
    {
      id: 'vl7_b15', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 15', title: 'Năng lượng ánh sáng, tia sáng và vùng tối', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Pin mặt trời & vùng tối', fullLabel: 'Thí nghiệm · Chiếu đèn vào pin mặt trời và đặt vật cản sáng', quizKey: 'vl7_b15', poeKey: 'vl7_b15_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 15 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện pin mặt trời nối điện kế, đèn pin, tấm bìa khoét lỗ và vật cản tạo vùng tối.',
      wipExperiments: [
        'TN 1: Chiếu đèn vào pin mặt trời quan sát kim điện kế lệch; đặt vật cản trước đèn quan sát vùng tối và vùng nửa tối.'
      ],
      wipKnowledge: ['Ánh sáng truyền thẳng trong môi trường trong suốt, đồng tính.']
    },
    {
      id: 'vl7_b16', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 16', title: 'Kiểm chứng định luật phản xạ ánh sáng', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Góc tới & phản xạ', fullLabel: 'Thực hành · Đo góc tới i = 20°, 40°, 60° kiểm chứng i′ = i', quizKey: 'vl7_b16', poeKey: 'vl7_b16_tn1' }
      ],
      sgkRef: 'Thực hành Bài 16 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện đèn chiếu tia hẹp, gương phẳng và bảng chia độ gấp được làm 2 nửa.',
      wipExperiments: [
        'TN 1: Chiếu tia tới ở các góc i = 20°, 40°, 60°, đo góc phản xạ i′ tương ứng và xoay bảng chia độ kiểm tra mặt phẳng tới.'
      ],
      wipKnowledge: ['Định luật phản xạ ánh sáng: tia phản xạ nằm trong mặt phẳng tới và i′ = i.']
    },
    {
      id: 'vl7_b17', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 17', title: 'Khảo sát ảnh của vật qua gương phẳng', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Ảnh qua gương phẳng', fullLabel: 'Thực hành · Đặt nến B trùng ảnh nến A và kiểm tra ảnh ảo bằng màn chắn', quizKey: 'vl7_b17', poeKey: 'vl7_b17_tn1' }
      ],
      sgkRef: 'Thực hành Bài 17 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện tấm kính phẳng đóng vai trò gương, 2 cây nến giống nhau, thước thẳng và màn chắn.',
      wipExperiments: [
        'TN 1: Đặt nến B phía sau kính trùng ảnh nến A; đo d và d′; đặt màn chắn kiểm tra ảnh ảo không hứng được trên màn.'
      ],
      wipKnowledge: ['Ảnh qua gương phẳng là ảnh ảo, cao bằng vật và đối xứng với vật qua gương (d′ = d).']
    },
    {
      id: 'vl7_b18', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 18', title: 'Nam châm', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Kim nam châm tự do', fullLabel: 'Thí nghiệm 2 · Tính chất từ của nam châm (định hướng Bắc – Nam)', quizKey: 'vl7_b18', poeKey: 'vl7_b18' }
      ]
    },
    {
      id: 'vl7_b19', grade: 7, subject: 'phys', code: 'Lí 7 · Bài 19', title: 'Từ trường', expCount: '3 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'I. Từ trường (Oersted)', fullLabel: 'I. Từ trường · Dây dẫn mang dòng điện làm lệch kim nam châm', quizKey: 'vl7_b19', poeKey: 'vl7_b19_tn1' },
        { id: 'tn2', shortLabel: 'II. Từ phổ (Mạt sắt)', fullLabel: 'II. Từ phổ · Rắc mạt sắt & gõ nhẹ tạo hình ảnh từ phổ', quizKey: 'vl7_b19', poeKey: 'vl7_b19_tn2' },
        { id: 'tn3', shortLabel: 'III. Đường sức từ', fullLabel: 'III. Đường sức từ · Vẽ đường sức từ và xác định chiều bằng kim nam châm', quizKey: 'vl7_b19', poeKey: 'vl7_b19_tn3' }
      ]
    },

    // ================= VẬT LÍ LỚP 8 (3 SẴN SÀNG + 8 ĐANG HOÀN THIỆN) =================
    {
      id: 'vl8_b13_14', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 13–14', title: 'Thực hành xác định khối lượng riêng', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Đo D = m / V', fullLabel: 'Thực hành · Cân khối lượng và đo thể tích bằng bình tràn', quizKey: 'vl8_b13_14', poeKey: 'vl8_b13_14_tn1' }
      ],
      sgkRef: 'Thực hành Bài 13–14 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện cân điện tử, thước mm, ống đong, bình tràn để đo D = m/V.',
      wipExperiments: [
        'TN 1: Đo khối lượng m bằng cân điện tử, đo thể tích V bằng ống đong/bình tràn và tính khối lượng riêng D = m / V (3 lần lấy trung bình).'
      ],
      wipKnowledge: ['D = m / V (kg/m³ hoặc g/cm³); trọng lượng riêng d = 10D.']
    },
    {
      id: 'vl8_b15', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 15', title: 'Khảo sát áp suất trên một bề mặt', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Áp suất p = F / S', fullLabel: 'Thí nghiệm · Thử 3 cách đặt khối sắt trên khay bột mịn', quizKey: 'vl8_b15', poeKey: 'vl8_b15_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 15 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện 2 khối sắt hình hộp chữ nhật và khay bột/cát mịn.',
      wipExperiments: [
        'TN 1: Đặt 1 khối nằm ngang, chồng 2 khối (tăng F), dựng đứng 1 khối (giảm S) và đo độ lún trên khay bột mịn.'
      ],
      wipKnowledge: ['Áp suất p = F / S (đơn vị Pa hoặc N/m²).']
    },
    {
      id: 'vl8_b16', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 16', title: 'Khảo sát áp suất chất lỏng', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Áp suất chất lỏng', fullLabel: 'Thí nghiệm · Đổ nước quan sát độ phồng 3 màng cao su theo độ sâu', quizKey: 'vl8_b16', poeKey: 'vl8_b16_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 16 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện bình trụ có lỗ đáy C và lỗ thành A, B bịt màng cao su mỏng.',
      wipExperiments: [
        'TN 1: Đổ nước vào bình và quan sát độ phồng ra ngoài của các màng cao su theo độ sâu.'
      ],
      wipKnowledge: ['Áp suất chất lỏng tác dụng theo mọi phương và tăng theo độ sâu.']
    },
    {
      id: 'vl8_b17', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 17', title: 'Kiểm chứng Lực đẩy Archimedes', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Lực đẩy Archimedes', fullLabel: 'Thực hành · Đo P₁, P₂ và trọng lượng nước tràn Pₙ kiểm chứng Fₐ', quizKey: 'vl8_b17', poeKey: 'vl8_b17_tn1' }
      ],
      sgkRef: 'Thực hành Bài 17 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện lực kế 2 N, bình tràn đựng nước và cốc hứng.',
      wipExperiments: [
        'TN 1: Đo P₁ ngoài không khí, nhúng chìm đọc P₂, đo trọng lượng nước tràn Pₙ và kiểm chứng Fₐ = P₁ − P₂ = Pₙ.'
      ],
      wipKnowledge: ['Fₐ = d · V; vật nổi khi d(vật) < d(lỏng).']
    },
    {
      id: 'vl8_b18_19', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 18–19', title: 'Tác dụng làm quay của lực (Moment lực) & Đòn bẩy', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Cân bằng đòn bẩy', fullLabel: 'Thí nghiệm · Dịch quả nặng kiểm chứng quy tắc F₁·d₁ = F₂·d₂', quizKey: 'vl8_b18_19', poeKey: 'vl8_b18_19_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 18–19 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện thanh nhựa có lỗ cách đều, trục quay cố định, lực kế và các quả nặng.',
      wipExperiments: [
        'TN 1: Treo quả nặng thay đổi khoảng cách tới trục quay d và lực F để khảo sát sự cân bằng và lợi ích đòn bẩy.'
      ],
      wipKnowledge: ['Tác dụng làm quay phụ thuộc độ lớn lực F và khoảng cách d từ trục quay đến giá của lực.']
    },
    {
      id: 'vl8_b20', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 20', title: 'Hiện tượng nhiễm điện do cọ xát', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Nhiễm điện cọ xát', fullLabel: 'Thí nghiệm · Cọ xát đũa nhựa vào len rồi hút giấy vụn', quizKey: 'vl8_b20', poeKey: 'vl8_b20_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 20 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện đũa nhựa, đũa thủy tinh, mảnh len/lụa và giấy vụn.',
      wipExperiments: [
        'TN 1: Cọ xát đũa nhựa/thủy tinh vào len/lụa rồi đưa lại gần giấy vụn và đũa đã cọ xát khác để quan sát hút/đẩy.'
      ],
      wipKnowledge: ['Có 2 loại điện tích (+, −); cùng dấu đẩy, trái dấu hút.']
    },
    {
      id: 'vl8_b22', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 22', title: 'Mạch điện đơn giản', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Mắc mạch kín & bật đèn', fullLabel: 'Thí nghiệm · Mắc mạch điện gồm pin, bóng đèn, công tắc, dây nối', quizKey: 'vl8_b22', poeKey: 'vl8_b22' }
      ]
    },
    {
      id: 'vl8_b23', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 23', title: 'Tác dụng của dòng điện', expCount: '3 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'I. Tác dụng nhiệt', fullLabel: 'I. Tác dụng nhiệt · Dây Nicrom AB nóng đỏ làm cháy mảnh giấy', quizKey: 'vl8_b23', poeKey: 'vl8_b23_tn1' },
        { id: 'tn2', shortLabel: 'II. Tác dụng phát sáng', fullLabel: 'II. Tác dụng phát sáng · Đèn LED mắc thuận cực và ngược cực', quizKey: 'vl8_b23', poeKey: 'vl8_b23_tn2' },
        { id: 'tn3', shortLabel: 'III. Tác dụng hóa học', fullLabel: 'III. Tác dụng hóa học · Dòng điện qua dung dịch CuSO₄ bám đồng cực âm', quizKey: 'vl8_b23', poeKey: 'vl8_b23_tn3' }
      ]
    },
    {
      id: 'vl8_b24', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 24', title: 'Cường độ dòng điện & Hiệu điện thế', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'I. Cường độ dòng điện', fullLabel: 'I. Cường độ dòng điện · Chỉnh biến trở quan sát độ sáng đèn & ampe kế', quizKey: 'vl8_b24', poeKey: 'vl8_b24_tn1' },
        { id: 'tn2', shortLabel: 'II. Hiệu điện thế', fullLabel: 'II. Hiệu điện thế · Thay nguồn 1,5 V / 3,0 V / 4,5 V đo vôn kế & ampe kế', quizKey: 'vl8_b24', poeKey: 'vl8_b24_tn2' }
      ]
    },
    {
      id: 'vl8_b27', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 27', title: 'Thực hành đo năng lượng nhiệt bằng joulemeter', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Đo nhiệt lượng (J)', fullLabel: 'Thực hành · Đun nước bằng nguồn 12 V và đọc số chỉ joulemeter', quizKey: 'vl8_b27', poeKey: 'vl8_b27_tn1' }
      ],
      sgkRef: 'Thực hành Bài 27 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện bình nhiệt lượng kế, joulemeter, nhiệt kế và nguồn 12 V.',
      wipExperiments: [
        'TN 1: Cấp điện đun nước, khuấy đều và ghi số chỉ joulemeter khi nhiệt độ tăng thêm 3 °C, 6 °C, 9 °C với các khối lượng nước khác nhau.'
      ],
      wipKnowledge: ['Năng lượng nhiệt truyền cho vật tỉ lệ với khối lượng và độ tăng nhiệt độ.']
    },
    {
      id: 'vl8_b28_29', grade: 8, subject: 'phys', code: 'Lí 8 · Bài 28–29', title: 'Sự truyền nhiệt & Sự nở vì nhiệt', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Dẫn nhiệt', fullLabel: 'Thí nghiệm 1 · Đun thanh đồng gắn 4 đinh sắt bằng sáp', quizKey: 'vl8_b28_29', poeKey: 'vl8_b28_29_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Nở vì nhiệt', fullLabel: 'Thí nghiệm 2 · Nhúng bình nước màu vào nước nóng và nước lạnh', quizKey: 'vl8_b28_29', poeKey: 'vl8_b28_29_tn2' }
      ],
      sgkRef: 'Hoạt động Bài 28–29 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện thanh đồng gắn đinh bằng sáp, bộ thanh nhôm/đồng/sắt và bình nước màu có ống thủy tinh.',
      wipExperiments: [
        'TN 1 (Dẫn nhiệt): Đun một đầu thanh đồng, quan sát thứ tự các đinh sắt gắn sáp rơi xuống.',
        'TN 2 (Nở vì nhiệt): Nung nóng các thanh kim loại và nhúng bình nước màu vào nước nóng/lạnh.'
      ],
      wipKnowledge: ['3 hình thức truyền nhiệt: dẫn nhiệt, đối lưu, bức xạ nhiệt. Chất khí nở vì nhiệt nhiều nhất, rắn ít nhất.']
    },

    // ================= VẬT LÍ LỚP 9 (2 SẴN SÀNG + 5 ĐANG HOÀN THIỆN) =================
    {
      id: 'vl9_b5', grade: 9, subject: 'phys', code: 'Lí 9 · Bài 5', title: 'Khúc xạ ánh sáng', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Khúc xạ ánh sáng', fullLabel: 'Thực hành · Đo góc khúc xạ r tại i = 20°, 40°, 60°', quizKey: 'vl9_b5', poeKey: 'vl9_b5_tn1' }
      ],
      sgkRef: 'Thực hành Bài 5 · SGK KHTN 9 KNTT',
      wipNote: 'Đang hoàn thiện bảng chia độ, bản bán trụ thủy tinh và đèn khe sáng 12 V–21 W.',
      wipExperiments: [
        'TN 1–3: Chiếu tia sáng từ không khí vào bản bán trụ thủy tinh ở góc tới i = 0°, 20°, 40°, 60°, đo góc khúc xạ r và tính tỉ số sin i / sin r.'
      ],
      wipKnowledge: ['Định luật khúc xạ ánh sáng: sin i / sin r = n₂ / n₁ = hằng số.']
    },
    {
      id: 'vl9_b6', grade: 9, subject: 'phys', code: 'Lí 9 · Bài 6', title: 'Phản xạ toàn phần', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Phản xạ toàn phần', fullLabel: 'Thực hành · Tăng góc tới i vượt góc tới hạn iₜₕ = 41,8°', quizKey: 'vl9_b6', poeKey: 'vl9_b6_tn1' }
      ],
      sgkRef: 'Thực hành Bài 6 · SGK KHTN 9 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng tia sáng truyền từ thủy tinh ra không khí để xác định góc tới hạn iₜₕ.',
      wipExperiments: [
        'TN 1: Chiếu tia sáng từ bản bán trụ thủy tinh ra không khí, tăng dần góc tới i cho tới khi tia khúc xạ biến mất hoàn toàn.'
      ],
      wipKnowledge: ['Điều kiện phản xạ toàn phần: n₁ > n₂ và i ≥ iₜₕ với sin iₜₕ = n₂ / n₁ (ứng dụng cáp quang).']
    },
    {
      id: 'vl9_b7', grade: 9, subject: 'phys', code: 'Lí 9 · Bài 7', title: 'Tán sắc ánh sáng qua lăng kính', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Tán sắc lăng kính', fullLabel: 'Thí nghiệm · Chiếu sáng trắng qua lăng kính thu dải màu cầu vồng', quizKey: 'vl9_b7', poeKey: 'vl9_b7_tn1' }
      ],
      sgkRef: 'Hoạt động Bài 7 · SGK KHTN 9 KNTT',
      wipNote: 'Đang hoàn thiện lăng kính thủy tinh, nguồn sáng trắng khe hẹp và màn hứng ảnh.',
      wipExperiments: [
        'TN 1: Chiếu chùm sáng trắng hẹp vào mặt bên lăng kính và quan sát dải màu từ đỏ đến tím trên màn.'
      ],
      wipKnowledge: ['Lăng kính tán sắc ánh sáng trắng thành dải màu cầu vồng (đỏ lệch ít nhất, tím lệch nhiều nhất).']
    },
    {
      id: 'vl9_b8_9', grade: 9, subject: 'phys', code: 'Lí 9 · Bài 8–9', title: 'Khảo sát thấu kính & Đo tiêu cự TKHT (Silbermann)', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: TKHT & TKPK', fullLabel: 'Thí nghiệm 1 · Chiếu chùm tia song song qua TKHT và TKPK', quizKey: 'vl9_b8_9', poeKey: 'vl9_b8_9_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Đo f (Silbermann)', fullLabel: 'Thí nghiệm 2 · Đo tiêu cự TKHT tại vị trí h′ = h (d = d′ = 2f)', quizKey: 'vl9_b8_9', poeKey: 'vl9_b8_9_tn2' }
      ],
      sgkRef: 'Thực hành Bài 8–9 · SGK KHTN 9 KNTT',
      wipNote: 'Đang hoàn thiện bộ thấu kính hội tụ/phân kì và giá quang học với vật sáng chữ F.',
      wipExperiments: [
        'TN 1 (Bài 8): Chiếu chùm sáng song song qua TKHT và TKPK quan sát tia ló.',
        'TN 2 (Bài 9 – Silbermann): Dịch chuyển vật và màn để h′ = h (d = d′ = 2f) và tính f = (d + d′) / 4.'
      ],
      wipKnowledge: ['TKHT rìa mỏng hội tụ tia song song tại tiêu điểm F; TKPK rìa dày phân kì tia sáng.']
    },
    {
      id: 'vl9_b11', grade: 9, subject: 'phys', code: 'Lí 9 · Bài 11', title: 'Điện trở & Định luật Ohm', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'I. Điện trở R₁, R₂, R₃', fullLabel: 'I. Điện trở · Lần lượt thay R₁, R₂, R₃ quan sát độ sáng bóng đèn', quizKey: 'vl9_b11', poeKey: 'vl9_b11_tn1' },
        { id: 'tn2', shortLabel: 'II. Định luật Ohm (U–I)', fullLabel: 'II. Định luật Ohm · Đo Bảng 11.2 sự phụ thuộc của I vào U', quizKey: 'vl9_b11', poeKey: 'vl9_b11_tn2' }
      ]
    },
    {
      id: 'vl9_b12', grade: 9, subject: 'phys', code: 'Lí 9 · Bài 12', title: 'Đoạn mạch nối tiếp & song song', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'I. Đoạn mạch nối tiếp', fullLabel: 'I. Đoạn mạch nối tiếp · Đo I₁, I₂ với 3 cặp điện trở R₁, R₂, R₃', quizKey: 'vl9_b12', poeKey: 'vl9_b12_tn1' },
        { id: 'tn2', shortLabel: 'II. Đoạn mạch song song', fullLabel: 'II. Đoạn mạch song song · Đo I, I₁, I₂ trên 3 ampe kế A, A₁, A₂', quizKey: 'vl9_b12', poeKey: 'vl9_b12_tn2' }
      ]
    },
    {
      id: 'vl9_b14', grade: 9, subject: 'phys', code: 'Lí 9 · Bài 14', title: 'Cảm ứng điện từ & Tạo dòng điện xoay chiều', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Cảm ứng điện từ', fullLabel: 'Thí nghiệm 1 · Đưa nam châm ra vào cuộn dây kín làm lệch điện kế', quizKey: 'vl9_b14', poeKey: 'vl9_b14_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: Dòng xoay chiều', fullLabel: 'Thí nghiệm 2 · Quay nam châm làm 2 đèn LED sáng luân phiên', quizKey: 'vl9_b14', poeKey: 'vl9_b14_tn2' }
      ],
      sgkRef: 'Thực hành Bài 14 · SGK KHTN 9 KNTT',
      wipNote: 'Đang hoàn thiện bộ cuộn dây dẫn kín, nam châm, 2 đèn LED ngược chiều và mô hình máy phát điện xoay chiều.',
      wipExperiments: [
        'TN 1–5: Đưa nam châm lại gần/ra xa cuộn dây; đóng/ngắt nam châm điện; quay nam châm trước cuộn dây gắn 2 LED ngược chiều; làm biến dạng tiết diện cuộn dây trong từ trường.'
      ],
      wipKnowledge: ['Dòng điện cảm ứng xuất hiện khi số đường sức từ xuyên qua tiết diện cuộn dây kín biến thiên.']
    }
  ],

  theoryLessons: [
    // Khối 6 — Hóa & Chung
    { id: 'k6_t1',  grade: 6, subject: 'chem', code: 'Bài 1',  title: 'Giới thiệu về Khoa học tự nhiên', summary: 'KHTN nghiên cứu các sự vật, hiện tượng tự nhiên gồm Vật lí, Hóa học, Sinh học, Khoa học Trái Đất và Thiên văn học.' },
    { id: 'k6_t2',  grade: 6, subject: 'chem', code: 'Bài 2',  title: 'An toàn trong phòng thực hành', summary: 'Nhận biết biển cảnh báo hóa chất độc, dễ cháy, ăn mòn, điện cao áp và tuân thủ quy tắc an toàn khi làm thí nghiệm.' },
    { id: 'k6_t9',  grade: 6, subject: 'chem', code: 'Bài 9',  title: 'Sự đa dạng của chất', summary: 'Phân biệt tính chất vật lí và tính chất hóa học của các chất quen thuộc.' },
    { id: 'k6_t14', grade: 6, subject: 'chem', code: 'Bài 14–15', title: 'Nhiên liệu & Lương thực – thực phẩm', summary: 'Nhiên liệu (rắn, lỏng, khí) và sử dụng an toàn; lương thực – thực phẩm (carbohydrate, protein, lipid, vitamin).' },
    // Khối 6 — Vật lí
    { id: 'vl6_t41', grade: 6, subject: 'phys', code: 'Bài 41 & 44', title: 'Biểu diễn lực & Lực ma sát', summary: 'Biểu diễn lực bằng mũi tên (điểm đặt, phương, chiều, độ dài tỉ lệ độ lớn). Phân biệt ma sát nghỉ, ma sát trượt, ma sát lăn.' },
    { id: 'vl6_t46', grade: 6, subject: 'phys', code: 'Bài 46–51', title: 'Chương 9 – Năng lượng & Năng lượng tái tạo', summary: 'Các dạng năng lượng, định luật bảo toàn năng lượng, năng lượng hao phí, năng lượng tái tạo (Mặt Trời, gió, thủy triều, sinh khối).' },

    // Khối 7 — Hóa & Chung
    { id: 'k7_t1', grade: 7, subject: 'chem', code: 'Bài 1', title: 'Phương pháp và kĩ năng học tập môn KHTN', summary: 'Quy trình tìm hiểu tự nhiên: quan sát → đặt câu hỏi → giả thuyết → kiểm chứng → kết luận.' },
    { id: 'k7_t2', grade: 7, subject: 'chem', code: 'Bài 2', title: 'Nguyên tử', summary: 'Hạt nhân gồm proton (+) và neutron (không mang điện); lớp vỏ gồm electron (−). Khối lượng nguyên tử tính bằng amu.' },
    { id: 'k7_t3', grade: 7, subject: 'chem', code: 'Bài 3', title: 'Nguyên tố hóa học', summary: 'Tập hợp các nguyên tử có cùng số proton trong hạt nhân; mỗi nguyên tố có tên gọi và kí hiệu hóa học riêng.' },
    { id: 'k7_t4', grade: 7, subject: 'chem', code: 'Bài 4', title: 'Sơ lược về bảng tuần hoàn các nguyên tố hóa học', summary: 'Cấu tạo ô nguyên tố, chu kì, nhóm; phân biệt vị trí kim loại, phi kim và khí hiếm.' },
    { id: 'k7_t5', grade: 7, subject: 'chem', code: 'Bài 5', title: 'Phân tử – Đơn chất – Hợp chất', summary: 'Phân biệt đơn chất (1 nguyên tố) và hợp chất (≥ 2 nguyên tố); tính khối lượng phân tử.' },
    { id: 'k7_t7', grade: 7, subject: 'chem', code: 'Bài 7', title: 'Hóa trị và công thức hóa học', summary: 'Quy tắc hóa trị (a × x = b × y), lập công thức hóa học và tính % khối lượng các nguyên tố.' },
    // Khối 7 — Vật lí
    { id: 'vl7_t8', grade: 7, subject: 'phys', code: 'Bài 8, 10–11', title: 'Đồ thị s–t, Tốc độ & An toàn giao thông', summary: 'Đọc đồ thị quãng đường – thời gian (s–t), tốc độ và quy tắc giữ khoảng cách an toàn khi tham gia giao thông.' },

    // Khối 8 — Hóa học (chuẩn số bài SGK KNTT)
    { id: 'k8_t3',  grade: 8, subject: 'chem', code: 'Bài 3',  title: 'Mol và tỉ khối chất khí', summary: '1 mol = 6,022 × 10²³ hạt; n = m / M; ở đkc (25 °C, 1 bar) V = 24,79 · n (L); tỉ khối d(A/B) = M(A) / M(B).' },
    { id: 'k8_t4',  grade: 8, subject: 'chem', code: 'Bài 4',  title: 'Dung dịch và nồng độ', summary: 'Độ tan S = (m(ct) / m(H₂O)) × 100; C% = (m(ct) / m(dd)) × 100%; Cₘ = n / V.' },
    { id: 'k8_t6',  grade: 8, subject: 'chem', code: 'Bài 6',  title: 'Tính theo phương trình hóa học', summary: 'Tính lượng chất tham gia/sản phẩm theo tỉ lệ mol và hiệu suất H% = (m(TT) / m(LT)) × 100%.' },
    { id: 'k8_t12', grade: 8, subject: 'chem', code: 'Bài 12', title: 'Phân bón hóa học', summary: 'Phân đạm (N), phân lân (P), phân kali (K), NPK hỗn hợp, phân vi lượng và bảo vệ môi trường.' },
    // Khối 8 — Vật lí
    { id: 'vl8_t21', grade: 8, subject: 'phys', code: 'Bài 21 & 26', title: 'Nguồn điện, Vật dẫn/Cách điện & Nội năng', summary: 'Nguồn điện duy trì dòng điện qua mạch kín; nội năng là tổng động năng và thế năng của các phân tử cấu tạo nên vật.' },

    // Khối 9 — Hóa học
    { id: 'bai1',  grade: 9, subject: 'chem', code: 'Bài 1',  title: 'Nhận biết dụng cụ, hóa chất & Quy tắc an toàn (tr.9)', summary: 'Nhận biết dụng cụ phòng thí nghiệm và quy tắc an toàn khi dùng hóa chất dễ bay hơi, độc hại, ăn mòn (như H₂SO₄ đặc).' },
    { id: 'bai20', grade: 9, subject: 'chem', code: 'Bài 20', title: 'Tách kim loại và việc sử dụng hợp kim', summary: 'Điện phân nóng chảy cho kim loại mạnh; nhiệt luyện (C, CO, H₂) cho kim loại trung bình; hợp kim gang, thép, duralumin.' },
    { id: 'bai21', grade: 9, subject: 'chem', code: 'Bài 21', title: 'Sự khác nhau cơ bản giữa phi kim và kim loại', summary: 'So sánh tính chất vật lí (dẫn điện, ánh kim, tính dẻo) và tính chất hóa học giữa kim loại và phi kim (C, S, Cl₂).' },
    { id: 'bai22', grade: 9, subject: 'chem', code: 'Bài 22', title: 'Giới thiệu về hợp chất hữu cơ', summary: 'Hợp chất của carbon (trừ CO, CO₂, muối carbonate...); phân loại hydrocarbon và dẫn xuất hydrocarbon.' },
    { id: 'bai25', grade: 9, subject: 'chem', code: 'Bài 25', title: 'Nguồn nhiên liệu', summary: 'Dầu mỏ, khí thiên nhiên, than mỏ và sử dụng nhiên liệu an toàn, tiết kiệm.' },
    { id: 'bai28', grade: 9, subject: 'chem', code: 'Bài 28', title: 'Lipid', summary: 'Chất béo là triester của glycerol và acid béo; có phản ứng xà phòng hóa.' },
    { id: 'bai32', grade: 9, subject: 'chem', code: 'Bài 32', title: 'Polymer', summary: 'Chất dẻo, tơ, cao su và vấn đề ô nhiễm rác thải nhựa.' },
    { id: 'bai33', grade: 9, subject: 'chem', code: 'Bài 33', title: 'Sơ lược hóa học vỏ Trái Đất & khai thác tài nguyên', summary: 'Thành phần nguyên tố phổ biến trong vỏ Trái Đất và khai thác bền vững tài nguyên.' },
    { id: 'bai34', grade: 9, subject: 'chem', code: 'Bài 34', title: 'Khai thác đá vôi. Công nghiệp silicate', summary: 'Ứng dụng đá vôi và sản xuất thủy tinh, gốm, xi măng.' },
    { id: 'bai35', grade: 9, subject: 'chem', code: 'Bài 35', title: 'Nhiên liệu hóa thạch & Chu trình carbon', summary: 'Hiệu ứng nhà kính, biến đổi khí hậu và chu trình carbon trong tự nhiên.' },
    // Khối 9 — Vật lí
    { id: 'vl9_t2_4', grade: 9, subject: 'phys', code: 'Bài 2–4', title: 'Năng lượng cơ học, Công & Công suất', summary: 'Wđ = ½mv²; Wt = Ph = 10mh; W = Wđ + Wt; A = F·s (J); P = A/t (W).' },
    { id: 'vl9_t10',  grade: 9, subject: 'phys', code: 'Bài 10',  title: 'Kính lúp', summary: 'Thấu kính hội tụ tiêu cự ngắn (f < 25 cm); số bội giác G = 25/f; đặt vật d < f cho ảnh ảo lớn hơn vật.' },
    { id: 'vl9_t13',  grade: 9, subject: 'phys', code: 'Bài 13',  title: 'Năng lượng điện & Công suất điện', summary: 'W = U·I·t (J hoặc kWh); P = U·I = I²R = U²/R (W).' },
    { id: 'vl9_t15',  grade: 9, subject: 'phys', code: 'Bài 15',  title: 'Tác dụng của dòng điện xoay chiều', summary: 'Có tác dụng nhiệt, phát sáng, từ, sinh lí; ứng dụng truyền tải điện năng và thiết bị gia dụng.' },
    { id: 'vl9_t16',  grade: 9, subject: 'phys', code: 'Bài 16–17', title: 'Vòng năng lượng & Năng lượng tái tạo', summary: 'Vòng năng lượng trên Trái Đất; so sánh năng lượng hóa thạch với mặt trời, gió, nước, sinh khối, địa nhiệt.' }
  ]
};

// =========================================================================
// CÂU HỎI ĐOÁN TRƯỚC KẾT QUẢ CHO CÁC THÍ NGHIỆM (DỄ HIỂU, BÁM SÁT SGK)
// =========================================================================
const POE_BANK = {
  k6_oxy: {
    title: 'Đoán trước kết quả',
    question: 'Khi mở nắp bình chứa khí Oxygen (O₂) và đưa que đóm chỉ còn tàn đỏ vào bên trong, em đoán điều gì sẽ xảy ra?',
    options: [
      'Tàn đóm tắt ngấm ngay lập tức.',
      'Que đóm bùng cháy lại thành ngọn lửa sáng rực rỡ.',
      'Bình thủy tinh chuyển sang màu xanh tím.'
    ],
    correct: 1,
    observation: 'Khí Oxygen có tính chất duy trì và thúc đẩy sự cháy mạnh hơn ngoài không khí.'
  },
  k6_dd: {
    title: 'Đoán trước kết quả',
    question: 'Khi thả vài hạt tinh thể thuốc tím (KMnO₄) vào 3 mL nước cất trong ống nghiệm, hiện tượng gì sẽ xảy ra?',
    options: [
      'Tinh thể không tan mà nổi lên trên mặt nước.',
      'Thuốc tím tan dần, màu tím lan đều tạo thành dung dịch đồng nhất.',
      'Nước sủi bọt khí mạnh và nóng sôi.'
    ],
    correct: 1,
    observation: 'Chất tan (KMnO₄) phân bố đồng đều trong dung môi (nước) tạo thành dung dịch đồng nhất.'
  },
  k6_tach: {
    title: 'Đoán trước kết quả',
    question: 'Khi đun sôi dung dịch nước muối (NaCl) trong bát sứ đến khi nước bay hơi hết, trong bát sứ còn lại gì?',
    options: [
      'Không còn gì vì cả muối và nước đều bay hơi hết.',
      'Các hạt tinh thể muối ăn (NaCl) màu trắng kết tinh ở đáy bát sứ.',
      'Một chất lỏng màu đen như dầu.'
    ],
    correct: 1,
    observation: 'Nước dễ bay hơi khi đun nóng, còn muối ăn không bay hơi nên kết tinh lại dưới đáy bát sứ (phương pháp cô cạn).'
  },
  k7_ion: {
    title: 'Đoán trước kết quả',
    question: 'Khi nhúng đầu thử độ dẫn điện (có bóng đèn LED) lần lượt vào cốc Nước đường và cốc Nước muối ăn (NaCl), đèn sáng ở cốc nào?',
    options: [
      'Cả hai cốc đều làm đèn sáng như nhau.',
      'Cốc nước đường không sáng; cốc nước muối NaCl làm đèn LED sáng rực.',
      'Chỉ cốc nước đường làm đèn sáng.'
    ],
    correct: 1,
    observation: 'Hợp chất ion (NaCl) khi tan trong nước tạo ra các ion mang điện (Na⁺, Cl⁻) chuyển động tự do nên dẫn điện.'
  },
  k7_namcham: {
    title: 'Đoán trước kết quả',
    question: 'Khi đưa thanh nam châm lại gần đĩa trộn lẫn bột Sắt (Fe) màu xám và bột Lưu huỳnh (S) màu vàng, hiện tượng gì xảy ra?',
    options: [
      'Nam châm hút cả sắt lẫn lưu huỳnh.',
      'Nam châm chỉ hút sạch bột sắt (Fe), để lại bột lưu huỳnh (S) màu vàng trong đĩa.',
      'Không chất nào bị nam châm hút.'
    ],
    correct: 1,
    observation: 'Sắt là kim loại có từ tính nên bị nam châm hút, còn lưu huỳnh là phi kim không có từ tính.'
  },
  k7_hohap: {
    title: 'Đoán trước kết quả',
    question: 'Khi mở khóa dẫn khí từ bình hạt đậu đang nảy mầm sục vào ống nghiệm đựng nước vôi trong Ca(OH)₂, em đoán có hiện tượng gì?',
    options: [
      'Nước vôi trong chuyển từ trong suốt sang vẩn đục màu trắng.',
      'Nước vôi trong đổi sang màu đỏ tươi.',
      'Không có hiện tượng gì vì hạt thực vật không hô hấp.'
    ],
    correct: 0,
    observation: 'Hạt nảy mầm hô hấp mạnh hấp thụ O₂ và thải ra khí CO₂ làm đục nước vôi trong.'
  },
  k8_puhh: {
    title: 'Đoán trước kết quả',
    question: 'Sau khi đun nóng mạnh hỗn hợp bột Sắt (Fe) và Lưu huỳnh (S) tạo thành khối rắn xám đen, đưa nam châm lại gần thì sao?',
    options: [
      'Nam châm vẫn hút mạnh như trước khi đun.',
      'Chất rắn mới tạo thành (FeS) không còn bị nam châm hút nữa.',
      'Khối chất rắn tự bay hơi hết.'
    ],
    correct: 1,
    observation: 'Phản ứng hóa học tạo ra chất mới Iron(II) sulfide (FeS) có tính chất khác hẳn sắt ban đầu (mất từ tính).'
  },
  k8_xuctac: {
    title: 'Đoán trước kết quả',
    question: 'Dung dịch H₂O₂ (oxy già) tự phân hủy rất chậm. Khi thả một ít bột đen MnO₂ vào và đưa que đóm tàn đỏ lên miệng ống, điều gì xảy ra?',
    options: [
      'Dung dịch đông đặc lại và que đóm tắt.',
      'Bọt khí O₂ sủi lên cực mạnh làm que đóm tàn đỏ bùng cháy sáng.',
      'Không có sự thay đổi nào.'
    ],
    correct: 1,
    observation: 'MnO₂ đóng vai trò chất xúc tác làm tăng vọt tốc độ phân hủy H₂O₂ thành H₂O và khí O₂.'
  },
  k8_acidbase: {
    title: 'Đoán trước kết quả',
    question: 'Khi thử bằng giấy quỳ tím và dung dịch Phenolphthalein, dung dịch Acid (HCl) và Base (NaOH) đổi màu thế nào?',
    options: [
      'HCl làm quỳ hóa xanh; NaOH làm quỳ hóa đỏ.',
      'HCl làm quỳ hóa đỏ; NaOH làm quỳ hóa xanh và làm Phenolphthalein hóa hồng.',
      'Cả hai đều làm Phenolphthalein hóa hồng.'
    ],
    correct: 1,
    observation: 'Acid làm quỳ tím hóa đỏ (PP không màu); Base làm quỳ tím hóa xanh và Phenolphthalein chuyển màu hồng.'
  },
  bai26_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Khi lấy khoảng 1 mL ethylic alcohol (cồn 96°) vào bát sứ rồi dùng que đóm dài đốt cháy, em đoán điều gì sẽ xảy ra?',
    options: [
      'Cháy với ngọn lửa màu vàng sẫm, nhiều khói đen và làm lạnh xung quanh.',
      'Cháy với ngọn lửa màu xanh lam, không khói đen và tỏa nhiều nhiệt.',
      'Không thể cháy ở điều kiện thường.'
    ],
    correct: 1,
    observation: 'Ethylic alcohol cháy với ngọn lửa màu xanh lam và tỏa nhiệt (nhiệt độ xung quanh tăng lên), tạo ra CO₂ và H₂O.'
  },
  bai26_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Khi thả mẩu natri (bằng hạt ngô) vào ống nghiệm đựng 5 mL ethylic alcohol tuyệt đối, hiện tượng gì sẽ xảy ra?',
    options: [
      'Mẩu natri không phản ứng, nằm yên và dung dịch đổi màu xanh.',
      'Mẩu natri tan dần và xuất hiện bọt khí không màu (khí H₂) thoát ra.',
      'Tạo kết tủa trắng đục và khí làm tắt lửa.'
    ],
    correct: 1,
    observation: 'Mẩu natri tan dần và sủi bọt khí không màu (H₂) do nguyên tử H trong nhóm –OH được thay thế bởi nguyên tử natri.'
  },
  bai27_t1: {
    title: 'Đoán trước kết quả',
    question: 'Nhỏ vài giọt dung dịch acetic acid 10% lên mẩu giấy quỳ tím, màu giấy quỳ sẽ đổi như thế nào?',
    options: [
      'Giấy quỳ tím chuyển sang màu xanh.',
      'Giấy quỳ tím chuyển sang màu đỏ.',
      'Giấy quỳ tím không đổi màu.'
    ],
    correct: 1,
    observation: 'Dung dịch acetic acid làm giấy quỳ tím chuyển sang màu đỏ, giống tính chất của các acid thông thường.'
  },
  bai27_t2: {
    title: 'Đoán trước kết quả',
    question: 'Cho 2 mL acetic acid 10% vào ống nghiệm rồi thả mảnh kim loại Mg vào, em đoán hiện tượng gì xảy ra?',
    options: [
      'Mảnh Mg tan dần và có bọt khí không màu (H₂) thoát ra.',
      'Không có phản ứng gì xảy ra.',
      'Xuất hiện lớp đồng màu đỏ bám ngoài mảnh Mg.'
    ],
    correct: 0,
    observation: 'Mảnh Mg tan dần, sủi bọt khí không màu H₂ theo phương trình: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑.'
  },
  bai27_t3: {
    title: 'Đoán trước kết quả',
    question: 'Cho 1/3 thìa bột CuO màu đen cùng 2 mL acetic acid 10% vào ống nghiệm rồi đun nhẹ, hiện tượng nào xảy ra?',
    options: [
      'Bột CuO màu đen không tan và có khí bay ra mạnh.',
      'Bột CuO màu đen tan dần và xuất hiện dung dịch màu xanh.',
      'Dung dịch đổi sang màu hồng và tạo gương bạc.'
    ],
    correct: 1,
    observation: 'Khi đun nhẹ, bột CuO màu đen tan dần tạo dung dịch muối (CH₃COO)₂Cu có màu xanh.'
  },
  bai27_t4: {
    title: 'Đoán trước kết quả',
    question: 'Cho 1 mL NaOH 10% cùng vài giọt phenolphthalein (có màu hồng), sau đó nhỏ từ từ acetic acid 10% vào thì thấy gì?',
    options: [
      'Màu hồng nhạt dần rồi mất màu hoàn toàn.',
      'Màu hồng chuyển sang xanh lá và sủi bọt khí.',
      'Xuất hiện kết tủa màu nâu đỏ dưới đáy ống.'
    ],
    correct: 0,
    observation: 'Dung dịch mất màu hồng do xảy ra phản ứng giữa acetic acid và NaOH tạo muối CH₃COONa và nước.'
  },
  bai27_t5: {
    title: 'Đoán trước kết quả',
    question: 'Cho mẫu đá vôi đập nhỏ (CaCO₃) tác dụng với 2 mL dung dịch acetic acid 10%, hiện tượng gì xảy ra?',
    options: [
      'Đá vôi không tan, không có bọt khí.',
      'Đá vôi tan ra và có bọt khí CO₂ thoát ra (làm đục giọt nước vôi trong).',
      'Đá vôi bốc cháy với ngọn lửa xanh.'
    ],
    correct: 1,
    observation: 'Đá vôi CaCO₃ tan dần và sủi bọt khí CO₂ — đây là lý do giấm ăn tẩy được lớp cặn đá vôi trong ấm đun nước.'
  },
  bai27_t6: {
    title: 'Đoán trước kết quả',
    question: 'Khi đun nóng hỗn hợp ethylic alcohol và acetic acid có vài giọt H₂SO₄ đặc làm xúc tác, sản phẩm tạo ra có đặc điểm gì?',
    options: [
      'Tạo khối rắn màu đen có mùi hắc.',
      'Tạo ra chất lỏng mùi thơm (ester) nổi thành lớp nhẹ ở phía trên.',
      'Tạo ra khí nổ lớn khi đưa đóm lại gần.'
    ],
    correct: 1,
    observation: 'Đun nóng acetic acid với alcohol có H₂SO₄ đặc tạo ra ester có mùi thơm (như ethyl acetate hay propyl acetate mùi quả lê).'
  },
  bai29_t1: {
    title: 'Đoán trước kết quả',
    question: 'Cho 1 mL AgNO₃ 1%, thêm NH₃ 5% tới khi tan kết tủa, thêm 1 mL glucose 10% rồi ngâm nước nóng 70–80 °C khoảng 5 phút, thấy gì?',
    options: [
      'Tạo thành lớp bạc kim loại sáng bóng bám trên thành ống nghiệm.',
      'Dung dịch sủi bọt khí CO₂ và đổi sang màu xanh lam.',
      'Không có hiện tượng gì xảy ra.'
    ],
    correct: 0,
    observation: 'Glucose phản ứng với silver nitrate (AgNO₃) trong dung dịch ammonia (NH₃) ở 70–80 °C tạo ra bạc kim loại sáng bóng.'
  },
  bai23_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Khi đốt bật lửa gas (khí butane C₄H₁₀) dưới bình tam giác úp ngược, rồi quay xuôi bình rót nước vôi trong vào lắc đều, em đoán điều gì sẽ xảy ra?',
    options: [
      'Thành bình mờ đi do hơi nước (H₂O) và nước vôi trong bị vẩn đục trắng do khí CO₂.',
      'Thành bình không thay đổi và nước vôi trong chuyển sang màu xanh lam.',
      'Bình tam giác phát nổ ngay lập tức.'
    ],
    correct: 0,
    observation: 'Đốt cháy hoàn toàn alkane (như C₄H₁₀) luôn sinh ra CO₂ (làm đục nước vôi trong) và hơi nước H₂O (làm mờ thành bình).'
  },
  bai24_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Khi đun nóng hỗn hợp cồn 96° + H₂SO₄ đặc để điều chế khí ethylene (C₂H₄) rồi đốt ở đầu ống vuốt nhọn, ngọn lửa sẽ thế nào?',
    options: [
      'Không cháy vì ethylene là khí trơ.',
      'Khí ethylene cháy với ngọn lửa sáng vàng, tỏa nhiệt, tạo ra CO₂ và H₂O.',
      'Tạo kết tủa trắng ngay ở đầu ống thủy tinh.'
    ],
    correct: 1,
    observation: 'Alkene (ethylene C₂H₄) dễ cháy với ngọn lửa sáng và tỏa nhiều nhiệt.'
  },
  bai24_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Khi dẫn khí ethylene (C₂H₄) sục qua ống nghiệm chứa 2 mL nước bromine (Br₂) màu da cam, hiện tượng gì xảy ra?',
    options: [
      'Màu da cam của nước bromine đậm hơn.',
      'Nước bromine nhạt màu dần rồi mất màu hoàn toàn do phản ứng cộng vào liên kết đôi C=C.',
      'Không có hiện tượng gì vì C₂H₄ không phản ứng với dung dịch Br₂.'
    ],
    correct: 1,
    observation: 'Liên kết đôi C=C trong ethylene tham gia phản ứng cộng với Br₂ tạo C₂H₄Br₂ không màu.'
  },
  bai29_t2: {
    title: 'Đoán trước kết quả',
    question: 'Đặt cùng lúc Ống 1 (Glucose) và Ống 2 (Saccharose) đã có sẵn AgNO₃/NH₃ vào cốc nước nóng 70–80 °C thì kết quả ra sao?',
    options: [
      'Cả hai ống đều tráng bạc sáng bóng như nhau.',
      'Ống 1 (Glucose) có lớp bạc sáng bóng, còn Ống 2 (Saccharose) vẫn trong suốt.',
      'Chỉ có Ống 2 (Saccharose) tạo lớp bạc.'
    ],
    correct: 1,
    observation: 'Chỉ Glucose tráng bạc trực tiếp; còn Saccharose không tráng bạc trực tiếp (chỉ tạo glucose khi thủy phân).'
  },
  bai18_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Khi đưa mẩu natri (Na) nóng chảy vào bình đựng khí chlorine (Cl₂) màu vàng lục thì xảy ra hiện tượng gì?',
    options: ['Không có phản ứng gì.', 'Na cháy sáng tạo tinh thể muối ăn (NaCl) màu trắng.', 'Tạo dung dịch màu xanh lam.'],
    correct: 1,
    observation: '2Na + Cl₂ —t°→ 2NaCl (tinh thể muối màu trắng).'
  },
  bai18_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Khi đưa dây sắt lò xo nóng đỏ vào bình khí chlorine (Cl₂) thì tạo thành sản phẩm có màu gì?',
    options: ['Khói trắng.', 'Khói màu nâu đỏ (muối FeCl₃).', 'Kết tủa màu vàng chanh.'],
    correct: 1,
    observation: '2Fe + 3Cl₂ —t°→ 2FeCl₃ (khói màu nâu đỏ).'
  },
  bai19_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Trong 3 kim loại Na, Fe, Cu khi cho vào nước ở nhiệt độ thường, kim loại nào phản ứng mạnh?',
    options: ['Cả ba đều phản ứng mạnh.', 'Chỉ có Na phản ứng mạnh với nước, Fe và Cu không phản ứng.', 'Chỉ có Cu phản ứng.'],
    correct: 1,
    observation: 'Na hoạt động hóa học mạnh hơn Fe và Cu nên phản ứng được với nước ở nhiệt độ thường.'
  },
  bai19_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Cho đinh sắt (Fe) và dây đồng (Cu) vào 2 ống đựng dung dịch HCl thì ống nào sủi bọt khí H₂?',
    options: ['Chỉ ống chứa đinh sắt (Fe) sủi bọt khí H₂.', 'Chỉ ống chứa dây đồng (Cu).', 'Cả hai ống đều không có hiện tượng.'],
    correct: 0,
    observation: 'Fe đứng trước H nên đẩy được H₂ khỏi HCl; Cu đứng sau H nên không phản ứng.'
  },
  bai19_tn3: {
    title: 'Đoán trước kết quả',
    question: 'Nhúng dây đồng lò xo vào dung dịch AgNO₃ 2% trong suốt thì thấy hiện tượng gì?',
    options: ['Không có hiện tượng gì.', 'Có lớp bạc (Ag) bám trên dây đồng, dung dịch chuyển sang màu xanh lam.', 'Dung dịch chuyển sang màu đỏ tươi.'],
    correct: 1,
    observation: 'Cu + 2AgNO₃ → Cu(NO₃)₂ (xanh lam) + 2Ag (bám ngoài dây đồng) ⇒ Cu > Ag.'
  },
  bai30_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Nhỏ vài giọt dung dịch iodine vào 5 mL hồ tinh bột thì dung dịch chuyển sang màu gì?',
    options: ['Màu xanh tím đặc trưng.', 'Màu đỏ gạch.', 'Không đổi màu.'],
    correct: 0,
    observation: 'Hồ tinh bột tác dụng với iodine tạo hợp chất có màu xanh tím đặc trưng.'
  },
  bai30_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Sau khi đun cách thủy 2 ống hồ tinh bột (ống 1 có thêm HCl 2 M, ống 2 không có) rồi để nguội và nhỏ iodine, kết quả ra sao?',
    options: ['Cả hai ống đều hóa xanh tím.', 'Ống (1) không đổi màu do tinh bột đã thủy phân hết; ống (2) hóa xanh tím.', 'Cả hai ống đều mất màu.'],
    correct: 1,
    observation: 'Acid HCl xúc tác thủy phân tinh bột khi đun nóng nên ống (1) không còn tinh bột.'
  },
  bai31_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Khi đun nóng mạnh lòng trắng trứng (protein) trên ngọn lửa đèn cồn ở ống (3) thì thấy dấu hiệu gì?',
    options: ['Tan trong suốt như nước.', 'Đông tụ, cháy sém và có mùi khét đặc trưng.', 'Tỏa mùi thơm hoa quả.'],
    correct: 1,
    observation: 'Protein bị đông tụ bởi acid/nhiệt và khi bị đốt cháy sẽ có mùi khét đặc trưng.'
  },
  vl7_b18: {
    title: 'Đoán trước kết quả',
    question: 'Khi đẩy nhẹ kim nam châm tự do lệch đi một góc rồi buông tay, kim sẽ dừng lại ở hướng nào?',
    options: ['Dừng lại ở bất kỳ hướng nào.', 'Tự quay trở về đúng hướng Bắc – Nam.', 'Quay tròn mãi không dừng.'],
    correct: 1,
    observation: 'Kim nam châm tự do luôn định hướng theo phương Bắc – Nam.'
  },
  vl7_b19_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Đặt dây dẫn AB song song phía trên kim nam châm. Khi đóng công tắc K cho dòng điện chạy qua, kim nam châm sẽ ra sao?',
    options: ['Đứng yên không đổi.', 'Bị lệch khỏi vị trí song song ban đầu.', 'Quay ngược 180° ngay lập tức.'],
    correct: 1,
    observation: 'Dòng điện chạy qua dây dẫn tạo ra từ trường tác dụng lực từ làm lệch kim nam châm.'
  },
  vl7_b19_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Khi rắc đều mạt sắt lên tấm nhựa đặt trên thanh nam châm rồi gõ nhẹ, các mạt sắt sẽ xếp như thế nào?',
    options: ['Nằm rải rác lộn xộn.', 'Sắp xếp thành các đường cong nối hai cực, dày đặc ở gần hai cực.', 'Dồn hết ra bốn góc tấm nhựa.'],
    correct: 1,
    observation: 'Hình ảnh các đường mạt sắt sắp xếp quanh nam châm gọi là từ phổ.'
  },
  vl7_b19_tn3: {
    title: 'Đoán trước kết quả',
    question: 'Bên ngoài thanh nam châm, đường sức từ có chiều như thế nào?',
    options: ['Đi ra từ cực Bắc (N) và đi vào cực Nam (S).', 'Đi ra từ cực Nam (S) và đi vào cực Bắc (N).', 'Không có chiều xác định.'],
    correct: 0,
    observation: 'Chiều đường sức từ theo chiều từ cực Nam đến cực Bắc của kim nam châm thử: đi ra từ cực Bắc (N), đi vào cực Nam (S).'
  },
  vl8_b22: {
    title: 'Đoán trước kết quả',
    question: 'Điều kiện để bóng đèn trong mạch điện đơn giản phát sáng là gì?',
    options: ['Chỉ cần có pin là đèn sáng dù dây bị hở.', 'Mạch điện phải nối kín và công tắc K ở trạng thái đóng.', 'Công tắc K phải mở.'],
    correct: 1,
    observation: 'Dòng điện chỉ chạy qua khi mạch điện kín và công tắc đóng.'
  },
  vl8_b23_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Khi đóng công tắc K cho dòng điện 9 V đi qua dây hợp kim Nicrom AB, mảnh giấy vắt trên dây sẽ ra sao?',
    options: ['Mảnh giấy không đổi.', 'Dây Nicrom nóng đỏ làm cháy đứt mảnh giấy.', 'Mảnh giấy bị ướt.'],
    correct: 1,
    observation: 'Dòng điện chạy qua vật dẫn làm vật nóng lên (tác dụng nhiệt).'
  },
  vl8_b23_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Nếu đảo ngược hai cực của đèn LED rồi đóng công tắc K thì đèn LED có sáng không?',
    options: ['Vẫn sáng bình thường.', 'Không sáng vì đèn LED chỉ cho dòng điện đi qua theo một chiều.', 'Sáng mạnh gấp đôi.'],
    correct: 1,
    observation: 'Đèn LED chỉ phát sáng khi mắc đúng chiều dòng điện.'
  },
  vl8_b23_tn3: {
    title: 'Đoán trước kết quả',
    question: 'Cho dòng điện 6 V chạy qua dung dịch CuSO₄ một lúc, ta thấy gì trên thỏi than nối cực âm?',
    options: ['Có một lớp đồng màu đỏ bám vào thỏi than cực âm.', 'Không có thay đổi gì.', 'Dung dịch biến thành đá.'],
    correct: 0,
    observation: 'Dòng điện qua dung dịch muối đồng tách đồng bám vào cực âm (tác dụng hóa học).'
  },
  vl8_b24_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Khi kéo con chạy biến trở làm số chỉ ampe kế tăng lên thì độ sáng của bóng đèn thay đổi thế nào?',
    options: ['Đèn sáng yếu đi.', 'Đèn sáng mạnh hơn.', 'Độ sáng không đổi.'],
    correct: 1,
    observation: 'Cường độ dòng điện I càng lớn thì đèn sáng càng mạnh.'
  },
  vl8_b24_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Khi tăng nguồn pin lần lượt 1,5 V → 3,0 V → 4,5 V thì số chỉ Vôn kế và Ampe kế thay đổi ra sao?',
    options: ['Cả Vôn kế và Ampe kế đều tăng, đèn sáng hơn.', 'Chỉ Vôn kế tăng, Ampe kế giữ nguyên.', 'Cả hai đều giảm.'],
    correct: 0,
    observation: 'Hiệu điện thế càng lớn tạo ra dòng điện có cường độ càng lớn.'
  },
  vl9_b11_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Với cùng nguồn 12 V, khi lần lượt thay điện trở từ nhỏ (R₁) sang lớn (R₃) thì bóng đèn thay đổi thế nào?',
    options: ['Đèn sáng mạnh hơn.', 'Đèn sáng yếu dần vì điện trở cản trở dòng điện mạnh hơn.', 'Đèn tắt hẳn ngay từ R₁.'],
    correct: 1,
    observation: 'Điện trở R càng lớn thì dòng điện chạy qua mạch càng nhỏ.'
  },
  vl9_b11_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Khi giữ nguyên điện trở R = 6 Ω và tăng hiệu điện thế U từ 3 V lên 6 V rồi 12 V thì cường độ I thay đổi thế nào?',
    options: ['I tăng tỉ lệ thuận với U (0,5 A → 1,0 A → 2,0 A).', 'I không đổi.', 'I giảm một nửa.'],
    correct: 0,
    observation: 'Định luật Ohm: Cường độ dòng điện tỉ lệ thuận với hiệu điện thế U và tỉ lệ nghịch với điện trở R (I = U/R).'
  },
  vl9_b12_tn1: {
    title: 'Đoán trước kết quả',
    question: 'Trong đoạn mạch mắc nối tiếp hai điện trở, số chỉ của 2 ampe kế A₁ và A₂ ở hai phía mạch sẽ như thế nào?',
    options: ['Bằng nhau (I = I₁ = I₂).', 'A₁ lớn gấp đôi A₂.', 'A₂ luôn bằng 0.'],
    correct: 0,
    observation: 'Trong đoạn mạch nối tiếp, cường độ dòng điện có giá trị như nhau tại mọi điểm: I = I₁ = I₂.'
  },
  vl9_b12_tn2: {
    title: 'Đoán trước kết quả',
    question: 'Trong đoạn mạch mắc song song R₁ = 10 Ω và R₂ = 6 Ω với nguồn 6 V, dòng điện mạch chính I quan hệ thế nào với I₁ và I₂?',
    options: ['I = I₁ = I₂.', 'I = I₁ + I₂ (1,60 A = 0,60 A + 1,00 A).', 'I = I₁ - I₂.'],
    correct: 1,
    observation: 'Trong đoạn mạch song song, cường độ dòng điện mạch chính bằng tổng các dòng điện mạch rẽ: I = I₁ + I₂.'
  }
};

// =========================================================================
// CÂU HỎI TỔNG KẾT SAU THÍ NGHIỆM (BÁM SÁT NỘI DUNG FILE TÀI LIỆU KHTN 9)
// =========================================================================
const QUIZ_BANK = {
  bai26_tn1: {
    subtitle: 'Bài 26 · Thí nghiệm 1: Phản ứng cháy của ethylic alcohol (tr.119)',
    conclusion: 'Đốt khoảng 1 mL ethylic alcohol trong bát sứ bằng que đóm dài cho ngọn lửa màu xanh lam và tỏa nhiệt, tạo ra CO₂ và H₂O. Không dùng bật lửa hoặc diêm đốt trực tiếp.',
    nextAction: { lesson: 'bai26', exp: 'tn2', label: 'Sang TN 2: + Natri (Na)' },
    questions: [
      {
        q: 'Khi lấy khoảng 1 mL ethylic alcohol vào bát sứ và đốt bằng que đóm dài, ngọn lửa có đặc điểm gì?',
        options: [
          'Ngọn lửa màu vàng sẫm, nhiều khói đen và thu nhiệt.',
          'Ngọn lửa màu xanh lam và tỏa nhiều nhiệt (nhiệt độ xung quanh tăng lên).',
          'Không bắt lửa nếu không có chất xúc tác.',
          'Ngọn lửa màu tím và để lại cặn trắng.'
        ],
        correct: 1,
        explain: 'Ethylic alcohol cháy với ngọn lửa màu xanh lam và tỏa nhiệt, sản phẩm là CO₂ và H₂O.'
      },
      {
        q: 'Phương trình hóa học đúng của phản ứng đốt cháy hoàn toàn ethylic alcohol là gì?',
        options: [
          'C₂H₅OH + O₂ —(t°)→ 2CO + 3H₂',
          'C₂H₅OH + O₂ —(t°)→ 2C + 3H₂O',
          'C₂H₅OH + 3O₂ —(t°)→ 2CO₂ + 3H₂O',
          'C₂H₅OH + O₂ —(t°)→ CH₃COOH + H₂O'
        ],
        correct: 2,
        explain: 'Khi cháy, ethylic alcohol phản ứng với oxygen trong không khí tạo CO₂ và H₂O: C₂H₅OH + 3O₂ —(t°)→ 2CO₂ + 3H₂O.'
      },
      {
        q: 'Nhờ tính dễ cháy và khả năng hòa tan tốt, ethylic alcohol có ứng dụng nào và cần lưu ý gì về sức khỏe?',
        options: [
          'Dùng làm nhiên liệu sinh học, dung dịch sát khuẩn, dung môi (mĩ phẩm, dược phẩm, vecni, sơn); học sinh không uống rượu bia và không lái xe sau khi uống rượu bia.',
          'Dùng để tẩy cặn ấm đun nước và uống trực tiếp để tăng sức khỏe.',
          'Chỉ dùng để sản xuất muối ăn và không gây hại khi uống nhiều.',
          'Có thể dùng diêm hoặc bật lửa đốt trực tiếp lượng cồn lớn.'
        ],
        correct: 0,
        explain: 'Lạm dụng rượu bia gây ung thư dạ dày, tăng men gan, ảnh hưởng thần kinh, mất kiểm soát hành vi; khi đốt cồn chỉ lấy ~1 mL và dùng que đóm dài.'
      }
    ]
  },

  bai26_tn2: {
    subtitle: 'Bài 26 · Thí nghiệm 2: Phản ứng giữa natri và ethylic alcohol (tr.120)',
    conclusion: 'Cho mẩu natri bằng hạt ngô vào 5 mL ethylic alcohol tuyệt đối: mẩu natri tan dần và xuất hiện bọt khí H₂ do nguyên tử H trong nhóm –OH được thay thế bằng nguyên tử natri.',
    nextAction: { lesson: 'bai27', exp: 't1', label: 'Sang Bài 27: Acetic acid' },
    questions: [
      {
        q: 'Khi dùng panh thả một mẩu natri bằng hạt ngô vào ống nghiệm chứa 5 mL ethylic alcohol tuyệt đối, hiện tượng quan sát được là gì?',
        options: [
          'Mẩu natri không tan và không có hiện tượng gì.',
          'Dung dịch đổi sang màu xanh lam và có kết tủa đỏ.',
          'Mẩu natri tan dần và xuất hiện bọt khí không màu (H₂) trong ống nghiệm.',
          'Tạo lớp bạc sáng bóng bám lên thành ống nghiệm.'
        ],
        correct: 2,
        explain: 'Mẩu natri tan dần trong ethylic alcohol tuyệt đối và giải phóng khí H₂ không màu.'
      },
      {
        q: 'Vì sao ethylic alcohol phản ứng được với kim loại natri?',
        options: [
          'Vì trong phân tử có liên kết đôi C=C.',
          'Vì nguyên tử hydrogen (H) trong nhóm –OH được thay thế bằng nguyên tử natri (Na).',
          'Vì cả 6 nguyên tử H trong phân tử đều bị thay thế bởi natri.',
          'Vì dầu hỏa phản ứng với cồn tạo ra bọt khí.'
        ],
        correct: 1,
        explain: 'Phản ứng xảy ra do nguyên tử H trong nhóm –OH của ethylic alcohol bị thay thế bởi nguyên tử natri.'
      },
      {
        q: 'Phương trình hóa học nào biểu diễn đúng phản ứng giữa ethylic alcohol và natri?',
        options: [
          'C₂H₅OH + Na → C₂H₅Na + OH',
          'C₂H₅OH + 2Na → C₂H₅ONa₂ + H₂↑',
          '2C₂H₅OH + 2Na → 2CH₃COONa + H₂↑',
          '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑ (hay C₂H₅OH + Na → C₂H₅ONa + ½H₂)'
        ],
        correct: 3,
        explain: 'Ethylic alcohol tác dụng với natri tạo ra C₂H₅ONa và giải phóng khí H₂.'
      }
    ]
  },

  bai27: {
    subtitle: 'Bài 27 · Tính chất của acetic acid (tr.124–126)',
    conclusion: 'Acetic acid (CTPT: C₂H₄O₂, CTCT: CH₃COOH) có nhóm –COOH gắn vào C nên mang đầy đủ 5 tính chất acid (quỳ tím hóa đỏ, tác dụng Mg, CuO, NaOH, CaCO₃) và tạo ester mùi thơm khi đun với alcohol có H₂SO₄ đặc.',
    nextAction: { lesson: 'bai29', exp: 't1', label: 'Sang Bài 29: Glucose & Saccharose' },
    questions: [
      {
        q: 'So với alkane cùng số carbon (C₂H₆), phân tử acetic acid (CH₃COOH) có điểm gì khác quyết định tính chất acid?',
        options: [
          'Có thêm nguyên tử O và có nhóm –COOH gắn trực tiếp vào nguyên tử C.',
          'Chỉ có nguyên tử C và H, không có nguyên tử O.',
          'Có liên kết đôi C=C ở giữa mạch carbon.',
          'Có nhóm –NH₂ giống protein.'
        ],
        correct: 0,
        explain: 'Nhóm –COOH gắn trực tiếp vào nguyên tử C là đặc điểm quyết định tính chất acid của acetic acid.'
      },
      {
        q: 'Khi cho 1/3 thìa bột CuO màu đen vào ống nghiệm, thêm 2 mL acetic acid 10% rồi đun nhẹ thì thấy hiện tượng gì?',
        options: [
          'Bột CuO không tan và không đổi màu.',
          'Bột CuO màu đen tan dần và xuất hiện dung dịch màu xanh.',
          'Dung dịch đổi sang màu hồng đậm.',
          'Xuất hiện kết tủa trắng và mùi khét.'
        ],
        correct: 1,
        explain: '2CH₃COOH + CuO —(t°)→ (CH₃COO)₂Cu + H₂O. Dung dịch muối tạo thành có màu xanh.'
      },
      {
        q: 'Cho 1 mL NaOH 10% có vài giọt phenolphthalein (màu hồng) rồi nhỏ từ từ acetic acid 10% vào thì hiện tượng là gì?',
        options: [
          'Dung dịch mất màu hồng do phản ứng tạo muối CH₃COONa và nước.',
          'Dung dịch chuyển sang màu xanh lam.',
          'Sủi bọt khí CO₂ rất mạnh.',
          'Tạo lớp bạc sáng bóng trên thành ống.'
        ],
        correct: 0,
        explain: 'CH₃COOH + NaOH → CH₃COONa + H₂O làm dung dịch mất màu hồng của phenolphthalein.'
      },
      {
        q: 'Phản ứng giữa acetic acid với đá vôi (CaCO₃) được ứng dụng vào việc gì trong đời sống?',
        options: [
          'Làm nhiên liệu cho bật lửa gas.',
          'Dùng giấm ăn để tẩy sạch lớp cặn CaCO₃ bám ở đáy và thành ấm đun nước.',
          'Dùng để tráng gương soi.',
          'Dùng để bảo quản kim loại natri.'
        ],
        correct: 1,
        explain: '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O, giúp hòa tan cặn đá vôi trong ấm đun nước.'
      },
      {
        q: 'Khi đun nóng acetic acid với alcohol có H₂SO₄ đặc làm xúc tác sẽ tạo ra chất gì (SGK tr.125–126)?',
        options: [
          'Tạo ra ester có mùi thơm (như ethyl acetate hay propyl acetate có mùi quả lê).',
          'Tạo ra khí H₂ và đá vôi.',
          'Tạo ra bột CuO màu đen.',
          'Tạo ra hồ tinh bột.'
        ],
        correct: 0,
        explain: 'Acetic acid tác dụng với alcohol khi đun nóng có H₂SO₄ đặc làm xúc tác tạo ester mùi thơm; giấm ăn còn được làm bằng cách lên men hoa quả chín hoặc rượu độ cồn thấp.'
      }
    ]
  },

  bai29: {
    subtitle: 'Bài 29 · Carbohydrate: Glucose và Saccharose (tr.132)',
    conclusion: 'Glucose phản ứng với silver nitrate (AgNO₃) trong dung dịch ammonia (NH₃) ở 70–80 °C tạo ra bạc kim loại. Do saccharose thủy phân tạo glucose nên cả hai có các ứng dụng tương tự nhau.',
    nextAction: { lesson: 'bai30', exp: 'tn1', label: 'Sang Bài 30: Tinh bột và cellulose' },
    questions: [
      {
        q: 'Trong thí nghiệm trang 132 SGK KHTN 9, thứ tự và lượng hóa chất đúng là gì?',
        options: [
          '1 mL AgNO₃ 1% → thêm từ từ NH₃ 5% và lắc đều đến khi kết tủa tan hết → thêm 1 mL glucose 10% → đặt vào cốc nước nóng 70–80 °C và để yên khoảng 5 phút.',
          '5 mL cồn 96° → thả mẩu natri → đun sôi trên đèn cồn.',
          '1 mL NaOH 10% → nhỏ phenolphthalein → nhỏ acetic acid.',
          '5 mL hồ tinh bột → nhỏ vài giọt iodine.'
        ],
        correct: 0,
        explain: 'Đúng quy trình SGK trang 132: 1 mL AgNO₃ 1%, thêm từ từ NH₃ 5% cho tan hết kết tủa, thêm 1 mL glucose 10%, đặt vào cốc nước nóng 70–80 °C để yên khoảng 5 phút.'
      },
      {
        q: 'Hiện tượng thu được sau khi đặt yên ống nghiệm chứa hỗn hợp trên vào cốc nước nóng (70–80 °C) là gì?',
        options: [
          'Xuất hiện lớp bạc kim loại sáng bóng bám trên thành ống nghiệm.',
          'Dung dịch chuyển sang màu xanh tím.',
          'Có mùi khét như tóc cháy.',
          'Sủi bọt khí CO₂ làm đục nước vôi trong.'
        ],
        correct: 0,
        explain: 'SGK trang 132 rút ra kết luận định tính: glucose phản ứng với silver nitrate trong dung dịch ammonia tạo ra bạc kim loại.'
      },
      {
        q: 'Khi so sánh cùng lúc trong nước nóng 70–80 °C với dung dịch AgNO₃/NH₃, Glucose và Saccharose khác nhau thế nào?',
        options: [
          'Cả hai đều tạo gương bạc giống hệt nhau.',
          'Ống Glucose tạo lớp bạc kim loại sáng bóng, còn ống Saccharose không xảy ra phản ứng tráng bạc trực tiếp.',
          'Chỉ ống Saccharose tạo gương bạc.',
          'Cả hai đều sủi bọt khí H₂.'
        ],
        correct: 1,
        explain: 'Glucose phản ứng trực tiếp tạo bạc kim loại; còn saccharose không tráng bạc trực tiếp mà cần thủy phân tạo glucose.'
      },
      {
        q: 'Nhờ saccharose có phản ứng thủy phân tạo glucose, các ứng dụng chung của glucose và saccharose bao gồm những gì?',
        options: [
          'Làm gương soi, sản xuất rượu, nước trái cây, thực phẩm, bánh kẹo và pha chế dịch truyền.',
          'Chỉ dùng làm nhiên liệu cho động cơ ô tô.',
          'Dùng làm dây dẫn điện và hợp kim xây dựng.',
          'Dùng để tẩy cặn ấm đun nước.'
        ],
        correct: 0,
        explain: 'Theo SGK KHTN 9 KNTT, ứng dụng của glucose và saccharose tương tự nhau: làm gương soi, sản xuất rượu, nước trái cây, thực phẩm, bánh kẹo và pha chế dịch truyền.'
      }
    ]
  },
  bai23_tn1: {
    subtitle: 'Bài 23 · Alkane: Đốt cháy khí butane từ bật lửa gas (tr.109)',
    conclusion: 'Alkane là hydrocarbon mạch hở chỉ chứa liên kết đơn (CₙH₂ₙ₊₂). Khi đốt cháy khí butane (C₄H₁₀), thành bình tam giác mờ đi do sinh ra hơi nước (H₂O) và nước vôi trong bị vẩn đục trắng do khí CO₂ tạo kết tủa CaCO₃.',
    nextAction: { lesson: 'bai24', exp: 'tn1', label: 'Sang Bài 24: Alkene' },
    questions: [
      {
        q: 'Công thức chung của các alkane mạch hở (chỉ chứa liên kết đơn) là gì?',
        options: [
          'CₙH₂ₙ (n ≥ 2)',
          'CₙH₂ₙ₊₂ (n ≥ 1)',
          'CₙH₂ₙ₋₂ (n ≥ 2)',
          'CₙH₂ₙO (n ≥ 1)'
        ],
        correct: 1,
        explain: 'Alkane là các hydrocarbon no, mạch hở, phân tử chỉ có liên kết đơn với công thức chung CₙH₂ₙ₊₂ (n ≥ 1), ví dụ CH₄, C₂H₆, C₃H₈, C₄H₁₀.'
      },
      {
        q: 'Trong thí nghiệm đốt khí butane (C₄H₁₀) ở trang 109, hiện tượng thành bình mờ đi và nước vôi trong vẩn đục chứng minh điều gì?',
        options: [
          'Sản phẩm cháy có H₂O và CO₂.',
          'Sản phẩm cháy chỉ có khí H₂ và O₂.',
          'Khí butane không cháy hoàn toàn nên tạo cặn CaCO₃ trong bật lửa.',
          'Nước vôi trong tác dụng trực tiếp với bật lửa.'
        ],
        correct: 0,
        explain: 'Hơi nước H₂O ngưng tụ làm mờ thành bình, còn CO₂ tác dụng với Ca(OH)₂ tạo kết tủa trắng CaCO₃: CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O.'
      },
      {
        q: 'Phương trình hóa học nào biểu diễn đúng phản ứng đốt cháy hoàn toàn khí butane (C₄H₁₀)?',
        options: [
          '2C₄H₁₀ + 13O₂ —(t°)→ 8CO₂ + 10H₂O',
          'C₄H₁₀ + 4O₂ —(t°)→ 4CO + 5H₂',
          'C₄H₁₀ + 5O₂ —(t°)→ 4CO₂ + 5H₂',
          '2C₄H₁₀ + 9O₂ —(t°)→ 8CO + 10H₂O'
        ],
        correct: 0,
        explain: 'Đốt cháy hoàn toàn alkane C₄H₁₀ tạo CO₂ và H₂O: 2C₄H₁₀ + 13O₂ —(t°)→ 8CO₂ + 10H₂O.'
      }
    ]
  },
  bai24_tn1: {
    subtitle: 'Bài 24 · Alkene TN 1: Điều chế và đốt cháy khí Ethylene (tr.112)',
    conclusion: 'Ethylene (C₂H₄) là alkene đơn giản nhất có một liên kết đôi C=C. Đun nóng ethylic alcohol với H₂SO₄ đặc thu được C₂H₄; khí này cháy sáng tạo CO₂ và H₂O.',
    nextAction: { lesson: 'bai24', exp: 'tn2', label: 'Sang TN 2: + Nước Bromine' },
    questions: [
      {
        q: 'Đặc điểm cấu tạo nào đặc trưng cho phân tử alkene như ethylene (C₂H₄)?',
        options: [
          'Chỉ chứa toàn liên kết đơn C–C.',
          'Có một liên kết đôi C=C trong phân tử.',
          'Có nhóm chức –COOH.',
          'Có vòng benzene 6 cạnh.'
        ],
        correct: 1,
        explain: 'Alkene là hydrocarbon mạch hở có chứa một liên kết đôi C=C trong phân tử, công thức chung CₙH₂ₙ (n ≥ 2).'
      },
      {
        q: 'Phương trình hóa học đúng khi đốt cháy hoàn toàn khí ethylene (C₂H₄) là gì?',
        options: [
          'C₂H₄ + 2O₂ —(t°)→ 2CO + 2H₂O',
          'C₂H₄ + 3O₂ —(t°)→ 2CO₂ + 2H₂O',
          'C₂H₄ + O₂ —(t°)→ 2C + 2H₂O',
          '2C₂H₄ + 5O₂ —(t°)→ 4CO₂ + 2H₂O'
        ],
        correct: 1,
        explain: 'Ethylene cháy sáng và tỏa nhiệt mạnh: C₂H₄ + 3O₂ —(t°)→ 2CO₂ + 2H₂O.'
      },
      {
        q: 'Trong thí nghiệm điều chế ethylene (C₂H₄) ở Hình 24.1, hỗn hợp hóa chất trong bình cầu gồm những chất nào?',
        options: [
          'Đá vôi CaCO₃ và dung dịch HCl.',
          'Cồn 96° (ethylic alcohol) và dung dịch H₂SO₄ đặc.',
          'Muối ăn NaCl và nước cất.',
          'Giấm ăn CH₃COOH và bột CuO.'
        ],
        correct: 1,
        explain: 'Đun nóng ethylic alcohol với H₂SO₄ đặc xúc tác tách nước tạo khí ethylene (C₂H₄).'
      }
    ]
  },
  bai24_tn2: {
    subtitle: 'Bài 24 · Alkene TN 2: Phản ứng làm mất màu nước Bromine (tr.112)',
    conclusion: 'Nhờ có liên kết đôi C=C kém bền, ethylene (C₂H₄) dễ tham gia phản ứng cộng làm mất màu dung dịch nước bromine: C₂H₄ + Br₂ → C₂H₄Br₂. Đây là phản ứng dùng để nhận biết alkene.',
    nextAction: { lesson: 'bai26', exp: 'tn1', label: 'Sang Bài 26: Ethylic alcohol' },
    questions: [
      {
        q: 'Thuốc thử nào thường dùng để phân biệt khí ethylene (alkene) và khí methane/butane (alkane)?',
        options: [
          'Giấy quỳ tím ẩm.',
          'Dung dịch nước bromine (Br₂) màu da cam.',
          'Dung dịch NaCl bão hòa.',
          'Nước cất.'
        ],
        correct: 1,
        explain: 'Ethylene làm mất màu dung dịch nước bromine (phản ứng cộng: C₂H₄ + Br₂ → C₂H₄Br₂), còn alkane không phản ứng ở điều kiện thường.'
      },
      {
        q: 'Phương trình hóa học nào biểu diễn đúng phản ứng giữa ethylene và dung dịch bromine?',
        options: [
          'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br',
          'CH₂=CH₂ + Br₂ → CH≡CH + 2HBr',
          'CH₂=CH₂ + 2Br₂ → C₂Br₄ + 2H₂',
          'CH₂=CH₂ + H₂O → C₂H₅OH'
        ],
        correct: 0,
        explain: 'Liên kết đôi C=C dễ cộng phân tử Br₂ tạo sản phẩm không màu CH₂Br–CH₂Br (C₂H₄Br₂).'
      },
      {
        q: 'Ngoài phản ứng cộng bromine, ethylene còn có phản ứng trùng hợp để sản xuất vật liệu quen thuộc nào?',
        options: [
          'Thủy tinh trong suốt.',
          'Chất dẻo polyethylene (nhựa PE).',
          'Muối ăn tinh khiết.',
          'Gương bạc.'
        ],
        correct: 1,
        explain: 'Nhiều phân tử ethylene kết hợp với nhau (trùng hợp) tạo nhựa polyethylene (PE), hoặc cộng nước tạo ethylic alcohol.'
      }
    ]
  },
  k6_oxy: {
    subtitle: 'KHTN 6 · Bài 11: Tính chất duy trì sự cháy của Oxygen',
    conclusion: 'Khí Oxygen (O₂) là chất khí không màu, không mùi, không vị, ít tan trong nước và cần thiết cho sự hô hấp cũng như duy trì sự cháy.',
    nextAction: { lesson: 'k6_dd', exp: 'tn1', label: 'Sang Bài 16: Dung dịch KMnO₄' },
    questions: [
      {
        q: 'Vì sao que đóm chỉ còn tàn đỏ khi đưa vào bình khí Oxygen lại bùng cháy thành ngọn lửa sáng?',
        options: [
          'Vì khí Oxygen tự bốc cháy khi gặp thủy tinh.',
          'Vì nồng độ Oxygen trong bình cao, duy trì và thúc đẩy sự cháy mạnh.',
          'Vì trong bình chứa sẵn hơi xăng.',
          'Vì khí Carbon dioxide trong bình duy trì sự cháy.'
        ],
        correct: 1,
        explain: 'Oxygen là khí duy trì sự cháy; nồng độ O₂ tinh khiết trong bình cao hơn nhiều so với ~21% trong không khí nên tàn đóm bùng cháy sáng.'
      },
      {
        q: 'Trong thành phần không khí sạch, khí oxygen (O₂) chiếm tỉ lệ thể tích khoảng bao nhiêu?',
        options: [
          'Khoảng 78%.',
          'Khoảng 21%.',
          'Khoảng 1%.',
          'Khoảng 50%.'
        ],
        correct: 1,
        explain: 'Không khí gồm khoảng 78% nitrogen, 21% oxygen và 1% các khí khác (CO₂, hơi nước, khí hiếm).'
      },
      {
        q: 'Ứng dụng nào sau đây dựa trực tiếp vào vai trò duy trì sự hô hấp và sự cháy của khí oxygen?',
        options: [
          'Bơm vào bình thở cho bệnh nhân, thợ lặn và cung cấp cho lò đốt, hàn cắt kim loại.',
          'Dùng làm chất chữa cháy dập tắt đám cháy xăng dầu.',
          'Dùng để làm đục nước vôi trong.',
          'Dùng để tách dầu ăn khỏi nước.'
        ],
        correct: 0,
        explain: 'Oxygen cần thiết cho sự hô hấp của con người/sinh vật và giúp nhiên liệu cháy nhanh, tỏa nhiệt cao.'
      }
    ]
  },
  k6_dd: {
    subtitle: 'KHTN 6 · Bài 16: Hỗn hợp đồng nhất – Dung dịch',
    conclusion: 'Dung dịch là hỗn hợp đồng nhất của chất tan và dung môi. Trong thí nghiệm, thuốc tím (KMnO₄) là chất tan, nước cất (H₂O) là dung môi.',
    nextAction: { lesson: 'k6_tach', exp: 'tn1', label: 'Sang Bài 17: Cô cạn muối ăn' },
    questions: [
      {
        q: 'Trong dung dịch thuốc tím vừa pha, đâu là chất tan và đâu là dung môi?',
        options: [
          'Nước là chất tan, thuốc tím là dung môi.',
          'Thuốc tím (KMnO₄) là chất tan, nước là dung môi.',
          'Cả hai đều là dung môi.',
          'Thuốc tím không tan mà tạo huyền phù.'
        ],
        correct: 1,
        explain: 'Thuốc tím rắn hòa tan đều vào nước tạo hỗn hợp đồng nhất màu tím: KMnO₄ là chất tan, nước là dung môi.'
      },
      {
        q: 'Đặc điểm nào giúp phân biệt dung dịch (như nước muối, KMnO₄) với huyền phù (như nước phù sa)?',
        options: [
          'Dung dịch đồng nhất, trong suốt và không bị lắng cặn khi để yên.',
          'Dung dịch luôn có các hạt rắn lơ lửng đục ngầu.',
          'Huyền phù luôn trong suốt không màu.',
          'Dung dịch luôn tách thành 2 lớp nổi trên nhau.'
        ],
        correct: 0,
        explain: 'Dung dịch là hỗn hợp đồng nhất; còn huyền phù chứa chất rắn không tan lơ lửng, để yên sẽ lắng xuống đáy.'
      },
      {
        q: 'Để pha đường hoặc muối ăn tan nhanh hơn vào nước, biện pháp thực tế nào hiệu quả nhất?',
        options: [
          'Để yên cốc nước trong tủ lạnh.',
          'Khuấy đều, dùng nước ấm hoặc nghiền nhỏ hạt chất rắn.',
          'Đậy nắp kín và không chạm vào cốc.',
          'Cho thêm dầu ăn vào cốc.'
        ],
        correct: 1,
        explain: 'Khuấy đều, đun nóng (tăng nhiệt độ) và nghiền nhỏ chất rắn giúp tăng tốc độ hòa tan.'
      }
    ]
  },
  k6_tach: {
    subtitle: 'KHTN 6 · Bài 17: Tách chất ra khỏi hỗn hợp bằng phương pháp cô cạn',
    conclusion: 'Phương pháp cô cạn dùng để tách chất rắn không bay hơi (như muối ăn NaCl) ra khỏi dung dịch nước muối nhờ đun nóng cho nước bay hơi hết.',
    nextAction: { lesson: 'k7_ion', exp: 'tn1', label: 'Khám phá tiếp Lớp 7' },
    questions: [
      {
        q: 'Phương pháp cô cạn phù hợp nhất để tách chất nào sau đây?',
        options: [
          'Tách cát không tan ra khỏi nước.',
          'Tách dầu ăn ra khỏi nước.',
          'Tách muối ăn hòa tan ra khỏi nước biển/nước muối.',
          'Tách mạt sắt ra khỏi bột gỗ.'
        ],
        correct: 2,
        explain: 'Muối ăn tan trong nước nhưng không bay hơi khi đun nóng, nên đun bay hơi nước (cô cạn) sẽ thu được muối kết tinh.'
      },
      {
        q: 'Trong thí nghiệm cô cạn dung dịch nước muối trên đèn cồn, quá trình nào đã giúp nước thoát ra khỏi bát sứ?',
        options: [
          'Sự đông đặc.',
          'Sự bay hơi (hóa hơi) của nước khi đun nóng.',
          'Sự ngưng tụ.',
          'Sự cháy của muối ăn.'
        ],
        correct: 1,
        explain: 'Nước bay hơi khi đun nóng, còn muối ăn không bay hơi nên kết tinh lại thành tinh thể màu trắng.'
      },
      {
        q: 'Để tách hỗn hợp gồm cát lẫn trong nước và hỗn hợp gồm dầu ăn lẫn trong nước, lần lượt cần dùng phương pháp nào?',
        options: [
          'Phương pháp lọc (cát + nước) và phương pháp chiết (dầu ăn + nước).',
          'Đều dùng phương pháp cô cạn.',
          'Phương pháp chiết (cát + nước) và phương pháp lọc (dầu ăn + nước).',
          'Dùng nam châm để tách cả hai.'
        ],
        correct: 0,
        explain: 'Chất rắn không tan (cát) tách bằng lọc; hai chất lỏng không tan vào nhau (dầu và nước) tách bằng phễu chiết.'
      }
    ]
  },
  k7_ion: {
    subtitle: 'KHTN 7 · Bài 6: Tính chất của hợp chất Ion và hợp chất Cộng hóa trị',
    conclusion: 'Hợp chất ion (như NaCl) thường là chất rắn ở nhiệt độ thường, tan tốt trong nước tạo dung dịch dẫn điện; nhiều hợp chất cộng hóa trị (như đường saccharose) tan trong nước nhưng không dẫn điện.',
    nextAction: { lesson: 'k7_namcham', exp: 'tn1', label: 'Sang Bài 18: Từ tính & Nam châm' },
    questions: [
      {
        q: 'Vì sao dung dịch muối ăn (NaCl) làm bóng đèn LED sáng còn dung dịch nước đường thì không?',
        options: [
          'Vì muối ăn là hợp chất ion, khi tan trong nước tạo các ion mang điện (Na⁺, Cl⁻) tự do.',
          'Vì phân tử nước đường quá nặng nên chặn dòng điện.',
          'Vì muối ăn tự phát ra điện năng.',
          'Vì đường không tan được trong nước.'
        ],
        correct: 0,
        explain: 'NaCl được tạo bởi liên kết ion; khi tan trong nước giải phóng các ion dương Na⁺ và ion âm Cl⁻ dẫn điện.'
      },
      {
        q: 'Liên kết ion và liên kết cộng hóa trị được hình thành như thế nào?',
        options: [
          'Liên kết ion do cho–nhận electron; liên kết cộng hóa trị do dùng chung electron.',
          'Cả hai đều chỉ do dùng chung electron.',
          'Liên kết cộng hóa trị chỉ tạo thành giữa các kim loại.',
          'Liên kết ion chỉ có ở chất khí.'
        ],
        correct: 0,
        explain: 'Liên kết ion hình thành bởi lực hút giữa các ion trái dấu (cho–nhận electron); liên kết cộng hóa trị hình thành nhờ cặp electron dùng chung.'
      },
      {
        q: 'Tính chất vật lí phổ biến của chất có liên kết ion (như NaCl) ở điều kiện thường là gì?',
        options: [
          'Chất khí nhẹ, dễ bay hơi ở nhiệt độ phòng.',
          'Chất rắn, khó nóng chảy, khó bay hơi và thường tan tốt trong nước.',
          'Không bao giờ tan trong nước.',
          'Luôn ở thể lỏng có mùi thơm.'
        ],
        correct: 1,
        explain: 'Các hợp chất ion có lực hút tĩnh điện mạnh giữa các ion nên thường là chất rắn, nhiệt độ nóng chảy cao.'
      }
    ]
  },
  k7_namcham: {
    subtitle: 'KHTN 7 · Bài 18: Nam châm và vật liệu có từ tính',
    conclusion: 'Nam châm có hai cực Bắc (N) và Nam (S), có khả năng hút các vật liệu có từ tính như sắt (Fe), thép, nickel, cobalt nhưng không hút phi kim như lưu huỳnh (S).',
    nextAction: { lesson: 'k7_hohap', exp: 'tn1', label: 'Sang Bài 25: Hô hấp tế bào' },
    questions: [
      {
        q: 'Dựa vào tính chất nào mà nam châm tách riêng được bột sắt (Fe) ra khỏi hỗn hợp với bột lưu huỳnh (S)?',
        options: [
          'Bột sắt nhẹ hơn bột lưu huỳnh.',
          'Sắt là vật liệu có từ tính bị nam châm hút, còn lưu huỳnh không có từ tính.',
          'Lưu huỳnh đẩy cực Bắc của nam châm.',
          'Sắt tự bay hơi lên bám vào nam châm.'
        ],
        correct: 1,
        explain: 'Trong hỗn hợp vật lí Fe + S, mỗi chất vẫn giữ nguyên tính chất riêng: Fe có từ tính nên bị nam châm hút sạch.'
      },
      {
        q: 'Khi đưa hai cực của hai thanh nam châm lại gần nhau, tương tác từ xảy ra theo quy luật nào?',
        options: [
          'Các cực cùng tên đẩy nhau, các cực khác tên hút nhau.',
          'Các cực cùng tên hút nhau, các cực khác tên đẩy nhau.',
          'Chỉ có cực Bắc mới hút được vật liệu sắt.',
          'Mọi cực đều luôn đẩy nhau.'
        ],
        correct: 0,
        explain: 'Nam châm có hai cực Bắc (N) – Nam (S); hai cực cùng tên đẩy nhau, hai cực khác tên hút nhau.'
      },
      {
        q: 'Trong các kim loại sau đây, nhóm vật liệu nào có từ tính bị nam châm hút mạnh?',
        options: [
          'Đồng (Cu), nhôm (Al), vàng (Au).',
          'Sắt (Fe), thép, nickel (Ni), cobalt (Co).',
          'Chì (Pb), kẽm (Zn), bạc (Ag).',
          'Thủy tinh, nhựa và gỗ.'
        ],
        correct: 1,
        explain: 'Vật liệu có từ tính gồm sắt, thép, nickel, cobalt; trong nhà máy tái chế thường dùng nam châm lớn để thu gom sắt thép.'
      }
    ]
  },
  k7_hohap: {
    subtitle: 'KHTN 7 · Bài 27: Hô hấp tế bào ở thực vật (hạt nảy mầm)',
    conclusion: 'Hạt đang nảy mầm diễn ra quá trình hô hấp tế bào mạnh mẽ, phân giải chất hữu cơ với sự tham gia của O₂ và thải ra khí CO₂ (làm vẩn đục nước vôi trong) cùng năng lượng.',
    nextAction: { lesson: 'k8_puhh', exp: 'tn1', label: 'Khám phá tiếp Lớp 8' },
    questions: [
      {
        q: 'Hiện tượng nước vôi trong Ca(OH)₂ bị vẩn đục trắng khi dẫn khí từ bình hạt nảy mầm vào chứng minh điều gì?',
        options: [
          'Hạt nảy mầm thải ra khí Oxygen (O₂).',
          'Hạt nảy mầm hô hấp thải ra khí Carbon dioxide (CO₂).',
          'Hạt nảy mầm quang hợp tạo tinh bột.',
          'Hạt nảy mầm hút hết nước vôi trong.'
        ],
        correct: 1,
        explain: 'Khí CO₂ do quá trình hô hấp tế bào thải ra tác dụng với Ca(OH)₂ tạo kết tủa trắng CaCO₃.'
      },
      {
        q: 'Phương trình hóa học giải thích lớp váng trắng đục xuất hiện trên mặt cốc nước vôi trong là gì?',
        options: [
          'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O',
          'O₂ + Ca(OH)₂ → CaO + H₂O₂',
          'H₂O + CaCO₃ → Ca(OH)₂ + CO₂',
          'CO₂ + H₂O → C₆H₁₂O₆ + O₂'
        ],
        correct: 0,
        explain: 'Khí CO₂ phản ứng với dung dịch Ca(OH)₂ tạo chất kết tủa CaCO₃ màu trắng không tan.'
      },
      {
        q: 'Vì sao khi bảo quản hạt giống hoặc nông sản (thóc, đậu, ngô) trong kho, người ta phải phơi khô và giữ nơi thoáng mát?',
        options: [
          'Để hạn chế cường độ hô hấp tế bào, tránh làm hao hụt chất dinh dưỡng và sinh nhiệt làm hỏng hạt.',
          'Để hạt quang hợp mạnh hơn trong bóng tối.',
          'Để hạt hút thêm thật nhiều hơi nước.',
          'Để tăng lượng khí CO₂ làm hạt nảy mầm ngay trong kho.'
        ],
        correct: 0,
        explain: 'Độ ẩm cao và nhiệt độ ấm kích thích hạt hô hấp mạnh, tiêu tốn chất hữu cơ và dễ gây ẩm mốc.'
      }
    ]
  },
  k8_puhh: {
    subtitle: 'KHTN 8 · Bài 2: Phản ứng hóa học (Fe + S → FeS)',
    conclusion: 'Phản ứng hóa học là quá trình biến đổi từ chất này thành chất khác. Khi đun nóng, sắt tác dụng với lưu huỳnh tạo chất mới Iron(II) sulfide (FeS) màu xám đen, không bị nam châm hút.',
    nextAction: { lesson: 'k8_xuctac', exp: 'tn1', label: 'Sang Bài 7: Chất xúc tác' },
    questions: [
      {
        q: 'Dấu hiệu nào chứng tỏ đã xảy ra phản ứng hóa học khi đun nóng hỗn hợp bột Fe và S?',
        options: [
          'Hỗn hợp chỉ nóng lên rồi nguội lại như cũ.',
          'Tạo thành chất rắn màu xám đen (FeS) không còn bị nam châm hút như sắt ban đầu.',
          'Nam châm hút sản phẩm mạnh gấp đôi.',
          'Lưu huỳnh chuyển thành khí Oxygen.'
        ],
        correct: 1,
        explain: 'Phương trình: Fe + S —(t°)→ FeS. Sản phẩm mới FeS không có từ tính chứng tỏ sắt đã biến đổi thành chất khác.'
      },
      {
        q: 'Trong thí nghiệm ở Bài 2, vì sao phải phân biệt trường hợp "nước đá nóng chảy rồi sôi" với "đun bột Fe và S"?',
        options: [
          'Nước đá chuyển thể là biến đổi vật lí (không tạo chất mới), còn Fe + S tạo FeS là biến đổi hóa học (có chất mới).',
          'Cả hai quá trình đều tạo ra chất mới.',
          'Đun bột Fe và S chỉ là biến đổi vật lí.',
          'Nước sôi tạo ra khí oxygen và hydrogen.'
        ],
        correct: 0,
        explain: 'Chuyển thể của nước giữ nguyên bản chất H₂O (biến đổi vật lí), còn phản ứng Fe + S tạo chất mới FeS.'
      },
      {
        q: 'Khi trộn bột sắt và lưu huỳnh theo tỉ lệ khối lượng 7 : 4 nhưng chưa đun nóng, dùng nam châm đưa lại gần sẽ có hiện tượng gì?',
        options: [
          'Không hút được gì cả.',
          'Nam châm hút tách riêng được bột sắt vì chưa xảy ra phản ứng hóa học.',
          'Nam châm hút cả bột lưu huỳnh màu vàng.',
          'Hỗn hợp tự bốc cháy.'
        ],
        correct: 1,
        explain: 'Khi chưa đun nóng, Fe và S mới chỉ là hỗn hợp vật lí nên Fe vẫn giữ nguyên từ tính.'
      }
    ]
  },
  k8_xuctac: {
    subtitle: 'KHTN 8 · Bài 7: Tốc độ phản ứng và chất xúc tác',
    conclusion: 'Chất xúc tác là chất làm tăng tốc độ phản ứng nhưng không bị biến đổi về lượng và chất sau phản ứng: 2H₂O₂ —(MnO₂)→ 2H₂O + O₂↑.',
    nextAction: { lesson: 'k8_acidbase', exp: 'tn1', label: 'Sang Bài 8–9: Acid & Base' },
    questions: [
      {
        q: 'Vai trò của bột đen MnO₂ trong thí nghiệm phân hủy dung dịch H₂O₂ là gì?',
        options: [
          'Là chất xúc tác làm tăng mạnh tốc độ phân hủy H₂O₂ tạo H₂O và khí O₂.',
          'Là chất ức chế làm phản ứng dừng lại.',
          'Là chất đốt cháy ống nghiệm.',
          'Là chất chỉ thị màu.'
        ],
        correct: 0,
        explain: 'MnO₂ là chất xúc tác giúp H₂O₂ phân hủy giải phóng khí O₂ cực nhanh ở ngay nhiệt độ thường.'
      },
      {
        q: 'Phương trình hóa học của phản ứng phân hủy dung dịch hydrogen peroxide (H₂O₂) có xúc tác MnO₂ là gì?',
        options: [
          '2H₂O₂ —(MnO₂)→ 2H₂O + O₂↑',
          'H₂O₂ —(MnO₂)→ H₂↑ + O₂↑',
          '2H₂O₂ + MnO₂ → Mn(OH)₄ + O₂↑',
          'H₂O₂ + H₂O → 2H₂O + H₂↑'
        ],
        correct: 0,
        explain: 'H₂O₂ phân hủy thành nước và khí O₂; chất xúc tác MnO₂ không bị tiêu hao về lượng và chất sau phản ứng.'
      },
      {
        q: 'Ngoài dùng chất xúc tác, những yếu tố nào khác cũng làm tăng tốc độ phản ứng hóa học?',
        options: [
          'Giảm nhiệt độ và giảm nồng độ chất phản ứng.',
          'Tăng nồng độ, tăng nhiệt độ và tăng diện tích bề mặt tiếp xúc của chất rắn.',
          'Đậy kín nắp ống nghiệm và giữ lạnh tuyệt đối.',
          'Pha loãng tối đa dung dịch bằng nước cất.'
        ],
        correct: 1,
        explain: 'Tốc độ phản ứng tăng khi tăng nồng độ, nhiệt độ, diện tích tiếp xúc (nghiền nhỏ) hoặc dùng chất xúc tác phù hợp.'
      }
    ]
  },
  k8_acidbase: {
    subtitle: 'KHTN 8 · Bài 8 & 9: Nhận biết dung dịch Acid và Base',
    conclusion: 'Dung dịch Acid (như HCl) làm giấy quỳ tím chuyển sang màu đỏ. Dung dịch Base/Kiềm (như NaOH) làm giấy quỳ tím chuyển màu xanh và làm Phenolphthalein không màu chuyển sang màu hồng.',
    nextAction: { lesson: 'bai18', exp: 'tn1', label: 'Khám phá tiếp Lớp 9' },
    questions: [
      {
        q: 'Khi nhỏ dung dịch Phenolphthalein không màu vào ống nghiệm chứa dung dịch NaOH, hiện tượng gì xảy ra?',
        options: [
          'Dung dịch vẫn không màu.',
          'Dung dịch chuyển sang màu hồng tươi.',
          'Xuất hiện kết tủa màu đen.',
          'Dung dịch chuyển sang màu vàng lục.'
        ],
        correct: 1,
        explain: 'Dung dịch Base (kiềm) như NaOH làm Phenolphthalein chuyển từ không màu sang màu hồng đặc trưng.'
      },
      {
        q: 'Khi nhỏ vài giọt dung dịch HCl vào ống nghiệm chứa NaOH đã có màu hồng phenolphthalein, hiện tượng nào xảy ra khi acid vừa đủ?',
        options: [
          'Màu hồng nhạt dần rồi mất hẳn do phản ứng trung hòa: NaOH + HCl → NaCl + H₂O.',
          'Màu hồng chuyển sang xanh lam đậm.',
          'Dung dịch sủi bọt khí Cl₂ màu vàng lục.',
          'Xuất hiện kết tủa trắng không tan.'
        ],
        correct: 0,
        explain: 'Phản ứng trung hòa tạo muối NaCl và H₂O có môi trường trung tính nên phenolphthalein trở lại không màu.'
      },
      {
        q: 'Nếu chỉ có một mẩu giấy quỳ tím, có thể phân biệt được hai lọ mất nhãn chứa dung dịch HCl và dung dịch NaOH không?',
        options: [
          'Không thể phân biệt vì cả hai đều không màu.',
          'Có: dung dịch HCl làm quỳ tím hóa đỏ, dung dịch NaOH làm quỳ tím hóa xanh.',
          'Chỉ nhận biết được HCl, còn NaOH không làm đổi màu quỳ.',
          'Cả hai đều làm quỳ tím mất màu hoàn toàn.'
        ],
        correct: 1,
        explain: 'Acid làm quỳ tím hóa đỏ, còn dung dịch kiềm (base tan) làm quỳ tím hóa xanh.'
      }
    ]
  },

  bai18: {
    subtitle: 'Bài 18 · Tính chất chung của kim loại (tr.89)',
    conclusion: 'Kim loại tác dụng với phi kim (như khí chlorine) tạo thành muối: 2Na + Cl₂ —t°→ 2NaCl (trắng) và 2Fe + 3Cl₂ —t°→ 2FeCl₃ (nâu đỏ).',
    nextAction: { lesson: 'bai19', exp: 'tn1', label: 'Sang Bài 19: Dãy hoạt động hóa học' },
    questions: [
      {
        q: 'Đốt nóng đỏ dây sắt lò xo rồi đưa vào bình khí chlorine (Cl₂) tạo thành sản phẩm nào?',
        options: ['Muối NaCl màu trắng.', 'Muối FeCl₃ dạng khói nâu đỏ.', 'Khí H₂ không màu.', 'Dung dịch màu xanh lam.'],
        correct: 1,
        explain: '2Fe + 3Cl₂ —t°→ 2FeCl₃ (iron(III) chloride màu nâu đỏ).'
      },
      {
        q: 'Khi đưa mẩu natri (Na) nóng chảy vào bình chứa khí chlorine (Cl₂) màu vàng lục, hiện tượng và phương trình đúng là gì?',
        options: [
          'Na cháy sáng tạo tinh thể muối NaCl màu trắng: 2Na + Cl₂ —(t°)→ 2NaCl.',
          'Na không phản ứng với khí Cl₂.',
          'Tạo khí H₂ không màu: Na + Cl₂ → NaH + Cl₂.',
          'Tạo kết tủa màu nâu đỏ dưới đáy bình.'
        ],
        correct: 0,
        explain: 'Kim loại Na phản ứng mạnh với phi kim Cl₂ tạo muối ăn NaCl màu trắng: 2Na + Cl₂ —(t°)→ 2NaCl.'
      },
      {
        q: 'Trong thí nghiệm với khí Cl₂ (khí độc màu vàng lục), nguyên tắc an toàn phòng thí nghiệm nào cần tuân thủ?',
        options: [
          'Thực hiện trong tủ hút hoặc đậy kín bình phản ứng ngay sau khi đưa kim loại vào, không hít trực tiếp khí Cl₂.',
          'Mở rộng nắp bình và ghé sát mũi ngửi mùi khí.',
          'Dùng tay không bốc trực tiếp mẩu natri.',
          'Đổ nước vào bình natri ngay khi đang cháy.'
        ],
        correct: 0,
        explain: 'Khí Cl₂ rất độc và ăn mòn đường hô hấp; kim loại Na phải gắp bằng panh, không cầm bằng tay.'
      }
    ]
  },

  bai19: {
    subtitle: 'Bài 19 · Dãy hoạt động hóa học (tr.92–93)',
    conclusion: 'Từ 3 thí nghiệm đối chứng với H₂O, HCl và AgNO₃, ta rút ra thứ tự mức độ hoạt động hóa học giảm dần: Na, Fe, H, Cu, Ag.',
    nextAction: { lesson: 'bai23', exp: 'tn1', label: 'Sang Bài 23: Alkane' },
    questions: [
      {
        q: 'Thứ tự mức độ hoạt động hóa học giảm dần rút ra từ 3 thí nghiệm Bài 19 là gì?',
        options: ['Ag, Cu, H, Fe, Na', 'Na, Fe, H, Cu, Ag', 'Cu, Fe, Na, H, Ag', 'Fe, Na, Cu, Ag, H'],
        correct: 1,
        explain: 'Na phản ứng nước > Fe đẩy H₂ khỏi HCl > H > Cu đẩy Ag khỏi AgNO₃ > Ag.'
      },
      {
        q: 'Phương trình hóa học nào xảy ra ở TN 3 khi nhúng dây đồng vào dung dịch AgNO₃ 2%?',
        options: [
          'Cu + AgNO₃ → CuNO₃ + Ag↓',
          'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓',
          '2Cu + AgNO₃ → Cu₂O + AgNO₃',
          'Không có phản ứng xảy ra vì Ag mạnh hơn Cu.'
        ],
        correct: 1,
        explain: 'Đồng đứng trước bạc nên đẩy bạc ra khỏi dung dịch muối: Cu + 2AgNO₃ → Cu(NO₃)₂ (xanh lam) + 2Ag.'
      },
      {
        q: 'Dãy hoạt động hóa học đầy đủ K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au giúp dự đoán điều gì?',
        options: [
          'Khả năng phản ứng của kim loại với nước, dung dịch acid và dung dịch muối của kim loại khác.',
          'Màu sắc của tất cả các nguyên tố phi kim.',
          'Nhiệt độ sôi của các hydrocarbon.',
          'Cách đọc giá trị trên lực kế.'
        ],
        correct: 0,
        explain: 'Kim loại đứng trước (H) đẩy được H₂ khỏi acid loãng; kim loại đứng trước (trừ K, Na, Ca...) đẩy được kim loại đứng sau khỏi dung dịch muối.'
      }
    ]
  },

  bai30: {
    subtitle: 'Bài 30 · Tinh bột và cellulose (tr.136)',
    conclusion: 'Hồ tinh bột tác dụng với iodine cho màu xanh tím đặc trưng. Khi đun nóng với acid HCl, tinh bột bị thủy phân nên không còn tạo màu xanh tím với iodine.',
    nextAction: { lesson: 'bai31', exp: 'tn1', label: 'Sang Bài 31: Protein' },
    questions: [
      {
        q: 'Vì sao ở TN 2, sau khi đun cách thủy với HCl và nhỏ iodine thì ống nghiệm (1) không xuất hiện màu xanh tím?',
        options: ['Vì iodine bị bay hơi hết.', 'Vì tinh bột trong ống (1) đã bị thủy phân hết dưới tác dụng của acid HCl và nhiệt.', 'Vì hồ tinh bột không phản ứng với iodine.', 'Vì nước sôi làm hỏng ống nghiệm.'],
        correct: 1,
        explain: 'Acid HCl xúc tác cho phản ứng thủy phân tinh bột khi đun nóng nên không còn tinh bột để tạo màu với iodine.'
      },
      {
        q: 'Để nhận biết tinh bột có trong cơm, khoai tây hoặc mặt cắt củ sắn tươi, ta có thể nhỏ thuốc thử nào?',
        options: [
          'Dung dịch phenolphthalein.',
          'Dung dịch iodine (I₂) — sẽ xuất hiện màu xanh tím đặc trưng.',
          'Dung dịch muối ăn NaCl.',
          'Nước vôi trong Ca(OH)₂.'
        ],
        correct: 1,
        explain: 'Tinh bột tác dụng với iodine tạo hợp chất có màu xanh tím đặc trưng.'
      },
      {
        q: 'Sản phẩm cuối cùng của quá trình thủy phân hoàn toàn tinh bột (trong môi trường acid hoặc enzyme) là gì?',
        options: [
          'Acetic acid (CH₃COOH).',
          'Đường glucose (C₆H₁₂O₆).',
          'Khí ethylene (C₂H₄).',
          'Muối NaCl.'
        ],
        correct: 1,
        explain: 'Phản ứng thủy phân hoàn toàn tinh bột (C₆H₁₀O₅)ₙ tạo thành các phân tử đường glucose C₆H₁₂O₆.'
      }
    ]
  },

  bai31: {
    subtitle: 'Bài 31 · Protein (tr.139)',
    conclusion: 'Protein (lòng trắng trứng) bị đông tụ khi gặp acid (HCl) hoặc khi đun nóng nhẹ; khi đốt cháy mạnh có mùi khét đặc trưng.',
    nextAction: { lesson: 'bai18', exp: 'tn1', label: 'Ôn lại từ Bài 18' },
    questions: [
      {
        q: 'Dấu hiệu đặc trưng giúp nhận biết protein khi đốt cháy trên ngọn lửa đèn cồn là gì?',
        options: ['Ngọn lửa màu xanh lam, không mùi.', 'Cháy sém và có mùi khét đặc trưng (như tóc cháy).', 'Tạo lớp bạc sáng bóng.', 'Tỏa mùi thơm như quả chín.'],
        correct: 1,
        explain: 'Khi bị đốt cháy mạnh, protein bị phân hủy tạo ra mùi khét đặc trưng.'
      },
      {
        q: 'Ở ống (1) thêm vài giọt HCl 1 M và ống (2) hơ nóng nhẹ lòng trắng trứng, hiện tượng chung quan sát được là gì?',
        options: [
          'Lòng trắng trứng bị đông tụ thành khối trắng đục.',
          'Lòng trắng trứng bay hơi hết không để lại dấu vết.',
          'Lòng trắng trứng đổi sang màu xanh tím.',
          'Sủi bọt khí H₂ rất mạnh.'
        ],
        correct: 0,
        explain: 'Protein bị đông tụ khi đun nóng hoặc khi tác dụng với acid, base và một số muối.'
      },
      {
        q: 'Cách đơn giản nhất để phân biệt vải tơ tằm/len tự nhiên (chứa protein) với vải sợi nhân tạo (nylon) là gì?',
        options: [
          'Ngâm cả hai vào nước muối.',
          'Đốt một mẩu nhỏ: tơ tằm/len có mùi khét như tóc cháy và tro bóp vỡ vụn, còn sợi tổng hợp vón cục cứng.',
          'Nhỏ giọt dung dịch iodine.',
          'Đưa thanh nam châm lại gần.'
        ],
        correct: 1,
        explain: 'Sợi tơ tằm, len tự nhiên bản chất là protein nên khi đốt có mùi khét đặc trưng (giống tóc/sừng cháy).'
      }
    ]
  },

  vl7_b18: {
    subtitle: 'Vật lí 7 · Bài 18: Nam châm',
    conclusion: 'Kim nam châm đặt tự do trên mũi nhọn khi cân bằng luôn tự định hướng theo phương Bắc – Nam địa lí.',
    nextAction: { lesson: 'vl7_b19', exp: 'tn1', label: 'Sang Bài 19: Từ trường' },
    questions: [
      {
        q: 'Khi đẩy nhẹ kim nam châm tự do lệch đi rồi buông tay, lúc đứng yên kim sẽ chỉ theo hướng nào?',
        options: ['Hướng Đông – Tây.', 'Hướng Bắc – Nam.', 'Một hướng ngẫu nhiên tùy lực đẩy.', 'Đứng yên tại chỗ bị đẩy.'],
        correct: 1,
        explain: 'Do tác dụng từ trường Trái Đất, kim nam châm tự do luôn chỉ theo hướng Bắc – Nam.'
      },
      {
        q: 'Vì sao kim nam châm đặt tự do trên mặt đất luôn chỉ theo hướng Bắc – Nam?',
        options: [
          'Do lực hút của Mặt Trăng.',
          'Do Trái Đất giống như một nam châm khổng lồ có từ trường tác dụng lên kim nam châm.',
          'Do gió thổi theo một chiều cố định.',
          'Do lực đẩy Archimedes của không khí.'
        ],
        correct: 1,
        explain: 'Từ trường Trái Đất tác dụng lực từ lên kim nam châm khiến đầu cực Bắc (N) hướng về cực Bắc địa lí.'
      },
      {
        q: 'Ứng dụng quan trọng nhất của tính chất tự định hướng Bắc – Nam của kim nam châm trong đời sống là gì?',
        options: [
          'Chế tạo la bàn dùng để xác định phương hướng trên biển, rừng núi và hàng không.',
          'Chế tạo nhiệt kế đo thân nhiệt.',
          'Chế tạo phễu chiết tách dầu ăn.',
          'Chế tạo kính lúp soi gân lá.'
        ],
        correct: 0,
        explain: 'La bàn hoạt động dựa trên kim nam châm quay tự do quanh trục thẳng đứng để chỉ hướng Bắc – Nam.'
      }
    ]
  },

  vl7_b19: {
    subtitle: 'Vật lí 7 · Bài 19: Từ trường, Từ phổ & Đường sức từ',
    conclusion: 'Xung quanh dòng điện và nam châm có từ trường. Bên ngoài thanh nam châm, đường sức từ đi ra từ cực Bắc (N) và đi vào cực Nam (S).',
    nextAction: { lesson: 'vl8_b22', exp: 'tn1', label: 'Sang Vật lí 8 · Bài 22' },
    questions: [
      {
        q: 'Ở bên ngoài một thanh nam châm thẳng, các đường sức từ có chiều như thế nào?',
        options: ['Đi ra từ cực Nam (S), đi vào cực Bắc (N).', 'Đi ra từ cực Bắc (N), đi vào cực Nam (S).', 'Song song không cắt vào hai cực.', 'Luôn hướng thẳng lên trên.'],
        correct: 1,
        explain: 'Quy ước chiều đường sức từ theo chiều từ cực Nam đến cực Bắc của kim nam châm thử: đi ra cực Bắc (N) và đi vào cực Nam (S).'
      },
      {
        q: 'Trong thí nghiệm Oersted, hiện tượng kim nam châm đặt dưới dây dẫn AB bị lệch khi đóng công tắc K chứng minh điều gì?',
        options: [
          'Dòng điện chạy qua dây dẫn tạo ra từ trường xung quanh dây dẫn đó.',
          'Dây dẫn đồng là nam châm vĩnh cửu.',
          'Kim nam châm bị nóng lên bởi dòng điện.',
          'Không khí bị nhiễm điện khi đóng khóa K.'
        ],
        correct: 0,
        explain: 'Vùng không gian xung quanh dòng điện tồn tại từ trường có khả năng tác dụng lực từ làm lệch kim nam châm.'
      },
      {
        q: 'Khi quan sát hình ảnh từ phổ tạo bởi mạt sắt trên tấm nhựa, nơi nào có từ trường mạnh hơn?',
        options: [
          'Nơi các đường mạt sắt sắp xếp dày đặc hơn (gần hai cực nam châm).',
          'Nơi hoàn toàn không có mạt sắt.',
          'Ở bốn góc xa nhất của tấm nhựa.',
          'Từ trường ở mọi điểm đều yếu như nhau.'
        ],
        correct: 0,
        explain: 'Quy ước biểu diễn từ trường: chỗ nào đường sức từ (và mạt sắt) dày thì từ trường mạnh, chỗ nào thưa thì từ trường yếu.'
      }
    ]
  },

  vl8_b22: {
    subtitle: 'Vật lí 8 · Bài 22: Mạch điện đơn giản',
    conclusion: 'Một mạch điện đơn giản gồm nguồn điện (pin), thiết bị tiêu thụ (bóng đèn), công tắc và dây nối. Đèn chỉ sáng khi mạch kín và công tắc đóng.',
    nextAction: { lesson: 'vl8_b23', exp: 'tn1', label: 'Sang Bài 23: Tác dụng dòng điện' },
    questions: [
      {
        q: 'Trong mạch điện đơn giản gồm pin, bóng đèn và công tắc, khi nào bóng đèn phát sáng?',
        options: ['Khi dây nối bị hở.', 'Khi mạch điện kín và công tắc đang đóng.', 'Khi công tắc đang mở.', 'Khi tháo pin ra khỏi mạch.'],
        correct: 1,
        explain: 'Dòng điện chỉ chạy qua mạch kín khi công tắc đóng.'
      },
      {
        q: 'Theo quy ước, chiều dòng điện trong mạch điện kín đi theo hướng nào?',
        options: [
          'Từ cực dương (+) của nguồn điện qua dây dẫn và thiết bị tiêu thụ tới cực âm (−).',
          'Từ cực âm (−) qua bóng đèn tới cực dương (+).',
          'Đổi chiều liên tục trong mạch pin một chiều.',
          'Không có chiều xác định.'
        ],
        correct: 0,
        explain: 'Chiều dòng điện quy ước là chiều từ cực dương qua dây dẫn và các dụng cụ điện tới cực âm của nguồn.'
      },
      {
        q: 'Trên thực tế, vì sao trong mạch điện gia đình luôn cần lắp cầu chì hoặc cầu dao tự động (aptomat)?',
        options: [
          'Để tự động ngắt mạch khi dòng điện tăng quá mức (chập mạch/quá tải), bảo vệ an toàn cháy nổ.',
          'Để làm tăng hiệu điện thế của nguồn điện.',
          'Để bóng đèn sáng dù công tắc đang mở.',
          'Để biến đổi dây đồng thành chất cách điện.'
        ],
        correct: 0,
        explain: 'Cầu chì/aptomat ngắt mạch kịp thời khi xảy ra đoản mạch hoặc quá tải, tránh nguy cơ cháy nổ và hư hỏng thiết bị.'
      }
    ]
  },

  vl8_b23: {
    subtitle: 'Vật lí 8 · Bài 23: Tác dụng của dòng điện',
    conclusion: 'Dòng điện có tác dụng nhiệt (nóng dây Nicrom), tác dụng phát sáng (đèn LED chỉ sáng 1 chiều) và tác dụng hóa học (mạ đồng lên cực âm trong dung dịch CuSO₄).',
    nextAction: { lesson: 'vl8_b24', exp: 'tn1', label: 'Sang Bài 24: I và U' },
    questions: [
      {
        q: 'Khi cho dòng điện một chiều chạy qua dung dịch CuSO₄, lớp đồng màu đỏ bám vào điện cực nào?',
        options: ['Thỏi than nối với cực âm của nguồn điện.', 'Thỏi than nối với cực dương của nguồn điện.', 'Không bám vào cực nào.', 'Bám lên vỏ bóng đèn.'],
        correct: 0,
        explain: 'Tác dụng hóa học của dòng điện tách kim loại đồng (Cu) bám vào thỏi than nối với cực âm.'
      },
      {
        q: 'Trong thí nghiệm I (dây Nicrom AB làm cháy đứt mảnh giấy) và thí nghiệm II (đèn LED), hai tác dụng nào của dòng điện được thể hiện?',
        options: [
          'Tác dụng nhiệt (nóng đỏ dây Nicrom) và tác dụng phát sáng (đèn LED chỉ sáng khi mắc đúng chiều).',
          'Tác dụng từ và tác dụng sinh lí.',
          'Chỉ có tác dụng hóa học ở cả hai thí nghiệm.',
          'Dòng điện không làm thay đổi nhiệt độ dây dẫn.'
        ],
        correct: 0,
        explain: 'Dây Nicrom nóng lên đốt cháy giấy minh họa tác dụng nhiệt; đèn LED minh họa tác dụng phát sáng một chiều.'
      },
      {
        q: 'Những thiết bị nào trong gia đình hoạt động dựa trên tác dụng nhiệt và tác dụng hóa học của dòng điện?',
        options: [
          'Bàn là, ấm siêu tốc, bếp điện (tác dụng nhiệt) và công nghệ mạ điện, tinh chế kim loại (tác dụng hóa học).',
          'La bàn từ và kính hiển vi.',
          'Thước đo mm và lực kế lò xo.',
          'Gương phẳng và lăng kính thủy tinh.'
        ],
        correct: 0,
        explain: 'Tác dụng nhiệt ứng dụng vào thiết bị sưởi, nấu; tác dụng hóa học ứng dụng vào mạ điện, nạp ắc quy.'
      }
    ]
  },

  vl8_b24: {
    subtitle: 'Vật lí 8 · Bài 24: Cường độ dòng điện và Hiệu điện thế',
    conclusion: 'Cường độ dòng điện I (đo bằng Ampe kế, đơn vị A) càng lớn thì đèn càng sáng. Hiệu điện thế U (đo bằng Vôn kế, đơn vị V) càng lớn thì tạo ra dòng điện càng mạnh.',
    nextAction: { lesson: 'vl9_b11', exp: 'tn1', label: 'Sang Vật lí 9 · Bài 11' },
    questions: [
      {
        q: 'Để đo cường độ dòng điện và hiệu điện thế, ta dùng lần lượt hai dụng cụ nào?',
        options: ['Vôn kế và Nhiệt kế.', 'Ampe kế và Vôn kế.', 'Cân điện tử và Ampe kế.', 'Vôn kế và Thước đo.'],
        correct: 1,
        explain: 'Ampe kế (A) đo cường độ dòng điện I; Vôn kế (V) đo hiệu điện thế U.'
      },
      {
        q: 'Khi lắp Ampe kế và Vôn kế vào mạch điện, cách mắc đúng là gì?',
        options: [
          'Ampe kế mắc nối tiếp với vật cần đo; Vôn kế mắc song song với hai đầu đoạn mạch cần đo.',
          'Cả hai đều mắc song song.',
          'Cả hai đều mắc nối tiếp.',
          'Chốt (+) của đồng hồ nối thẳng vào cực âm nguồn điện.'
        ],
        correct: 0,
        explain: 'Ampe kế mắc nối tiếp để đo dòng điện chạy qua; Vôn kế mắc song song để đo hiệu điện thế hai đầu vật dẫn (chú ý đúng chốt +, −).'
      },
      {
        q: 'Khi thay nguồn pin từ 1,5 V lên 3,0 V rồi 4,5 V trong cùng một mạch đèn, kết quả quan sát được là gì?',
        options: [
          'Số chỉ vôn kế tăng, số chỉ ampe kế tăng và bóng đèn sáng mạnh hơn.',
          'Đèn tối đi dần khi tăng số pin.',
          'Chỉ số ampe kế giảm về 0.',
          'Độ sáng bóng đèn giữ nguyên không đổi.'
        ],
        correct: 0,
        explain: 'Hiệu điện thế U đặt vào hai đầu bóng đèn càng lớn thì cường độ dòng điện I chạy qua càng lớn và đèn càng sáng.'
      }
    ]
  },

  vl9_b11: {
    subtitle: 'Vật lí 9 · Bài 11: Điện trở & Định luật Ohm',
    conclusion: 'Điện trở R đặc trưng cho sự cản trở dòng điện (đơn vị Ω). Định luật Ohm: Cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế U và tỉ lệ nghịch với điện trở R (I = U / R).',
    nextAction: { lesson: 'vl9_b12', exp: 'tn1', label: 'Sang Bài 12: Mạch nối tiếp, song song' },
    questions: [
      {
        q: 'Theo kết quả Bảng 11.2 với điện trở R = 6 Ω, khi hiệu điện thế U = 9 V thì cường độ dòng điện I bằng bao nhiêu?',
        options: ['0,5 A', '1,0 A', '1,5 A', '2,0 A'],
        correct: 2,
        explain: 'Áp dụng định luật Ohm: I = U / R = 9 / 6 = 1,5 A.'
      },
      {
        q: 'Khi giữ nguyên hiệu điện thế nguồn 12 V và lần lượt thay các điện trở R₁ = 5 Ω, R₂ = 15 Ω, R₃ = 30 Ω nối tiếp bóng đèn, độ sáng đèn thay đổi ra sao?',
        options: [
          'Đèn sáng yếu dần vì điện trở càng lớn thì cản trở dòng điện càng mạnh (I giảm).',
          'Đèn sáng mạnh dần lên.',
          'Độ sáng của đèn không phụ thuộc vào điện trở.',
          'Đèn chỉ sáng khi dùng điện trở R₃ lớn nhất.'
        ],
        correct: 0,
        explain: 'Điện trở R đặc trưng cho mức độ cản trở dòng điện; theo I = U/R, khi R tăng thì cường độ dòng điện giảm.'
      },
      {
        q: 'Biểu thức đúng của Định luật Ohm và công thức phụ thuộc của điện trở dây dẫn đồng chất là gì?',
        options: [
          'I = U / R và R = ρ · l / S',
          'I = U · R và R = ρ · S / l',
          'U = I / R và R = l · S / ρ',
          'R = U · I và I = ρ · l / S'
        ],
        correct: 0,
        explain: 'Định luật Ohm: I = U / R; điện trở dây dẫn tỉ lệ thuận với chiều dài l, tỉ lệ nghịch với tiết diện S: R = ρ · l / S.'
      }
    ]
  },

  vl9_b12: {
    subtitle: 'Vật lí 9 · Bài 12: Đoạn mạch nối tiếp & song song',
    conclusion: 'Đoạn mạch nối tiếp: I = I₁ = I₂. Đoạn mạch song song: I = I₁ + I₂ (như 1,60 A = 0,60 A + 1,00 A).',
    nextAction: { lesson: 'vl7_b18', exp: 'tn1', label: 'Ôn lại Vật lí từ Lớp 7' },
    questions: [
      {
        q: 'Trong thí nghiệm đoạn mạch song song (U = 6 V, R₁ = 10 Ω, R₂ = 6 Ω), cường độ dòng điện mạch chính I bằng bao nhiêu?',
        options: ['0,60 A', '1,00 A', '1,60 A', '0,40 A'],
        correct: 2,
        explain: 'I₁ = 6/10 = 0,60 A; I₂ = 6/6 = 1,00 A ⇒ I = I₁ + I₂ = 1,60 A.'
      },
      {
        q: 'Trong đoạn mạch mắc nối tiếp hai điện trở R₁ = 6 Ω và R₂ = 10 Ω vào nguồn U = 12 V (Bảng 12.1), số chỉ hai ampe kế A₁ và A₂ như thế nào?',
        options: [
          'Bằng nhau tại mọi điểm: I₁ = I₂ = 0,75 A (vì R_tđ = R₁ + R₂ = 16 Ω).',
          'I₁ lớn gấp đôi I₂.',
          'I₁ + I₂ = 0,75 A.',
          'I₂ luôn bằng 0 A.'
        ],
        correct: 0,
        explain: 'Trong đoạn mạch nối tiếp: I = I₁ = I₂ và R_tđ = R₁ + R₂ = 16 Ω ⇒ I = 12 / 16 = 0,75 A.'
      },
      {
        q: 'Vì sao các thiết bị điện trong gia đình (đèn, quạt, tivi) thường được mắc song song vào mạng điện 220 V?',
        options: [
          'Để mỗi thiết bị nhận cùng hiệu điện thế 220 V và hoạt động độc lập (tắt một thiết bị không làm tắt các thiết bị khác).',
          'Để cường độ dòng điện qua mọi thiết bị phải luôn bằng nhau.',
          'Để tăng điện trở tương đương lên cực lớn.',
          'Để khi một bóng đèn hỏng thì cả nhà mất điện theo.'
        ],
        correct: 0,
        explain: 'Mạch song song đảm bảo U = U₁ = U₂ và mỗi nhánh đóng/ngắt độc lập với nhau.'
      }
    ]
  }
};

// =========================================================================
// TRA CỨU NHANH 18 NGUYÊN TỐ HAY GẶP (THÊM TÊN TIẾNG VIỆT DỄ HIỂU)
// =========================================================================
const QUICK_PERIODIC_DATA = [
  { sym: 'H',  Z: 1,  mass: '1',    name: 'Hydrogen (Hiđrô)',     valence: 'I',         group: 'Phi kim',  note: 'Khí nhẹ nhất, cháy nổ tiếng "BỤP!" khi thử bằng que đóm' },
  { sym: 'C',  Z: 6,  mass: '12',   name: 'Carbon (Cacbon)',      valence: 'IV (II)',   group: 'Phi kim',  note: 'Có mặt trong mọi chất hữu cơ (cồn, giấm, đường, tinh bột)' },
  { sym: 'N',  Z: 7,  mass: '14',   name: 'Nitrogen (Nitơ)',      valence: 'III, IV, V', group: 'Phi kim', note: 'Có trong dung dịch ammonia NH₃ (Bài 29) và protein' },
  { sym: 'O',  Z: 8,  mass: '16',   name: 'Oxygen (Oxi)',         valence: 'II',        group: 'Phi kim',  note: 'Duy trì sự cháy; có trong nhóm –OH (cồn) và –COOH (giấm)' },
  { sym: 'Na', Z: 11, mass: '23',   name: 'Sodium (Natri)',       valence: 'I',         group: 'Kim loại kiềm', note: 'Ngâm trong dầu hỏa; phản ứng với cồn tuyệt đối tạo khí H₂ (Bài 26)' },
  { sym: 'Mg', Z: 12, mass: '24',   name: 'Magnesium (Magiê)',    valence: 'II',        group: 'Kim loại', note: 'Tan trong acetic acid 10% và sủi bọt khí H₂ (Bài 27)' },
  { sym: 'Al', Z: 13, mass: '27',   name: 'Aluminium (Nhôm)',     valence: 'III',       group: 'Kim loại', note: 'Kim loại nhẹ, dẻo, dẫn điện và dẫn nhiệt tốt (Bài 18)' },
  { sym: 'S',  Z: 16, mass: '32',   name: 'Sulfur (Lưu huỳnh)',   valence: 'II, IV, VI',group: 'Phi kim',  note: 'Có trong H₂SO₄ đặc làm xúc tác tạo mùi thơm ester (Bài 27)' },
  { sym: 'Cl', Z: 17, mass: '35,5', name: 'Chlorine (Clo)',       valence: 'I',         group: 'Phi kim',  note: 'Khí màu vàng lục tác dụng với Na, Fe tạo muối (Bài 18)' },
  { sym: 'K',  Z: 19, mass: '39',   name: 'Potassium (Kali)',     valence: 'I',         group: 'Kim loại kiềm', note: 'Kim loại rất mạnh, đứng đầu dãy hoạt động hóa học (Bài 19)' },
  { sym: 'Ca', Z: 20, mass: '40',   name: 'Calcium (Canxi)',      valence: 'II',        group: 'Kim loại', note: 'Có trong đá vôi CaCO₃ và cặn ấm đun nước, tan trong giấm ăn (Bài 27)' },
  { sym: 'Fe', Z: 26, mass: '56',   name: 'Iron (Sắt)',           valence: 'II, III',   group: 'Kim loại', note: 'Cháy trong khí chlorine tạo FeCl₃ nâu đỏ; đẩy H₂ khỏi HCl (Bài 18–19)' },
  { sym: 'Cu', Z: 29, mass: '64',   name: 'Copper (Đồng)',        valence: 'II (I)',    group: 'Kim loại', note: 'Bột CuO đen tan trong acetic acid đun nhẹ tạo dung dịch xanh (Bài 27)' },
  { sym: 'Zn', Z: 30, mass: '65',   name: 'Zinc (Kẽm)',           valence: 'II',        group: 'Kim loại', note: 'Tác dụng với dung dịch HCl để điều chế khí H₂ (KHTN 8 · Bài 8)' },
  { sym: 'Br', Z: 35, mass: '80',   name: 'Bromine (Brôm)',       valence: 'I',         group: 'Phi kim',  note: 'Nước bromine mất màu khi dẫn khí ethylene qua (Bài 24)' },
  { sym: 'Ag', Z: 47, mass: '108',  name: 'Silver (Bạc)',         valence: 'I',         group: 'Kim loại', note: 'AgNO₃ 1% + NH₃ 5% + Glucose ở 70–80 °C tạo lớp bạc gương (Bài 29)' },
  { sym: 'I',  Z: 53, mass: '127',  name: 'Iodine (I-ốt)',        valence: 'I',         group: 'Phi kim',  note: 'Nhỏ vào hồ tinh bột tạo màu xanh tím đặc trưng (Bài 30)' },
  { sym: 'Ba', Z: 56, mass: '137',  name: 'Barium (Bari)',        valence: 'II',        group: 'Kim loại', note: 'Thường dùng nhận biết gốc sulfate (tạo kết tủa trắng BaSO₄)' }
];


// =========================================================================
// HƯỚNG DẪN MỤC TIÊU & NỘI DUNG TRƯỚC KHI LÀM THÍ NGHIỆM (DỄ HIỂU CHO HỌC SINH)
// =========================================================================
const EXP_INTRO_BANK = {
  // --- KHTN 6, 7, 8 ---
  k6_oxy_tn1: {
    goal: 'Chứng minh tính chất duy trì sự cháy của khí oxygen (O₂).',
    doing: 'Mở nắp kính đậy bình khí O₂ rồi đưa que đóm còn tàn đỏ vào sâu trong bình.',
    outcome: 'Quan sát que đóm bùng cháy sáng rực, ghi nhớ dấu hiệu nhận biết khí oxygen.'
  },
  k6_dd_tn1: {
    goal: 'Hiểu khái niệm dung dịch, chất tan và dung môi qua thí nghiệm hòa tan.',
    doing: 'Rót 3 mL nước cất vào ống nghiệm rồi thả vài tinh thể thuốc tím (KMnO₄) vào.',
    outcome: 'Thấy thuốc tím tan dần tạo thành dung dịch màu tím hồng đồng nhất.'
  },
  k6_tach_tn1: {
    goal: 'Thực hành phương pháp cô cạn để tách chất rắn tan không bay hơi khỏi dung dịch.',
    doing: 'Rót 2 mL nước muối ăn (NaCl) vào bát sứ rồi đun nóng trên đèn cồn cho nước bay hơi hết.',
    outcome: 'Thu được các tinh thể muối ăn màu trắng ở đáy bát sứ sau khi nước đã bay hơi.'
  },
  k7_ion_tn1: {
    goal: 'So sánh khả năng dẫn điện của dung dịch hợp chất ion và hợp chất cộng hóa trị.',
    doing: 'Lần lượt nhúng bộ đầu đo gắn đèn LED vào cốc nước đường và cốc nước muối ăn (NaCl).',
    outcome: 'Nhận biết nước muối (hợp chất ion) dẫn điện làm sáng đèn LED, còn nước đường thì không.'
  },
  k7_namcham_tn1: {
    goal: 'Vận dụng tính chất từ của sắt để tách chất ra khỏi hỗn hợp rắn.',
    doing: 'Di chuyển thanh nam châm qua đĩa hỗn hợp bột sắt (Fe) và lưu huỳnh (S) rồi đưa sang đĩa sạch.',
    outcome: 'Tách riêng được toàn bộ mạt sắt có từ tính, để lại bột lưu huỳnh màu vàng.'
  },
  k7_hohap_tn1: {
    goal: 'Chứng minh quá trình hô hấp ở hạt nảy mầm thải ra khí carbon dioxide (CO₂).',
    doing: 'Rót 3 mL nước vôi trong Ca(OH)₂ vào ống nghiệm rồi mở khóa van dẫn khí từ bình hạt nảy mầm sang.',
    outcome: 'Quan sát nước vôi trong chuyển vẩn đục trắng, chứng tỏ hạt nảy mầm hô hấp sinh khí CO₂.'
  },
  k8_puhh_tn1: {
    goal: 'Phân biệt biến đổi hóa học (tạo chất mới) với hỗn hợp ban đầu.',
    doing: 'Đun nóng ống nghiệm đựng hỗn hợp bột Fe và S trên đèn cồn rồi dùng nam châm thử lại sản phẩm.',
    outcome: 'Thấy tạo thành chất rắn xám đen Iron(II) sulfide (FeS) không còn bị nam châm hút.'
  },
  k8_xuctac_tn1: {
    goal: 'Tìm hiểu vai trò của chất xúc tác trong việc làm tăng tốc độ phản ứng hóa học.',
    doing: 'Rót 3 mL H₂O₂ 5%, thêm ít bột MnO₂ vào ống nghiệm rồi đưa que đóm còn tàn đỏ lại miệng ống.',
    outcome: 'Quan sát bọt khí O₂ thoát ra mãnh liệt làm bùng cháy que đóm nhờ xúc tác MnO₂.'
  },
  k8_acidbase_tn1: {
    goal: 'Sử dụng giấy quỳ tím và phenolphthalein để nhận biết dung dịch acid và base.',
    doing: 'Nhúng giấy quỳ tím vào ống HCl và NaOH, sau đó nhỏ dung dịch phenolphthalein vào ống NaOH.',
    outcome: 'Ghi nhớ: acid (HCl) làm quỳ hóa đỏ; base (NaOH) làm quỳ hóa xanh và phenolphthalein hóa hồng.'
  },

  // --- HÓA HỌC 9 ---
  bai18_tn1: {
    goal: 'Tìm hiểu phản ứng của kim loại natri (Na) với phi kim là khí chlorine (Cl₂).',
    doing: 'Đun nóng chảy mẩu natri trên đèn cồn rồi đưa nhanh vào bình đựng khí chlorine màu vàng lục.',
    outcome: 'Nhận biết kim loại tác dụng với phi kim tạo thành muối (Na cháy sáng tạo muối ăn NaCl màu trắng).'
  },
  bai18_tn2: {
    goal: 'Tìm hiểu phản ứng của kim loại sắt (Fe) với khí chlorine (Cl₂) ở nhiệt độ cao.',
    doing: 'Đốt nóng đỏ đầu dây sắt hình lò xo trên ngọn lửa đèn cồn rồi đưa nhanh vào bình khí chlorine.',
    outcome: 'Quan sát sắt cháy sáng tạo khói màu nâu đỏ (muối FeCl₃) để thấy tính chất chung của kim loại khi gặp phi kim.'
  },
  bai19_tn1: {
    goal: 'So sánh mức độ hoạt động hóa học của ba kim loại Na, Fe, Cu khi cho vào nước.',
    doing: 'Lần lượt thả mẩu Na vào chậu nước, đinh sắt vào ống (1) và dây đồng vào ống (2) đựng nước.',
    outcome: 'Thấy chỉ có Na phản ứng mạnh với nước ở nhiệt độ thường, từ đó xếp Na hoạt động mạnh hơn Fe và Cu.'
  },
  bai19_tn2: {
    goal: 'So sánh mức độ hoạt động hóa học của sắt (Fe) và đồng (Cu) với dung dịch acid HCl.',
    doing: 'Thả đinh sắt và dây đồng vào hai ống nghiệm riêng biệt chứa cùng một lượng dung dịch HCl.',
    outcome: 'Quan sát sắt đẩy được khí hydrogen (H₂) còn đồng thì không, rút ra thứ tự Fe > H > Cu.'
  },
  bai19_tn3: {
    goal: 'So sánh mức độ hoạt động hóa học của đồng (Cu) và bạc (Ag).',
    doing: 'Nhúng dây đồng uốn hình lò xo vào ống nghiệm đựng dung dịch muối bạc nitrate (AgNO₃ 2%).',
    outcome: 'Quan sát lớp bạc bám trên dây đồng và dung dịch hóa xanh lam để rút ra Cu hoạt động mạnh hơn Ag.'
  },
  bai23_tn1: {
    goal: 'Tìm hiểu sản phẩm sinh ra khi đốt cháy khí butane (có trong bật lửa gas).',
    doing: 'Đốt bật lửa dưới bình tam giác úp ngược cho thành bình mờ hơi nước, rồi quay xuôi bình, rót nước vôi trong và lắc đều.',
    outcome: 'Chứng minh đốt cháy alkane (butane) tạo ra hơi nước (H₂O) và khí carbon dioxide (CO₂ làm đục nước vôi trong).'
  },
  bai24_tn1: {
    goal: 'Điều chế khí ethylene (C₂H₄) và quan sát tính chất dễ cháy của nó.',
    doing: 'Đun nóng hỗn hợp cồn và acid H₂SO₄ để tạo khí ethylene rồi đốt khí thoát ra ở đầu ống vuốt nhọn.',
    outcome: 'Nhận biết ethylene cháy sáng và tỏa nhiệt giống nhiều nhiên liệu hydrocarbon khác.'
  },
  bai24_tn2: {
    goal: 'Kiểm chứng phản ứng đặc trưng của khí ethylene với nước bromine.',
    doing: 'Dẫn khí ethylene sục qua ống nghiệm đang chứa dung dịch nước bromine màu da cam.',
    outcome: 'Quan sát nước bromine nhạt màu rồi mất màu hoàn toàn — dấu hiệu nhận biết hợp chất có liên kết đôi như ethylene.'
  },
  bai26_tn1: {
    goal: 'Quan sát phản ứng cháy của cồn (ethylic alcohol) và ghi nhớ quy tắc an toàn khi đốt cồn.',
    doing: 'Rót đúng khoảng 1 mL cồn vào bát sứ rồi dùng que đóm dài châm lửa, đo nhiệt độ gần ngọn lửa.',
    outcome: 'Biết cồn cháy với ngọn lửa xanh lam, tỏa nhiều nhiệt và không bao giờ rót thêm cồn khi lửa đang cháy.'
  },
  bai26_tn2: {
    goal: 'Tìm hiểu phản ứng giữa kim loại natri (Na) với ethylic alcohol nguyên chất.',
    doing: 'Rót 5 mL ethylic alcohol vào ống nghiệm, dùng panh thả mẩu natri nhỏ vào và thử khí thoát ra.',
    outcome: 'Thấy natri tan dần và sủi bọt khí không màu (khí H₂), hiểu đặc điểm riêng của nhóm –OH trong phân tử cồn.'
  },
  bai27_t1: {
    goal: 'Kiểm tra xem dung dịch giấm (acetic acid) có làm đổi màu chất chỉ thị không.',
    doing: 'Nhỏ vài giọt dung dịch acetic acid 10% lên mẩu giấy quỳ tím.',
    outcome: 'Nhận biết acetic acid làm giấy quỳ tím hóa đỏ giống như các dung dịch acid khác.'
  },
  bai27_t2: {
    goal: 'Quan sát phản ứng của acetic acid với kim loại magnesium (Mg).',
    doing: 'Cho mảnh Mg và 2 mL dung dịch acetic acid 10% vào ống nghiệm.',
    outcome: 'Thấy mảnh Mg tan dần và có bọt khí H₂ thoát ra — chứng minh tính acid của acetic acid.'
  },
  bai27_t3: {
    goal: 'Tìm hiểu phản ứng của acetic acid với bột đồng(II) oxide (CuO) màu đen.',
    doing: 'Cho bột CuO vào ống nghiệm, thêm 2 mL acetic acid rồi đun nhẹ trên đèn cồn.',
    outcome: 'Quan sát bột đen CuO tan dần tạo dung dịch màu xanh lam đặc trưng của muối đồng.'
  },
  bai27_t4: {
    goal: 'Quan sát phản ứng trung hòa giữa acetic acid và dung dịch base NaOH.',
    doing: 'Nhỏ từ từ acetic acid vào ống nghiệm chứa NaOH đã pha hồng bằng phenolphthalein.',
    outcome: 'Thấy màu hồng nhạt dần rồi mất hẳn khi acid trung hòa hết base tạo muối và nước.'
  },
  bai27_t5: {
    goal: 'Tìm hiểu phản ứng của acetic acid với đá vôi (CaCO₃) và liên hệ cách tẩy cặn ấm đun nước.',
    doing: 'Cho mẩu đá vôi đập nhỏ vào ống nghiệm rồi rót dung dịch acetic acid vào.',
    outcome: 'Quan sát đá vôi tan dần, sủi bọt khí CO₂ mạnh — giải thích vì sao giấm ăn tẩy được cặn vôi.'
  },
  bai27_t6: {
    goal: 'Quan sát phản ứng tạo chất có mùi thơm (ester) từ acetic acid và cồn.',
    doing: 'Trộn acetic acid, cồn và vài giọt H₂SO₄ đặc làm xúc tác rồi đun nóng nhẹ.',
    outcome: 'Nhận biết phản ứng giữa acid và alcohol tạo ra chất lỏng có mùi thơm dễ chịu.'
  },
  bai29_t1: {
    goal: 'Tìm hiểu phản ứng tráng bạc đặc trưng của đường glucose.',
    doing: 'Pha dung dịch AgNO₃ 1% với NH₃ 5% đến trong suốt, thêm glucose 10% rồi đặt ống nghiệm vào cốc nước nóng 70–80 °C.',
    outcome: 'Quan sát lớp bạc sáng bóng bám trên thành ống nghiệm — cơ sở ứng dụng glucose để tráng gương soi.'
  },
  bai29_t2: {
    goal: 'So sánh khả năng tráng bạc trực tiếp của đường glucose và đường mía (saccharose).',
    doing: 'Đặt cùng lúc hai ống nghiệm chứa glucose và saccharose với thuốc thử vào cốc nước nóng 70–80 °C.',
    outcome: 'Phân biệt được hai loại đường: glucose tráng bạc trực tiếp, còn saccharose thì không.'
  },
  bai30_tn1: {
    goal: 'Nhận biết hồ tinh bột bằng dung dịch iodine.',
    doing: 'Rót 5 mL hồ tinh bột vào ống nghiệm rồi dùng ống nhỏ giọt nhỏ vài giọt dung dịch iodine vào.',
    outcome: 'Ghi nhớ dấu hiệu nhận biết tinh bột: gặp iodine lập tức chuyển sang màu xanh tím đặc trưng.'
  },
  bai30_tn2: {
    goal: 'Chứng minh tinh bột bị thủy phân khi đun nóng có mặt dung dịch acid HCl.',
    doing: 'Chuẩn bị 2 ống hồ tinh bột (ống 1 thêm HCl 2 M, ống 2 giữ nguyên), đun cách thủy trong nước sôi rồi để nguội và nhỏ iodine.',
    outcome: 'So sánh 2 ống: ống (1) không hóa xanh tím do tinh bột đã bị thủy phân hết, ống (2) vẫn hóa xanh tím.'
  },
  bai31_tn1: {
    goal: 'Tìm hiểu tính chất đông tụ và dấu hiệu nhận biết khi đốt cháy protein (lòng trắng trứng).',
    doing: 'Thử 3 ống đựng lòng trắng trứng: ống (1) thêm HCl 1 M, ống (2) hơ nóng nhẹ, ống (3) đun nóng mạnh trên đèn cồn.',
    outcome: 'Rút ra protein bị đông tụ khi gặp acid hoặc nhiệt độ cao, và khi cháy có mùi khét đặc trưng.'
  },

  // --- VẬT LÍ 7 ---
  vl7_b18_tn1: {
    goal: 'Tìm hiểu khả năng tự định hướng của kim nam châm tự do.',
    doing: 'Đẩy nhẹ cho kim nam châm đặt cân bằng trên mũi nhọn quay lệch đi một góc rồi buông tay quan sát.',
    outcome: 'Nhận ra khi đứng cân bằng tự do, kim nam châm luôn tự quay về đúng hướng Bắc – Nam.'
  },
  vl7_b19_tn1: {
    goal: 'Chứng minh xung quanh dây dẫn có dòng điện tồn tại từ trường (thí nghiệm Oersted).',
    doing: 'Đóng công tắc K để cho dòng điện chạy qua dây dẫn AB đặt song song phía trên kim nam châm.',
    outcome: 'Thấy kim nam châm bị lệch khỏi vị trí ban đầu khi có dòng điện, chứng tỏ dòng điện sinh ra từ trường.'
  },
  vl7_b19_tn2: {
    goal: 'Tạo và quan sát hình ảnh trực quan của từ trường quanh thanh nam châm (từ phổ).',
    doing: 'Đặt tấm nhựa trong lên thanh nam châm thẳng, rắc đều một lớp mạt sắt mỏng rồi gõ nhẹ vào tấm nhựa.',
    outcome: 'Quan sát các mạt sắt xếp thành đường cong nối hai cực, dày đặc ở gần hai cực nam châm.'
  },
  vl7_b19_tn3: {
    goal: 'Vẽ đường sức từ và xác định chiều của đường sức từ quanh thanh nam châm.',
    doing: 'Tô dọc theo các đường mạt sắt rồi di chuyển kim nam châm nhỏ qua các vị trí trên đường sức từ.',
    outcome: 'Rút ra quy ước chiều đường sức từ bên ngoài thanh nam châm: đi ra từ cực Bắc (N) và đi vào cực Nam (S).'
  },

  // --- VẬT LÍ 8 ---
  vl8_b22_tn1: {
    goal: 'Biết cách nối mạch điện đơn giản và điều kiện để bóng đèn phát sáng.',
    doing: 'Nối kín dây dẫn giữa pin, bóng đèn và công tắc K rồi bấm đóng công tắc.',
    outcome: 'Hiểu rằng bóng đèn chỉ sáng khi mạch điện được nối kín và công tắc ở trạng thái đóng.'
  },
  vl8_b23_tn1: {
    goal: 'Quan sát tác dụng nhiệt của dòng điện khi chạy qua dây dẫn.',
    doing: 'Đóng công tắc K để dòng điện từ nguồn 9 V chạy qua dây hợp kim Nicrom AB đang vắt mảnh giấy.',
    outcome: 'Thấy dây dẫn nóng đỏ lên làm cháy đứt mảnh giấy — minh họa tác dụng nhiệt (ứng dụng trong bàn là, bếp điện).'
  },
  vl8_b23_tn2: {
    goal: 'Tìm hiểu tác dụng phát sáng và tính chất chỉ dẫn điện một chiều của đèn LED.',
    doing: 'Đóng công tắc K cho đèn LED phát sáng, sau đó chạm đảo ngược hai cực của đèn LED để kiểm tra.',
    outcome: 'Nhận biết đèn LED chỉ phát sáng khi mắc đúng chiều dòng điện, đảo ngược cực đèn sẽ tắt.'
  },
  vl8_b23_tn3: {
    goal: 'Quan sát tác dụng hóa học của dòng điện khi chạy qua dung dịch muối đồng (CuSO₄).',
    doing: 'Đóng công tắc K cấp nguồn 6 V đi qua bình dung dịch CuSO₄ có nhúng hai thỏi than.',
    outcome: 'Thấy bóng đèn sáng và một lớp đồng màu đỏ bám vào thỏi than nối cực âm — cơ sở của kĩ thuật mạ điện.'
  },
  vl8_b24_tn1: {
    goal: 'Tìm hiểu mối liên hệ giữa cường độ dòng điện (I) và độ sáng của bóng đèn.',
    doing: 'Đóng công tắc K rồi kéo con chạy biến trở qua lại để theo dõi số chỉ ampe kế và độ sáng đèn.',
    outcome: 'Rút ra: cường độ dòng điện chạy qua đèn càng lớn (số chỉ ampe kế càng cao) thì đèn sáng càng mạnh.'
  },
  vl8_b24_tn2: {
    goal: 'Tìm hiểu ảnh hưởng của hiệu điện thế (U) đến dòng điện chạy trong mạch.',
    doing: 'Đóng công tắc K và lần lượt đổi nguồn pin 1,5 V → 3,0 V → 4,5 V, quan sát vôn kế, ampe kế và đèn.',
    outcome: 'Thấy hiệu điện thế nguồn càng lớn thì dòng điện qua đèn càng mạnh và bóng đèn càng sáng.'
  },

  // --- VẬT LÍ 9 ---
  vl9_b11_tn1: {
    goal: 'Hiểu khái niệm điện trở — đại lượng đặc trưng cho mức độ cản trở dòng điện.',
    doing: 'Đóng công tắc K rồi lần lượt thay 3 điện trở R₁ (5 Ω), R₂ (15 Ω), R₃ (30 Ω) vào mạch và xem độ sáng đèn.',
    outcome: 'Nhận thấy với cùng một nguồn điện, điện trở càng lớn thì dòng điện càng nhỏ và đèn càng tối.'
  },
  vl9_b11_tn2: {
    goal: 'Khảo sát sự phụ thuộc của cường độ dòng điện (I) vào hiệu điện thế (U) để rút ra Định luật Ohm.',
    doing: 'Đóng K và chỉnh biến trở qua các mốc U = 0, 3, 6, 9, 12 V, ghi lại số chỉ ampe kế I vào Bảng 11.2.',
    outcome: 'Rút ra Định luật Ohm: I tỉ lệ thuận với U và tỉ lệ nghịch với điện trở R (I = U / R).'
  },
  vl9_b12_tn1: {
    goal: 'Tìm hiểu đặc điểm của cường độ dòng điện trong đoạn mạch mắc nối tiếp.',
    doing: 'Đóng K và lần lượt thử 3 cặp điện trở nối tiếp (R₁ & R₂, R₁ & R₃, R₂ & R₃), so sánh số chỉ 2 ampe kế A₁ và A₂.',
    outcome: 'Chứng minh trong đoạn mạch nối tiếp, cường độ dòng điện có giá trị như nhau tại mọi điểm: I = I₁ = I₂.'
  },
  vl9_b12_tn2: {
    goal: 'Tìm hiểu mối liên hệ giữa cường độ dòng điện mạch chính và các mạch rẽ trong đoạn mạch song song.',
    doing: 'Đóng K với nguồn 6 V và hai nhánh R₁ = 10 Ω, R₂ = 6 Ω, đọc số chỉ của 3 ampe kế A, A₁, A₂.',
    outcome: 'Rút ra trong đoạn mạch song song, dòng điện mạch chính bằng tổng các dòng điện mạch rẽ: I = I₁ + I₂.'
  }
};
