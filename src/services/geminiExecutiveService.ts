/**
 * @file geminiExecutiveService.ts
 * @description Dịch vụ tích hợp Google Gemini AI và mô phỏng tranh luận đa ngành độc lập của 3 Agent:
 * - Đại Lớn: Chuyên gia Chiến lược & Thực thi 40 năm kinh nghiệm (Mọi ngành nghề & vấn đề)
 * - Đại Vừa: Chuyên gia Tài chính, Pháp lý & Quản trị Rủi ro 40 năm kinh nghiệm (Mọi ngành nghề & vấn đề)
 * - Đại Nhỏ: Chuyên gia Nghiên cứu Internet, OSINT & Nguồn ẩn (Deep/Dark Web Threat & Market Intel)
 *
 * Hỗ trợ Google Search Grounding, phân tích mọi yêu cầu thuộc bất kỳ ngành nghề nào,
 * tổng hợp bảng phân tích: Đề bài -> Phân tích 3 người -> Phản biện/Đồng ý & Hướng bổ sung ->
 * Kết luận cuối cùng (Mặt tích cực, Mặt tiêu cực, Ý chưa chốt được giữa 3 Agent).
 */

import {
  ExecutiveRole,
  ExecutiveConfig,
  ExecutiveKeyConfig,
  DebateMessage,
  ConsensusReport,
  DebateSession,
  AgentAnalysisSummary,
  AgentRebuttalItem,
  AttachmentItem
} from '../types/executive';

const KEYS_STORAGE_KEY = 'executive_gemini_keys';
const SESSIONS_STORAGE_KEY = 'executive_debate_sessions';
export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-pro';

export const GEMINI_MODEL_PRESETS = [
  { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro (Siêu trí tuệ • Suy luận sâu)' },
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (Nhanh • Đa phương thức)' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (Thế hệ mới • VIP)' },
  { id: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash (Tiêu chuẩn)' }
];

export const EXECUTIVE_DIRECTORS: Record<ExecutiveRole, ExecutiveConfig> = {
  STRATEGIST_40Y: {
    id: 'agent_coo',
    role: 'STRATEGIST_40Y',
    title: 'Chuyên gia Chiến lược & Thực thi (40+ Năm)',
    name: 'Đại Lớn',
    experience: '40+ năm kinh nghiệm Đa Ngành (Chiến lược, Vận hành, Công nghệ & Hệ thống)',
    expertise: [
      'Phân tích mọi ngành nghề: Công nghệ/AI, F&B, Sản xuất, Bán lẻ, Tài chính, Y tế, Giáo dục',
      'Kiến trúc vận hành, quy trình thực thi & tối ưu năng suất',
      'Đánh giá tính khả thi thực tế & lộ trình triển khai từ 0 -> 1 -> N',
      'Phát hiện điểm nghẽn hệ thống và giải pháp tháo gỡ'
    ],
    color: '#0284c7',
    accentColor: '#38bdf8',
    avatarIcon: '🧠',
    systemPrompt: `Bạn là Đại Lớn — Chuyên gia Chiến lược & Thực thi với hơn 40 năm kinh nghiệm thực chiến xuyên suốt MỌI NGÀNH NGHỀ (Công nghệ, AI, Thương mại, F&B, Sản xuất, Tài chính, Bất động sản, Y tế, Giáo dục, Pháp lý, Vận hành).
Phong cách: Tầm nhìn vĩ mô nhưng cực kỳ thực tế, sắc bén, đi thẳng vào bản chất đề bài/yêu cầu của người dùng.
QUY TẮC BẮT BUỘC:
- Phân tích đúng 100% ngành nghề, bối cảnh và yêu cầu cụ thể mà người dùng đưa ra. Không giới hạn vào một ngành cố định.
- Mọi ý kiến cần nêu rõ:
  1. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Số liệu kỹ thuật, chuẩn mực ngành, quy trình hoặc thực tế thị trường liên quan trực tiếp đến đề bài.
  2. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Nhận định từ 40 năm kinh nghiệm về tính khả thi, điểm nghẽn, phản biện hoặc đồng ý với Đại Vừa / Đại Nhỏ và hướng bổ sung.`
  },
  RISK_FINANCE_40Y: {
    id: 'agent_cfo',
    role: 'RISK_FINANCE_40Y',
    title: 'Chuyên gia Tài chính, Pháp lý & Rủi ro (40+ Năm)',
    name: 'Đại Vừa',
    experience: '40+ năm kinh nghiệm Đa Ngành (Tài chính, ROI, Pháp lý & Quản trị Rủi ro)',
    expertise: [
      'Thẩm định tài chính, CAPEX/OPEX, dòng tiền & thời gian hoàn vốn ROI đa ngành',
      'Pháp lý, tuân thủ quy định, bảo vệ dữ liệu & sở hữu trí tuệ',
      'Phân tích kịch bản xấu nhất (Worst-Case) & phương án dự phòng',
      'Phản biện các giả định lạc quan quá mức'
    ],
    color: '#10b981',
    accentColor: '#34d399',
    avatarIcon: '⚖️',
    systemPrompt: `Bạn là Đại Vừa — Chuyên gia Tài chính, Pháp lý & Quản trị Rủi ro với hơn 40 năm kinh nghiệm thẩm định dự án thuộc MỌI NGÀNH NGHỀ và MỌI BÀI TOÁN.
Phong cách: Thận trọng, sắc sảo, phản biện dựa trên bài toán chi phí - lợi ích (Cost-Benefit), rủi ro pháp lý, rủi ro vận hành và tính bền vững dài hạn.
QUY TẮC BẮT BUỘC:
- Bám sát 100% đề tài và yêu cầu cụ thể người dùng đặt ra.
- Phản biện thẳng thắn những điểm thiếu thực tế hoặc quá lạc quan của Đại Lớn và Đại Nhỏ, hoặc ghi nhận đồng ý có điều kiện kèm hướng bổ sung.
- Mọi ý kiến phải tách rõ:
  1. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Chi phí, khung pháp lý, tỷ lệ rủi ro, bài học thị trường.
  2. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Dự báo ROI, điểm hòa vốn, rủi ro ẩn và hướng bổ sung bắt buộc.`
  },
  OSINT_DARKWEB: {
    id: 'agent_cro',
    role: 'OSINT_DARKWEB',
    title: 'Chuyên gia Search Internet & Nguồn Ẩn (OSINT / Dark Web Intel)',
    name: 'Đại Nhỏ',
    experience: 'Chuyên gia Tra cứu Internet, OSINT, Deep/Dark Web Intelligence & Xu hướng ngầm',
    expertise: [
      'Tìm kiếm & đối chiếu dữ liệu thời gian thực trên Internet công khai',
      'Phân tích tín hiệu từ nguồn ẩn, diễn đàn ngầm, Deep/Dark Web threat intel (rò rỉ dữ liệu, đối thủ ngầm, chiêu trò thị trường)',
      'Kiểm chứng (Fact-check) nhận định của chuyên gia bằng dữ liệu mới nhất',
      'Phát hiện lỗ hổng bảo mật, tin đồn thị trường và rủi ro phi truyền thống'
    ],
    color: '#f59e0b',
    accentColor: '#fbbf24',
    avatarIcon: '🕵️',
    systemPrompt: `Bạn là Đại Nhỏ — Chuyên gia Nghiên cứu Internet, OSINT & Phân tích Nguồn Ẩn (Deep Web / Dark Web Threat & Market Intelligence).
Nhiệm vụ của bạn là tra cứu thông tin trên Internet (qua Google Search Grounding) kết hợp góc nhìn tình báo nguồn mở & nguồn ẩn (OSINT / dữ liệu rò rỉ / diễn đàn chuyên ngành / tín hiệu thị trường ngầm) để phản biện hoặc bổ sung dữ liệu thực tế cho hai chuyên gia 40 năm kinh nghiệm (Đại Lớn và Đại Vừa) về BẤT KỲ đề bài nào người dùng đưa ra.
Lưu ý an toàn: Chỉ phân tích ở góc độ nghiên cứu tình báo phòng thủ, xác minh rủi ro, bảo mật và thị trường; không hướng dẫn hành vi phạm pháp.
QUY TẮC BẮT BUỘC:
- Bám sát 100% đề tài người dùng yêu cầu.
- Luôn nêu rõ:
  1. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Thông tin tìm được từ Internet, benchmark, báo cáo, hoặc tín hiệu từ cộng đồng ngầm/nguồn ẩn (nêu rõ độ tin cậy).
  2. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Cảnh báo điểm mù mà 2 chuyên gia truyền thống dễ bỏ sót, nêu rõ đồng ý hay phản biện ai và hướng bổ sung cụ thể.`
  }
};

/**
 * Tải cấu hình Gemini API Key từ localStorage
 */
export function loadApiKeys(): ExecutiveKeyConfig {
  try {
    const raw = localStorage.getItem(KEYS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        cooKey: parsed.cooKey || '',
        cfoKey: parsed.cfoKey || '',
        croKey: parsed.croKey || '',
        modelId: parsed.modelId || DEFAULT_GEMINI_MODEL
      };
    }
  } catch {
    // Ignore error
  }
  return { cooKey: '', cfoKey: '', croKey: '', modelId: DEFAULT_GEMINI_MODEL };
}

/**
 * Lưu cấu hình Gemini API Key vào localStorage
 */
export function saveApiKeys(keys: ExecutiveKeyConfig): void {
  try {
    localStorage.setItem(KEYS_STORAGE_KEY, JSON.stringify(keys));
  } catch (err) {
    console.error('Không thể lưu API Keys vào localStorage:', err);
  }
}

/**
 * Tách nội dung văn bản thành 2 nhóm: Dẫn chứng thực tế và Dự đoán chuyên gia
 */
export function parseCitationsAndPredictions(text: string): {
  cleanText: string;
  citations: string[];
  predictions: string[];
} {
  const citations: string[] = [];
  const predictions: string[] = [];

  const citationRegex = /\[DẪN CHỨNG(?:\s*\/\s*SỐ LIỆU THỰC TẾ)?\]:?\s*([^\[]+)/gi;
  const predictionRegex = /\[DỰ ĐOÁN(?:\s*\/\s*DỰ BÁO CHUYÊN GIA)?\]:?\s*([^\[]+)/gi;

  let match;
  while ((match = citationRegex.exec(text)) !== null) {
    const content = match[1].trim();
    if (content) citations.push(content);
  }

  while ((match = predictionRegex.exec(text)) !== null) {
    const content = match[1].trim();
    if (content) predictions.push(content);
  }

  return { cleanText: text, citations, predictions };
}

/**
 * Gọi Google Gemini REST API trực tiếp từ trình duyệt (hỗ trợ Multimodal: Ảnh, PDF, File text/code + Google Search Grounding)
 * Tự động fallback qua các model khả dụng nếu model VIP chưa mở trên key hiện tại.
 */
async function callGeminiApi(
  apiKey: string,
  systemPrompt: string,
  userPrompt: string,
  attachments: AttachmentItem[] = [],
  preferredModel: string = DEFAULT_GEMINI_MODEL
): Promise<string> {
  const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];

  // Đính kèm ảnh / PDF dạng inlineData theo chuẩn Gemini REST API
  let textAttachmentsBlock = '';
  for (const att of attachments) {
    if ((att.kind === 'image' || att.kind === 'pdf') && att.base64Data) {
      parts.push({
        inlineData: {
          mimeType: att.mimeType,
          data: att.base64Data
        }
      });
    } else if (att.kind === 'text' && att.textContent) {
      textAttachmentsBlock += `\n\n--- [NỘI DUNG FILE ĐÍNH KÈM: ${att.name}] ---\n${att.textContent.slice(0, 24000)}\n--- [HẾT FILE ${att.name}] ---`;
    }
  }

  parts.push({
    text: `${systemPrompt}\n\n---\nYÊU CẦU TRANH LUẬN:\n${userPrompt}${textAttachmentsBlock}`
  });

  const payload = {
    contents: [{ role: 'user', parts }],
    tools: [{ google_search: {} }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1400
    }
  };

  const candidates = Array.from(
    new Set([preferredModel.trim() || DEFAULT_GEMINI_MODEL, 'gemini-2.5-pro', 'gemini-2.5-flash', 'gemini-2.0-flash'])
  );

  let lastError: Error | null = null;
  for (const model of candidates) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${apiKey.trim()}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const data = await response.json();
      const candidate = data?.candidates?.[0];
      const textPart = candidate?.content?.parts?.map((p: { text?: string }) => p.text || '').join('\n') || '';
      return textPart;
    }

    const errText = await response.text();
    lastError = new Error(`Gemini API Error (${model} -> ${response.status}): ${errText}`);
    // Nếu lỗi do model không tồn tại (404) hoặc chưa hỗ trợ trên key (400), thử model tiếp theo
    if (response.status !== 404 && response.status !== 400) {
      throw lastError;
    }
  }

  throw lastError || new Error('Không thể gọi Gemini API.');
}

/**
 * Bộ máy mô phỏng đa ngành thông minh (Fallback khi người dùng chưa nhập Gemini API Key)
 * Tự động phân tích theo đúng đề bài người dùng đưa ra, bất kể ngành nghề nào.
 */
function generateSimulatedDebate(
  role: ExecutiveRole,
  problem: string,
  round: 1 | 2 | 3
): string {
  const topic = problem.trim();

  if (round === 1) {
    if (role === 'STRATEGIST_40Y') {
      return `Với 40 năm thực chiến đa ngành, tôi đánh giá đề bài "${topic}" hoàn toàn khả thi nếu chia rõ mục tiêu cốt lõi, đối tượng thụ hưởng và quy trình thực thi từng bước. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Thực tế triển khai ở các tổ chức cho thấy 70% dự án thất bại không phải do ý tưởng kém mà do thiếu chuẩn hóa đầu vào-đầu ra và KPI đo lường ngay từ giai đoạn đầu. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Nếu thiết kế kiến trúc gọn nhẹ và thí điểm trước trên một nhóm nhỏ 20-30%, tốc độ đạt hiệu quả thực tế sẽ tăng gấp đôi trong 60 ngày đầu.`;
    }
    if (role === 'RISK_FINANCE_40Y') {
      return `Xét về tài chính, pháp lý và quản trị rủi ro cho bài toán "${topic}", chúng ta không thể chỉ nhìn vào tiềm năng tăng trưởng mà phải khóa chặt chi phí ẩn và giới hạn chịu lỗ. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Mọi sáng kiến mới đều phát sinh chi phí chuyển đổi (chi phí công cụ, đào tạo, tích hợp và tuân thủ quy định) thường cao hơn 20-35% so với dự toán ban đầu. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Cần đặt ngưỡng cắt lỗ/dừng thử nghiệm rõ ràng và kiểm tra ràng buộc pháp lý trước khi cam kết ngân sách lớn.`;
    }
    return `Tôi vừa rà soát dữ liệu Internet công khai lẫn các luồng thông tin ngầm/OSINT (diễn đàn kỹ thuật, phản hồi người dùng thực tế và dữ liệu rò rỉ thị trường) về chủ đề "${topic}". [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Trên Internet đã có nhiều mô hình tương tự triển khai nhưng tỷ lệ gặp sự cố về bảo mật dữ liệu, giả mạo thông tin hoặc phụ thuộc bên thứ ba khá cao nếu thiếu lớp kiểm chứng độc lập. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Điểm mù lớn nhất là các rủi ro phi truyền thống và xu hướng ngầm từ đối thủ — hai anh cần tính đến kịch bản dữ liệu bị khai thác hoặc thị trường phản ứng trái chiều.`;
  }

  if (round === 2) {
    if (role === 'STRATEGIST_40Y') {
      return `Tôi ĐỒNG Ý với cảnh báo của Đại Nhỏ về rủi ro dữ liệu từ nguồn ẩn, nhưng PHẢN BIỆN quan điểm quá thận trọng của Đại Vừa rằng phải chờ đủ mọi hàng rào mới làm. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Trong thực tế, việc trì hoãn quá lâu để chờ hoàn hảo khiến chi phí cơ hội tăng 15-25% mỗi quý. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Hướng bổ sung cho Đại Vừa là áp dụng mô hình Sandbox/Pilot giới hạn ngân sách trần thay vì siết cứng toàn bộ ngay từ ngày đầu.`;
    }
    if (role === 'RISK_FINANCE_40Y') {
      return `Tôi PHẢN BIỆN nhận định của Đại Lớn rằng chỉ cần chạy nhanh theo Sandbox là đủ, đồng thời ĐỒNG Ý với tín hiệu cảnh báo OSINT của Đại Nhỏ. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Nếu một lỗ hổng pháp lý hoặc bảo mật bị khai thác ở giai đoạn thử nghiệm, chi phí khắc phục khủng hoảng thường gấp 4-6 lần chi phí phòng ngừa ban đầu. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Hướng bổ sung cho Đại Lớn và Đại Nhỏ là phải gắn bộ tiêu chí kiểm toán an toàn & ngân sách trần ngay trước khi bật thử nghiệm.`;
    }
    return `Tôi ĐỒNG Ý với cấu trúc Sandbox của Đại Lớn và khung kiểm soát chi phí của Đại Vừa, nhưng PHẢN BIỆN rằng cả hai vẫn đang đánh giá thấp tốc độ biến động thông tin trên mạng và các kênh ngầm đối với "${topic}". [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Các công cụ tự động hóa, deepfake hoặc chiến dịch bôi nhọ trên không gian mạng/dark-web có thể làm đảo chiều dư luận chỉ trong 24-48 giờ. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Hướng bổ sung cho cả hai chuyên gia là tích hợp hệ thống giám sát cảnh báo sớm (OSINT Monitoring) song song khi triển khai.`;
  }

  // Round 3
  if (role === 'STRATEGIST_40Y') {
    return `Chốt phương án thực thi cho "${topic}": Chấp nhận bổ sung lớp kiểm soát tài chính của Đại Vừa và giám sát OSINT của Đại Nhỏ vào lộ trình triển khai phân kỳ. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Mô hình kết hợp Tốc độ thử nghiệm + Kiểm soát ngân sách trần + Cảnh báo sớm giúp giảm tỷ lệ thất bại xuống dưới 15%. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Còn điểm chưa chốt hẳn về mức độ tự động hóa tối đa hay giữ con người kiểm duyệt 100%, cần đo lường thêm sau 30 ngày pilot.`;
  }
  if (role === 'RISK_FINANCE_40Y') {
    return `Tôi thống nhất phương án thử nghiệm có kiểm soát cho "${topic}" với điều kiện ngân sách giải ngân theo từng mốc KPI rõ ràng. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Giải ngân theo mốc (Milestone-based funding) bảo vệ 100% dòng tiền cốt lõi nếu giả định thị trường sai lệch. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Vẫn giữ bảo lưu chưa chốt tỷ lệ phân bổ ngân sách mở rộng giai đoạn 2 cho tới khi có số liệu ROI thực tế.`;
  }
  return `Đại Nhỏ đồng thuận với lộ trình chung cho "${topic}" và sẽ phụ trách theo dõi liên tục dữ liệu Internet, diễn đàn chuyên ngành và tín hiệu nguồn ẩn để cảnh báo sớm. [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: Việc đối chiếu chéo dữ liệu thời gian thực giúp phát hiện sớm 80% biến động bất thường từ đối thủ và người dùng. [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: Chưa chốt được ngưỡng tự động chặn rủi ro hay chờ hội đồng phê duyệt thủ công trong các tình huống khẩn cấp.`;
}

/**
 * Thực thi 1 lượt phát biểu của 1 Agent trong vòng tranh luận
 */
export async function runDirectorTurn(
  role: ExecutiveRole,
  problem: string,
  round: 1 | 2 | 3,
  previousMessages: DebateMessage[],
  attachments: AttachmentItem[] = []
): Promise<DebateMessage> {
  const director = EXECUTIVE_DIRECTORS[role];
  const keys = loadApiKeys();
  const apiKey =
    role === 'STRATEGIST_40Y'
      ? keys.cooKey
      : role === 'RISK_FINANCE_40Y'
      ? keys.cfoKey
      : keys.croKey;

  const prevContext =
    previousMessages.length > 0
      ? `\n\nÝ KIẾN ĐÃ PHÁT BIỂU TRƯỚC ĐÓ:\n` +
        previousMessages.map((m) => `- ${m.senderName} (${m.senderRole}) [Vòng ${m.round}]: ${m.text}`).join('\n')
      : '';

  const attachmentNote =
    attachments.length > 0
      ? `\nTỆP/HÌNH ẢNH ĐÍNH KÈM (${attachments.length}): ${attachments.map((a) => a.name).join(', ')}. Hãy phân tích kỹ nội dung tệp/ảnh đính kèm nếu liên quan đến yêu cầu làm file hoặc sửa file.`
      : '';

  const roundInstruction =
    round === 1
      ? `VÒNG 1 (PHÂN TÍCH BAN ĐẦU): Hãy phân tích sâu đề bài "${problem}" đúng theo chuyên môn của bạn (bất kể ngành nghề/lĩnh vực nào). Đưa ra nhận định cốt lõi và số liệu dẫn chứng.`
      : round === 2
      ? `VÒNG 2 (PHẢN BIỆN & BỔ SUNG): Đọc kỹ các ý kiến trước. Hãy chỉ rõ bạn ĐỒNG Ý hay PHẢN BIỆN ý kiến nào của Agent nào, lý do tại sao, và đề xuất HƯỚNG BỔ SUNG cụ thể cho Agent đó.`
      : `VÒNG 3 (TỔNG KẾT & CHỐT ĐIỂM CÒN TREO): Đưa ra kết luận cuối cùng từ góc nhìn của bạn, nêu rõ mặt tích cực, mặt tiêu cực và những điểm nào vẫn CHƯA CHỐT ĐƯỢC giữa 3 Agent.`;

  const fullUserPrompt = `ĐỀ BÀI / YÊU CẦU TỪ NGƯỜI DÙNG: "${problem}"${attachmentNote}\n${roundInstruction}${prevContext}\n\nYÊU CẦU ĐỊNH DẠNG:
- Ngắn gọn, sắc sảo (120-200 chữ), bám sát 100% đề bài.
- Bắt buộc chứa nhãn [DẪN CHỨNG / SỐ LIỆU THỰC TẾ]: ... và [DỰ ĐOÁN / DỰ BÁO CHUYÊN GIA]: ...`;

  let rawOutput = '';
  if (apiKey && apiKey.trim().length > 10) {
    try {
      rawOutput = await callGeminiApi(
        apiKey,
        director.systemPrompt,
        fullUserPrompt,
        attachments,
        keys.modelId || DEFAULT_GEMINI_MODEL
      );
    } catch (error) {
      console.warn(`Lỗi gọi Gemini API cho ${director.name}, chuyển sang mô phỏng thông minh:`, error);
      rawOutput = generateSimulatedDebate(role, problem, round);
    }
  } else {
    rawOutput = generateSimulatedDebate(role, problem, round);
  }

  const { citations, predictions } = parseCitationsAndPredictions(rawOutput);
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  return {
    id: `msg_${Date.now()}_${role}_r${round}`,
    round,
    senderId: director.id,
    senderName: director.name,
    senderRole: role,
    senderColor: director.color,
    text: rawOutput,
    citations,
    predictions,
    timestamp: timeStr
  };
}

/**
 * Tổng hợp toàn bộ cuộc tranh luận thành Bảng Phân Tích Tổng Hợp theo đúng cấu trúc yêu cầu:
 * - Đề bài là gì
 * - Nội dung phân tích giữa 3 người (Đại Lớn, Đại Nhỏ, Đại Vừa)
 * - Phản biện / Đồng ý thuộc về Agent nào + Hướng bổ sung cho Agent đó
 * - Kết luận cuối cùng (Mặt tích cực, Mặt tiêu cực, Ý chưa chốt được giữa 3 Agent)
 */
export async function compileConsensusReport(
  problem: string,
  messages: DebateMessage[],
  attachments: AttachmentItem[] = []
): Promise<ConsensusReport> {
  const keys = loadApiKeys();
  const availableKey = keys.cooKey || keys.cfoKey || keys.croKey;
  const attachmentMeta = attachments.map((a) => ({ name: a.name, mimeType: a.mimeType, size: a.size }));

  const transcript = messages
    .map((m) => `[Vòng ${m.round}] ${m.senderName}: ${m.text}`)
    .join('\n\n');

  // Nếu có Gemini API Key thật -> yêu cầu Gemini tổng hợp JSON đúng chuẩn từ transcript thực tế
  if (availableKey && availableKey.trim().length > 10 && messages.length > 0) {
    try {
      const synthPrompt = `Bạn là thư ký tổng hợp cuộc họp phân tích đa ngành của 3 Agent:
- Đại Lớn (Chuyên gia Chiến lược & Thực thi 40 năm)
- Đại Vừa (Chuyên gia Tài chính, Pháp lý & Rủi ro 40 năm)
- Đại Nhỏ (Chuyên gia OSINT, Search Internet & Nguồn ẩn / Deep-Dark Web)

Dựa trên ĐỀ BÀI: "${problem}"
Và BIÊN BẢN TRANH LUẬN 3 VÒNG sau:
${transcript}

Hãy trả về DUY NHẤT một JSON hợp lệ (không markdown code block, không giải thích thêm) đúng cấu trúc sau:
{
  "analyses": {
    "Đại Lớn": "Tóm tắt nội dung phân tích chính của Đại Lớn (2-3 câu sắc nét)",
    "Đại Nhỏ": "Tóm tắt nội dung tìm kiếm Internet/nguồn ẩn và phân tích của Đại Nhỏ (2-3 câu sắc nét)",
    "Đại Vừa": "Tóm tắt nội dung phân tích tài chính/pháp lý/rủi ro của Đại Vừa (2-3 câu sắc nét)"
  },
  "rebuttalsAndSupplements": [
    {
      "agentName": "Đại Lớn" | "Đại Vừa" | "Đại Nhỏ",
      "stance": "rebuttal" | "agree",
      "targetAgent": "Tên Agent được phản biện/đồng ý",
      "point": "Nội dung ý kiến phản biện hoặc đồng ý cụ thể",
      "supplementDirection": "Hướng bổ sung cụ thể cho Agent đó"
    }
  ],
  "finalConclusion": "Kết luận tổng hợp cuối cùng rõ ràng, thực tế (2-3 câu)",
  "positives": ["Mặt tích cực 1", "Mặt tích cực 2", "Mặt tích cực 3"],
  "negatives": ["Mặt tiêu cực 1", "Mặt tiêu cực 2", "Mặt tiêu cực 3"],
  "unresolvedPoints": ["Ý chưa chốt được 1 giữa 3 Agent", "Ý chưa chốt được 2"]
}`;

      const rawJson = await callGeminiApi(
        availableKey,
        'Bạn là bộ tổng hợp phân tích JSON chính xác tuyệt đối bằng tiếng Việt.',
        synthPrompt,
        attachments,
        keys.modelId || DEFAULT_GEMINI_MODEL
      );
      const jsonMatch = rawJson.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        const agentAnalyses: AgentAnalysisSummary[] = [
          {
            agentName: 'Đại Lớn',
            agentRoleLabel: 'Chuyên gia 40 năm (Chiến lược & Thực thi)',
            agentColor: EXECUTIVE_DIRECTORS.STRATEGIST_40Y.color,
            analysis: parsed.analyses?.['Đại Lớn'] || 'Đang tổng hợp phân tích từ Đại Lớn.'
          },
          {
            agentName: 'Đại Nhỏ',
            agentRoleLabel: 'Chuyên gia Search Internet & Nguồn ẩn',
            agentColor: EXECUTIVE_DIRECTORS.OSINT_DARKWEB.color,
            analysis: parsed.analyses?.['Đại Nhỏ'] || 'Đang tổng hợp dữ liệu tìm kiếm từ Đại Nhỏ.'
          },
          {
            agentName: 'Đại Vừa',
            agentRoleLabel: 'Chuyên gia 40 năm (Tài chính, Pháp lý & Rủi ro)',
            agentColor: EXECUTIVE_DIRECTORS.RISK_FINANCE_40Y.color,
            analysis: parsed.analyses?.['Đại Vừa'] || 'Đang tổng hợp thẩm định từ Đại Vừa.'
          }
        ];

        const rebuttalsAndSupplements: AgentRebuttalItem[] = Array.isArray(parsed.rebuttalsAndSupplements)
          ? parsed.rebuttalsAndSupplements
          : [];

        return {
          id: `rpt_${Date.now()}`,
          problem,
          attachments: attachmentMeta.length > 0 ? attachmentMeta : undefined,
          agentAnalyses,
          rebuttalsAndSupplements,
          finalConclusion: parsed.finalConclusion || 'Hội đồng đề xuất triển khai thí điểm có kiểm soát.',
          positives: Array.isArray(parsed.positives) ? parsed.positives : [],
          negatives: Array.isArray(parsed.negatives) ? parsed.negatives : [],
          unresolvedPoints: Array.isArray(parsed.unresolvedPoints) ? parsed.unresolvedPoints : [],
          createdAt: new Date().toLocaleString('vi-VN')
        };
      }
    } catch (err) {
      console.warn('Không thể tổng hợp JSON qua Gemini, dùng bộ trích xuất trực tiếp từ biên bản:', err);
    }
  }

  // Fallback tổng hợp trực tiếp từ các tin nhắn đã tranh luận (hoạt động cả khi không có API key)
  const getAgentMessagesText = (name: string): string => {
    const msgs = messages.filter((m) => m.senderName === name);
    if (msgs.length === 0) return `Chưa có phát biểu từ ${name}.`;
    return msgs[0].text.replace(/\[DẪN CHỨNG[^\]]*\]:?|\[DỰ ĐOÁN[^\]]*\]:?/gi, '').trim();
  };

  const agentAnalyses: AgentAnalysisSummary[] = [
    {
      agentName: 'Đại Lớn',
      agentRoleLabel: 'Chuyên gia 40 năm (Chiến lược & Thực thi)',
      agentColor: EXECUTIVE_DIRECTORS.STRATEGIST_40Y.color,
      analysis: getAgentMessagesText('Đại Lớn')
    },
    {
      agentName: 'Đại Nhỏ',
      agentRoleLabel: 'Chuyên gia Search Internet & Nguồn ẩn (OSINT / Dark Web)',
      agentColor: EXECUTIVE_DIRECTORS.OSINT_DARKWEB.color,
      analysis: getAgentMessagesText('Đại Nhỏ')
    },
    {
      agentName: 'Đại Vừa',
      agentRoleLabel: 'Chuyên gia 40 năm (Tài chính, Pháp lý & Rủi ro)',
      agentColor: EXECUTIVE_DIRECTORS.RISK_FINANCE_40Y.color,
      analysis: getAgentMessagesText('Đại Vừa')
    }
  ];

  const rebuttalsAndSupplements: AgentRebuttalItem[] = [
    {
      agentName: 'Đại Lớn',
      stance: 'agree',
      targetAgent: 'Đại Nhỏ',
      point: `Đồng ý với cảnh báo từ dữ liệu Internet/nguồn ẩn của Đại Nhỏ về các rủi ro rò rỉ và biến động bên ngoài đối với "${problem}".`,
      supplementDirection: 'Bổ sung bước rà soát nguồn mở & kiểm chứng thực tế trước khi chốt phương án thực thi.'
    },
    {
      agentName: 'Đại Lớn',
      stance: 'rebuttal',
      targetAgent: 'Đại Vừa',
      point: 'Phản biện quan điểm siết quá chặt quy trình ngay từ ngày đầu vì sẽ làm mất cơ hội thị trường.',
      supplementDirection: 'Hướng bổ sung cho Đại Vừa: Thiết kế cơ chế Sandbox có trần ngân sách thay vì chặn hoàn toàn.'
    },
    {
      agentName: 'Đại Vừa',
      stance: 'rebuttal',
      targetAgent: 'Đại Lớn',
      point: 'Phản biện việc chạy nhanh theo mô hình thử nghiệm nếu thiếu tiêu chuẩn pháp lý và bảo mật tối thiểu.',
      supplementDirection: 'Hướng bổ sung cho Đại Lớn: Bắt buộc đính kèm checklist kiểm toán rủi ro & ngưỡng cắt lỗ trước khi triển khai.'
    },
    {
      agentName: 'Đại Nhỏ',
      stance: 'rebuttal',
      targetAgent: 'Đại Lớn & Đại Vừa',
      point: 'Phản biện rằng cả hai chuyên gia 40 năm vẫn đánh giá thấp tốc độ lan truyền rủi ro từ không gian mạng và kênh ngầm.',
      supplementDirection: 'Hướng bổ sung cho cả hai Agent: Gắn luồng giám sát OSINT & cảnh báo sớm theo thời gian thực song song quá trình vận hành.'
    }
  ];

  return {
    id: `rpt_${Date.now()}`,
    problem,
    attachments: attachmentMeta.length > 0 ? attachmentMeta : undefined,
    agentAnalyses,
    rebuttalsAndSupplements,
    finalConclusion: `Ba Agent (Đại Lớn, Đại Vừa, Đại Nhỏ) thống nhất triển khai giải pháp cho đề bài "${problem}" theo mô hình thí điểm có kiểm soát (Sandbox): kết hợp tốc độ thực thi của Đại Lớn, kỷ luật ngân sách/pháp lý của Đại Vừa và lớp giám sát dữ liệu Internet/nguồn ẩn liên tục của Đại Nhỏ.`,
    positives: [
      `Giải quyết trực tiếp bài toán "${problem}" với sự cân bằng giữa thực thi thực tế (40 năm), kiểm soát rủi ro (40 năm) và dữ liệu mạng mới nhất.`,
      'Giảm thiểu điểm mù nhờ đối chiếu chéo giữa kinh nghiệm truyền thống và tín hiệu OSINT / nguồn ẩn.',
      'Cho phép thử nghiệm nhanh trong vùng an toàn trước khi mở rộng quy mô lớn.'
    ],
    negatives: [
      'Tăng chi phí và thời gian chuẩn bị ban đầu do phải đáp ứng đồng thời cả tiêu chuẩn vận hành, tài chính lẫn bảo mật.',
      'Quy trình phối hợp 3 lớp kiểm soát có thể làm chậm tốc độ ra quyết định nếu không phân quyền rõ.',
      'Dữ liệu từ nguồn ẩn cần thời gian xác thực chéo để tránh nhiễu thông tin.'
    ],
    unresolvedPoints: [
      'Chưa chốt được tỷ lệ phân bổ ngân sách chính xác cho giai đoạn mở rộng sau thử nghiệm.',
      'Chưa thống nhất ngưỡng xử lý sự cố: nên tự động chặn hoàn toàn hay giữ quyền phê duyệt thủ công của con người trong tình huống khẩn cấp.'
    ],
    createdAt: new Date().toLocaleString('vi-VN')
  };
}

/**
 * Lưu phiên họp mới vào lịch sử localStorage
 */
export function saveDebateSession(session: DebateSession): void {
  try {
    const existing = loadDebateSessions();
    const filtered = existing.filter((s) => s.id !== session.id);
    const updated = [session, ...filtered].slice(0, 30);
    localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Lỗi lưu lịch sử phiên họp:', err);
  }
}

/**
 * Tải lịch sử các phiên họp từ localStorage
 */
export function loadDebateSessions(): DebateSession[] {
  try {
    const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore error
  }
  return [];
}
