# Build Landing Page & FE Structure (`build_landing_page.md`)

Tài liệu theo dõi quá trình xây dựng Frontend (`FE`) bằng **React + TypeScript + Vite**, tổ chức thư mục theo cấu trúc quen thuộc của `tour-management-front-end`:
- **Landing Page (`/`)**: Thiết kế riêng bằng Semantic HTML + CSS Tokens (tối ưu SEO Google, nền trắng, **Primary: Đỏ `#D92D20`**, **Secondary: Cam `#F97316`**), điều hướng về trang Quản trị.
- **Admin Portal (`/admin`, `/admin/login`)**: Sử dụng **Ant Design (`antd`)** đồng bộ theme Đỏ – Cam.

---

## 1. Cấu trúc thư mục hiện tại (`FE`)

```text
FE/
├── public/
│   ├── favicon.svg      # Logo LQK nền đỏ #D92D20 đồng bộ header
│   ├── robots.txt       # Cho phép crawl /, chặn /admin/
│   └── sitemap.xml
├── .env / .env.example  # VITE_APP_NAME, VITE_APP_SHORT, VITE_SITE_URL, VITE_API_BASE_URL
└── src/
    ├── config/
    │   ├── app.config.ts    # Biến môi trường VITE_*, STORAGE_KEYS, DEFAULT_LANGUAGE
    │   ├── routes.config.ts # ROUTES tập trung cho client & admin
    │   └── theme.config.ts  # THEME_COLORS, ANTD_THEME & applyThemeCssVars() (nguồn màu duy nhất)
    ├── hooks/
    │   ├── useTranslate.ts  # useTranslate, useClientTranslate, useAdminTranslate
    │   ├── useUsers.ts      # useSWR hooks: useUsersList, useUserDetail
    │   └── useImportLogs.ts # useSWR hook: useImportLogs
    ├── i18n/
    │   ├── index.ts         # Cấu hình i18next (namespaces: client, admin; lưu lqk_lang)
    │   └── locales/
    │       ├── vi/          # client.json, admin.json
    │       └── en/          # client.json, admin.json
    ├── components/
    │   ├── AllRoutes/       # Render route tree bằng useRoutes
    │   ├── common/          # LanguageSwitcher (2 cờ VI/EN), ThemeSwitcher (Light/Dark), DateText (giờ VN)
    │   ├── client/          # LandingHeader, LandingFooter
    │   └── admin/           # AppTable, UserFormModal, UserDetailDrawer, UserImportModal
    ├── layout/
    │   ├── LayoutClient/    # Layout cho Landing Page (Header + Main + Footer)
    │   └── LayoutAdmin/     # Layout cho Admin (Antd Sider + Header + LanguageSwitcher + Content)
    ├── pages/
    │   ├── client/          # LandingPage.tsx (Hero + bảng preview CDC + Kiến trúc + CI/CD + CTA)
    │   └── admin/           # LoginPage, DashboardPage, UsersPage, ImportHistoryPage
    ├── routes/              # Định nghĩa routes (client + admin)
    ├── services/
    │   ├── http.ts          # Axios instance dùng chung (baseURL, header lang, response unwrap)
    │   ├── client/          # API client cho phần public
    │   └── admin/           # user.service.ts, import-log.service.ts
    ├── styles/
    │   ├── tokens.css       # Design tokens (radius, shadow, fallback màu)
    │   ├── common.css       # Utility & LanguageSwitcher styles
    │   ├── admin.css        # LayoutAdmin & LoginPage styles
    │   └── landing.css      # Styles cho Landing Page
    ├── context/
    │   └── ThemeContext.tsx # ThemeProvider & useTheme (Light/Dark mode, lưu lqk_theme)
    ├── helpers/
    │   ├── date.helper.ts     # dayjs(value).format() tự động chuyển UTC -> local timezone
    │   └── download.helper.ts # triggerBlobDownload tải file Blob/Excel
    └── utils/
```

---

## 2. Design Tokens (Màu sắc & Typography)

- **Background**: `#FFFFFF` (nền chính), `#FFFAF8` (nền section xen kẽ nhẹ), `#F8F9FB` (nền header bảng)
- **Primary (Red)**: `#D92D20` (hover `#B42318`, soft tint `#FEF3F2`, border `#FECDCA`)
- **Secondary (Orange)**: `#F97316` (hover `#EA580C`, soft tint `#FFF7ED`, border `#FED7AA`)
- **Text**: `#18181B` (chính), `#52525B` (phụ), `#71717A` (muted), `#E4E4E7` (border)
- **Quản lý tập trung (Single Source of Truth)**: toàn bộ màu (`THEME_COLORS`), font (`THEME_FONT_FAMILY`) và Ant Design (`ANTD_THEME`) định nghĩa tại `src/config/theme.config.ts`. Hàm `applyThemeCssVars()` đồng bộ tự động vào CSS variables (`--color-*`, `--font-sans`) khi khởi động app, nên chỉ cần sửa 1 chỗ là ăn cho cả Ant Design lẫn Landing Page.
- **Route & Storage Keys**: toàn bộ đường dẫn nằm tại `src/config/routes.config.ts` (`ROUTES`), storage key nằm tại `src/config/app.config.ts` (`STORAGE_KEYS`).

---

## 3. Đa ngôn ngữ (i18n)

- Chia 2 module tách biệt: `client` và `admin`.
- Hook sử dụng:
  - Client: `const { t } = useClientTranslate();`
  - Admin: `const { t } = useAdminTranslate();`
- Dữ liệu tĩnh (menu, nút bấm, tiêu đề, cột bảng, trạng thái) map qua key i18n; dữ liệu động / mock data (tên khách hàng mẫu) giữ nguyên text tiếng Việt.
- Có dropdown chuyển 2 cờ `VI` / `EN` trên cả `LandingHeader`, `LayoutAdmin` và `LoginPage`.

---

## 4. Checklist tiến độ (Update liên tục)

- [x] Khởi tạo project React + TypeScript (`FE`) và cài `impeccable`.
- [x] Cài đặt `react-router-dom`, `antd`, `@ant-design/icons`.
- [x] Đồng bộ thương hiệu **LQK WMSx** qua biến môi trường `.env` (`VITE_APP_NAME`, `VITE_APP_SHORT`, `VITE_SITE_URL`, `VITE_API_BASE_URL`) và `src/config/app.config.ts`.
- [x] Cấu hình SEO cơ bản trong `index.html`, `public/robots.txt`, `public/sitemap.xml` và đồng bộ `public/favicon.svg` logo `LQK`.
- [x] Tạo cấu trúc thư mục theo `tour-management-front-end` (`routes`, `layout`, `pages`, `components`, `styles`, `config`, `hooks`, `i18n`).
- [x] Xây dựng Landing Page Semantic HTML (Hero + bảng dữ liệu CDC mẫu, Kiến trúc 2 cột, Quy trình CI/CD GitOps, CTA) và tinh chỉnh rule typography trong `impeccable`.
- [x] Tạo khung Admin (`LayoutAdmin`, `LoginPage`, `DashboardPage`) dùng `antd` với `ConfigProvider` bọc tại `App.tsx` đọc từ `theme.config.ts` (Primary Đỏ / Secondary Cam).
- [x] Tích hợp `i18next` + `react-i18next` chia 2 module (`client` / `admin`), hook `useTranslate` (`useClientTranslate`, `useAdminTranslate`) và dropdown chuyển ngôn ngữ 2 cờ `VI` / `EN` trên header.
- [x] Màn hình quản lý **User** (`/admin/users`): dùng `useSWR` + `axios` (`user.service.ts`), danh sách phân trang/tìm kiếm, modal tạo mới (`POST /users`), drawer xem chi tiết (`GET /users/:id`), **Xuất Excel** (`GET /users/export-list`) và **Nhập Excel + Tải template** (`POST /users/import`, `GET /users/template-import/3`).
- [x] Màn hình **Lịch sử nhập** (`/admin/import-history`): lọc theo `category` (`USER` / `ITEM` / `ORDER`), tìm kiếm, hiển thị thống kê và tải file kết quả `.xlsx` (`GET /users/import-logs`, `GET /users/import-logs/:id/download`); tự động redirect sau khi import xong.
- [x] Hỗ trợ **Dark Mode** đồng bộ trên cả Client (Landing Page) và Admin (`antd` `darkAlgorithm` + `ThemeContext` + `ThemeSwitcher` trên header).
- [ ] Tích hợp API đăng nhập JWT (`accessToken` + `refreshToken`) từ `user-service`.
- [ ] Xây dựng các màn hình CRUD `Item`, `Order` + Upload hồ sơ S3 + Xuất báo cáo chunk stream.
