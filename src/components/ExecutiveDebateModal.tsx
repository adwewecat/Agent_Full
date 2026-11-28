/**
 * @file ExecutiveDebateModal.tsx
 * @description Bảng Phân Tích Tổng Hợp 3 Agent (Đại Lớn, Đại Vừa, Đại Nhỏ) với giao diện nền sáng dễ đọc:
 * 1. Đề bài là gì (+ tệp/ảnh đính kèm nếu có)
 * 2. Nội dung phân tích giữa 3 người (Đại Lớn, Đại Nhỏ, Đại Vừa)
 * 3. Phản biện / Đồng ý thuộc về Agent nào & Hướng bổ sung cho Agent đó
 * 4. Kết luận cuối cùng (Mặt tích cực, Mặt tiêu cực, Ý chưa chốt được giữa 3 Agent)
 */

import { useState, useRef, useEffect } from 'react';
import {
  CheckCircle,
  TrendingUp,
  TrendingDown,
  HelpCircle,
  MessageSquareWarning,
  Copy,
  Check,
  X,
  Scale,
  ArrowRight,
  Paperclip
} from 'lucide-react';
import { ConsensusReport } from '../types/executive';

interface ExecutiveDebateModalProps {
  report: ConsensusReport | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ExecutiveDebateModal({ report, isOpen, onClose }: ExecutiveDebateModalProps) {
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [isOpen]);

  if (!isOpen || !report) return null;

  const handleCopyMarkdown = () => {
    const md = `
# 📊 BẢNG PHÂN TÍCH TỔNG HỢP (ĐẠI LỚN • ĐẠI VỪA • ĐẠI NHỎ)
*Thời gian: ${report.createdAt}*

## 1. ĐỀ BÀI:
> ${report.problem}

## 2. NỘI DUNG PHÂN TÍCH GIỮA 3 NGƯỜI:
${report.agentAnalyses.map((a) => `- **${a.agentName}** (${a.agentRoleLabel}): ${a.analysis}`).join('\n')}

## 3. PHẢN BIỆN / ĐỒNG Ý & HƯỚNG BỔ SUNG:
${report.rebuttalsAndSupplements
        .map(
          (r) =>
            `- **[${r.stance === 'rebuttal' ? 'PHẢN BIỆN' : 'ĐỒNG Ý'} — ${r.agentName}${r.targetAgent ? ` ➔ ${r.targetAgent}` : ''}]**: ${r.point}\n  - *Hướng bổ sung:* ${r.supplementDirection}`
        )
        .join('\n')}

## 4. KẾT LUẬN CUỐI CÙNG:
${report.finalConclusion}

### ✅ Mặt tích cực:
${report.positives.map((p) => `- ${p}`).join('\n')}

### ⚠️ Mặt tiêu cực:
${report.negatives.map((n) => `- ${n}`).join('\n')}

### ❓ Ý chưa chốt được giữa 3 Agent:
${report.unresolvedPoints.map((u) => `- ${u}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '880px', maxHeight: '90vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              className="modal-icon-badge"
              style={{ background: '#dcfce7', border: '1.5px solid #4ade80' }}
            >
              <Scale size={20} color="#15803d" />
            </div>
            <div>
              <h2 className="modal-title">BẢNG PHÂN TÍCH TỔNG HỢP 3 AGENT</h2>
              <p className="modal-subtitle">
                Đại Lớn (40+ Năm) • Đại Vừa (40+ Năm) • Đại Nhỏ (Search Internet &amp; Nguồn Ẩn)
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Body (Bright Light Theme for Maximum Readability) */}
        <div
          ref={bodyRef}
          className="modal-body"
          style={{ overflowY: 'auto', paddingRight: '14px', display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          {/* 1. ĐỀ BÀI LÀ GÌ */}
          <section
            style={{
              background: '#ffffff',
              border: '1.5px solid #bae6fd',
              borderLeft: '5px solid #0284c7',
              borderRadius: '12px',
              padding: '14px 18px'
            }}
          >
            <div style={{ fontSize: '13.5px', color: '#0369a1', fontWeight: 800, textTransform: 'uppercase', marginBottom: '5px' }}>
              1. Đề bài / Yêu cầu đặt ra:
            </div>
            <div style={{ fontSize: '16.5px', fontWeight: 700, color: '#0f172a', lineHeight: 1.55 }}>
              "{report.problem}"
            </div>
            {report.attachments && report.attachments.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                {report.attachments.map((att, idx) => (
                  <span
                    key={idx}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: '#f1f5f9',
                      color: '#334155',
                      border: '1px solid #cbd5e1'
                    }}
                  >
                    <Paperclip size={12} />
                    <span>{att.name}</span>
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* 2. NỘI DUNG PHÂN TÍCH GIỮA 3 NGƯỜI */}
          <section>
            <h3 style={{ fontSize: '14.5px', fontWeight: 800, color: '#3d2c1e', textTransform: 'uppercase', marginBottom: '10px' }}>
              2. Nội dung phân tích giữa 3 Agent:
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {report.agentAnalyses.map((item) => (
                <div
                  key={item.agentName}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #dfd3c0',
                    borderLeft: `5px solid ${item.agentColor}`,
                    borderRadius: '10px',
                    padding: '13px 16px',
                    boxShadow: '0 2px 6px rgba(61, 44, 30, 0.05)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '15.5px', fontWeight: 800, color: item.agentColor }}>
                      {item.agentName}
                    </span>
                    <span style={{ fontSize: '12.5px', color: '#64748b', fontWeight: 700 }}>
                      {item.agentRoleLabel}
                    </span>
                  </div>
                  <p style={{ fontSize: '14.5px', color: '#1e293b', lineHeight: 1.65 }}>{item.analysis}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. PHẢN BIỆN / ĐỒNG Ý & HƯỚNG BỔ SUNG */}
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
              <MessageSquareWarning size={18} color="#b45309" />
              <h3 style={{ fontSize: '14.5px', fontWeight: 800, color: '#92400e', textTransform: 'uppercase' }}>
                3. Phản biện / Đồng ý thuộc về Agent nào &amp; Hướng bổ sung:
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {report.rebuttalsAndSupplements.map((item, idx) => {
                const isRebuttal = item.stance === 'rebuttal';
                return (
                  <div
                    key={idx}
                    style={{
                      background: isRebuttal ? '#fff1f2' : '#f0fdf4',
                      border: `1.5px solid ${isRebuttal ? '#fecdd3' : '#bbf7d0'}`,
                      borderRadius: '10px',
                      padding: '12px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 800,
                          padding: '3px 9px',
                          borderRadius: '6px',
                          background: isRebuttal ? '#ffe4e6' : '#dcfce7',
                          color: isRebuttal ? '#be123c' : '#15803d',
                          border: `1px solid ${isRebuttal ? '#fda4af' : '#86efac'}`
                        }}
                      >
                        {isRebuttal ? 'PHẢN BIỆN' : 'ĐỒNG Ý'}
                      </span>
                      <span style={{ fontSize: '14.5px', fontWeight: 800, color: '#0f172a' }}>
                        Thuộc về: {item.agentName}
                      </span>
                      {item.targetAgent && (
                        <span style={{ fontSize: '13.5px', color: '#475569', fontWeight: 600 }}>
                          (với {item.targetAgent})
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '14.5px', color: '#1e293b', lineHeight: 1.6 }}>{item.point}</div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '6px',
                        fontSize: '14px',
                        color: '#0c4a6e',
                        background: '#e0f2fe',
                        border: '1px solid #bae6fd',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        lineHeight: 1.55
                      }}
                    >
                      <ArrowRight size={16} style={{ flexShrink: 0, marginTop: '3px', color: '#0284c7' }} />
                      <span>
                        <strong>Hướng bổ sung cho {item.agentName}:</strong> {item.supplementDirection}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4. KẾT LUẬN CUỐI CÙNG: TÍCH CỰC, TIÊU CỰC & Ý CHƯA CHỐT */}
          <section
            style={{
              background: '#ffffff',
              border: '2px solid #86efac',
              borderRadius: '12px',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={20} color="#15803d" />
              <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#166534', textTransform: 'uppercase' }}>
                4. Kết luận cuối cùng
              </h3>
            </div>
            <p style={{ fontSize: '15px', color: '#0f172a', lineHeight: 1.65, fontWeight: 600 }}>
              {report.finalConclusion}
            </p>

            {/* Mặt tích cực & Mặt tiêu cực */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div
                style={{
                  background: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  borderRadius: '10px',
                  padding: '12px 14px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  <TrendingUp size={16} color="#15803d" />
                  <h4 style={{ fontSize: '13.5px', fontWeight: 800, color: '#166534', textTransform: 'uppercase' }}>
                    Mặt tích cực
                  </h4>
                </div>
                <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {report.positives.map((p, idx) => (
                    <li key={idx} style={{ fontSize: '14px', color: '#1e293b', lineHeight: 1.55 }}>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  background: '#fff1f2',
                  border: '1px solid #fecdd3',
                  borderRadius: '10px',
                  padding: '12px 14px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                  <TrendingDown size={16} color="#be123c" />
                  <h4 style={{ fontSize: '13.5px', fontWeight: 800, color: '#9f1239', textTransform: 'uppercase' }}>
                    Mặt tiêu cực
                  </h4>
                </div>
                <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {report.negatives.map((n, idx) => (
                    <li key={idx} style={{ fontSize: '14px', color: '#1e293b', lineHeight: 1.55 }}>
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Ý chưa chốt được giữa 3 Agent */}
            <div
              style={{
                background: '#fffbeb',
                border: '1px solid #fde68a',
                borderRadius: '10px',
                padding: '12px 14px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                <HelpCircle size={16} color="#b45309" />
                <h4 style={{ fontSize: '13.5px', fontWeight: 800, color: '#92400e', textTransform: 'uppercase' }}>
                  Ý chưa chốt được giữa 3 Agent
                </h4>
              </div>
              {report.unresolvedPoints.length === 0 ? (
                <div style={{ fontSize: '14px', color: '#334155' }}>
                  Không còn điểm bất đồng lớn; 3 Agent đã đồng thuận toàn bộ.
                </div>
              ) : (
                <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {report.unresolvedPoints.map((u, idx) => (
                    <li key={idx} style={{ fontSize: '14px', color: '#78350f', lineHeight: 1.55 }}>
                      {u}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <span style={{ fontSize: '11.5px', color: '#5c4a38', fontWeight: 600 }}>
            Phiên họp được lưu tự động trong Lịch Sử Hệ Thống
          </span>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-secondary" onClick={handleCopyMarkdown}>
              {copied ? <Check size={14} color="#15803d" /> : <Copy size={14} />}
              <span>{copied ? 'Đã Sao Chép' : 'Sao Chép Markdown'}</span>
            </button>
            <button className="btn-primary" onClick={onClose}>
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
