# Quyết định

> **Mục đích:** Nguồn chính cho các quyết định LOCKED, PROPOSAL và OPEN.
> **Đối tượng:** Chủ dự án, lập trình viên và agent.
> **Trạng thái:** `current`.
> **Cập nhật:** 2026-12-03.
> **Liên quan:** [Mục lục](../README.md), [Nguồn tham khảo](../../AGENTS.md).

## LOCKED theo Blueprint V1.0

- Monorepo, Next.js/React/TypeScript, Tailwind/shadcn idiom, Zustand, NestJS Modular Monolith, PostgreSQL/Prisma, Socket.IO.
- Chỉ Quiz trước; Solo/Duel/Co-op; SHARED_SCREEN/MULTI_DEVICE dùng chung engine.
- Một API instance/DB; server-authoritative; game package không I/O; shared shop; JSON QuestionPack v1.
- Chưa xác định game 2–3, rank hoặc Internet deployment; không thêm Redis/BullMQ/microservices.

## PROPOSAL được hiện thực để khung chạy được

- Guest và Account dùng opaque session cookie có thể thu hồi. Legacy guest token chỉ dùng tại endpoint chuyển đổi một lần. Account liên kết một Player để giữ tiến trình khi nâng cấp.
- Shared screen slot thứ hai là guest server tạo, thuộc controller host, chưa có cách đăng nhập riêng/claim tiến trình slot đó. Không hứa giữ tiến trình của người chơi 2 qua các room mới.
- Room trong RAM, 30s grace tiếp tục clock rồi cancel/no reward; Leave hủy cả room; idle TTL 15m; max128 rooms.
- Restart hủy session dang dở, không resume; kết quả đã commit giữ nguyên. DB lỗi lúc kết toán không công bố FINISHED, timer thử lại.
- Điểm/timer/lives/reward/prices là thông số playtest. Trusted pack reward cap 10 sessions/player/ngày UTC; imported pack không thưởng.
- Pack JSON trong một model có version/snapshot, chưa chuẩn hóa thành bảng QuizQuestion riêng. Không tạo abstract repository cho từng model khi chưa có nhu cầu.
- Internal packages được web transpile/API bundle từ source; không cần Turborepo.
- REST docs dùng Swagger ở /api/docs và /api/docs-json. Swagger dùng cookie và CSRF cùng luồng với browser.
- Auth xác minh email bằng mã sáu số trước khi tạo tài khoản. Role cố định PLAYER/ADMIN. Auth tài khoản dùng localhost, guest hỗ trợ LAN. Xem [đặc tả Auth và phân quyền](../features/auth.md).

- Yêu cầu mật khẩu mới (2026-11-07, theo yêu cầu chủ dự án): tối thiểu 9 ký tự và ít nhất 1 ký tự đặc biệt; giữ tối đa 128 ký tự Unicode. Xem [đặc tả Auth](../features/auth.md) để biết phạm vi áp dụng.
- Game Hub & quản lý phiên/phòng dùng chung (2026-11-08): `/` là Game Hub chọn trò chơi (Pastel Lavender, screen `7d9066eeafb84b979a3266c355b4f90e`), `/play` là sảnh Quiz Battle, `/play/[code]` là màn phòng/trận. `PlatformProvider` trong `(main)` giữ một kết nối Socket.IO cho mỗi tab có phiên, đọc `GET /api/rooms/current` theo controller membership từ cookie phiên mà không thay đổi presence hoặc idle TTL. Guest tiếp tục chơi đầy đủ 3 mode và 2 layout; điều hướng nội bộ rời màn trận đang `IN_PROGRESS` phải qua hộp thoại xác nhận hủy trận không thưởng.

- Quiz lọc theo lĩnh vực, đề tài và độ khó trước khi tạo phòng. Bonus độ khó thuộc Game Score. Skill có lượt miễn phí theo trận hoặc lượt mua trong kho. Co-op chỉ dùng kho. Các mức điểm, giá, giới hạn và thời gian hiệu ứng là thông số playtest. Xem [luật Quiz](../features/quiz.md) và [kinh tế](../features/economy-items.md).
- Che câu hỏi lấy thời điểm hiệu lực từ snapshot của mục tiêu. Web và UI Lab phục vụ MP4 cùng ảnh dự phòng theo phiên bản từ thư mục `public/videos/quiz`. Khi đổi clip, cập nhật đường dẫn trong component và chỉnh cấu hình thời lượng chung nếu độ dài hiệu ứng thay đổi. Xem [luật Skill](../features/quiz.md#skill).

- Bộ đề JSON v1 hỗ trợ `knowledgeType` tùy chọn với ba nhóm học chuyên đề, đời sống hữu ích và khám phá thú vị. Sảnh lọc thư viện theo nhóm, còn các bộ thiếu nhóm hiển thị là Chưa phân loại. [Hướng dẫn bộ đề](../features/question-packs.md)

- Seed thư viện nạp các QuestionPack JSON đã duyệt từ `prisma/question-packs/` thành bộ trusted và bỏ qua `packId` đã tồn tại. [Hướng dẫn seed](../features/question-packs.md#nạp-vào-thư-viện-chung-bằng-seed)

- Hai trải nghiệm Quiz (2026-11-11, theo yêu cầu chủ dự án). Đố vui lấy tối đa 20 câu ở cả ba mode từ các pack trusted discovery/practical, hỗ trợ Ngẫu nhiên hoặc Tự chọn nhiều lĩnh vực/chủ đề và độ khó. Học luyện giữ chọn một pack, lấy ngẫu nhiên tối đa 10 câu Solo/Duel hoặc 20 câu Co-op, cho phép lặp qua các ván.
- Lịch sử đố vui theo Player ID của host, dùng chung giữa các bộ lọc. Hết câu mới trong tập phù hợp mới mở lại tập đó, ván cuối vòng có thể dưới 20 câu. Định danh bằng hash prompt chuẩn hóa. Ghi batch các câu đã tới lượt khi hoàn thành hoặc hủy, cùng transaction trạng thái session. Crash trước batch có thể hỏi lại câu đã thấy. [Chi tiết](../features/question-packs.md).
- Chốt đề trong backend trước khi công bố phòng. Room giữ đề, Sessions lưu questionSnapshot và selectionSnapshot khi Start, engine nhận danh sách câu. Pack JSON tiếp tục là nguồn, metadata nguồn nhiều pack nằm trong selectionSnapshot. [Dữ liệu](data-model.md).

- Ảnh câu hỏi (2026-11-11). QuestionPack v1 nhận tối đa bốn tham chiếu ảnh mỗi câu, dùng file local hoặc CDN HTTPS theo allowlist khi nhập. Pack và snapshot giữ `src` và `alt` trong JSON hiện có. Khóa lịch sử của câu có ảnh kết hợp đề bài và tập đường dẫn. Kế hoạch mở rộng dùng object storage, nén trước khi phát hành và cache URL theo nội dung. [Nguồn ảnh và lưu trữ](../features/question-packs.md#câu-hỏi-có-ảnh)

- Gia cố bảo mật cho triển khai Cloudflare Tunnel (2026-11-25). Bổ sung cấu hình `TRUST_PROXY_MODE=cloudflare` (chỉ đọc `CF-Connecting-IP` khi peer TCP là loopback), tự tắt Swagger khi `NODE_ENV=production` (`ENABLE_SWAGGER`), HTTP Security Headers cho cả API và Next.js, cờ `ALLOW_PUBLIC_ACCOUNT_AUTH` + `NEXT_PUBLIC_ALLOW_PUBLIC_ACCOUNT_AUTH` cho phép đăng ký/đăng nhập tài khoản qua đúng `AUTH_WEB_ORIGIN` HTTPS để nâng cấp Guest giữ nguyên tiến trình DB, cùng bộ rate limit/quota chống DoS cho Guest, QuestionPack, Socket.IO, Room theo IP và cache 3 giây cho `/api/health/ready`. Chi tiết tại [hướng dẫn Cloudflare Tunnel](../operations/cloudflare-tunnel-security.md).

- Kho Nhân vật & Hoạt cảnh 2.5D dùng chung và trang Quản trị Studio (2026-11-30, theo yêu cầu chủ dự án). Tách package nội bộ `@duoquest/ui-characters` (`packages/ui-characters`) với hai điểm xuất `.` (runtime nhẹ cho game) và `./studio` (giao diện thiết kế 2 tab `Nhân vật` và `Hoạt cảnh`, nạp động qua `next/dynamic`). Dựng trang `/admin` và `/admin/studio` bảo vệ bằng `@Roles('ADMIN')` (`GET /api/admin/access` trên `apps/api`) và đồng bộ chế độ bật thử Admin trong bảng `Shift + F2` của `apps/ui-lab`. Chi tiết tại [tài liệu Kho Nhân vật & Studio 2.5D](character-and-scene-studio.md).

## OPEN cần quyết định trước module liên quan

- Khôi phục guest đã mất cookie, gộp hai Player hiện có và quyền sở hữu tiến trình người chơi 2 chung màn hình.
- Mục tiêu riêng và tiến trình qua nhiều ải Co-op.
- Guest nickname moderation/anti-abuse khi mở Internet.
- Game 2–3, rank, deployment Internet, durable room recovery.

Các lựa chọn PROPOSAL được ghi nhận để tránh agent tự xem là quyết định sản phẩm bất biến. Nếu đổi, cập nhật file này, contracts, tests và domain docs cùng task.

## UI Lab

- UI Lab là workspace phát triển độc lập trên loopback cổng 3100. Mốc sao chép giao diện là web tại commit `b1cf1dd`. Workspace sở hữu bản sao màn hình, CSS và tài nguyên để chỉnh giao diện độc lập. Build và dev mặc định của web chính dùng các entry point hiện có.
- UI Lab dùng các public view types hiện có. Lớp mô phỏng chạy QuizEngine với câu hỏi mẫu trong tab rồi cấp snapshot theo góc nhìn đang chọn. Các màn shop, nhập đề, profile và tài khoản dùng dữ liệu giả trong bộ nhớ. Reload đặt lại dữ liệu. LAN trong UI Lab mô phỏng hai góc nhìn của cùng một trận trong một tab.
- Thử animation và 3D qua props, snapshot hoặc sự kiện UI; tải riêng cảnh 3D và giữ phương án 2D, hỗ trợ giảm chuyển động khi triển khai. Sau khi chủ dự án duyệt, chuyển phần hiển thị, CSS và tài nguyên đã chọn sang web chính trong thay đổi riêng. Web chính tiếp tục nhận trạng thái có thẩm quyền từ server qua PlatformProvider và cần kiểm tra hồi quy, gồm LAN hai thiết bị nếu thiết kế chạm luồng LAN. [Lệnh chạy UI Lab](../../README.md#thử-giao-diện-trong-ui-lab).
- Đợt chuyển giao UI Lab sang `apps/web` (2026-11-29, theo yêu cầu chủ dự án): đã tích hợp sang `apps/web` hệ thống `i18n` `vi`/`en` lưu `localStorage` (mặc định `vi`), floating frosted `SiteHeader`, Trang chủ `/` `MeadowFarmScene` cuộn toàn cảnh, màn vào sân chơi `/play` Vũ trụ Tri thức (`features/quiz/entry/`), Sảnh chờ `/play` Variant 2B (`features/quiz/lobby/`), Cửa hàng `/shop` bầu trời sao (`features/shop/`) và bộ Loading Skeletons/Phase code-splitting; loại bỏ `mock/`, `LabControls`, `previewSkeleton` và giữ nguyên kết nối API/Socket.IO, `matchesCasualQuestion`, `refreshProfile` (`Thử lại Coins`) và hợp đồng E2E web chính.
- Đợt chuyển giao Popup Auth Bộ bài 3D & nâng cấp UI Lab sang `apps/web` (2026-12-03, theo yêu cầu chủ dự án): tích hợp `AuthDeckModal` (`features/auth/deck-modal/`, gồm fix tránh remount form OTP khi lật thẻ 3D) gắn trong `MainShell`, nối mọi điểm mở đăng nhập/đăng ký (`SiteHeader`, `/play`, `/profile`, `AccountSettings`) vào popup để vào thẳng Sảnh Quiz Battle sau khi hoàn tất; xóa các route `(auth)` cũ (`/login`, `/register`, `/forgot-password`), ảnh/CSS auth thừa; đồng bộ thêm i18n cho `QuizSkillButton`, nhãn `inviteBadge` trên `QuizGuestEntry` và `app/(main)/play/[code]/loading.tsx`. Giữ nguyên API/Socket.IO thật, `GET /api/auth/flow`, `IdentitySwitchDialog`, `refreshProfile` và chặn mở auth khi đang trong phòng.
