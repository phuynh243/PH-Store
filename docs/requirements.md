# TÀI LIỆU YÊU CẦU HỆ THỐNG - PH STORE

## 1. Giới thiệu

Tài liệu xác định các yêu cầu chức năng và phi chức năng
của website kinh doanh điện thoại iPhone PH Store.

Hệ thống tập trung vào các chức năng cốt lõi,
giao diện hiện đại và trải nghiệm người dùng.

## 2. Yêu cầu chức năng (Functional Requirements)

### 2.1. Quản lý tài khoản

| Mã | Yêu cầu |
|---|---|
| FR01 | Đăng ký tài khoản |
| FR02 | Đăng nhập tài khoản |
| FR03 | Đăng xuất tài khoản |

### 2.2. Hiển thị sản phẩm

| Mã | Yêu cầu |
|---|---|
| FR04 | Hiển thị trang chủ |
| FR05 | Hiển thị danh sách sản phẩm |
| FR06 | Hiển thị chi tiết sản phẩm |
| FR07 | Tìm kiếm sản phẩm theo tên |
| FR08 | Lọc sản phẩm theo dòng máy và giá bán |
| FR09 | Hiển thị tình trạng còn hàng |

### 2.3. Sản phẩm yêu thích

| Mã | Yêu cầu |
|---|---|
| FR10 | Thêm sản phẩm vào danh sách yêu thích |
| FR11 | Xem danh sách sản phẩm yêu thích |
| FR12 | Xóa sản phẩm khỏi danh sách yêu thích |

### 2.4. Giỏ hàng

| Mã | Yêu cầu |
|---|---|
| FR13 | Thêm sản phẩm vào giỏ hàng |
| FR14 | Xem giỏ hàng |
| FR15 | Cập nhật số lượng sản phẩm |
| FR16 | Xóa sản phẩm khỏi giỏ hàng |
| FR17 | Tính tổng giá trị giỏ hàng |

### 2.5. Liên hệ mua hàng

| Mã | Yêu cầu |
|---|---|
| FR18 | Hiển thị nút Mua ngay |
| FR19 | Hỗ trợ liên hệ qua điện thoại |
| FR20 | Hỗ trợ liên hệ qua SMS |
| FR21 | Hỗ trợ liên hệ qua Zalo |
| FR22 | Hỗ trợ liên hệ qua Facebook |

### 2.6. Quản trị hệ thống

| Mã | Yêu cầu |
|---|---|
| FR23 | Đăng nhập trang quản trị |
| FR24 | Thêm sản phẩm |
| FR25 | Chỉnh sửa sản phẩm |
| FR26 | Xóa hoặc ẩn sản phẩm |
| FR27 | Quản lý danh mục sản phẩm |
| FR28 | Quản lý hình ảnh sản phẩm |
| FR29 | Cập nhật giá bán và tình trạng hàng |
| FR30 | Quản lý tài khoản khách hàng |

## 3. Yêu cầu phi chức năng (Non-functional Requirements)

### 3.1. Giao diện và trải nghiệm người dùng

| Mã | Yêu cầu |
|---|---|
| NFR01 | Giao diện hiện đại và dễ sử dụng |
| NFR02 | Bố cục và màu sắc thống nhất |
| NFR03 | Tương thích máy tính và điện thoại |
| NFR04 | Điều hướng đơn giản và thuận tiện |
| NFR05 | Thông tin sản phẩm rõ ràng |
| NFR06 | Hiển thị phản hồi khi người dùng thao tác |

### 3.2. Bảo mật

| Mã | Yêu cầu |
|---|---|
| NFR07 | Mật khẩu được băm an toàn |
| NFR08 | Phân quyền khách hàng và quản trị viên |
| NFR09 | Kiểm tra dữ liệu đầu vào |
| NFR10 | Bảo vệ thông tin tài khoản khách hàng |
| NFR11 | Sử dụng HTTPS khi triển khai |

### 3.3. Hiệu năng và bảo trì

| Mã | Yêu cầu |
|---|---|
| NFR12 | Tối ưu tốc độ tải trang |
| NFR13 | Tối ưu dung lượng hình ảnh |
| NFR14 | Mã nguồn được tổ chức rõ ràng |
| NFR15 | Quản lý phiên bản bằng GitHub |

## 4. Mức độ ưu tiên

| Nhóm chức năng | Mức độ ưu tiên |
|---|---|
| Hiển thị sản phẩm | Cao |
| Giao diện và trải nghiệm người dùng | Cao |
| Quản trị sản phẩm | Cao |
| Quản lý tài khoản | Cao |
| Liên hệ mua hàng | Cao |
| Bảo mật cơ bản | Cao |
| Sản phẩm yêu thích | Trung bình |
| Giỏ hàng | Trung bình |

## 5. Giới hạn hệ thống

- Không hỗ trợ bình luận và đánh giá sản phẩm.
- Không tích hợp thanh toán trực tuyến.
- Không quản lý đơn hàng và vận chuyển.
- Không thống kê doanh thu.
- Không tích hợp trí tuệ nhân tạo.
- Không thực hiện các nghiệp vụ kinh doanh phức tạp.

Khách hàng liên hệ trực tiếp với cửa hàng để
trao đổi và xác nhận giao dịch mua bán.

## 6. Tiêu chí nghiệm thu cơ bản

- Website hiển thị đầy đủ thông tin sản phẩm.
- Khách hàng có thể tìm kiếm và lọc sản phẩm.
- Chức năng đăng ký và đăng nhập hoạt động đúng.
- Danh sách yêu thích được lưu theo tài khoản.
- Giỏ hàng hiển thị đúng sản phẩm và tổng giá trị.
- Các phương thức liên hệ hoạt động phù hợp.
- Quản trị viên có thể cập nhật sản phẩm.
- Khách hàng không thể truy cập trang quản trị.
- Giao diện hiển thị tốt trên máy tính và điện thoại.

## 7. Kết luận

Các yêu cầu hệ thống được đơn giản hóa nhằm
đảm bảo phù hợp với thời gian thực hiện 7 tuần.

Ưu tiên hoàn thiện các chức năng cốt lõi,
chất lượng giao diện và trải nghiệm người dùng
thay vì mở rộng quá nhiều công nghệ và nghiệp vụ.
