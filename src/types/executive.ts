/**
 * @file executive.ts
 * @description Định nghĩa các kiểu dữ liệu cho Hội Đồng Phân Tích Đa Ngành (3 Agent):
 * - Đại Lớn: Chuyên gia Chiến lược & Thực thi 40 năm kinh nghiệm (Đa ngành)
 * - Đại Vừa: Chuyên gia Tài chính, Pháp lý & Quản trị Rủi ro 40 năm kinh nghiệm (Đa ngành)
 * - Đại Nhỏ: Chuyên gia Nghiên cứu Internet, OSINT & Nguồn ẩn (Deep/Dark Web Intelligence)
 */

export type ExecutiveRole = 'STRATEGIST_40Y' | 'RISK_FINANCE_40Y' | 'OSINT_DARKWEB';

export interface ExecutiveConfig {
  id: string;
  role: ExecutiveRole;
  title: string;
  name: 'Đại Lớn' | 'Đại Vừa' | 'Đại Nhỏ';
  experience: string;
  expertise: string[];
  color: string;
  accentColor: string;
  avatarIcon: string;
  systemPrompt: string;
}

export interface ExecutiveKeyConfig {
  cooKey: string; // Key cho Đại Lớn
  cfoKey: string; // Key cho Đại Vừa
  croKey: string; // Key cho Đại Nhỏ
  modelId?: string; // Model Gemini ưu tiên (mặc định: gemini-2.5-pro)
}

export interface AttachmentItem {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  kind: 'image' | 'pdf' | 'text';
  base64Data?: string; // Dùng cho image / pdf inlineData
  textContent?: string; // Dùng cho file code / text / csv / json / md
  previewUrl?: string; // Data URL xem trước ảnh
}

export interface DebateMessage {
  id: string;
  round: 1 | 2 | 3; // Vòng 1: Phân tích ban đầu, Vòng 2: Phản biện & Dẫn chứng, Vòng 3: Bổ sung & Chốt
  senderId: string;
  senderName: string;
  senderRole: ExecutiveRole;
  senderColor: string;
  text: string;
  citations: string[];
  predictions: string[];
  timestamp: string;
}

export interface AgentAnalysisSummary {
  agentName: 'Đại Lớn' | 'Đại Vừa' | 'Đại Nhỏ';
  agentRoleLabel: string;
  agentColor: string;
  analysis: string;
}

export interface AgentRebuttalItem {
  agentName: 'Đại Lớn' | 'Đại Vừa' | 'Đại Nhỏ';
  stance: 'rebuttal' | 'agree'; // Phản biện hay Đồng ý
  targetAgent?: string; // Phản biện/đồng ý với ý kiến nào
  point: string; // Nội dung phản biện hoặc đồng ý
  supplementDirection: string; // Hướng bổ sung cho Agent đó
}

export interface ConsensusReport {
  id: string;
  problem: string; // 1. Đề bài là gì
  attachments?: { name: string; mimeType: string; size: number }[]; // Tệp/ảnh đính kèm
  agentAnalyses: AgentAnalysisSummary[]; // 2. Nội dung phân tích giữa 3 người
  rebuttalsAndSupplements: AgentRebuttalItem[]; // 3. Phản biện / Đồng ý thuộc về Agent nào & Hướng bổ sung
  finalConclusion: string; // 4. Kết luận cuối cùng
  positives: string[]; // Mặt tích cực
  negatives: string[]; // Mặt tiêu cực
  unresolvedPoints: string[]; // Ý chưa chốt được giữa 3 Agent
  createdAt: string;
}

export interface DebateSession {
  id: string;
  title: string;
  problem: string;
  status: 'idle' | 'gathering' | 'debating' | 'completed';
  currentRound: number;
  messages: DebateMessage[];
  consensusReport: ConsensusReport | null;
  createdAt: string;
}
