# Project Progress

> **Rotation Rule:** Prepend new entries to the top of **Recent Milestones**. Keep at most **10 entries** here; move older entries (#11+) to `ARCHIVE.md`.

## Recent Milestones

- **[2026-11-28] Giao diện Cozy Isometric Diorama (Happy Restaurant Style)**
  - **Done:**
    - Thiết kế lại toàn bộ 3D Scene (`OfficeEnvironment.tsx`, `OfficeScene.tsx`): Bệ nổi Diorama màu gỗ ấm, sàn gạch caro kem & xanh sage pastel, tường 2 màu kem ấm & xanh sage kèm mái hiên sọc xanh trắng, và khu phố hàng xóm thu nhỏ (vỉa hè, cây tròn, ghế gỗ, cửa hàng lân cận), góc nhìn Isometric 3/4 bao quát.
    - Tái thiết kế toàn bộ HUD (`DashboardHUD.tsx`, `index.css`) theo phong cách Cozy Cream & Terracotta: Thẻ Command Center & Khung Chat Tranh luận trên trái, Pills tài nguyên & cụm Zoom `+`/`-`/`Reset` trên phải, Thanh Dock 5 nút giữa đáy, và Thẻ nhập Đề bài Chiến lược CTA Terracotta góc dưới phải.
    - Kiểm thử `npm.cmd run build` thành công và xác minh trực quan qua Playwright MCP (0 lỗi console, snapshot & screenshot chuẩn).
  - **Issues Fixed:** Loại bỏ giao diện dark-mode nặng nề cũ; đồng bộ camera zoom/reset với OrbitControls.
  - **Next:** Tiếp tục vận hành Hội đồng F&B theo quy trình Superpowers & MCP.

- **[2026-11-28] Tích hợp Skill_Workflow_A.I & Chuẩn hóa Memory Quy Trình**
  - **Done:**
    - Tích hợp toàn bộ bộ skill (`obra/superpowers` tự động + `mattpocock/skills` gọi tay qua chat: `"quy trinh moi"`, `"nghi ngoi"`, `"cau hinh"`).
    - Cấu hình không ghi đè 3 MCP servers toàn cục (`playwright`, `private-journal`, `context7`) trong `~/.gemini/config/mcp_config.json`.
    - Thiết lập & cập nhật không ghi đè 4 file chuẩn: `.gitignore` (chặn `.env` và `.private-journal/`), `README.md`, `GEMINI.md` (< 300 dòng), `PROGRESS.md` (tối đa 10 mốc xoay vòng sang `ARCHIVE.md`).
    - Quét nhanh cấu trúc code và manifest để điền thông tin thực tế vào `GEMINI.md`.
  - **Issues Fixed:** Thống nhất quy trình đọc phân tầng (chỉ đọc `GEMINI.md` + `PROGRESS.md` khi mở phiên), chặn rò rỉ `.private-journal/`.
  - **Next:** Tuân thủ nghiêm ngặt quy trình: Context7 tra cứu API trước khi tích hợp thư viện ngoài, TDD, subagent độc lập, verification (bao gồm Playwright MCP cho giao diện web) trước khi commit và tiêu chuẩn Git trong `GEMINI.md`.
