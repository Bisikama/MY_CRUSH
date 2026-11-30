# Kho Nhân vật & Hoạt cảnh 2.5D Dùng chung và Xưởng Quản trị (`/admin/studio`)

> **Mục đích:** Quy chuẩn cấu trúc mã nguồn, hợp đồng TypeScript, cơ chế phân quyền `ADMIN` và quy trình mở rộng/bảo trì cho kho Nhân vật & Hoạt cảnh 2.5D (`@duoquest/ui-characters`) cùng trang Quản trị (`/admin`, `/admin/studio`).
> **Đối tượng:** Chủ dự án, lập trình viên frontend/backend và AI coding agent.
> **Trạng thái:** `current`.
> **Cập nhật:** 2026-11-30.
> **Liên quan:** [Mục lục](../README.md), [Quyết định kiến trúc](decisions.md), [Render & Cảnh 3D](rendering-and-3d-scenes.md), [Hợp đồng giao tiếp](contracts.md), [Auth và phân quyền](../features/auth.md), [Quy định tài liệu](../documentation-guide.md).

## Phạm vi và ngữ cảnh

- **Vấn đề giải quyết:** Tách toàn bộ phần thiết kế hình ảnh, biểu cảm nhân vật 2.5D (vui cười, khóc rớt nước mắt, nhảy ăn mừng, vẫy tay...) và các hoạt cảnh đa phong cách (như Bục nhận giải cuối trận) thành một kho dùng chung độc lập với logic trận đấu, có không gian xem trước/tinh chỉnh riêng chỉ dành cho `ADMIN`.
- **Phạm vi hiện thực:**
  - Package nội bộ **`packages/ui-characters`** (`@duoquest/ui-characters`) với 2 subpath exports (`.` cho runtime game, `./studio` cho giao diện thiết kế 2 tab).
  - Endpoint xác thực quản trị **`GET /api/admin/access`** gắn `@Roles('ADMIN')` trong `apps/api`.
  - Trang Quản trị **`/admin`** và Xưởng thiết kế **`/admin/studio`** trên cả `apps/web` và `apps/ui-lab`.

## Kiến trúc cây thư mục & Vai trò từng file

### 1. Package `@duoquest/ui-characters` (`packages/ui-characters/`)

```text
packages/ui-characters/
├── package.json                                  # Khai báo exports "." và "./studio"
├── tsconfig.json                                 # Kế thừa tsconfig.base.json (Bundler, react-jsx)
└── src/
    ├── index.ts                                  # Điểm xuất runtime nhẹ cho màn hình game
    ├── core/
    │   ├── types.ts                              # Hợp đồng CharacterDefinition, SceneDefinition, labels vi/en
    │   ├── motion.module.css                     # Keyframes 2.5D (transform/opacity) + prefers-reduced-motion
    │   └── registry.test.ts                      # Unit test đảm bảo ID duy nhất và defaultStyleId hợp lệ
    ├── characters/
    │   ├── index.ts                              # Barrel export danh mục & <CharacterActor />
    │   ├── character-registry.ts                 # Nguồn sự thật duy nhất (CHARACTER_CATALOG)
    │   ├── character-actor.tsx                   # Bộ điều phối render nhân vật theo characterId/expression/action/styleId
    │   ├── lavender-bunny/                       # Thư mục riêng của nhân vật Thỏ Lavender
    │   │   ├── index.ts                          # Metadata + danh sách biểu cảm/hành động/style
    │   │   └── lavender-bunny-rig.tsx            # Vector SVG 2.5D phân lớp (tai, thân, khăn, mặt, nước mắt)
    │   └── sky-bird/                             # Thư mục riêng của nhân vật Chim Xanh
    │       ├── index.ts
    │       └── sky-bird-rig.tsx
    ├── scenes/
    │   ├── index.ts                              # Barrel export danh mục & <SceneStage />
    │   ├── scene-registry.ts                     # Nguồn sự thật duy nhất (SCENE_CATALOG)
    │   ├── scene-stage.tsx                       # Bộ điều phối render hoạt cảnh theo sceneId/styleId/outcome
    │   └── victory-podium/                       # Thư mục hoạt cảnh Bục nhận giải
    │       ├── index.ts                          # Metadata + danh sách biến thể phong cách
    │       ├── podium-pastel-style.tsx           # Phong cách 1 (Sân khấu Pastel)
    │       └── podium-stage-style.tsx            # Phong cách 2 (Cúp Vàng Đêm)
    └── studio/
        ├── index.ts                              # Subpath "@duoquest/ui-characters/studio"
        ├── character-scene-studio.tsx            # Khung Studio gồm đúng 2 Tab chính: "Nhân vật" | "Hoạt cảnh"
        ├── characters-tab.tsx                    # Lưới thu nhỏ <-> Phóng to chi tiết (chọn Biểu cảm, Hành động, Phong cách)
        ├── scenes-tab.tsx                        # Xem hoạt cảnh + nút "Đổi phong cách ↻" + Thắng/Thua/Hòa + Phát lại
        └── studio.module.css                     # Stylesheet cục bộ của Studio
```

### 2. Phân hệ Quản trị (`apps/api`, `apps/web`, `apps/ui-lab`)

| Vị trí                                            | Vai trò                                                                                                                      | Khi nào cần sửa                                                                           |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `apps/api/src/modules/admin/admin.controller.ts`  | Endpoint `GET /api/admin/access` gắn `@Roles('ADMIN')`, kiểm tra trực tiếp role từ PostgreSQL và trả `401`/`403`/`200`.      | Khi bổ sung API nghiệp vụ quản trị mới (luôn giữ `@Roles('ADMIN')`).                      |
| `apps/web/src/features/admin/admin-guard.tsx`     | Cổng bảo vệ 2 lớp trên client (`identity?.role === 'ADMIN'` + gọi xác nhận `/api/admin/access`), chặn `403` nếu thiếu quyền. | Khi thay đổi giao diện thông báo từ chối quyền hoặc bổ sung context cho khu vực Admin.    |
| `apps/web/src/features/admin/admin-dashboard.tsx` | Trang tổng quan `/admin` đơn giản, hiển thị thống kê kho nhân vật/hoạt cảnh và lối vào `/admin/studio`.                      | Khi thêm thẻ công cụ quản trị mới vào bảng điều khiển Admin.                              |
| `apps/web/src/app/(main)/admin/studio/page.tsx`   | Route `/admin/studio`, nạp `CharacterSceneStudio` bằng `next/dynamic(..., { ssr: false })`.                                  | Khi truyền thêm tham số khởi tạo cho Studio.                                              |
| `apps/ui-lab/src/components/lab-controls.tsx`     | Nút `Bật thử quyền Admin` trong bảng `Shift + F2` để chuyển nhanh role giả lập `PLAYER ↔ ADMIN` khi thiết kế ở cổng `3100`.  | Khi thêm tiện ích xem thử khác cho UI Lab (giữ mặc định `demoAccount.role === 'PLAYER'`). |

## Hướng dẫn cho AI Agent kế tiếp (Playbook mở rộng)

### A. Cách thêm một Nhân vật 2.5D mới

1. Tạo thư mục mới tại `packages/ui-characters/src/characters/<ten-nhan-vat>/`:
   - `<ten-nhan-vat>-rig.tsx`: Nhận `CharacterRenderProps`, vẽ SVG phân lớp (dùng `useId()` cho mọi `<linearGradient>` / `<clipPath>` để không đụng ID khi nhiều nhân vật đứng chung cảnh) và gắn class từ `../../core/motion.module.css`.
   - `index.ts`: Khai báo hằng số kiểu `CharacterDefinition` (khai báo rõ các `expressions`, `actions`, `styles` và `defaultStyleId`).
2. Mở `packages/ui-characters/src/characters/character-registry.ts` và thêm nhân vật mới vào mảng `CHARACTER_CATALOG` (cùng export ở `characters/index.ts` nếu cần gọi trực tiếp).
3. **Không cần sửa `studio/`**: Tab **Nhân vật** trong `/admin/studio` sẽ tự động hiển thị thẻ nhân vật mới ở dạng lưới và mở đầy đủ bảng chọn Biểu cảm / Hành động / Đổi phong cách khi nhấn vào.

### B. Cách thêm một Hoạt cảnh mới hoặc Phong cách mới

1. **Thêm phong cách cho hoạt cảnh đã có** (ví dụ thêm mẫu bục thứ 3 cho `victory-podium`):
   - Tạo file `packages/ui-characters/src/scenes/victory-podium/podium-<ten-style>-style.tsx` nhận `SceneRenderProps`.
   - Thêm một phần tử `{ id, labelVi, labelEn, Component }` vào mảng `styles` trong `victory-podium/index.ts`.
   - Nút **`Đổi phong cách ↻`** trong Tab **Hoạt cảnh** của Studio sẽ tự động xoay vòng qua mẫu mới.
2. **Thêm hẳn một hoạt cảnh mới** (ví dụ `door-opening`):
   - Tạo thư mục `packages/ui-characters/src/scenes/door-opening/` gồm các file style và `index.ts` (`SceneDefinition`).
   - Đăng ký vào `SCENE_CATALOG` trong `packages/ui-characters/src/scenes/scene-registry.ts`.

### C. Cách đưa Nhân vật / Hoạt cảnh đã duyệt vào Màn hình Game thật

- Khi chủ dự án đã chọn được 1 mẫu ưng ý trong `/admin/studio`:
  - Import từ **`@duoquest/ui-characters`** (ví dụ `CharacterActor`, `PodiumPastelStyle` hoặc `SceneStage`), bọc bằng `next/dynamic` nếu là cảnh kết quả cuối trận theo chuẩn [Render & Cảnh 3D](rendering-and-3d-scenes.md).
  - **Tuyệt đối không** import `@duoquest/ui-characters/studio` vào các màn hình người chơi (`/`, `/play`, `/shop`, `/profile`).

## Hợp đồng bất biến (Không được phá)

1. **Cô lập phụ thuộc (`eslint.config.mjs`):** `packages/ui-characters` chỉ phụ thuộc `react`; cấm import `@prisma/*`, `@nestjs/*`, `socket.io*`, `next/*` hoặc bất kỳ file nào từ `apps/*`.
2. **Bảo mật phân quyền Admin:**
   - Liên kết `Quản trị` (`/admin`) trên `SiteHeader` chỉ hiển thị khi `identity?.role === 'ADMIN'`.
   - Mọi route dưới `/admin` trên `apps/web` phải đi qua `AdminGuard` có xác thực server `GET /api/admin/access` (`@Roles('ADMIN')`). Cấp/thu hồi quyền Admin trên DB thật thực hiện qua CLI `pnpm auth:role <email> <ADMIN|PLAYER>`.
   - Trong `apps/ui-lab`, tài khoản mẫu mặc định giữ `role: 'PLAYER'` để không làm thay đổi hành vi của bộ test E2E hiện hữu.
3. **Hiệu năng & Accessibility 2.5D:**
   - Ưu tiên diễn hoạt bằng thuộc tính GPU-friendly (`transform`, `opacity`) và luôn tôn trọng `@media (prefers-reduced-motion: reduce)` cũng như prop `motionEnabled={false}`.
   - Mọi ID trong `<defs>` của SVG bắt buộc sinh động qua `useId()` để tránh xung đột DOM khi hiển thị nhiều nhân vật trên cùng một bục nhận giải.

## Kiểm chứng và giới hạn

- **Ngày cập nhật:** 2026-11-30.
- **Trạng thái hiện tại:** Đã triển khai khung kiến trúc đầy đủ, bảo vệ `@Roles('ADMIN')`, giao diện Studio 2 tab (`Nhân vật` | `Hoạt cảnh`) và 2 nhân vật mẫu (`Thỏ Lavender`, `Chim Xanh`) cùng 1 hoạt cảnh `Bục nhận giải` (2 phong cách) ở mức cơ bản để duyệt luồng thiết kế trước khi vẽ chi tiết sâu hơn.
