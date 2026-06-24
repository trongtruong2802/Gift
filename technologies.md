# Tổng Hợp Công Nghệ Sử Dụng - Landing Page Thiệp Cưới Online

Tài liệu này tổng hợp toàn bộ các công nghệ, thư viện và giải pháp kỹ thuật được áp dụng để xây dựng trang Landing Page thiệp cưới online tối ưu, mượt mà và đạt tiêu chuẩn thẩm mỹ cao của Gen Z.

---

## 1. Công Nghệ Cốt Lõi (Core Technologies)

| Công nghệ | Vai trò trong dự án | Lý do lựa chọn |
| :--- | :--- | :--- |
| **HTML5** | Xây dựng cấu trúc trang và ngữ nghĩa (Semantic Web). | Đảm bảo chuẩn SEO, khả năng truy cập tốt và tương thích với mọi trình duyệt hiện đại. Sử dụng các thẻ ngữ nghĩa như `<header>`, `<section>`, `<main>`, `<canvas>`, `<audio>`. |
| **CSS3 (Vanilla)** | Thiết kế giao diện (UI), bố cục, màu sắc và các hiệu ứng động. | Tối ưu hóa hiệu năng tải trang so với việc sử dụng các framework cồng kềnh. Sử dụng **CSS Custom Properties (Biến CSS)** để dễ dàng chuyển đổi giao diện Sáng/Tối (Light/Dark mode) và tạo cấu trúc màu đồng bộ. |
| **Vanilla JavaScript (ES6+)**| Xử lý toàn bộ logic tương tác phía máy khách (Client-side logic). | Giữ trang web cực kỳ nhẹ và tải nhanh tức thì. Không cần dùng các thư viện nặng nề như jQuery. |

---

## 2. Thư Viện Hỗ Trợ Giao Diện & Trải Nghiệm (Third-Party Libraries)

Các thư viện này được nhúng trực tiếp qua **CDN** chất lượng cao (như cdnjs hoặc jsDelivr) để đảm bảo tốc độ tải trang nhanh nhất:

1. **Canvas Confetti (`canvas-confetti`)**:
   - **Vai trò**: Tạo hiệu ứng bắn pháo hoa giấy cực kỳ sinh động trên toàn bộ màn hình khi khách mời gửi form RSVP thành công.
   - **Lý do**: Hiệu ứng mượt mà sử dụng HTML5 Canvas, mang lại cảm giác vui tươi, chúc mừng cho người dùng Gen Z.

2. **FontAwesome Icons (hoặc Boxicons)**:
   - **Vai trò**: Cung cấp các biểu tượng sắc nét, hiện đại cho nút điều khiển nhạc, liên kết mạng xã hội, chỉ đường bản đồ và các thông tin liên lạc.
   - **Lý do**: Thư viện icon phổ biến, dễ tùy biến màu sắc và kích thước trực tiếp qua CSS.

3. **Google Fonts API**:
   - **Vai trò**: Nhúng hai bộ font chữ chất lượng cao:
     - `Playfair Display`: Font chữ Serif sang trọng, cổ điển dành cho các tiêu đề chính, tên cô dâu chú rể.
     - `Outfit` (hoặc `Montserrat`): Font chữ Sans-serif hiện đại, tối giản và dễ đọc cho phần thông tin chi tiết và lời nhắn.

---

## 3. Các Giải Pháp Kỹ Thuật Đặc Nổi Bật (Key Technical Solutions)

Để đạt hiệu ứng "Wow" từ Gen Z, trang web áp dụng các kỹ thuật lập trình giao diện hiện đại sau:

### A. Thiết Kế Kính mờ (Glassmorphism UI)
Sử dụng các thuộc tính CSS nâng cao để tạo hiệu ứng các tấm bảng kính mờ lơ lửng trên nền ảnh cưới:
```css
background: rgba(255, 255, 255, 0.45);
backdrop-filter: blur(12px);
-webkit-backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.25);
```

### B. Hoạt Ảnh Cuộn Trang Hiệu Năng Cao (Scroll Animations)
Thay vì sử dụng thư viện JS nặng nề để bắt sự kiện cuộn trang, chúng ta sử dụng **Intersection Observer API** có sẵn trong trình duyệt. Kỹ thuật này giúp phát hiện khi các phần tử (như hành trình yêu nhau, bản đồ) xuất hiện trên màn hình và tự động kích hoạt class CSS để chạy hoạt ảnh (fade-in, slide-up) mượt mà mà không gây giật lag (đặc biệt là trên điện thoại di động).

### C. Mở Phong Bì Thư 3D/2D (Interactive Envelope Opening)
Sử dụng CSS Transitions và 3D Transforms để mô phỏng một chiếc phong bì thư đám cưới bằng giấy. Khi người dùng click vào dấu sáp niêm phong (Wax Seal), nắp phong bì sẽ mở lên và lá thư (landing page bên dưới) sẽ trượt lên đầy màn hình một cách tự nhiên.

### D. Bộ Điều Khiển Nhạc Thông Minh (Smart Audio Player)
- Do chính sách bảo mật của các trình duyệt hiện đại (Chrome, Safari) chặn tính năng tự động phát nhạc (Autoplay) có tiếng, âm thanh sẽ chỉ bắt đầu khi người dùng thực hiện một tương tác đầu tiên (chính là việc click **"Mở Thiệp"**).
- Tạo trình phát nhạc biểu tượng đĩa than cổ điển xoay tròn khi phát nhạc và dừng lại khi tạm dừng.

### E. Lưu Trữ Dữ Liệu Tận Dụng LocalStorage (Client-Side Storage)
- Cho phép mô phỏng quá trình hoạt động của form RSVP. Khi khách gửi lời chúc, dữ liệu được ghi vào `localStorage` của trình duyệt và render ngay lập tức ra danh sách "Lời chúc đã gửi". Điều này giúp kiểm thử đầy đủ luồng trải nghiệm mà không cần phụ thuộc vào kết nối mạng tới cơ sở dữ liệu.

---

## 4. Tối Ưu Hóa Di Động & SEO (Mobile & SEO Optimization)
- **Responsive Design**: Thiết kế ưu tiên di động (Mobile-First) vì hơn 90% khách mời Gen Z sẽ mở thiệp cưới bằng điện thoại thông minh. Sử dụng Flexbox, CSS Grid và các truy vấn phương tiện (`@media`) linh hoạt.
- **SEO Best Practices**: Tích hợp đầy đủ thẻ meta mô tả, hình ảnh chia sẻ (Open Graph) để khi cô dâu chú rể gửi link qua Messenger, Zalo hay Instagram sẽ hiển thị ảnh đại diện thiệp cưới siêu đẹp kèm tiêu đề hấp dẫn.
