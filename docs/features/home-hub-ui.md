# Giao diện Trang chủ Game Hub & Cảnh nền Nông trại Đồng cỏ

> **Mục đích:** Mô tả kiến trúc phân tầng module, hợp đồng giao diện và hướng dẫn bảo trì/mở rộng cho màn hình Trang chủ Game Hub (`/`) cùng cảnh nền hoạt hình `MeadowFarmScene` trong UI Lab.
> **Đối tượng:** Chủ dự án, lập trình viên frontend và AI coding agent.
> **Trạng thái:** `current`.
> **Cập nhật:** 2026-11-29.
> **Liên quan:** [Mục lục](../README.md), [Phạm vi sản phẩm](../product/scope.md), [Quyết định kiến trúc](../architecture/decisions.md#ui-lab), [Render & Cảnh 3D](../architecture/rendering-and-3d-scenes.md), [Brief Stitch Game Hub](../stitch/game-hub/design-brief.md), [Quy định tài liệu](../documentation-guide.md).

## Phạm vi và ngữ cảnh

- **Phạm vi hiện thực:** Đã triển khai trong **`apps/ui-lab`** (cổng `3100`) và **đã tích hợp hoàn chỉnh sang `apps/web`** (cổng `3000`) tại route `/` (`apps/web/src/app/(main)/page.tsx`), giữ nguyên route xem cảnh độc lập `/scenes/meadow-farm` chỉ trong UI Lab.
- **Hướng thiết kế:** Lớp thẻ kính mờ ấm áp (_Sunlit Meadow Frosted Cards_) đặt trên cảnh nền hoạt hình nông trại đồng cỏ nhiều lớp (`MeadowFarmScene`), kèm nút bật/tắt chuyển động cảnh nền và chế độ **Ngắm toàn cảnh** ngay trên trang chủ.

## Kiến trúc module

### 1. Module Game Hub (`apps/ui-lab/src/features/hub/`)

| File                              | Vai trò                                                                                                                                               | Khi nào cần sửa                                                                   |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `index.ts`                        | Barrel export công khai của domain `hub` (`GameHub`, config thẻ game, tiện ích `room-banner.utils`).                                                  | Khi bổ sung export công khai mới cho route hoặc provider.                         |
| `game-hub.tsx`                    | **Thin Orchestrator** — quản lý state `motionEnabled`, `scenicPeek`, `previewSkeleton`, lắp ghép `MeadowFarmScene` (`variant="backdrop"`) với UI Hub. | Khi thay đổi luồng hiển thị tổng thể của `/` hoặc đổi sang cảnh nền khác.         |
| `hub-games.config.ts`             | **Danh mục khai báo (Declarative Catalog)** cho thẻ chơi được (`PLAYABLE_HUB_GAME`) và các ô ý tưởng tương lai (`UPCOMING_HUB_GAMES`).                | Khi mở khóa game thứ 2/thứ 3 hoặc cập nhật đường dẫn ảnh/key i18n của thẻ game.   |
| `components/hub-welcome-hero.tsx` | **Banner chào mừng** — eyebrow, tiêu đề `h1`, mô tả ngắn, nút bật/tắt chuyển động cảnh, nút _Ngắm toàn cảnh_ và khung mascot 3D kèm nhãn người chơi.  | Khi chỉnh nội dung khu vực chào mừng hoặc thêm nút điều khiển cảnh nền.           |
| `components/hub-game-card.tsx`    | **Component thẻ game tái sử dụng** (`HubPlayableGameCard`, `HubUpcomingGameCard`) render từ cấu hình.                                                 | Khi thay đổi bố cục thẻ game, badge trạng thái hoặc hiệu ứng hover/CTA.           |
| `game-hub.module.css`             | **Stylesheet cục bộ** cho mặt kính mờ, lưới 3 cột, thanh tiêu đề, chế độ ngắm cảnh và responsive (`1024px`, `640px`).                                 | Khi tinh chỉnh độ trong suốt kính mờ, đổ bóng, khoảng cách hoặc giao diện mobile. |
| `room-banner.utils.ts`            | Logic thuần xác định `ActiveRoomBanner` và cảnh báo rời trận `IN_PROGRESS`.                                                                           | Khi thay đổi quy tắc hiển thị banner phòng đang mở trên `MainShell`.              |

### 2. Module Cảnh nền Nông trại (`apps/ui-lab/src/features/scenes/meadow-farm/`)

| File                           | Vai trò                                                                                                                                                   | Khi nào cần sửa                                                                    |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `index.ts`                     | Barrel export `MeadowFarmScene` và `MeadowFarmSceneProps`.                                                                                                | Khi mở rộng API props của cảnh nền.                                                |
| `meadow-farm-scene.tsx`        | **Scene Composer** — ghép các lớp theo thứ tự chiều sâu, hỗ trợ `variant="backdrop"` (nền cố định `aria-hidden`) và `variant="standalone"` (xem độc lập). | Khi thay đổi bố cục tổng thể, vị trí đặt cây/vật nuôi hoặc chế độ hiển thị.        |
| `meadow-farm-defs.tsx`         | Tập trung toàn bộ SVG `<linearGradient>`, `<radialGradient>` và `<filter>` khí quyển.                                                                     | Khi điều chỉnh bảng màu nắng, bầu trời, thảm cỏ hoặc màu lông/tán lá.              |
| `meadow-farm-sky.tsx`          | Bầu trời chuyển sắc, mặt trời tán xạ khí quyển + tia nắng god-rays + lens flare, 3 tầng mây trôi cùng chiều và đàn chim vỗ cánh.                          | Khi tinh chỉnh hiệu ứng thời tiết, mây, mặt trời hoặc chim bay.                    |
| `meadow-farm-landmarks.tsx`    | Các công trình điểm nhấn: máy kéo xanh phía xa, cối xay gió xoay cánh, nhà kho rơm đỏ + silo + xe rơm + bác nông dân, hàng rào dây leo và dòng suối đá.   | Khi thêm/sửa kiến trúc nông trại, hàng rào hoặc bờ suối.                           |
| `meadow-farm-flora.tsx`        | Cây sồi cổ thụ lá rụng, cây táo quả bóng 3D, cây thông phân tầng, bụi cây hedgerow, khóm cỏ và các loài hoa tiền cảnh.                                    | Khi nâng cấp chi tiết cây cối, mật độ bụi cỏ hoặc loài hoa.                        |
| `meadow-farm-animals.tsx`      | Đàn bò sữa gặm cỏ đa khớp, chó chăn cừu phi nước đại, đàn gà mổ thóc + gà ấp ổ rơm, đôi vịt bơi tạo sóng nước và bướm đập cánh.                           | Khi chỉnh giải phẫu nhân vật động vật hoặc thêm loài vật mới.                      |
| `meadow-farm-scene.module.css` | Toàn bộ `@keyframes` GPU-friendly (`transform`, `opacity`) và quy tắc tạm dừng chuyển động (`.motionPaused`, `prefers-reduced-motion`).                   | Khi tinh chỉnh nhịp độ gió, chu kỳ cúi ăn cỏ của bò hoặc tốc độ chạy của vật nuôi. |

## Hợp đồng bất biến (Không được phá khi chỉnh sửa)

1. **Tương thích E2E & Accessibility trên `/` (`apps/ui-lab/e2e/ui-lab.spec.ts`):**
   - Trạng thái mặc định khi mở `/` phải hiển thị tiêu đề `h1` (`Hôm nay, bạn muốn chơi gì?` ở locale mặc định `vi`), ảnh mascot có `alt` khớp `/Thỏ Lavender và Chim Xanh/` và liên kết `/play` của thẻ **Quiz Battle**.
   - Khi nhúng bằng `variant="backdrop"`, `MeadowFarmScene` phải giữ `aria-hidden="true"`, `pointer-events: none` và `width: 100%` (không dùng `100vw`) để `document.documentElement.scrollWidth === viewport.width` ở cả `1440x900` và `390x844`.
   - Hai thẻ tương lai giữ trạng thái không tương tác (`aria-disabled="true"`, không có nút chơi hay giá mở khóa bằng Coins).
2. **Phân lớp với `MainShell` (`apps/ui-lab/src/components/main-shell.tsx`):**
   - `MeadowFarmScene` (`variant="backdrop"`) nằm ở `position: absolute; inset: 0; z-index: 0` bên trong `.scenicHomeShell` (`position: relative; min-height: max(100vh, 56.25vw)`), dùng khung sticky cao `max(100vh, 56.25cqw)` với `top: min(0px, calc(100vh - 56.25cqw))` để trên màn hình rộng hơn 16:9 người dùng cuộn xuống sẽ thấy trọn vẹn phần dưới của cảnh (đàn bò, đôi vịt, bờ hoa) mà không tạo khoảng trống khi cuộn sâu hơn.
   - `SiteHeader` (`z-index: 50`), `ActiveRoomBanner` (`z-index: 2`), `GameHub` (`z-index: 2`) và `footer` kính mờ (`styles.scenicFooter`, `z-index: 2`) luôn nổi phía trên cảnh nền; khi bật chế độ **Ngắm toàn cảnh** (`data-scenic-peek="true"`), `footer` tạm ẩn để không che khuất phần chân cảnh nông trại và thanh điều khiển `.scenicDock` trượt dính (`position: sticky`).
   - Route xem cảnh độc lập `/scenes/meadow-farm` (`variant="standalone"`) cũng dùng chiều cao `max(100vh, 56.25cqw)` để có thể cuộn dọc xem trọn toàn cảnh 16:9 trên màn hình rộng.
3. ** Sandbox UI Lab & Đa ngôn ngữ (`i18n`):**
   - Không lưu `motionEnabled` hay `scenicPeek` vào `localStorage` / `sessionStorage` trong `apps/ui-lab`.
   - Mọi chuỗi giao diện mới của Hub phải khai báo đồng thời tại `apps/ui-lab/src/i18n/locales/vi/hub.ts` và `apps/ui-lab/src/i18n/locales/en/hub.ts`.

## Kiểm chứng và giới hạn

- **Ngày cập nhật:** 2026-11-29.
- **Trạng thái kiểm chứng:** Đã chuyển giao sang `apps/web`, kiểm chứng `pnpm typecheck`, `pnpm lint`, `pnpm test` (`vitest`), `prettier` và kiểm tra trực quan trên trình duyệt. Nghiệm thu 2 thiết bị LAN thật tiếp tục kiểm tra thủ công theo `README.md`.
