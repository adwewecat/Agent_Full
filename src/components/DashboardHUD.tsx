/**
 * @file DashboardHUD.tsx
 * @description Giao diện HUD phong cách Cozy Cream & Terracotta (lấy cảm hứng từ Isometric Diorama)
 * cho Hội Đồng Lãnh Đạo C-Suite F&B & Xuất Nhập Khẩu (COO Bác Nam, CFO Bác Thắng, CRO Bác Hoàng).
 * Bố cục:
 * - Góc trên trái: Thẻ định danh Command Center + Thẻ Trạng thái & Lịch sử Tranh luận (ưu tiên mới nhất lên trước).
 * - Góc trên phải: Pills trạng thái (3 Gemini Keys, Số phiên họp) + Nút công cụ nhanh + Thanh Zoom (+ / - / Reset).
 * - Đáy giữa: Thanh Dock điều khiển tâm linh & tương tác (Bái Phật, Cầu Chúa, Phóng Hạt, Ban Đinh, GitCat).
 * - Góc dưới phải: Thẻ nhập Đề bài Chiến lược & nút CTA Terracotta "Họp Ban Giám Đốc".
 */

import { useState, useRef } from 'react';
import { AgentData, DialogueLog } from '../types/agent';
import { DebateSession, ConsensusReport, AttachmentItem } from '../types/executive';
import {
  MessageSquare,
  Sparkles,
  Send,
  Key,
  FileText,
  History,
  Search,
  HelpCircle,
  Flame,
  Plus,
  Minus,
  Maximize2,
  Settings,
  ChevronRight,
  Paperclip,
  X
} from 'lucide-react';

interface DashboardHUDProps {
  agents: AgentData[];
  selectedAgentId: string | null;
  dialogueLogs: DialogueLog[];
  isDebating: boolean;
  activeDebateSession: DebateSession | null;
  pastSessions: DebateSession[];
  onSelectAgent: (id: string) => void;
  onStartDebate: (problem: string, attachments?: AttachmentItem[]) => void;
  onOpenApiKeyModal: () => void;
  onOpenReportModal: (report: ConsensusReport) => void;
  onSimulateBackendEvent: () => void;
  onPetCat?: () => void;
  onTeamPrayer?: () => void;
  onTeamChristianPrayer?: () => void;
  onCastBuddhaMiracle?: () => void;
  onCastChristianMiracle?: () => void;
  onCameraCommand?: (type: 'in' | 'out' | 'reset') => void;
}

export function DashboardHUD({
  agents,
  selectedAgentId,
  dialogueLogs,
  isDebating,
  activeDebateSession,
  pastSessions,
  onSelectAgent,
  onStartDebate,
  onOpenApiKeyModal,
  onOpenReportModal,
  onSimulateBackendEvent,
  onPetCat,
  onTeamPrayer,
  onTeamChristianPrayer,
  onCastBuddhaMiracle,
  onCastChristianMiracle,
  onCameraCommand
}: DashboardHUDProps) {
  const [activeTab, setActiveTab] = useState<'live' | 'history'>('live');
  const [inputProblem, setInputProblem] = useState('');
  const [attachments, setAttachments] = useState<AttachmentItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showAmbientFeed, setShowAmbientFeed] = useState(false);
  const [isLeftPanelCollapsed, setIsLeftPanelCollapsed] = useState(false);

  // Lọc chỉ những tin nhắn công việc / tranh luận chiến lược, sắp xếp MỚI NHẤT LÊN TRƯỚC
  const workDebateLogs = dialogueLogs
    .filter((log) => log.category === 'work')
    .slice()
    .reverse();

  const currentRound = activeDebateSession?.currentRound ?? 0;
  const roundProgressPct = isDebating ? Math.max(25, (currentRound / 3) * 100) : activeDebateSession?.consensusReport ? 100 : 15;

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const parsed: AttachmentItem[] = [];
    for (const file of files) {
      const id = `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const isImage = file.type.startsWith('image/');
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

      if (isImage || isPdf) {
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ''));
          reader.readAsDataURL(file);
        });
        const base64Data = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
        parsed.push({
          id,
          name: file.name,
          mimeType: file.type || (isPdf ? 'application/pdf' : 'image/png'),
          size: file.size,
          kind: isImage ? 'image' : 'pdf',
          base64Data,
          previewUrl: isImage ? dataUrl : undefined
        });
      } else {
        const textContent = await file.text();
        parsed.push({
          id,
          name: file.name,
          mimeType: file.type || 'text/plain',
          size: file.size,
          kind: 'text',
          textContent
        });
      }
    }

    setAttachments((prev) => [...prev, ...parsed].slice(0, 6));
    e.target.value = '';
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleStartDebateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!inputProblem.trim() && attachments.length === 0) || isDebating) return;
    onStartDebate(inputProblem.trim() || 'Phân tích tệp/hình ảnh đính kèm', attachments);
    setInputProblem('');
    setAttachments([]);
    setActiveTab('live');
    setIsLeftPanelCollapsed(false);
  };

  return (
    <div className="cozy-hud-overlay">
      {/* === 1. CỤM TRÊN TRÁI: ĐỊNH DANH & KHUNG CHAT TRANH LUẬN === */}
      <div className="cozy-top-left">
        {/* Thẻ Brand chính (giống thẻ Happy Restaurant) */}
        <div className="cozy-card cozy-brand-card">
          <div className="cozy-brand-avatar">
            <span style={{ fontSize: '22px' }}>🏛️</span>
            <span className="cozy-level-badge">3</span>
          </div>
          <div className="cozy-brand-info">
            <div className="cozy-brand-title">Agent_Full • Hội Đồng Đa Ngành</div>
            <div className="cozy-xp-row">
              <div className="cozy-xp-bar">
                <div className="cozy-xp-fill" style={{ width: `${roundProgressPct}%` }} />
              </div>
              <span className="cozy-xp-text">
                {isDebating ? `Vòng ${currentRound}/3` : `${pastSessions.length} phiên`}
              </span>
            </div>
          </div>
        </div>

        {/* Thẻ Trạng thái & Khung Chat Tranh Luận (Ưu tiên mới nhất lên trước) */}
        <div className="cozy-card cozy-chat-card">
          <div className="cozy-card-header-row">
            <div className="cozy-status-dot-row">
              <span className={`cozy-dot ${isDebating ? 'debating' : 'ready'}`} />
              <span className="cozy-card-heading">
                {isDebating ? `Đang họp Vòng ${currentRound}/3` : 'Hội đồng đang mở'}
              </span>
            </div>
            <button
              type="button"
              className="cozy-link-btn"
              onClick={() => setIsLeftPanelCollapsed((prev) => !prev)}
            >
              {isLeftPanelCollapsed ? 'Mở rộng' : 'Thu gọn'}
            </button>
          </div>

          {!isLeftPanelCollapsed && (
            <>
              {/* 3 Giám Đốc C-Suite */}
              <div className="cozy-directors-row">
                {agents.map((agent) => {
                  const isSelected = agent.id === selectedAgentId;
                  return (
                    <button
                      type="button"
                      key={agent.id}
                      onClick={() => onSelectAgent(agent.id)}
                      className={`cozy-director-pill ${isSelected ? 'selected' : ''}`}
                      title={`${agent.role} (Nhấp để chọn trong 3D)`}
                    >
                      <span>{agent.thoughtIcon}</span>
                      <span className="cozy-director-name">{agent.codename || agent.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tabs: Tranh Luận vs Lịch Sử */}
              <div className="cozy-tabs">
                <button
                  type="button"
                  className={`cozy-tab-btn ${activeTab === 'live' ? 'active' : ''}`}
                  onClick={() => setActiveTab('live')}
                >
                  <MessageSquare size={12} />
                  <span>Tranh Luận</span>
                </button>
                <button
                  type="button"
                  className={`cozy-tab-btn ${activeTab === 'history' ? 'active' : ''}`}
                  onClick={() => setActiveTab('history')}
                >
                  <History size={12} />
                  <span>Lịch Sử ({pastSessions.length})</span>
                </button>
              </div>

              {/* Nội dung Tab Tranh Luận (Mới nhất lên trước, chỉ hiện công việc) */}
              {activeTab === 'live' && (
                <div className="cozy-feed-scroll">
                  {isDebating && (
                    <div className="cozy-debating-banner">
                      <Flame size={14} color="#b84a39" />
                      <span>
                        Cả 3 Giám Đốc đang phản biện tại bàn họp (Vòng {currentRound}/3)...
                      </span>
                    </div>
                  )}

                  {workDebateLogs.length === 0 ? (
                    <div className="cozy-empty-state">
                      <HelpCircle size={20} style={{ opacity: 0.55 }} />
                      <span>Nhập vấn đề ở góc dưới phải để 3 Giám Đốc họp bàn!</span>
                    </div>
                  ) : (
                    workDebateLogs.map((log) => (
                      <div
                        key={log.id}
                        className="cozy-log-item"
                        style={{ borderLeft: `3px solid ${log.senderColor}` }}
                      >
                        <div className="cozy-log-top">
                          <span className="cozy-log-sender" style={{ color: log.senderColor }}>
                            {log.icon} {log.senderName}
                          </span>
                          <div className="cozy-log-meta">
                            {log.round && <span className="cozy-round-tag">Vòng {log.round}</span>}
                            <span className="cozy-time-tag">{log.timestamp}</span>
                          </div>
                        </div>
                        <div className="cozy-log-body">{log.message}</div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Nội dung Tab Lịch Sử Phiên Họp */}
              {activeTab === 'history' && (
                <div className="cozy-feed-scroll">
                  {pastSessions.length === 0 ? (
                    <div className="cozy-empty-state">
                      <History size={20} style={{ opacity: 0.55 }} />
                      <span>Chưa có phiên họp nào được lưu.</span>
                    </div>
                  ) : (
                    pastSessions.map((session) => (
                      <div key={session.id} className="cozy-log-item" style={{ borderLeft: '3px solid #3b7a67' }}>
                        <div className="cozy-log-top">
                          <span className="cozy-time-tag">{session.createdAt}</span>
                          <span className="cozy-round-tag" style={{ background: '#dcece2', color: '#2f6f5e' }}>
                            Đã thống nhất
                          </span>
                        </div>
                        <div className="cozy-log-body" style={{ fontWeight: 700 }}>
                          {session.title}
                        </div>
                        {session.consensusReport && (
                          <button
                            type="button"
                            className="cozy-mini-report-btn"
                            onClick={() => onOpenReportModal(session.consensusReport!)}
                          >
                            <FileText size={12} />
                            <span>Xem Báo Cáo</span>
                            <ChevronRight size={12} />
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* === 2. CỤM TRÊN PHẢI: PILLS TÀI NGUYÊN & NÚT CÔNG CỤ === */}
      <div className="cozy-top-right">
        <div className="cozy-top-right-bar">
          <button
            type="button"
            className="cozy-resource-pill"
            onClick={onOpenApiKeyModal}
            title="Cấu hình 3 Gemini API Key độc lập"
          >
            <Key size={15} color="#d97706" />
            <span>3 Gemini Keys</span>
          </button>

          <button
            type="button"
            className="cozy-resource-pill"
            onClick={() => {
              if (activeDebateSession?.consensusReport) {
                onOpenReportModal(activeDebateSession.consensusReport);
              } else {
                setActiveTab('history');
                setIsLeftPanelCollapsed(false);
              }
            }}
            title="Xem Báo cáo / Lịch sử phiên họp"
          >
            <FileText size={15} color="#3b7a67" />
            <span>{pastSessions.length} Báo cáo</span>
          </button>

          <button
            type="button"
            className="cozy-icon-square-btn"
            onClick={onSimulateBackendEvent}
            title="Thảo luận nhanh giữa 3 Giám Đốc"
          >
            <Sparkles size={16} color="#b84a39" />
          </button>

          <button
            type="button"
            className={`cozy-icon-square-btn ${showAmbientFeed ? 'active' : ''}`}
            onClick={() => setShowAmbientFeed((prev) => !prev)}
            title="Bật/Tắt hộp thoại đời thường"
          >
            <MessageSquare size={16} color="#3b7a67" />
          </button>

          <button
            type="button"
            className="cozy-icon-square-btn"
            onClick={onOpenApiKeyModal}
            title="Cài đặt API Keys"
          >
            <Settings size={16} color="#5c4a38" />
          </button>
        </div>

        {/* Thanh Zoom +, -, Reset góc nhìn bên cạnh phải */}
        <div className="cozy-zoom-stack">
          <button
            type="button"
            className="cozy-icon-square-btn"
            onClick={() => onCameraCommand?.('in')}
            title="Phóng to"
          >
            <Plus size={16} color="#5c4a38" />
          </button>
          <button
            type="button"
            className="cozy-icon-square-btn"
            onClick={() => onCameraCommand?.('out')}
            title="Thu nhỏ"
          >
            <Minus size={16} color="#5c4a38" />
          </button>
          <button
            type="button"
            className="cozy-icon-square-btn"
            onClick={() => onCameraCommand?.('reset')}
            title="Đặt lại góc nhìn Isometric"
          >
            <Maximize2 size={15} color="#5c4a38" />
          </button>
        </div>
      </div>

      {/* Hộp thoại đời thường tùy chọn (khi bấm icon chat góc trên phải) */}
      {showAmbientFeed && (
        <aside className="cozy-card cozy-ambient-popup">
          <div className="cozy-card-header-row">
            <span className="cozy-card-heading">💬 Tiếng nói văn phòng</span>
            <button
              type="button"
              className="cozy-link-btn"
              onClick={() => setShowAmbientFeed(false)}
            >
              Đóng
            </button>
          </div>
          <div className="cozy-feed-scroll" style={{ maxHeight: '180px' }}>
            {dialogueLogs
              .filter((l) => l.category !== 'work')
              .slice(-12)
              .reverse()
              .map((log) => (
                <div key={log.id} className="cozy-ambient-line">
                  <span style={{ color: log.senderColor, fontWeight: 700 }}>
                    {log.icon} {log.senderName}:
                  </span>{' '}
                  <span>{log.message}</span>
                </div>
              ))}
          </div>
        </aside>
      )}

      {/* === 3. ĐÁY GIỮA: THANH DOCK COZY === */}
      <nav className="cozy-dock">
        <button type="button" className="cozy-dock-item" onClick={onTeamPrayer} title="Toàn đội Bái Phật cầu an">
          <span className="cozy-dock-emoji">🙏</span>
          <span className="cozy-dock-label">Bái Phật</span>
        </button>
        <button type="button" className="cozy-dock-item" onClick={onTeamChristianPrayer} title="Toàn đội Cầu nguyện Chúa">
          <span className="cozy-dock-emoji">✝️</span>
          <span className="cozy-dock-label">Cầu Chúa</span>
        </button>
        <button type="button" className="cozy-dock-item" onClick={onCastBuddhaMiracle} title="Phật phóng tràng hạt">
          <span className="cozy-dock-emoji">📿</span>
          <span className="cozy-dock-label">Phóng Hạt</span>
        </button>
        <button type="button" className="cozy-dock-item" onClick={onCastChristianMiracle} title="Chúa ban Đinh Thánh">
          <span className="cozy-dock-emoji">🔨</span>
          <span className="cozy-dock-label">Ban Đinh</span>
        </button>
        <button type="button" className="cozy-dock-item" onClick={onPetCat} title="Vuốt ve mèo GitCat">
          <span className="cozy-dock-emoji">🐱</span>
          <span className="cozy-dock-label">GitCat</span>
        </button>
      </nav>

      {/* === 4. GÓC DƯỚI PHẢI: THẺ NHẬP ĐỀ BÀI & NÚT CTA TERRACOTTA === */}
      <div className="cozy-bottom-right">
        <form className="cozy-card cozy-action-card" onSubmit={handleStartDebateSubmit}>
          <div className="cozy-card-header-row">
            <span className="cozy-action-kicker">
              {isDebating ? `Đang phân tích Vòng ${currentRound}/3` : 'Đề bài & Yêu cầu (Mọi ngành nghề)'}
            </span>
            {activeDebateSession?.consensusReport && !isDebating && (
              <button
                type="button"
                className="cozy-link-btn"
                onClick={() => onOpenReportModal(activeDebateSession.consensusReport!)}
              >
                Xem Bảng Phân Tích
              </button>
            )}
          </div>

          <div className="cozy-input-box">
            <Search size={14} color="#8c7a66" style={{ flexShrink: 0 }} />
            <input
              type="text"
              className="cozy-strategic-input"
              placeholder="Nhập bất kỳ đề bài, ngành nghề hoặc yêu cầu..."
              value={inputProblem}
              onChange={(e) => setInputProblem(e.target.value)}
              disabled={isDebating}
            />
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.txt,.md,.csv,.json,.ts,.tsx,.js,.jsx,.py,.html,.css,.yml,.yaml,.xml"
              style={{ display: 'none' }}
              onChange={handleFilesSelected}
            />
            <button
              type="button"
              className="cozy-attach-btn"
              onClick={() => fileInputRef.current?.click()}
              disabled={isDebating}
              title="Đính kèm hình ảnh hoặc file (code, PDF, tài liệu...)"
            >
              <Paperclip size={15} />
            </button>
          </div>

          {attachments.length > 0 && (
            <div className="cozy-attachments-row">
              {attachments.map((att) => (
                <div key={att.id} className="cozy-attachment-chip" title={att.name}>
                  {att.previewUrl ? (
                    <img src={att.previewUrl} alt={att.name} className="cozy-attachment-thumb" />
                  ) : (
                    <FileText size={12} color="#3b7a67" />
                  )}
                  <span className="cozy-attachment-name">{att.name}</span>
                  <button
                    type="button"
                    className="cozy-attachment-remove"
                    onClick={() => handleRemoveAttachment(att.id)}
                    title="Gỡ tệp"
                  >
                    <X size={11} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            type="submit"
            className="cozy-terracotta-btn"
            disabled={isDebating || (!inputProblem.trim() && attachments.length === 0)}
          >
            {isDebating ? (
              <>
                <Flame size={15} className="animate-spin" />
                <span>Đang Phân Tích...</span>
              </>
            ) : (
              <>
                <Send size={14} />
                <span>Hội Đồng Phân Tích</span>
              </>
            )}
          </button>
        </form>

        <div className="cozy-bottom-status-pill">
          <span>1x</span>
          <span>•</span>
          <span>Click sàn để di chuyển • Nhấp GitCat vuốt ve</span>
        </div>
      </div>
    </div>
  );
}
