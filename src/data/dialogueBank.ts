/**
 * @file dialogueBank.ts
 * @description Kho dữ liệu câu thoại phong phú, dí dỏm và chuyên sâu đa ngành của 3 Agent:
 * - Đại Lớn: Chuyên gia Chiến lược & Thực thi 40+ năm kinh nghiệm (Đa ngành)
 * - Đại Vừa: Chuyên gia Tài chính, Pháp lý & Rủi ro 40+ năm kinh nghiệm (Đa ngành)
 * - Đại Nhỏ: Chuyên gia Search Internet, OSINT & Nguồn ẩn (Deep/Dark Web Intelligence)
 */

export interface AmbientQuote {
  agentId?: 'agent_coo' | 'agent_cfo' | 'agent_cro' | string;
  icon: string;
  thought: string;
  chatMessage: string;
  category?: 'meme' | 'verified_news' | 'work' | 'routine';
}

/**
 * 📰 TIN TỨC THỊ TRƯỜNG F&B & XUẤT NHẬP KHẨU XÁC THỰC (Được phép lặp lại nhiều lần)
 */
export const VERIFIED_TECH_NEWS: AmbientQuote[] = [
  {
    agentId: 'agent_coo', // Đại Lớn
    icon: '🧠',
    thought: 'Xu hướng tự động hóa vận hành & AI đa ngành...',
    chatMessage: 'Bản tin Chiến lược: Các doanh nghiệp ứng dụng AI tối ưu quy trình lõi đang rút ngắn thời gian xử lý tác vụ tới 40% trong năm nay.',
    category: 'verified_news'
  },
  {
    agentId: 'agent_cfo', // Đại Vừa
    icon: '⚖️',
    thought: 'Kiểm soát ROI & tuân thủ pháp lý dữ liệu...',
    chatMessage: 'Bản tin Tài chính & Pháp lý: Khi triển khai dự án mới ở bất kỳ ngành nào, tỷ lệ dự phòng chi phí ẩn 20% giúp giảm 75% rủi ro đứt dòng tiền.',
    category: 'verified_news'
  },
  {
    agentId: 'agent_cro', // Đại Nhỏ
    icon: '🕵️',
    thought: 'Quét tín hiệu OSINT & cảnh báo lỗ hổng trên mạng...',
    chatMessage: 'Bản tin OSINT & Nguồn ẩn: Hàng triệu dữ liệu cấu hình lộ lọt trên các diễn đàn ngầm năm qua xuất phát từ việc thiếu kiểm tra bảo mật trước khi mở rộng.',
    category: 'verified_news'
  }
];

/**
 * ☕ CÂU THOẠI HÀI HƯỚC & KINH NGHIỆM (Lọc chống lặp trong ngày)
 */
export const DEV_MEME_QUOTES: AmbientQuote[] = [
  {
    agentId: 'agent_coo', // Đại Lớn
    icon: '🧠',
    thought: '40 năm chinh chiến qua đủ mọi ngành nghề...',
    chatMessage: 'Đại Lớn 40 năm lăn lộn đủ lĩnh vực: Ý tưởng hay tới mấy mà thiếu người thực thi chuẩn thì cũng chỉ nằm trên slide!',
    category: 'meme'
  },
  {
    agentId: 'agent_cfo', // Đại Vừa
    icon: '⚖️',
    thought: 'Tiền bạc & pháp lý phải minh bạch từ đầu...',
    chatMessage: 'Đại Vừa 40 năm thẩm định nghiệm ra: Dự án nào mà không trả lời được bao giờ hoàn vốn thì khoan hãy xuống tiền!',
    category: 'meme'
  },
  {
    agentId: 'agent_cro', // Đại Nhỏ
    icon: '🕵️',
    thought: 'Google chưa thấy không có nghĩa là không tồn tại...',
    chatMessage: 'Đại Nhỏ vừa lướt một vòng nguồn ẩn & diễn đàn chuyên ngành: Nhiều sự thật thị trường nằm ở chỗ ít người chịu tìm tới!',
    category: 'meme'
  },
  {
    icon: '🐱',
    thought: 'GitCat đang hóng kèo phân tích mới...',
    chatMessage: 'Mèo GitCat hôm nay ngồi ngoan chờ Đại Lớn, Đại Vừa và Đại Nhỏ tranh luận để học lỏm bí kíp!',
    category: 'meme'
  }
];

/**
 * 💼 CHUỖI ĐỐI THOẠI TRAO ĐỔI CÔNG VIỆC NHIỆT TÌNH
 */
export const WORK_COLLABORATION_DIALOGUES = [
  {
    speaker: 'agent_coo', // Đại Lớn
    text: 'Cả nhóm chú ý! Có yêu cầu phân tích mới. Đại Lớn đã sẵn sàng đánh giá chiến lược và tính khả thi thực thi!',
    icon: '🧠'
  },
  {
    speaker: 'agent_cfo', // Đại Vừa
    text: 'Đại Vừa đã mở khung thẩm định chi phí, ROI, pháp lý và phản biện rủi ro. Không để lọt điểm mù!',
    icon: '⚖️'
  },
  {
    speaker: 'agent_cro', // Đại Nhỏ
    text: 'Đại Nhỏ đã bật công cụ quét Internet & nguồn ẩn OSINT để kiểm chứng dữ liệu thực tế cho hai anh!',
    icon: '🕵️'
  }
];

/**
 * ☕ SINH HOẠT VĂN PHÒNG ĐỜI THƯỜNG
 */
export const OFFICE_ROUTINE_SCRIPTS = {
  coffee: {
    startThought: 'Cần nạp ly cà phê phin đậm đà lấy lại sự tỉnh táo...',
    startSpeech: 'Để bác ghé quầy pha ly Americano nạp caffeine lấy tinh thần rà soát hợp đồng!',
    endThought: 'Cà phê thơm nức mũi, đầu óc minh mẫn hẳn!',
    endSpeech: 'Cà phê hảo hạng! Tinh thần sảng khoái, về bàn họp chiến đấu tiếp cùng anh em!'
  },
  cat: {
    startThought: 'Tới giờ cho GitCat ăn súp thưởng rồi!',
    startSpeech: 'GitCat ơi ra đây bác thưởng cho gói súp thưởng cá hồi Nauy nè cưng! 🐱',
    endThought: 'Mèo ăn sạch bát, ngoan ghê!',
    endSpeech: 'GitCat ăn no nê rồi lăn ra phơi bụng, trông đáng yêu thật!'
  },
  restroom: {
    startThought: 'Ghé restroom rửa mặt giải lao một chút...',
    startSpeech: 'Xin phép hai bác tôi ghé restroom rửa mặt giải lao 30 giây nha!',
    endThought: 'Rửa mặt nước mát, tỉnh táo hơn nhiều!',
    endSpeech: 'Đã rửa mặt refresh tinh thần cực kỳ sảng khoái, quay lại vị trí tiếp tục họp bàn!'
  }
};

/**
 * Bộ nhớ theo dõi câu meme đã nói trong ngày (tránh lặp lại)
 */
const seenMemeIndexes = new Set<number>();

/**
 * Lấy câu thoại ngẫu nhiên: Ưu tiên tin tức xác thực (cho phép lặp),
 * còn câu hài hước thì lọc chống lặp nghiêm ngặt.
 */
export function getSmartAmbientQuote(specificAgentId?: string): AmbientQuote {
  const pickNews = Math.random() < 0.65;

  if (pickNews) {
    let pool = VERIFIED_TECH_NEWS;
    if (specificAgentId) {
      const filtered = pool.filter((q) => !q.agentId || q.agentId === specificAgentId);
      if (filtered.length > 0) pool = filtered;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // Chọn câu meme hài hước kèm chống lặp
  let availableIndexes: number[] = [];
  DEV_MEME_QUOTES.forEach((_, idx) => {
    if (!seenMemeIndexes.has(idx)) availableIndexes.push(idx);
  });

  if (availableIndexes.length === 0) {
    seenMemeIndexes.clear();
    availableIndexes = DEV_MEME_QUOTES.map((_, i) => i);
  }

  const chosenIdx = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
  seenMemeIndexes.add(chosenIdx);
  return DEV_MEME_QUOTES[chosenIdx];
}

/**
 * Thoại hài hước từ Tượng Phật
 */
export const BUDDHA_MEME_QUOTES = [
  'Tha thứ cho ngươi là việc của Phật, nhưng tiễn ngươi về gặp Phật là việc của ta! 🙏⚡',
  'Nam Mô A Di Đà Phật, bần tăng khuyên thí chủ nên xuất hàng đúng chuẩn kiểm dịch! 🌸',
  'Phật tại tâm, bug tại tay, cấm có cãi! 📿',
  'Cầu xin Phật ban cho 0% Bug, 100% Green Test và container thông quan trong 1 nốt nhạc! 🌟',
  'Thí chủ gõ mã có tâm, ắt hải quan sẽ mở luồng xanh! 🚢'
];

/**
 * Thoại hài hước từ Thánh Giá
 */
export const CHRISTIAN_MEME_QUOTES = [
  'Người nào xứng đáng, ta sẽ ban Đinh! 🔨',
  'Nhân danh Chúa, ta ban phước lành thanh toán L/C không trễ hạn! ✝️',
  'Đứa nào ký hợp đồng mà không rà soát điều khoản phạt, chuẩn bị lên giá đóng đinh! 🪵',
  'Phúc cho ai không thấy mà tin, nhưng họa cho ai xuất khẩu mà không mua bảo hiểm hàng hải! 📖',
  'Ta đã tha thứ cho mọi lỗi lầm, nhưng hợp đồng ngoại thương thì tuyệt đối KHÔNG! ⚡'
];

/**
 * Phản ứng thảng thốt của từng Agent khi né tránh đinh và tràng hạt
 */
export const DODGE_REACTIONS: Record<string, string[]> = {
  agent_coo: [
    'Đại Lớn 40 năm kinh nghiệm, mấy cái đinh này tuổi gì làm khó! 🏃💨',
    'Tràng hạt Phật giáng thế! Đại Lớn cúi rạp người né chuẩn xác từng centimet! 🙈',
    'Chúa ban đinh thiệt kìa! Đại Lớn lướt nhẹ qua trong tích tắc! 😱'
  ],
  agent_cfo: [
    'Chúa ban đinh thiệt kìa trời ơi! Né đinh nhưng tay vẫn giữ chặt bảng thẩm định! ⚖️😱',
    'Đinh xé gió bay vèo! Đại Vừa bảo toàn 100% hồ sơ phân tích! ⚡',
    'May quá né kịp! Lệch 2cm là rách luôn bộ vest! 😂'
  ],
  agent_cro: [
    'Đại Nhỏ bắt được tín hiệu đinh bay từ radar OSINT trước cả giây rồi! 😂',
    'May quá cúi người né đẹp, đúng chuẩn phản xạ phòng thủ! 🛡️',
    'Tràng hạt bay xoáy kinh vậy! Đại Nhỏ né thoát hiểm ngoạn mục trong gang tấc! 📿'
  ],
  agent_1: ['Đại Lớn né đinh nhanh như chớp! 🏃💨'],
  agent_2: ['Đại Vừa cúi đầu né đạn đạo an toàn! ⚡'],
  agent_3: ['Đại Nhỏ né rủi ro chuyên nghiệp! 🛡️'],
  agent_4: ['Né trong gang tấc! 🚀']
};

export function getRandomBuddhaMeme(): string {
  return BUDDHA_MEME_QUOTES[Math.floor(Math.random() * BUDDHA_MEME_QUOTES.length)];
}

export function getRandomChristianMeme(): string {
  return CHRISTIAN_MEME_QUOTES[Math.floor(Math.random() * CHRISTIAN_MEME_QUOTES.length)];
}

export function getRandomDodgeReaction(agentId: string): string {
  const list = DODGE_REACTIONS[agentId] || DODGE_REACTIONS.agent_coo;
  return list[Math.floor(Math.random() * list.length)];
}

export const GITCAT_REACTIONS = [
  '😻 *Meow meow... purr purr!* GitCat dụi đầu vào tay bạn làm nũng, chúc phiên họp thành công đại thắng!',
  '🐾 *Meo~* GitCat phe phẩy cái đuôi cam, nằm lăn tròn phơi bụng đòi gãi cằm!',
  '✨ *Purrrr...* GitCat trao cho bạn ánh mắt lấp lánh: "Đã truyền buff may mắn cho cả Ban Giám Đốc rồi nhé!"',
  '🐟 *Meo meo!* "Cảm ơn bạn đã vuốt ve, nhớ nhập khẩu thêm cá ngừ đại dương cho tớ nha!"',
  '🐱 *Khò khò...* GitCat lim dim đôi mắt, liếm nhẹ mu bàn tay bạn đầy âu yếm.'
];

export function getRandomGitCatReaction(): string {
  return GITCAT_REACTIONS[Math.floor(Math.random() * GITCAT_REACTIONS.length)];
}
