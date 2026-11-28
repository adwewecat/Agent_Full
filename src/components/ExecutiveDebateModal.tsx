/**
 * @file ExecutiveDebateModal.tsx
 * @description Bảng Tổng Hợp Phân Tích của 3 Agent (Đại Lớn, Đại Vừa, Đại Nhỏ).
 * Hiển thị đúng 4 phần trọng tâm:
 * 1. Đề bài là gì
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
  ArrowRight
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
        style={{ maxWidth: '860px', maxHeight: '90vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              className="modal-icon-badge"
              style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1.5px solid #10b981' }}
            >
              <Scale size={20} color="#34d399" />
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

        {/* Body */}
        <div ref={bodyRef} className="modal-body" style={{ overflowY: 'auto', paddingRight: '6px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* 1. ĐỀ BÀI LÀ GÌ */}
          <section
            style={{
              background: 'rgba(15, 23, 42, 0.7)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '10px',
              padding: '12px 14px'
            }}
          >
            <div style={{ fontSize: '11px', color: '#38bdf8', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px' }}>
              1. Đề bài / Yêu cầu đặt ra:
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#f8fafc', lineHeight: 1.45 }}>
              "{report.problem}"
            </div>
          </section>

          {/* 2. NỘI DUNG PHÂN TÍCH GIỮA 3 NGƯỜI */}
          <section>
            <h3 style={{ fontSize: '12px', fontWeight: 800, color: '#cbd5e1', textTransform: 'uppercase', marginBottom: '8px' }}>
              2. Nội dung phân tích giữa 3 Agent:
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {report.agentAnalyses.map((item) => (
                <div
                  key={item.agentName}
                  style={{
                    background: 'rgba(30, 41, 59, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderLeft: `4px solid ${item.agentColor}`,
                    borderRadius: '10px',
                    padding: '10px 14px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 800, color: item.agentColor }}>
                      {item.agentName}
                    </span>
                    <span style={{ fontSize: '10.5px', color: '#94a3b8', fontWeight: 600 }}>
                      {item.agentRoleLabel}
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#e2e8f0', lineHeight: 1.55 }}>{item.analysis}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. PHẢN BIỆN / ĐỒNG Ý & HƯỚNG BỔ SUNG */}
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <MessageSquareWarning size={16} color="#fbbf24" />
              <h3 style={{ fontSize: '12px', fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase' }}>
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
                      background: isRebuttal ? 'rgba(244, 63, 94, 0.08)' : 'rgba(16, 185, 129, 0.08)',
                      border: `1px solid ${isRebuttal ? 'rgba(244, 63, 94, 0.35)' : 'rgba(16, 185, 129, 0.35)'}`,
                      borderRadius: '10px',
                      padding: '10px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 800,
                          padding: '2px 8px',
                          borderRadius: '6px',
                          background: isRebuttal ? 'rgba(244, 63, 94, 0.25)' : 'rgba(16, 185, 129, 0.25)',
                          color: isRebuttal ? '#fda4af' : '#6ee7b7'
                        }}
                      >
                        {isRebuttal ? 'PHẢN BIỆN' : 'ĐỒNG Ý'}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: 800, color: '#ffffff' }}>
                        Thuộc về: {item.agentName}
                      </span>
                      {item.targetAgent && (
                        <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                          (với {item.targetAgent})
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '12px', color: '#e2e8f0', lineHeight: 1.5 }}>{item.point}</div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '6px',
                        fontSize: '11.5px',
                        color: '#bae6fd',
                        background: 'rgba(2, 132, 199, 0.14)',
                        padding: '6px 10px',
                        borderRadius: '8px'
                      }}
                    >
                      <ArrowRight size={14} style={{ flexShrink: 0, marginTop: '2px', color: '#38bdf8' }} />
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
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(2, 132, 199, 0.14))',
              border: '1.5px solid #10b981',
              borderRadius: '12px',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={17} color="#34d399" />
              <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#6ee7b7', textTransform: 'uppercase' }}>
                4. Kết luận cuối cùng
              </h3>
            </div>
            <p style={{ fontSize: '12.5px', color: '#ffffff', lineHeight: 1.55, fontWeight: 500 }}>
              {report.finalConclusion}
            </p>

            {/* Mặt tích cực & Mặt tiêu cực */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  borderRadius: '10px',
                  padding: '10px 12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <TrendingUp size={15} color="#34d399" />
                  <h4 style={{ fontSize: '11.5px', fontWeight: 800, color: '#34d399', textTransform: 'uppercase' }}>
                    Mặt tích cực
                  </h4>
                </div>
                <ul style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {report.positives.map((p, idx) => (
                    <li key={idx} style={{ fontSize: '11.5px', color: '#e2e8f0', lineHeight: 1.45 }}>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  background: 'rgba(244, 63, 94, 0.1)',
                  border: '1px solid rgba(244, 63, 94, 0.35)',
                  borderRadius: '10px',
                  padding: '10px 12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <TrendingDown size={15} color="#fb7185" />
                  <h4 style={{ fontSize: '11.5px', fontWeight: 800, color: '#fb7185', textTransform: 'uppercase' }}>
                    Mặt tiêu cực
                  </h4>
                </div>
                <ul style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {report.negatives.map((n, idx) => (
                    <li key={idx} style={{ fontSize: '11.5px', color: '#e2e8f0', lineHeight: 1.45 }}>
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Ý chưa chốt được giữa 3 Agent */}
            <div
              style={{
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                borderRadius: '10px',
                padding: '10px 12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                <HelpCircle size={15} color="#fbbf24" />
                <h4 style={{ fontSize: '11.5px', fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase' }}>
                  Ý chưa chốt được giữa 3 Agent
                </h4>
              </div>
              {report.unresolvedPoints.length === 0 ? (
                <div style={{ fontSize: '11.5px', color: '#cbd5e1' }}>
                  Không còn điểm bất đồng lớn; 3 Agent đã đồng thuận toàn bộ.
                </div>
              ) : (
                <ul style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {report.unresolvedPoints.map((u, idx) => (
                    <li key={idx} style={{ fontSize: '11.5px', color: '#fef3c7', lineHeight: 1.45 }}>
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
          <span style={{ fontSize: '11px', color: '#64748b' }}>
            Phiên họp được lưu tự động trong Lịch Sử Hệ Thống
          </span>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-secondary" onClick={handleCopyMarkdown}>
              {copied ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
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
