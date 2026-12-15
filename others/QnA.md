# QnA - Ghi chú hỏi đáp khi học ReactJS

<details>
<summary><b>1. Vite đóng vai trò gì?</b></summary>

Vite là **build tool + dev server** của frontend.

- **Dev server** (`npm run dev`): chạy ở `localhost:5173`, có HMR (sửa code là trình duyệt cập nhật ngay).
- **Build production** (`npm run build`): `tsc -b && vite build`, gộp và minify code vào `dist/`. `npm run preview` để chạy thử bản build.
- **Biên dịch TS/TSX** thành JS qua plugin `@vitejs/plugin-react`.
- **Điểm vào:** `index.html` ở thư mục gốc, có `<script type="module" src="/src/main.tsx">`. Thư mục `public/` chứa file tĩnh.
- **Nền cho Vitest:** Vitest đọc cấu hình từ Vite.

Vite và json-server chạy độc lập, ở hai terminal:

| Lệnh | Vai trò | Cổng |
|---|---|---|
| `npm run dev` | Vite phục vụ giao diện React | 5173 |
| `npm run api` | json-server giả lập REST API từ `db.json` | 3001 |

</details>

<details>
<summary><b>2. React là gì?</b></summary>

Thư viện JavaScript để xây dựng **giao diện (UI)**, do Meta phát triển. Chỉ lo phần UI, không lo routing hay state toàn cục.

- **Component:** giao diện chia thành các mảnh tái sử dụng, mỗi mảnh là một hàm trả về JSX.
- **JSX/TSX:** viết HTML-like ngay trong code.
- **State (khai báo):** mô tả "dữ liệu thế này thì UI thế này", state đổi thì React tự cập nhật DOM.
- **Props:** component cha truyền dữ liệu xuống con.

Điểm bắt đầu trong dự án (`main.tsx`):

```tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**React vs Vite:** React là thứ để viết app, Vite là công cụ chạy và đóng gói nó.

Các thư viện đi kèm trong dự án:

| Thư viện | Vai trò |
|---|---|
| `react-router-dom` | Điều hướng giữa các trang |
| `@tanstack/react-query` | Gọi API và cache dữ liệu server |
| `zustand` | State dùng chung toàn app |
| `@tanstack/react-virtual` | Hiển thị danh sách dài hiệu quả |
| `@testing-library/react` | Test component |

</details>

<details>
<summary><b>3. Next.js và React Router là gì? So sánh</b></summary>

- **React Router:** thư viện **routing** (map URL sang component). Dùng kiểu SPA, render phía client.
- **Next.js:** **framework full-stack** trên React. Có routing theo thư mục, SSR/SSG, backend tích hợp (API routes, Server Actions), tối ưu ảnh/font.

| | React + Vite + React Router | Next.js |
|---|---|---|
| Loại | Thư viện ghép lại tự chọn | Framework đầy đủ |
| Render | Chủ yếu client (SPA) | Server + client |
| Routing | Khai báo trong code | Theo cấu trúc thư mục |
| SEO | Yếu hơn | Tốt |
| Backend | Cần server riêng (json-server) | Tích hợp sẵn |
| Triển khai | Host file tĩnh là đủ | Cần Node server hoặc nền tảng hỗ trợ |
| Độ phức tạp | Nhẹ | Nhiều khái niệm hơn |

**Chọn:** dashboard/app nội bộ/đang học thì Vite + React Router. Website công khai cần SEO hoặc muốn chung frontend + backend thì Next.js.

</details>

<details>
<summary><b>4. Các câu hỏi khi chạy <code>create-vite</code></b></summary>

**a) Chọn linter nào? (Oxlint vs ESLint)**

Linter đọc code (không chạy) để báo lỗi tiềm ẩn và code sai quy ước (biến không dùng, thiếu dependency trong `useEffect`, gọi hook sai chỗ...). TypeScript kiểm tra **kiểu**, linter kiểm tra **logic/phong cách**.

| | Oxlint | ESLint |
|---|---|---|
| Viết bằng | Rust | JavaScript |
| Tốc độ | Rất nhanh (~50-100 lần) | Chậm hơn |
| Plugin | Ít hơn | Hệ sinh thái rất lớn |
| Cấu hình | Đơn giản | Linh hoạt, phức tạp hơn |

Dự án TaskFlow dùng Oxlint (`"lint": "oxlint"`). ESLint phổ biến hơn ở dự án thực tế. Có thể đổi sau mà không ảnh hưởng code React.

**b) Có thêm Vite DevTools không?**

Vite DevTools là công cụ gỡ lỗi **cho chính Vite**: đồ thị module, plugin, transform, kích thước bundle. Khác **React DevTools** (extension trình duyệt để soi component/props/state).

**Chọn No:** còn mới, thêm dependency chưa cần. Thêm sau được khi build chậm hoặc bundle phình.

**c) "Install with npm and start now?"**

- **Yes:** tự chạy `npm install` rồi `npm run dev`, mở dev server ngay (terminal bị chiếm).
- **No:** tự làm sau: `cd tên-dự-án`, `npm install`, `npm run dev`.

Kết quả như nhau. Nếu chọn No, nhớ `npm install` trước khi dùng script.

</details>

<details>
<summary><b>5. TSX là gì, không phải JSX à?</b></summary>

**TSX = TypeScript + JSX.** Cú pháp giống JSX, nhưng dùng được kiểu dữ liệu của TypeScript.

```jsx
// JSX
function TaskItem({ title }) { return <li>{title}</li> }
```

```tsx
// TSX: có kiểu cho props, truyền sai là báo lỗi ngay trong editor
function TaskItem({ title }: { title: string }) { return <li>{title}</li> }
```

- File **có JSX** bắt buộc dùng `.tsx`.
- File **không có JSX** (hook, hàm tiện ích, type) dùng `.ts`.
- Dự án dùng `.tsx` vì lúc `create-vite` đã chọn template TypeScript (chọn JavaScript thì sẽ là `.jsx`).

</details>

<details>
<summary><b>6. <code>index.html</code> có phải file chuẩn của dự án không? Có cần sửa gì không?</b></summary>

Đúng, đây là file HTML **duy nhất** của dự án, cấu trúc chuẩn của một SPA. React không tạo nhiều trang HTML: cả app được render vào `<div id="root">` trên trang này.

| Dòng | Vai trò |
|---|---|
| `<html lang="en">` | Ngôn ngữ trang |
| `<meta charset="UTF-8" />` | Hiển thị đúng tiếng Việt và ký tự đặc biệt |
| `<link rel="icon" href="/favicon.svg">` | Icon ở tab trình duyệt, lấy từ thư mục `public/` |
| `<meta name="viewport" ...>` | Giao diện hiển thị đúng trên mobile |
| `<title>` | Tiêu đề tab |
| `<div id="root">` | Chỗ `main.tsx` gắn React vào (`createRoot(document.getElementById('root'))`) |
| `<script type="module" src="/src/main.tsx">` | Điểm vào, Vite theo đó dò toàn bộ code |

**Thường sửa:**
- `<title>`: đổi từ tên mặc định (`my-app`) thành tên thật của app. Gần như ai cũng sửa.
- `lang`: đổi thành `vi` nếu app dùng tiếng Việt.
- Favicon: thay file trong `public/` hoặc đổi `href`.
- Meta SEO/chia sẻ: `<meta name="description">`, thẻ Open Graph (`og:title`, `og:image`...).
- Font hoặc script ngoài: Google Fonts, analytics.

**Không nên sửa:**
- `<div id="root">`: đổi `id` thì phải đổi theo trong `main.tsx`.
- Dòng `<script type="module" src="/src/main.tsx">`: Vite cần nó để biết điểm vào.
- Không viết giao diện vào đây, nội dung nằm trong component React (`src/`).

**Lưu ý:** HTML ban đầu gần như rỗng nên SEO của SPA yếu hơn. Đó là một lý do người ta chọn Next.js cho website công khai.

</details>
