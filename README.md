# VietOffice Site (Staging / Foundation)

Nền tảng website **VietOffice** xây dựng trên [Astro](https://astro.build/) + [EmDash CMS](https://docs.emdashcms.com/) và triển khai trên **Cloudflare Workers** (D1 + R2 + Static Assets).

## Kiến trúc hiện tại

- **Trang chủ (`/`)**: Triển khai nguyên bản giao diện mới từ `VietOffice_Trang_Chu_Moi.html` (`src/pages/index.astro`, `src/data/vietoffice-home-body.html`, `src/data/vietoffice-jsonld.json`, cùng tài sản tĩnh tại `public/vietoffice/`).
- **CMS EmDash**: Giữ nguyên toàn bộ hệ thống quản trị `/_emdash/admin`, D1 (`vietoffice-db`), R2 (`vietoffice-media`) và các route nội dung (`/posts`, `/pages/:slug`, `/category/:slug`, `/tag/:slug`, `/search`, `/rss.xml`).

## Cờ chặn Google crawl & index (`SITE_NOINDEX`)

Mặc định dự án bật **4 lớp chặn lập chỉ mục** để an toàn khi gửi link xem thử cho khách hàng (tránh trùng lặp nội dung với `vietoffice.vn`):

1. **`wrangler.jsonc`**: `"vars": { "SITE_NOINDEX": "true" }` (mặc định fail-closed là `true`).
2. **`/robots.txt`** (`src/pages/robots.txt.ts`): Trả về `User-agent: *` + `Disallow: /` (không khai báo Sitemap).
3. **HTTP Header `X-Robots-Tag`**: `src/worker.ts` (mọi route SSR/API) và `public/_headers` (mọi tệp tĩnh) đều gắn `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex`, đồng thời chặn `/sitemap.xml` và `/sitemap-*.xml` (trả HTTP 404).
4. **HTML Meta Tags**: `src/pages/index.astro` và `src/layouts/Base.astro` gắn `<meta name="robots" ...>` và `<meta name="googlebot" ...>`.

### Cách tắt `noindex` khi chuyển sang production

1. Đổi `"SITE_NOINDEX": "false"` trong `wrangler.jsonc`.
2. Xóa dòng `X-Robots-Tag` trong `public/_headers`.
3. Chạy `pnpm deploy`.

## Phát triển & Triển khai

```bash
pnpm install
pnpm dev        # Chạy local tại http://localhost:4321
pnpm typecheck  # Kiểm tra kiểu TypeScript & Astro
pnpm build      # Build production
pnpm deploy     # Build và triển khai lên Cloudflare Workers
```
