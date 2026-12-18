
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
| FR08 | Lọc sản phẩm theo dòng máy, giá bán, dung lượng, ngoại hình và tình trạng hàng |
| FR09 | Hiển thị tình trạng còn hàng hoặc hết hàng |
| FR31 | Sắp xếp sản phẩm theo giá bán và thời gian cập nhật |
| FR32 | Phân trang danh sách sản phẩm |

### 2.3. Giỏ hàng

| Mã | Yêu cầu |
|---|---|
| FR13 | Thêm sản phẩm vào giỏ hàng |
| FR14 | Xem danh sách sản phẩm trong giỏ hàng |
| FR16 | Xóa một hoặc nhiều sản phẩm khỏi giỏ hàng |
| FR17 | Tính tổng giá trị các sản phẩm còn hàng được chọn |
| FR33 | Chọn hoặc bỏ chọn sản phẩm trong giỏ hàng |
| FR34 | Hiển thị xác nhận trước khi xóa sản phẩm |
| FR35 | Hiển thị trạng thái giỏ hàng trống |
| FR36 | Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng |
| FR37 | Kiểm tra và xử lý sản phẩm hết hàng trong giỏ hàng |

### 2.4. Liên hệ mua hàng

| Mã | Yêu cầu |
|---|---|
| FR18 | Hiển thị nút Liên hệ mua hàng |
| FR19 | Hỗ trợ liên hệ qua điện thoại |
| FR20 | Hỗ trợ liên hệ qua SMS |
| FR21 | Hỗ trợ liên hệ qua Zalo |
| FR22 | Hỗ trợ liên hệ qua Facebook |

### 2.5. Quản trị hệ thống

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

### 2.6. Nguyên tắc hoạt động của giỏ hàng

- Người dùng phải đăng nhập để sử dụng giỏ hàng.
- Mỗi mã sản phẩm tương ứng với một chiếc iPhone.
- Không cho phép thêm trùng mã sản phẩm.
- Không hỗ trợ tăng hoặc giảm số lượng.
- Không cho phép thêm sản phẩm hết hàng.
- Tổng tiền chỉ tính các sản phẩm còn hàng được chọn.
- Giá bán được cập nhật theo dữ liệu hiện tại.
- Không cho phép liên hệ mua từ giỏ hàng nếu chưa
  chọn sản phẩm còn hàng.
- Giỏ hàng không thực hiện đặt hàng hoặc thanh toán.
- Thêm sản phẩm vào giỏ hàng không giữ chỗ sản phẩm.

### 2.7. Lịch sử mã yêu cầu chức năng

- FR10, FR11 và FR12: Loại bỏ do không còn
  chức năng sản phẩm yêu thích.
- FR15: Loại bỏ chức năng cập nhật số lượng.
- FR31 đến FR37: Bổ sung để đồng bộ với thiết kế UI/UX.

Các mã yêu cầu cũ được giữ nguyên nhằm thuận tiện
theo dõi lịch sử thay đổi và kiểm thử.

## 3. Yêu cầu phi chức năng (Non-functional Requirements)

### 3.1. Giao diện và trải nghiệm người dùng

| Mã | Yêu cầu |
|---|---|
| NFR01 | Giao diện hiện đại và dễ sử dụng |
| NFR02 | Bố cục và màu sắc thống nhất |
| NFR03 | Tương thích PC, Laptop, Tablet và Mobile |
| NFR04 | Điều hướng đơn giản và thuận tiện |
| NFR05 | Thông tin sản phẩm rõ ràng |
| NFR06 | Hiển thị phản hồi khi người dùng thao tác |

### 3.2. Bảo mật

| Mã | Yêu cầu |
|---|---|
| NFR07 | Mật khẩu được băm an toàn bằng cơ chế của Django |
| NFR08 | Phân quyền khách hàng và quản trị viên |
| NFR09 | Kiểm tra dữ liệu đầu vào |
| NFR10 | Bảo vệ thông tin tài khoản và giỏ hàng của khách hàng |
| NFR11 | Sử dụng HTTPS khi triển khai |

Hệ thống sử dụng cơ chế xác thực, phân quyền,
quản lý phiên đăng nhập và bảo vệ CSRF của Django.

Khách hàng chỉ được phép truy cập và thao tác
với giỏ hàng của chính mình.

### 3.3. Hiệu năng và bảo trì

| Mã | Yêu cầu |
|---|---|
| NFR12 | Tối ưu tốc độ tải trang |
| NFR13 | Tối ưu dung lượng hình ảnh |
| NFR14 | Mã nguồn được tổ chức rõ ràng |
| NFR15 | Quản lý phiên bản bằng Git và GitHub |

## 4. Mức độ ưu tiên

| Nhóm chức năng | Mức độ ưu tiên |
|---|---|
| Hiển thị sản phẩm | Cao |
| Giao diện và trải nghiệm người dùng | Cao |
| Quản trị sản phẩm | Cao |
| Quản lý tài khoản | Cao |
| Liên hệ mua hàng | Cao |
| Bảo mật cơ bản | Cao |
| Giỏ hàng | Trung bình |

## 5. Giới hạn hệ thống

- Không hỗ trợ sản phẩm yêu thích.
- Không hỗ trợ bình luận và đánh giá sản phẩm.
- Không tích hợp thanh toán trực tuyến.
- Không quản lý đơn hàng và vận chuyển.
- Không thống kê doanh thu.
- Không tính toán trả góp.
- Không quản lý nghiệp vụ thu cũ đổi mới.
- Không tích hợp trí tuệ nhân tạo.
- Không thực hiện các nghiệp vụ kinh doanh phức tạp.

Khách hàng liên hệ trực tiếp với cửa hàng để
trao đổi và xác nhận giao dịch mua bán.

## 6. Tiêu chí nghiệm thu cơ bản

### 6.1. Hiển thị sản phẩm

- Website hiển thị đầy đủ thông tin sản phẩm.
- Khách hàng có thể tìm kiếm và lọc sản phẩm.
- Chức năng sắp xếp và phân trang hoạt động đúng.
- Hiển thị thông báo khi không tìm thấy sản phẩm.
- Thông tin giá bán và tình trạng hàng chính xác.

### 6.2. Quản lý tài khoản

- Chức năng đăng ký hoạt động đúng.
- Không cho phép đăng ký trùng tên đăng nhập.
- Chức năng đăng nhập và đăng xuất hoạt động đúng.
- Hiển thị thông báo khi thông tin không hợp lệ.
- Tài khoản bị khóa không được phép đăng nhập.

### 6.3. Giỏ hàng

- Khách hàng phải đăng nhập để sử dụng giỏ hàng.
- Thêm sản phẩm vào giỏ hàng thành công.
- Không cho phép thêm trùng mã sản phẩm.
- Không cho phép thêm sản phẩm hết hàng.
- Chọn và bỏ chọn sản phẩm hoạt động đúng.
- Tổng tiền được cập nhật chính xác.
- Hiển thị xác nhận trước khi xóa sản phẩm.
- Có thể xóa một hoặc nhiều sản phẩm.
- Hiển thị đúng trạng thái giỏ hàng trống.
- Xử lý đúng sản phẩm hết hàng trong giỏ hàng.
- Số lượng sản phẩm trên biểu tượng giỏ hàng chính xác.
- Giỏ hàng được lưu theo tài khoản khách hàng.

### 6.4. Liên hệ mua hàng

- Nút Liên hệ mua hàng hoạt động đúng.
- Hỗ trợ gọi điện và SMS.
- Liên kết Zalo và Facebook chính xác.
- Không yêu cầu đăng nhập khi liên hệ trực tiếp
  từ trang chi tiết sản phẩm.

### 6.5. Quản trị hệ thống

- Quản trị viên có thể đăng nhập Django Admin.
- Quản trị viên có thể thêm, sửa, xóa và ẩn sản phẩm.
- Quản trị viên có thể quản lý danh mục và hình ảnh.
- Giá bán và tình trạng hàng được cập nhật chính xác.
- Quản trị viên có thể quản lý tài khoản khách hàng.
- Khách hàng không thể truy cập trang quản trị.

### 6.6. Giao diện và trải nghiệm người dùng

- Hiển thị tốt trên PC, Laptop, Tablet và Mobile.
- Không bị tràn nội dung theo chiều ngang.
- Màu sắc và bố cục thống nhất.
- Văn bản rõ ràng và dễ đọc.
- Nút chức năng dễ thao tác.
- Hiển thị phản hồi khi người dùng thao tác.
- Không còn biểu tượng hoặc chức năng yêu thích.

## 7. Thống kê yêu cầu hệ thống

| Loại yêu cầu | Số lượng |
|---|:---:|
| Yêu cầu chức năng (FR) | 33 |
| Yêu cầu phi chức năng (NFR) | 15 |
| Tổng cộng | 48 |

## 8. Kết luận

Các yêu cầu hệ thống được đơn giản hóa nhằm
đảm bảo phù hợp với thời gian thực hiện 7 tuần.

Ưu tiên hoàn thiện các chức năng cốt lõi,
chất lượng giao diện và trải nghiệm người dùng
thay vì mở rộng quá nhiều công nghệ và nghiệp vụ.

## 9. Lịch sử điều chỉnh

### Ngày 18/12/2026

- Loại bỏ chức năng sản phẩm yêu thích.
- Loại bỏ chức năng cập nhật số lượng trong giỏ hàng.
- Bổ sung sắp xếp và phân trang sản phẩm.
- Bổ sung chọn và bỏ chọn sản phẩm.
- Bổ sung xác nhận xóa sản phẩm.
- Bổ sung trạng thái giỏ hàng trống.
- Bổ sung hiển thị số lượng sản phẩm trên giỏ hàng.
- Bổ sung xử lý sản phẩm hết hàng trong giỏ hàng.
- Đồng bộ yêu cầu chức năng với phân tích nghiệp vụ.
- Cập nhật tiêu chí nghiệm thu hệ thống.
