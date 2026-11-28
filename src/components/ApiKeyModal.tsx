/**
 * @file ApiKeyModal.tsx
 * @description Modal cấu hình 3 Google Gemini API Keys độc lập + chọn Model AI VIP mới nhất
 * cho 3 Agent (Đại Lớn, Đại Vừa, Đại Nhỏ).
 */

import { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, ShieldCheck, CheckCircle2, Sparkles, X, Cpu } from 'lucide-react';
import { ExecutiveKeyConfig } from '../types/executive';
import {
  loadApiKeys,
  saveApiKeys,
  DEFAULT_GEMINI_MODEL,
  GEMINI_MODEL_PRESETS
} from '../services/geminiExecutiveService';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ApiKeyModal({ isOpen, onClose }: ApiKeyModalProps) {
  const [keys, setKeys] = useState<ExecutiveKeyConfig>({
    cooKey: '',
    cfoKey: '',
    croKey: '',
    modelId: DEFAULT_GEMINI_MODEL
  });
  const [showKey, setShowKey] = useState<Record<string, boolean>>({
    coo: false,
    cfo: false,
    cro: false
  });
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const loaded = loadApiKeys();
      setKeys(loaded);
      setSavedSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    saveApiKeys({
      ...keys,
      modelId: (keys.modelId || DEFAULT_GEMINI_MODEL).trim()
    });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  const toggleShow = (role: 'coo' | 'cfo' | 'cro') => {
    setShowKey((prev) => ({ ...prev, [role]: !prev[role] }));
  };

  const currentModel = keys.modelId || DEFAULT_GEMINI_MODEL;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-container"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '660px' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="modal-icon-badge" style={{ background: '#e0f2fe', border: '1px solid #7dd3fc' }}>
              <Key size={18} color="#0284c7" />
            </div>
            <div>
              <h2 className="modal-title">Cấu Hình Model VIP &amp; 3 Gemini AI Keys</h2>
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
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="modal-info-box">
            <Sparkles size={16} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '13.5px', lineHeight: 1.55, color: '#334155' }}>
              <strong>Hỗ trợ Model Siêu Trí Tuệ &amp; Đính Kèm Ảnh/File:</strong> Hệ thống mặc định chạy{' '}
              <code>gemini-2.5-pro</code> (có chuỗi tự động dự phòng nếu key chưa mở model mới) và tích hợp{' '}
              <strong>Google Search Grounding</strong>. Bạn có thể chọn nhanh hoặc nhập bất kỳ tên model VIP nào bên dưới.
            </div>
          </div>

          {/* Chọn Model AI */}
          <div className="key-input-group" style={{ borderLeft: '4px solid #7c3aed' }}>
            <div className="key-header">
              <span className="key-role-title" style={{ color: '#6d28d9', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Cpu size={14} /> Chọn Model Gemini VIP
              </span>
              <span className="key-role-badge" style={{ background: '#ede9fe', color: '#6d28d9', borderColor: '#c4b5fd' }}>
                Suy luận sâu + Multimodal
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
              {GEMINI_MODEL_PRESETS.map((preset) => {
                const isSelected = currentModel === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setKeys({ ...keys, modelId: preset.id })}
                    style={{
                      padding: '6px 11px',
                      borderRadius: '8px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: isSelected ? '1.5px solid #6d28d9' : '1px solid #d5c7b4',
                      background: isSelected ? '#ede9fe' : '#f8f4ec',
                      color: isSelected ? '#5b21b6' : '#3d2c1e'
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <input
              type="text"
              placeholder="Hoặc nhập tên model VIP tùy chỉnh (vd: gemini-2.5-pro, gemini-3.8-flash...)"
              value={currentModel}
              onChange={(e) => setKeys({ ...keys, modelId: e.target.value })}
              className="key-input-field"
              style={{ width: '100%' }}
            />
          </div>

          {/* Key 1: Đại Lớn */}
          <div className="key-input-group" style={{ borderLeft: '4px solid #0284c7' }}>
            <div className="key-header">
              <span className="key-role-title" style={{ color: '#0369a1' }}>
                🧠 Đại Lớn — Chuyên gia Chiến lược &amp; Thực thi (40+ Năm)
              </span>
              <span className="key-role-badge">Đa ngành • Thực chiến</span>
            </div>
            <div className="input-with-toggle">
              <input
                type={showKey.coo ? 'text' : 'password'}
                placeholder="Nhập Gemini API Key cho Đại Lớn..."
                value={keys.cooKey}
                onChange={(e) => setKeys({ ...keys, cooKey: e.target.value })}
                className="key-input-field"
              />
              <button type="button" className="toggle-visibility-btn" onClick={() => toggleShow('coo')}>
                {showKey.coo ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Key 2: Đại Vừa */}
          <div className="key-input-group" style={{ borderLeft: '4px solid #10b981' }}>
            <div className="key-header">
              <span className="key-role-title" style={{ color: '#047857' }}>
                ⚖️ Đại Vừa — Chuyên gia Tài chính, Pháp lý &amp; Rủi ro (40+ Năm)
              </span>
              <span className="key-role-badge" style={{ background: '#d1fae5', color: '#065f46', borderColor: '#6ee7b7' }}>
                ROI • Pháp lý • Kiểm soát
              </span>
            </div>
            <div className="input-with-toggle">
              <input
                type={showKey.cfo ? 'text' : 'password'}
                placeholder="Nhập Gemini API Key cho Đại Vừa..."
                value={keys.cfoKey}
                onChange={(e) => setKeys({ ...keys, cfoKey: e.target.value })}
                className="key-input-field"
              />
              <button type="button" className="toggle-visibility-btn" onClick={() => toggleShow('cfo')}>
                {showKey.cfo ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Key 3: Đại Nhỏ */}
          <div className="key-input-group" style={{ borderLeft: '4px solid #f59e0b' }}>
            <div className="key-header">
              <span className="key-role-title" style={{ color: '#b45309' }}>
                🕵️ Đại Nhỏ — Chuyên gia Search Internet &amp; Nguồn Ẩn (OSINT / Dark Web)
              </span>
              <span className="key-role-badge" style={{ background: '#fef3c7', color: '#92400e', borderColor: '#fcd34d' }}>
                Google Search • OSINT • Intel
              </span>
            </div>
            <div className="input-with-toggle">
              <input
                type={showKey.cro ? 'text' : 'password'}
                placeholder="Nhập Gemini API Key cho Đại Nhỏ..."
                value={keys.croKey}
                onChange={(e) => setKeys({ ...keys, croKey: e.target.value })}
                className="key-input-field"
              />
              <button type="button" className="toggle-visibility-btn" onClick={() => toggleShow('cro')}>
                {showKey.cro ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#5c4a38' }}>
            <ShieldCheck size={14} color="#059669" />
            <span>Lưu cục bộ tại LocalStorage trên máy của bạn</span>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-secondary" onClick={onClose}>
              Đóng
            </button>
            <button className="btn-primary" onClick={handleSave} style={{ minWidth: '130px' }}>
              {savedSuccess ? (
                <>
                  <CheckCircle2 size={15} color="#ffffff" />
                  <span>Đã Lưu!</span>
                </>
              ) : (
                <>
                  <Key size={15} />
                  <span>Lưu Cấu Hình</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
