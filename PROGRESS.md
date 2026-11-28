# Project Progress

> **Rotation Rule:** Prepend new entries to the top of **Recent Milestones**. Keep at most **10 entries** here; move older entries (#11+) to `ARCHIVE.md`.

## Recent Milestones

- **[2026-11-28] Tích hợp Skill_Workflow_A.I & Chuẩn hóa Memory Quy Trình**
  - **Done:**
    - Tích hợp toàn bộ bộ skill (`obra/superpowers` tự động + `mattpocock/skills` gọi tay qua chat: `"quy trinh moi"`, `"nghi ngoi"`, `"cau hinh"`).
    - Cấu hình không ghi đè 3 MCP servers toàn cục (`playwright`, `private-journal`, `context7`) trong `~/.gemini/config/mcp_config.json`.
    - Thiết lập & cập nhật không ghi đè 4 file chuẩn: `.gitignore` (chặn `.env` và `.private-journal/`), `README.md`, `GEMINI.md` (< 300 dòng), `PROGRESS.md` (tối đa 10 mốc xoay vòng sang `ARCHIVE.md`).
    - Quét nhanh cấu trúc code và manifest để điền thông tin thực tế vào `GEMINI.md`.
  - **Issues Fixed:** Thống nhất quy trình đọc phân tầng (chỉ đọc `GEMINI.md` + `PROGRESS.md` khi mở phiên), chặn rò rỉ `.private-journal/`.
  - **Next:** Tuân thủ nghiêm ngặt quy trình: Context7 tra cứu API trước khi tích hợp thư viện ngoài, TDD, subagent độc lập, verification (bao gồm Playwright MCP cho giao diện web) trước khi commit và tiêu chuẩn Git trong `GEMINI.md`.
