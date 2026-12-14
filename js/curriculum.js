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
    <div style="display:inline-flex;align-items:center;justify-content:center;padding:12px;border-radius:24px;border:1px solid var(--divider);background:var(--surface-card);">
      <img src="assets/ryo-sketch.png" alt="Đang phát triển" class="ryo-sketch-img" />
    </div>`;
}

// =========================================================================
// MẸO AN TOÀN & ĐIỀU THÚ VỊ (16 TÌNH HUỐNG TRONG BÀI 26, BÀI 27, BÀI 29)
// =========================================================================
const EASTER_EGGS = [
  // Bài 26 (9)
  {
    id: 'lighter_in_fire', lesson: 'Bài 26', isHazard: true,
    title: 'Nguy cơ nổ bật lửa gas',
    hint: 'Bài 26 (TN 1): Đưa bật lửa vào bát cồn đang cháy thì sao?',
    desc: 'Bật lửa gặp nhiệt độ cao sẽ làm khí gas bên trong nóng lên đột ngột và phát nổ rất nguy hiểm. Khi đốt cồn luôn dùng que đóm dài.'
  },
  {
    id: 'pour_on_fire', lesson: 'Bài 26', isHazard: true,
    title: 'Cháy lan ngược vào chai cồn',
    hint: 'Bài 26 (TN 1): Rót thêm cồn khi bát sứ đang bốc cháy...',
    desc: 'Tuyệt đối không rót thêm cồn khi đang có lửa: hơi cồn bốc lên sẽ dẫn ngọn lửa cháy ngược thẳng vào chai cồn!'
  },
  {
    id: 'crack_thermo', lesson: 'Bài 26', isHazard: true,
    title: 'Vỡ nhiệt kế do quá nóng',
    hint: 'Bài 26 (TN 1): Nhiệt kế chỉ đo tối đa 100°C, nếu hơ trực tiếp trên lửa?',
    desc: 'Vượt quá 100°C làm chất lỏng bên trong nhiệt kế giãn nở quá mức và làm vỡ ống thủy tinh.'
  },
  {
    id: 'alcohol_neck_flash', lesson: 'Bài 26', isHazard: true,
    title: 'Bắt lửa hơi cồn ở miệng chai',
    hint: 'Bài 26: Chai cồn mở nắp mà đưa lửa lại gần miệng chai...',
    desc: 'Ethylic alcohol dễ bay hơi; hơi cồn thoát ra ở miệng chai đang mở sẽ bắt lửa ngay lập tức. Hãy đậy nắp ngay sau khi rót xong.'
  },
  {
    id: 'sodium_oil_flare', lesson: 'Bài 26', isHazard: true,
    title: 'Dầu hỏa ngâm natri bốc cháy',
    hint: 'Bài 26 (TN 2): Lọ natri mở nắp có dầu hỏa — thử đưa lửa lại gần?',
    desc: 'Kim loại natri (Na) được ngâm trong dầu hỏa để tránh hơi ẩm không khí; dầu hỏa rất dễ bốc cháy nếu gặp lửa!'
  },
  {
    id: 'dry_tube_clink', lesson: 'Bài 26', isHazard: false,
    title: 'Ống nghiệm khô chưa có cồn',
    hint: 'Bài 26 (TN 2): Thả mẩu natri vào ống nghiệm khi chưa rót cồn...',
    desc: 'Chưa có ethylic alcohol tuyệt đối bên trong nên mẩu natri (Na) chỉ nằm yên dưới đáy ống nghiệm khô.'
  },
  {
    id: 'tube_alcohol_overflow', lesson: 'Bài 26', isHazard: true,
    title: 'Rót quá đầy ống nghiệm',
    hint: 'Bài 26 (TN 2): Dốc chai cồn tuyệt đối quá lâu vào ống nghiệm?',
    desc: 'Chỉ nên lấy đúng khoảng 5 mL theo sách giáo khoa. Rót quá đầy sẽ làm cồn tràn ra mặt bàn rất dễ cháy.'
  },
  {
    id: 'tube_heated_boil', lesson: 'Bài 26', isHazard: true,
    title: 'Cồn sôi nhanh ở 78,3 °C',
    hint: 'Bài 26 (TN 2): Hơ lửa dưới đáy ống nghiệm đang chứa cồn...',
    desc: 'Ethylic alcohol sôi rất sớm (78,3 °C) nên bốc hơi mạnh ra miệng ống và dễ bắt lửa. Phản ứng với natri không cần đun nóng.'
  },
  {
    id: 'bench_alcohol_spill', lesson: 'Bài 26', isHazard: true,
    title: 'Tràn cồn ra mặt bàn',
    hint: 'Bài 26: Đổ cồn tràn bát sứ hoặc đổ lệch ra mặt bàn...',
    desc: 'Vũng cồn đổ ra bàn bay hơi rất nhanh và sẽ bùng cháy lan rộng nếu gần nguồn lửa.'
  },
  // Bài 27 (4)
  {
    id: 'cuo_no_heat', lesson: 'Bài 27', isHazard: false,
    title: 'Cần đun nhẹ để CuO tan nhanh',
    hint: 'Bài 27 (Phép thử 3): Cho bột CuO vào acetic acid mà chưa đun nóng...',
    desc: 'Ở nhiệt độ thường, bột CuO phản ứng rất chậm. Khi đun nhẹ trên đèn cồn, bột đen tan dần tạo dung dịch màu xanh lam.'
  },
  {
    id: 'phenolph_in_acid', lesson: 'Bài 27', isHazard: false,
    title: 'Phenolphthalein cần gặp base NaOH mới hóa hồng',
    hint: 'Bài 27 (Phép thử 4): Nhỏ phenolphthalein khi trong ống chưa có NaOH...',
    desc: 'Phenolphthalein chỉ chuyển sang màu hồng khi gặp dung dịch base (như NaOH), còn khi chưa có NaOH sẽ không đổi màu.'
  },
  {
    id: 'acid_excess_fizz', lesson: 'Bài 27', isHazard: false,
    title: 'Cách dùng giấm ăn tẩy cặn ấm đun nước',
    hint: 'Bài 27 (Phép thử 5): Hòa tan hết đá vôi CaCO₃ trong acetic acid...',
    desc: 'Giấm ăn có chứa acetic acid nên hòa tan được lớp cặn đá vôi CaCO₃ bám ở đáy và thành ấm đun nước.'
  },
  {
    id: 'ester_no_h2so4', lesson: 'Bài 27', isHazard: false,
    title: 'Cần vài giọt H₂SO₄ đặc làm xúc tác',
    hint: 'Bài 27 (Mục 6): Đun rượu với acetic acid khi chưa nhỏ H₂SO₄ đặc...',
    desc: 'Phản ứng tạo mùi thơm ester cần vài giọt H₂SO₄ đặc làm xúc tác và đun nóng mới tạo ra mùi thơm rõ rệt.'
  },
  // Bài 29 (3)
  {
    id: 'silver_no_nh3', lesson: 'Bài 29', isHazard: false,
    title: 'Chưa nhỏ đủ NH₃ để kết tủa tan hết',
    hint: 'Bài 29 (TN 1): Cho glucose vào khi chưa nhỏ đủ NH₃ 5%...',
    desc: 'Phải nhỏ từ từ NH₃ 5% và lắc đều đến khi kết tủa tan hoàn toàn thành dung dịch trong suốt rồi mới thêm glucose 10%.'
  },
  {
    id: 'silver_shake_disturb', lesson: 'Bài 29', isHazard: false,
    title: 'Phải để yên ống nghiệm trong nước nóng',
    hint: 'Bài 29 (TN 1): Nhấc hoặc lắc ống nghiệm khi bạc đang bám lên thành ống...',
    desc: 'Sách giáo khoa lưu ý đặt ống nghiệm vào cốc nước nóng (70–80 °C) và để yên khoảng 5 phút để bạc bám đều thành lớp gương sáng.'
  },
  {
    id: 'silver_mirror_master', lesson: 'Bài 29', isHazard: false,
    title: 'Tráng gương bạc thành công',
    hint: 'Bài 29 (TN 1): Ngâm ống nghiệm trong nước nóng 70–80 °C cho đến khi phủ kín gương bạc...',
    desc: 'Lớp bạc kim loại sáng bóng bám đều lên thành ống nghiệm — đây là cách ứng dụng glucose để tráng gương soi!'
  }
];

// =========================================================================
// CHƯƠNG TRÌNH KHTN THCS (LỚP 6 – 9 · KẾT NỐI TRI THỨC)
// Bám sát 100% file "Thí_Nghiệm_Hóa_Học_9.docx" (9 bài thực hành = 14 TN, 10 bài lý thuyết)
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
      subtitle: '3 thí nghiệm thực hành trọng tâm: Tính dẫn điện hợp chất Ion, Tách sắt bằng nam châm và Hô hấp thải khí CO₂.'
    },
    {
      grade: 8,
      label: 'Lớp 8',
      status: 'ready',
      title: 'Khoa học tự nhiên 8 · Kết nối tri thức',
      subtitle: '3 thí nghiệm Hóa học trọng tâm: Phản ứng hóa học tạo FeS, Chất xúc tác MnO₂ và Nhận biết Acid – Base.'
    },
    {
      grade: 9,
      label: 'Lớp 9',
      status: 'ready',
      title: 'Khoa học tự nhiên 9 · Kết nối tri thức',
      subtitle: 'Tổng hợp đầy đủ 9 bài thí nghiệm (14 thí nghiệm) và 10 bài lý thuyết Hóa học lớp 9.'
    }
  ],

  labLessons: [
    // ================= KHỐI 6 (3 SẴN SÀNG + 5 ĐANG HOÀN THIỆN) =================
    {
      id: 'k6_b3', grade: 6, code: 'KHTN 6 · Bài 3', title: 'Sử dụng kính lúp & kính hiển vi quang học', expCount: '2 hoạt động', status: 'wip',
      sgkRef: 'Thực hành Bài 3 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng quan sát gân lá bằng kính lúp cầm tay và tiêu bản tế bào vảy hành dưới kính hiển vi quang học.',
      wipExperiments: [
        'HĐ 1: Dùng kính lúp cầm tay quan sát chi tiết gân lá cây và các vật nhỏ trong tự nhiên.',
        'HĐ 2: Điều chỉnh ốc sơ cấp, vi cấp trên kính hiển vi quang học để quan sát rõ tế bào biểu bì vảy hành.'
      ]
    },
    {
      id: 'k6_b8', grade: 6, code: 'KHTN 6 · Bài 8', title: 'Các thể cơ bản & Tính chất của chất', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động thực hành Bài 8 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện bộ thí nghiệm theo dõi sự nóng chảy của nến (paraffin) và đo nhiệt độ sôi của nước bằng nhiệt kế.',
      wipExperiments: [
        'TN 1: Đun nóng chảy paraffin trong bát sứ và để nguội → quan sát sự chuyển thể rắn ⇌ lỏng (biến đổi vật lí).',
        'TN 2: Đun sôi nước cất và dùng nhiệt kế theo dõi nhiệt độ tăng dần rồi giữ không đổi ở 100 °C trong suốt thời gian sôi.'
      ]
    },
    {
      id: 'k6_oxy', grade: 6, code: 'KHTN 6 · Bài 11', title: 'Oxygen và không khí', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Thử khí Oxygen (O₂)', fullLabel: 'Thí nghiệm · Que đóm tàn đỏ bùng cháy trong bình khí Oxygen', quizKey: 'k6_oxy', poeKey: 'k6_oxy' }
      ]
    },
    {
      id: 'k6_b12', grade: 6, code: 'KHTN 6 · Bài 12', title: 'Một số vật liệu thông dụng', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động khám phá Bài 12 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm khảo sát tính dẫn nhiệt và khả năng bị ăn mòn của kim loại, nhựa, thủy tinh, cao su, gỗ.',
      wipExperiments: [
        'TN 1: Nhúng đồng thời thìa kim loại, nhựa, gỗ, sứ vào cốc nước nóng để so sánh tính dẫn nhiệt.',
        'TN 2: Khảo sát tác động của giấm ăn/môi trường ẩm lên đinh sắt, mảnh nhựa, cao su và thủy tinh.'
      ]
    },
    {
      id: 'k6_b13', grade: 6, code: 'KHTN 6 · Bài 13', title: 'Một số nguyên liệu (Đá vôi CaCO₃)', expCount: '1 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động thực hành Bài 13 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm nhận biết tính chất của nguyên liệu đá vôi khi nhỏ giọt acid loãng/giấm ăn.',
      wipExperiments: [
        'TN 1: Nhỏ vài giọt dung dịch HCl loãng (hoặc giấm ăn) lên mẫu đá vôi → bề mặt đá vôi sủi bọt khí mạnh.'
      ]
    },
    {
      id: 'k6_b15', grade: 6, code: 'KHTN 6 · Bài 15–17', title: 'Huyền phù, Nhũ tương · Lọc & Chiết', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Thực hành Bài 16 & Bài 17 · SGK KHTN 6 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng tách chất không tan bằng phễu lọc giấy và tách hai chất lỏng không tan vào nhau bằng phễu chiết.',
      wipExperiments: [
        'TN 1 (Phương pháp lọc): Dùng phễu và giấy lọc tách riêng bột đá/cát không tan ra khỏi nước để thu nước trong.',
        'TN 2 (Phương pháp chiết): Dùng phễu chiết mở khóa tách riêng lớp nước ở dưới và lớp dầu ăn nổi ở trên.'
      ]
    },
    {
      id: 'k6_dd', grade: 6, code: 'KHTN 6 · Bài 16', title: 'Hỗn hợp các chất & Dung dịch', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Hòa tan Thuốc tím', fullLabel: 'Thí nghiệm · Hòa tan thuốc tím KMnO₄ vào nước tạo dung dịch đồng nhất', quizKey: 'k6_dd', poeKey: 'k6_dd' }
      ]
    },
    {
      id: 'k6_tach', grade: 6, code: 'KHTN 6 · Bài 17', title: 'Tách chất khỏi hỗn hợp (Cô cạn)', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Cô cạn nước muối', fullLabel: 'Thí nghiệm · Cô cạn dung dịch muối ăn NaCl thu tinh thể muối trắng', quizKey: 'k6_tach', poeKey: 'k6_tach' }
      ]
    },

    // ================= KHỐI 7 (3 SẴN SÀNG + 4 ĐANG HOÀN THIỆN) =================
    {
      id: 'k7_ion', grade: 7, code: 'KHTN 7 · Bài 6', title: 'Liên kết Ion & Cộng hóa trị', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Thử tính dẫn điện', fullLabel: 'Thí nghiệm · So sánh độ dẫn điện của nước đường và nước muối NaCl', quizKey: 'k7_ion', poeKey: 'k7_ion' }
      ]
    },
    {
      id: 'k7_namcham', grade: 7, code: 'KHTN 7 · Bài 18', title: 'Nam châm & Từ tính kim loại', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Tách Sắt khỏi Lưu huỳnh', fullLabel: 'Thí nghiệm · Dùng nam châm tách riêng bột Sắt (Fe) khỏi Lưu huỳnh (S)', quizKey: 'k7_namcham', poeKey: 'k7_namcham' }
      ]
    },
    {
      id: 'k7_b19', grade: 7, code: 'KHTN 7 · Bài 19', title: 'Từ trường & Đường sức từ', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Thực hành Bài 19 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng từ phổ bằng mạt sắt và xác định chiều đường sức từ quanh thanh nam châm bằng kim nam châm thử.',
      wipExperiments: [
        'TN 1: Rắc đều mạt sắt lên tấm nhựa trong đặt trên thanh nam châm và gõ nhẹ → tạo hình ảnh từ phổ rõ nét.',
        'TN 2: Đặt nối tiếp các kim nam châm nhỏ dọc theo đường sức từ để xác định chiều đi ra từ cực Bắc (N) và đi vào cực Nam (S).'
      ]
    },
    {
      id: 'k7_b20', grade: 7, code: 'KHTN 7 · Bài 20', title: 'Chế tạo nam châm điện đơn giản', expCount: '1 thí nghiệm', status: 'wip',
      sgkRef: 'Thực hành Bài 20 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng mạch nam châm điện với lõi đinh sắt, dây đồng quấn quanh và nguồn pin điều chỉnh được dòng điện.',
      wipExperiments: [
        'TN 1: Đóng khóa điện cho dòng điện chạy qua ống dây có lõi sắt non → hút được các ghim giấy sắt; ngắt điện ghim sắt rơi xuống.'
      ]
    },
    {
      id: 'k7_b23', grade: 7, code: 'KHTN 7 · Bài 23–24', title: 'Quang hợp & Phát hiện tinh bột bằng Iodine', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Thực hành Bài 24 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm chứng minh tinh bột được tạo thành trong quang hợp nhờ ánh sáng và thuốc thử Iodine.',
      wipExperiments: [
        'TN 1: Che kín một phần lá cây bằng băng giấy đen để ngoài nắng, đun sôi cách thủy trong cồn để tẩy diệp lục rồi nhỏ dung dịch Iodine → phần không bị che hóa xanh tím.',
        'TN 2: Thu khí Oxygen do cành rong đuôi chó thoát ra khi chiếu sáng và thử bằng que đóm còn tàn đỏ.'
      ]
    },
    {
      id: 'k7_hohap', grade: 7, code: 'KHTN 7 · Bài 25', title: 'Hô hấp tế bào thải khí CO₂', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Khí CO₂ từ hạt nảy mầm', fullLabel: 'Thí nghiệm · Dẫn khí từ bình hạt nảy mầm qua nước vôi trong Ca(OH)₂', quizKey: 'k7_hohap', poeKey: 'k7_hohap' }
      ]
    },
    {
      id: 'k7_b28', grade: 7, code: 'KHTN 7 · Bài 28–29', title: 'Vận chuyển nước ở thân cây', expCount: '1 thí nghiệm', status: 'wip',
      sgkRef: 'Thực hành Bài 29 · SGK KHTN 7 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng cắm cành hoa trắng vào cốc nước pha phẩm màu thực phẩm để quan sát con đường vận chuyển nước qua mạch gỗ.',
      wipExperiments: [
        'TN 1: Cắm hai cành hoa cúc/huệ trắng vào hai cốc nước pha màu đỏ và xanh → cánh hoa chuyển màu tương ứng và lát cắt ngang thân hiện rõ bó mạch gỗ nhuộm màu.'
      ]
    },

    // ================= KHỐI 8 (3 SẴN SÀNG + 5 ĐANG HOÀN THIỆN) =================
    {
      id: 'k8_puhh', grade: 8, code: 'KHTN 8 · Bài 2', title: 'Phản ứng hóa học (Fe + S)', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Đun bột Fe + S → FeS', fullLabel: 'Thí nghiệm · Đun nóng hỗn hợp Sắt và Lưu huỳnh tạo chất mới FeS', quizKey: 'k8_puhh', poeKey: 'k8_puhh' }
      ]
    },
    {
      id: 'k8_b4', grade: 8, code: 'KHTN 8 · Bài 4', title: 'Định luật bảo toàn khối lượng', expCount: '1 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động thực hành Bài 4 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng cân điện tử kiểm chứng tổng khối lượng các chất trước và sau phản ứng giữa BaCl₂ và Na₂SO₄.',
      wipExperiments: [
        'TN 1: Đặt 2 cốc chứa dung dịch BaCl₂ và Na₂SO₄ lên cân điện tử ghi nhận khối lượng; rót trộn 2 dung dịch xuất hiện kết tủa trắng BaSO₄ nhưng số chỉ trên cân giữ nguyên không đổi.'
      ]
    },
    {
      id: 'k8_xuctac', grade: 8, code: 'KHTN 8 · Bài 6', title: 'Tốc độ phản ứng & Chất xúc tác', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Xúc tác MnO₂ + H₂O₂', fullLabel: 'Thí nghiệm · MnO₂ tăng tốc phân hủy H₂O₂ giải phóng khí O₂', quizKey: 'k8_xuctac', poeKey: 'k8_xuctac' }
      ]
    },
    {
      id: 'k8_b8_kl', grade: 8, code: 'KHTN 8 · Bài 8', title: 'Tính chất của Acid loãng với Kim loại', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động Bài 8 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện thí nghiệm cho kim loại Kẽm (Zn) và Sắt (Fe) tác dụng với dung dịch HCl loãng giải phóng khí Hydrogen (H₂).',
      wipExperiments: [
        'TN 1: Thả viên kẽm (Zn) vào ống nghiệm đựng 2 mL dung dịch HCl → viên kẽm tan dần, bọt khí H₂ thoát ra mạnh (Zn + 2HCl → ZnCl₂ + H₂↑).',
        'TN 2: Thả đinh sắt sạch (Fe) vào dung dịch HCl đối chứng với dây đồng (Cu) → chỉ ống có Fe sủi bọt khí không màu.'
      ]
    },
    {
      id: 'k8_acidbase', grade: 8, code: 'KHTN 8 · Bài 8–9', title: 'Acid – Base & Chất chỉ thị', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN: Quỳ tím & Phenolphthalein', fullLabel: 'Thí nghiệm · Phân biệt dung dịch HCl và NaOH bằng chỉ thị màu', quizKey: 'k8_acidbase', poeKey: 'k8_acidbase' }
      ]
    },
    {
      id: 'k8_b10', grade: 8, code: 'KHTN 8 · Bài 10', title: 'Thang pH', expCount: '1 thí nghiệm', status: 'wip',
      sgkRef: 'Thực hành đo pH Bài 10 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện bộ giấy chỉ thị vạn năng và bảng so màu pH 1–14 để đo môi trường các dung dịch quen thuộc trong đời sống.',
      wipExperiments: [
        'TN 1: Nhỏ lần lượt nước cốt chanh, giấm ăn, nước cất, nước muối sinh lí, nước xà phòng và NaOH loãng lên giấy pH rồi đối chiếu thang màu chuẩn.'
      ]
    },
    {
      id: 'k8_b11', grade: 8, code: 'KHTN 8 · Bài 11', title: 'Oxide (Oxide acid & Oxide base)', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động thực hành Bài 11 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện mô phỏng phản ứng của oxide base (CuO) với dung dịch acid HCl và phản ứng của CO₂ với dung dịch base.',
      wipExperiments: [
        'TN 1: Cho bột CuO màu đen tác dụng với dung dịch HCl loãng → bột đen tan tạo dung dịch muối Copper(II) chloride (CuCl₂) màu xanh lam.',
        'TN 2: Thổi khí CO₂ vào dung dịch nước vôi trong Ca(OH)₂ tạo kết tủa trắng CaCO₃.'
      ]
    },
    {
      id: 'k8_b12', grade: 8, code: 'KHTN 8 · Bài 12', title: 'Muối & Phản ứng trao đổi', expCount: '3 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động thực hành Bài 12 · SGK KHTN 8 KNTT',
      wipNote: 'Đang hoàn thiện cụm 3 thí nghiệm về tính chất hóa học của muối và điều kiện xảy ra phản ứng trao đổi trong dung dịch.',
      wipExperiments: [
        'TN 1 (Muối + Kim loại): Ngâm đinh sắt sạch vào dung dịch CuSO₄ màu xanh → lớp đồng đỏ bám ngoài đinh sắt.',
        'TN 2 (Muối + Base): Nhỏ dung dịch NaOH vào dung dịch CuSO₄ → xuất hiện kết tủa xanh lam Cu(OH)₂↓.',
        'TN 3 (Muối + Muối): Nhỏ dung dịch AgNO₃ vào dung dịch NaCl → xuất hiện kết tủa trắng AgCl↓.'
      ]
    },

    // ================= KHỐI 9 =================
    {
      id: 'bai18', grade: 9, code: 'Bài 18', title: 'Tính chất chung của kim loại', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động trang 87, 89 & SBT · SGK KHTN 9 KNTT',
      wipNote: 'Đang xây dựng mô phỏng 2 thí nghiệm phản ứng của kim loại với khí chlorine cùng các hoạt động quan sát tính dẻo, dẫn điện, dẫn nhiệt, ánh kim.',
      wipExperiments: [
        'TN 1 (tr.89): Đun nóng chảy mẩu natri (Na) rồi đưa nhanh vào bình khí chlorine (màu vàng lục) → tạo tinh thể muối ăn NaCl màu trắng (2Na + Cl₂ —t°→ 2NaCl).',
        'TN 2 (tr.89): Đốt đầu dây sắt uốn lò xo đến nóng đỏ rồi đưa nhanh vào bình khí chlorine → tạo muối iron(III) chloride FeCl₃ màu nâu đỏ (2Fe + 3Cl₂ —t°→ 2FeCl₃).',
        'Quan sát tính chất vật lí (tr.87 & SBT): Uốn thanh thủy tinh/gỗ/nhôm/thép; dùng búa đập đồng/gỗ/vàng/nhôm/cao su/sứ; nhúng thìa nhôm vào nước sôi; lắp mạch điện thử dẫn điện (Hình 18.1); thử dẫn nhiệt các thìa kim loại/nhựa/gỗ/sứ trong nước nóng 90 °C hoặc nước đá 2–3 phút.'
      ],
      wipKnowledge: [
        'Tính chất vật lí chung: Tính dẻo (dễ uốn, dát mỏng), dẫn điện tốt (đồng, nhôm dẫn điện tốt hơn sắt), dẫn nhiệt tốt và có ánh kim.',
        'Tính chất hóa học chung: Tác dụng với phi kim tạo muối/oxide; kim loại hoạt động mạnh (K, Na, Ca...) tác dụng nước ở nhiệt độ thường (2Na + 2H₂O → 2NaOH + H₂); Zn, Fe tác dụng hơi nước ở nhiệt độ cao (Zn + H₂O —t°→ ZnO + H₂).',
        'Tác dụng với acid & muối: Kẽm (Zn) tác dụng dung dịch HCl điều chế khí H₂; kim loại mạnh hơn (trừ K, Na, Ca...) đẩy kim loại yếu hơn ra khỏi dung dịch muối (Fe + CuSO₄ → FeSO₄ + Cu).'
      ]
    },
    {
      id: 'bai19', code: 'Bài 19', title: 'Dãy hoạt động hóa học', expCount: '3 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động trang 92–93 · SGK KHTN 9 KNTT',
      wipNote: 'Đang xây dựng 3 thí nghiệm đối chứng giúp học sinh tự rút ra dãy hoạt động hóa học: Na, Fe, H, Cu, Ag (mở rộng: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au).',
      wipExperiments: [
        'TN 1 (tr.92): Khảo sát phản ứng của Na, Fe, Cu với nước → Na phản ứng mạnh ở nhiệt độ thường, Fe và Cu không phản ứng.',
        'TN 2 (tr.92): Cho đinh sắt và dây đồng vào 2 ống nghiệm đựng dung dịch HCl cùng nồng độ → Fe đẩy được khí H₂, Cu không phản ứng.',
        'TN 3 (tr.93): Nhúng dây đồng lò xo vào ống nghiệm chứa dung dịch AgNO₃ 2% → bạc bám ngoài dây đồng, dung dịch chuyển màu xanh lam (Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag).'
      ],
      wipKnowledge: [
        'Dãy hoạt động hóa học đầy đủ: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au (mức độ hoạt động giảm dần từ trái sang phải).',
        '4 ý nghĩa cơ bản: (1) Kim loại hoạt động mạnh (K, Na, Ca...) tác dụng nước ở nhiệt độ thường tạo base + H₂; (2) Kim loại đứng trước H tác dụng acid loãng (HCl, H₂SO₄ loãng) giải phóng H₂; (3) Kim loại đứng trước (trừ K, Na, Ca...) đẩy được kim loại đứng sau ra khỏi dung dịch muối.'
      ]
    },
    {
      id: 'bai23', code: 'Bài 23', title: 'Alkane', expCount: '1 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Đốt cháy Butane', fullLabel: 'Thí nghiệm · Đốt cháy khí butane từ bật lửa gas (tr.109)', quizKey: 'bai23_tn1', poeKey: 'bai23_tn1' }
      ]
    },
    {
      id: 'bai24', code: 'Bài 24', title: 'Alkene', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Điều chế & Đốt C₂H₄', fullLabel: 'Thí nghiệm 1 · Điều chế và đốt cháy khí ethylene (tr.112)', quizKey: 'bai24_tn1', poeKey: 'bai24_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: + Nước Bromine', fullLabel: 'Thí nghiệm 2 · Khí ethylene làm mất màu nước bromine (tr.112)', quizKey: 'bai24_tn2', poeKey: 'bai24_tn2' }
      ]
    },
    {
      id: 'bai26', code: 'Bài 26', title: 'Ethylic alcohol', expCount: '2 thí nghiệm', status: 'ready',
      experiments: [
        { id: 'tn1', shortLabel: 'TN 1: Đốt cháy cồn', fullLabel: 'Thí nghiệm 1 · Phản ứng cháy của ethylic alcohol (tr.119)', quizKey: 'bai26_tn1', poeKey: 'bai26_tn1' },
        { id: 'tn2', shortLabel: 'TN 2: + Natri (Na)', fullLabel: 'Thí nghiệm 2 · Phản ứng giữa natri và ethylic alcohol (tr.120)', quizKey: 'bai26_tn2', poeKey: 'bai26_tn2' }
      ]
    },
    {
      id: 'bai27', code: 'Bài 27', title: 'Acetic acid', expCount: '5 phép thử + Ester', status: 'ready',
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
      id: 'bai29', code: 'Bài 29', title: 'Glucose & Saccharose', expCount: '1 TN + Đối chứng', status: 'ready',
      experiments: [
        { id: 't1', shortLabel: 'TN 1: Tráng bạc Glucose', fullLabel: 'Thí nghiệm · Glucose với AgNO₃ trong NH₃ ở 70–80 °C (tr.132)', quizKey: 'bai29', poeKey: 'bai29_t1' },
        { id: 't2', shortLabel: 'TN 2: So sánh Saccharose', fullLabel: 'Mở rộng · So sánh Glucose và Saccharose trong nước nóng', quizKey: 'bai29', poeKey: 'bai29_t2' }
      ]
    },
    {
      id: 'bai30', code: 'Bài 30', title: 'Tinh bột và cellulose', expCount: '2 thí nghiệm', status: 'wip',
      sgkRef: 'Hoạt động 1 & 2 trang 136 · SGK KHTN 9 KNTT',
      wipNote: 'Đang xây dựng 2 thí nghiệm nhận biết hồ tinh bột bằng iodine và thủy phân tinh bột trong môi trường acid.',
      wipExperiments: [
        'TN 1 (tr.136): Thêm 5 mL hồ tinh bột vào ống nghiệm, nhỏ vài giọt dung dịch iodine → xuất hiện màu xanh tím đặc trưng.',
        'TN 2 (tr.136): Cho 3 mL hồ tinh bột vào 2 ống, thêm 1 mL HCl 2 M vào ống (1), đun cách thủy nước sôi 10 phút rồi để nguội, nhỏ iodine → ống (1) không đổi màu do tinh bột đã bị thủy phân hết, ống (2) xuất hiện màu xanh tím.'
      ],
      wipKnowledge: [
        'Giải thích hiện tượng: Hồ tinh bột phản ứng với iodine tạo hợp chất màu xanh tím. Ở TN 2, acid HCl xúc tác thủy phân tinh bột thành đường nên ống (1) không còn tinh bột để tạo màu xanh tím.',
        'Đặc điểm & Vai trò sinh học: Tinh bột có nhiều ở hạt, củ, quả; là chất rắn dạng bột trắng, không tan trong nước lạnh nhưng tan một phần trong nước nóng tạo hồ tinh bột; là nguồn dự trữ năng lượng chính của con người.',
        'Enzyme tiêu hóa: Cơ thể người có enzyme thủy phân tinh bột (ở tuyến nước bọt và ruột non) tạo năng lượng, nhưng không có enzyme thủy phân cellulose.'
      ]
    },
    {
      id: 'bai31', code: 'Bài 31', title: 'Protein', expCount: '1 thí nghiệm (3 ống)', status: 'wip',
      sgkRef: 'Hoạt động trang 139 · SGK KHTN 9 KNTT',
      wipNote: 'Đang xây dựng thí nghiệm khảo sát tính chất của lòng trắng trứng trong 3 ống nghiệm khác nhau.',
      wipExperiments: [
        'TN 1 (tr.139): Lấy 2 mL lòng trắng trứng vào mỗi ống nghiệm (3 ống): ống (1) thêm vài giọt HCl 1 M; ống (2) hơ nóng nhẹ trên đèn cồn khoảng 1 phút; ống (3) đun nóng trên ngọn lửa đèn cồn đến khi thấy có mùi khét.'
      ],
      wipKnowledge: [
        'Hiện tượng ghi nhận: Ống nghiệm (3) khi đun nóng cháy mạnh và xuất hiện mùi khét đặc trưng (dấu hiệu nhận biết protein).',
        'Lưu ý đối chiếu SGK: Mô tả chi tiết hiện tượng ở ống (1) và ống (2) cùng phần lý thuyết đầy đủ của Bài 31 xem trực tiếp trong SGK KHTN 9 Kết nối tri thức trang 139.'
      ]
    }
  ],

  theoryLessons: [
    // Khối 6
    { id: 'k6_t1', grade: 6, code: 'Bài 1',  title: 'Giới thiệu về Khoa học tự nhiên' },
    { id: 'k6_t2', grade: 6, code: 'Bài 2',  title: 'An toàn trong phòng thực hành' },
    { id: 'k6_t9', grade: 6, code: 'Bài 9',  title: 'Sự chuyển thể của chất' },
    { id: 'k6_t10', grade: 6, code: 'Bài 10', title: 'Không khí và bảo vệ môi trường không khí' },
    { id: 'k6_t14', grade: 6, code: 'Bài 14', title: 'Một số nhiên liệu & Lương thực – thực phẩm' },

    // Khối 7
    { id: 'k7_t2', grade: 7, code: 'Bài 2', title: 'Nguyên tử' },
    { id: 'k7_t3', grade: 7, code: 'Bài 3', title: 'Nguyên tố hóa học' },
    { id: 'k7_t4', grade: 7, code: 'Bài 4', title: 'Sơ lược về bảng tuần hoàn các nguyên tố hóa học' },
    { id: 'k7_t5', grade: 7, code: 'Bài 5', title: 'Phân tử – Đơn chất – Hợp chất' },
    { id: 'k7_t7', grade: 7, code: 'Bài 7', title: 'Hóa trị và công thức hóa học' },

    // Khối 8
    { id: 'k8_t1',  grade: 8, code: 'Bài 1',  title: 'Sử dụng hóa chất, thiết bị cơ bản trong phòng thí nghiệm' },
    { id: 'k8_t3',  grade: 8, code: 'Bài 3',  title: 'Mol và tỉ khối chất khí' },
    { id: 'k8_t5',  grade: 8, code: 'Bài 5',  title: 'Tính theo phương trình hóa học' },
    { id: 'k8_t7',  grade: 8, code: 'Bài 7',  title: 'Nồng độ dung dịch' },
    { id: 'k8_t13', grade: 8, code: 'Bài 13', title: 'Phân bón hóa học' },

    // Khối 9
    { id: 'bai1',  grade: 9, code: 'Bài 1',  title: 'Nhận biết dụng cụ, hóa chất & Quy tắc an toàn (tr.9)' },
    { id: 'bai20', grade: 9, code: 'Bài 20', title: 'Tách kim loại và việc sử dụng hợp kim' },
    { id: 'bai21', grade: 9, code: 'Bài 21', title: 'Sự khác nhau cơ bản giữa phi kim và kim loại' },
    { id: 'bai22', grade: 9, code: 'Bài 22', title: 'Giới thiệu về hợp chất hữu cơ' },
    { id: 'bai25', grade: 9, code: 'Bài 25', title: 'Nguồn nhiên liệu' },
    { id: 'bai28', grade: 9, code: 'Bài 28', title: 'Lipid' },
    { id: 'bai32', grade: 9, code: 'Bài 32', title: 'Polymer' },
    { id: 'bai33', grade: 9, code: 'Bài 33', title: 'Sơ lược hóa học vỏ Trái Đất & khai thác tài nguyên' },
    { id: 'bai34', grade: 9, code: 'Bài 34', title: 'Khai thác đá vôi. Công nghiệp silicate' },
    { id: 'bai35', grade: 9, code: 'Bài 35', title: 'Nhiên liệu hóa thạch & Chu trình carbon' }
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
    nextAction: { lesson: 'bai26', exp: 'tn1', label: 'Quay lại Bài 26: Ethylic alcohol' },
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
      }
    ]
  },
  k7_hohap: {
    subtitle: 'KHTN 7 · Bài 25: Hô hấp tế bào ở thực vật (hạt nảy mầm)',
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
      }
    ]
  },
  k8_puhh: {
    subtitle: 'KHTN 8 · Bài 2: Phản ứng hóa học (Fe + S → FeS)',
    conclusion: 'Phản ứng hóa học là quá trình biến đổi từ chất này thành chất khác. Khi đun nóng, sắt tác dụng với lưu huỳnh tạo chất mới Iron(II) sulfide (FeS) màu xám đen, không bị nam châm hút.',
    nextAction: { lesson: 'k8_xuctac', exp: 'tn1', label: 'Sang Bài 6: Chất xúc tác' },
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
      }
    ]
  },
  k8_xuctac: {
    subtitle: 'KHTN 8 · Bài 6: Tốc độ phản ứng và chất xúc tác',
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
      }
    ]
  },
  k8_acidbase: {
    subtitle: 'KHTN 8 · Bài 8 & 9: Nhận biết dung dịch Acid và Base',
    conclusion: 'Dung dịch Acid (như HCl) làm giấy quỳ tím chuyển sang màu đỏ. Dung dịch Base/Kiềm (như NaOH) làm giấy quỳ tím chuyển màu xanh và làm Phenolphthalein không màu chuyển sang màu hồng.',
    nextAction: { lesson: 'bai23', exp: 'tn1', label: 'Khám phá tiếp Lớp 9' },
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
      }
    ]
  }
};

// =========================================================================
// TRA CỨU NHANH 18 NGUYÊN TỐ HAY GẶP (THÊM TÊN TIẾNG VIỆT DỄ HIỂU)
// =========================================================================
const QUICK_PERIODIC_DATA = [
  { sym: 'H',  Z: 1,  mass: '1',    name: 'Hydrogen (Hiđrô)',     valence: 'I',         group: 'Phi kim',  note: 'Khí nhẹ nhất, cháy nổ tiếng "PỐP!" khi thử bằng que đóm' },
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
  { sym: 'Zn', Z: 30, mass: '65',   name: 'Zinc (Kẽm)',           valence: 'II',        group: 'Kim loại', note: 'Tác dụng với dung dịch HCl để điều chế khí H₂ (Bài 18)' },
  { sym: 'Br', Z: 35, mass: '80',   name: 'Bromine (Brôm)',       valence: 'I',         group: 'Phi kim',  note: 'Nước bromine mất màu khi dẫn khí ethylene qua (Bài 24)' },
  { sym: 'Ag', Z: 47, mass: '108',  name: 'Silver (Bạc)',         valence: 'I',         group: 'Kim loại', note: 'AgNO₃ 1% + NH₃ 5% + Glucose ở 70–80 °C tạo lớp bạc gương (Bài 29)' },
  { sym: 'I',  Z: 53, mass: '127',  name: 'Iodine (I-ốt)',        valence: 'I',         group: 'Phi kim',  note: 'Nhỏ vào hồ tinh bột tạo màu xanh tím đặc trưng (Bài 30)' },
  { sym: 'Ba', Z: 56, mass: '137',  name: 'Barium (Bari)',        valence: 'II',        group: 'Kim loại', note: 'Thường dùng nhận biết gốc sulfate (tạo kết tủa trắng BaSO₄)' }
];
