# Kiến trúc Render, Tách cảnh (Code-Splitting) & Chuẩn bị Cảnh 3D

> **Mục đích:** Quy chuẩn cách tách chunk theo route/phase, preload thông minh, Skeleton Page, chuyển cảnh và tích hợp cảnh 3D (bục nhận giải, nhân vật hoạt họa) mà không làm nặng tải trang ban đầu.
> **Đối tượng:** Chủ dự án, lập trình viên frontend và AI coding agent.
> **Trạng thái:** `current`.
> **Cập nhật:** 2026-11-26.
> **Liên quan:** [Mục lục](../README.md), [Quyết định kiến trúc](decisions.md#ui-lab), [Giao diện Sảnh chờ Quiz](../features/quiz-lobby-ui.md).

## Phạm vi và ngữ cảnh

- **Phạm vi hiện thực:** Đã triển khai nền tảng trên **`apps/ui-lab`** để kiểm chứng trực tiếp trước khi chuyển sang `apps/web`.
- **Mục tiêu:** Đảm bảo người dùng mở trang nào chỉ tải JavaScript và tài nguyên của đúng trang/cảnh đó; sẵn sàng gắn các cảnh nặng như **3D Podium nhận giải**, **nhân vật nhảy nhót 3D**, hoặc **chuyển cảnh game** mà không làm chậm sảnh chờ hay trận đấu.

## 3 tầng tách tải (Splitting) chuẩn của DuoQuest

1. **Tầng 1 — Route-level splitting (App Router):**
   - Mỗi trang (`/`, `/play`, `/play/[code]`, `/shop`, `/packs`, `/profile`) là một route độc lập kèm file `loading.tsx` tương ứng hiển thị Skeleton khớp đúng bố cục trang.
2. **Tầng 2 — Phase-level dynamic splitting (`next/dynamic`):**
   - `QuizClient` tách riêng `QuizSetup` (chỉ tải ở `/play`) và `QuizStage` (chỉ tải ở `/play/[code]`).
   - `QuizStage` tách riêng `QuizArena` và `QuizResult` bằng `next/dynamic` để cảnh kết quả (nơi đặt **3D Podium** sau này) hoàn toàn không nằm trong bundle của Sảnh chờ hay Phòng chờ.
   - Các nền Canvas/WebGL như `ShopSkyCanvas` dùng `next/dynamic(..., { ssr: false })` để nền CSS pastel hiển thị tức thì ở frame đầu tiên.
3. **Tầng 3 — Smart Intent Preloading:**
   - Khi phòng ở trạng thái `READY` trong `QuizLobby`, âm thầm gọi `void import('./quiz-arena')` để tải sẵn chunk đấu trường trước khi host nhấn Bắt đầu.
   - Khi trận đấu tới câu hỏi cuối (`questionNumber >= questionCount`), âm thầm gọi `void import('./quiz-result')` để tải sẵn cảnh kết quả / 3D Podium trước khi hết giờ.

## Khuôn mẫu tích hợp Cảnh 3D (`Scene3DHost`)

Mọi cảnh 3D tương lai (Three.js / React Three Fiber / WebGL) **bắt buộc** đi qua:

1. **Dynamic import `ssr: false`:** Không bao giờ static-import thư viện 3D vào file page hoặc `QuizStage`.
2. **Bọc bằng `Scene3DHost`** (`apps/ui-lab/src/components/loading/scene-3d-host.tsx`):
   - Tự động kiểm tra `prefers-reduced-motion` và khả năng hỗ trợ WebGL của trình duyệt.
   - Luôn có prop `fallback2D` để rơi về giao diện 2D an toàn khi thiết bị không hỗ trợ WebGL, người dùng bật giảm chuyển động, hoặc cảnh 3D gặp lỗi runtime (`ErrorBoundary`).
3. **Quản lý vòng đời tài nguyên:**
   - Pause vòng lặp render khi `document.hidden === true` (`visibilitychange`).
   - `dispose()` toàn bộ geometry, material, texture và hủy `requestAnimationFrame` trong cleanup của `useEffect`.

## Skeleton Page & Chuyển cảnh cơ bản (UI Lab)

- **Module tập trung:** `apps/ui-lab/src/components/loading/`:
  - `page-skeletons.tsx` & `skeleton.module.css`: `GameHubSkeleton`, `QuizLobbySkeleton`, `QuizArenaSkeleton`, `ShopSkeleton`, `ProfileSkeleton`.
  - `scene-transition.tsx`: `SceneTransitionOverlay` (màn chuyển cảnh cơ bản ~520ms, dễ thay bằng hiệu ứng nghệ thuật chi tiết sau khi chốt thiết kế).
  - `loading-preview.store.ts`: store in-memory phục vụ 2 nút xem thử ngay trong bảng **UI Lab (`Shift+F2`)**: **Xem Skeleton** và **Thử chuyển cảnh**.

## Kiểm chứng và giới hạn

- **Ngày cập nhật:** 2026-11-26.
- **Trạng thái:** Đã kiểm chứng `typecheck`, `eslint`, unit test i18n và `pnpm build:ui-lab`. Phần hiệu ứng loading & chuyển cảnh đang ở mức cơ bản để duyệt trước; chưa chuyển sang `apps/web`.
