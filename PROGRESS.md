# Project Progress

> **Rotation Rule:** Prepend new entries to the top of **Recent Milestones**. Keep at most **10 entries** here; move older entries (#11+) to `ARCHIVE.md`.

## Recent Milestones

- **[2026-11-28] Ẩn hoàn toàn chữ "Đang di chuyển trên sàn..." khi điều khiển nhân vật**
  - **Done:**
    - Xóa `thoughtText: 'Đang di chuyển trên sàn...'` trong `useAgentStore.ts` và ẩn bong bóng suy nghĩ khi `status === 'moving'` trong `Agent.tsx`.
    - Kiểm tra `npm.cmd run build` thành công.
  - **Issues Fixed:** Loại bỏ bong bóng chữ che tầm nhìn khi nhân vật di chuyển trên sàn.
  - **Next:** Tiếp tục vận hành ổn định.

- **[2026-11-28] Tăng kích thước chữ toàn bộ HUD & Bảng Phân Tích cho dễ đọc**
  - **Done:**
    - Nâng kích thước chữ toàn bộ hệ thống (`index.css`, `ExecutiveDebateModal.tsx`, `ApiKeyModal.tsx`): tiêu đề HUD 16px, nội dung chat/báo cáo 13.5px–16.5px, nút & input 14px–14.5px, mở rộng chiều ngang thẻ trái (`365px`) và phải (`345px`).
    - Xác minh build (`npm.cmd run build` thành công) và kiểm tra trực quan qua Playwright MCP (`0` lỗi console).
  - **Issues Fixed:** Khắc phục chữ nhỏ khó đọc trên màn hình lớn.
  - **Next:** Tiếp tục vận hành ổn định.

- **[2026-11-28] Nâng cấp Model Gemini VIP, Đính kèm Ảnh/File, Bảng Phân Tích Nền Sáng & Tắt Thoại Di Chuyển**
  - **Done:**
    - Nâng cấp Gemini model mặc định lên `gemini-2.5-pro` kèm bộ chọn model VIP (`gemini-2.5-pro`, `gemini-2.5-flash`, `gemini-3.8-flash`, `gemini-2.0-flash` hoặc tên model tùy chỉnh) và chuỗi tự động dự phòng trong `ApiKeyModal.tsx` & `geminiExecutiveService.ts`.
    - Hỗ trợ đính kèm hình ảnh (`png/jpg/webp`), PDF (`inlineData` Base64 theo chuẩn Gemini REST API) và file text/code/csv/json/md để 3 Agent đọc phân tích trực tiếp.
    - Chuyển toàn bộ bảng phân tích `ExecutiveDebateModal.tsx` và `ApiKeyModal.tsx` sang giao diện nền sáng chữ đậm dễ đọc.
    - Xóa câu thoại `"Đang bước tới sàn ..."` khi click di chuyển nhân vật trên sàn trong `useAgentStore.ts`.
    - Xác minh build (`npm.cmd run build` thành công) và kiểm tra qua Playwright MCP (`0` lỗi console).
  - **Issues Fixed:** Loại bỏ giới hạn model 2.0, tối ưu độ tương phản đọc báo cáo, bỏ spam chat khi di chuyển.
  - **Next:** Sẵn sàng xử lý tác vụ phân tích ảnh/tệp/code đa ngành.

- **[2026-11-28] Hội Đồng 3 Agent Đa Ngành (Đại Lớn, Đại Vừa, Đại Nhỏ) & Bảng Phân Tích 4 Phần**
  - **Done:**
    - Chuyển đổi sang phân tích **mọi ngành nghề & mọi yêu cầu** (bỏ giới hạn chỉ F&B/XNK).
    - Đổi tên & định hình vai trò 3 Agent: **Đại Lớn** (Chuyên gia Chiến lược & Thực thi 40+ năm), **Đại Vừa** (Chuyên gia Tài chính, Pháp lý & Rủi ro 40+ năm), và **Đại Nhỏ** (Chuyên gia Search Internet, OSINT & Nguồn ẩn Deep/Dark Web).
    - Tái thiết kế `ExecutiveDebateModal` đúng 4 phần: (1) Đề bài là gì, (2) Nội dung phân tích giữa 3 người, (3) Ý kiến Phản biện / Đồng ý thuộc về Agent nào & Hướng bổ sung cho Agent đó, (4) Kết luận cuối cùng (Mặt tích cực, Mặt tiêu cực, Ý chưa chốt được giữa 3 Agent).
    - Xác minh build (`npm.cmd run build` thành công) và test thực tế trên Playwright MCP với đề bài Fintech (0 lỗi console, modal hiển thị đầy đủ).
  - **Issues Fixed:** Xóa triệt để giới hạn ngành F&B cũ, đồng bộ tên gọi 3 Agent trên toàn hệ thống (`useAgentStore`, `dialogueBank`, `ApiKeyModal`, `DashboardHUD`).
  - **Next:** Sẵn sàng tiếp nhận bất kỳ đề bài đa ngành nào từ người dùng.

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
