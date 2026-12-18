
# SITEMAP - WEBSITE PH STORE

## 1. Thông tin chung

- Dự án: PH Store
- Ngày thực hiện: 03/12/2026
- Ngày cập nhật: 18/12/2026
- Nội dung: Xây dựng sơ đồ cấu trúc website.

## 2. Mục đích

- Xác định các trang cần xây dựng.
- Xác định cấu trúc tổng thể của website.
- Tổ chức hệ thống điều hướng.
- Phân chia giao diện khách hàng và quản trị viên.
- Làm cơ sở thiết kế UI/UX và lập trình.

## 3. Sơ đồ cấu trúc website

```mermaid
flowchart TD
    A[PH STORE]

    A --> B[Website khách hàng]
    A --> C[Trang quản trị]

    B --> B1[Trang chủ]
    B --> B2[Danh sách sản phẩm]
    B --> B3[Chi tiết sản phẩm]
    B --> B4[Đăng nhập]
    B --> B5[Đăng ký]
    B --> B6[Giỏ hàng]
    B --> B7[Liên hệ cửa hàng]

    B6 --> B61[Giỏ hàng có sản phẩm]
    B6 --> B62[Giỏ hàng trống]

    C --> C1[Đăng nhập Admin]
    C --> C2[Quản lý sản phẩm]
    C --> C3[Quản lý danh mục]
    C --> C4[Quản lý tài khoản]
```

## 4. Danh sách các trang

### 4.1. Website khách hàng

| Mã | Tên trang | Đường dẫn dự kiến |
|---|---|---|
| P01 | Trang chủ | / |
| P02 | Danh sách sản phẩm | /products/ |
| P03 | Chi tiết sản phẩm | /products/<slug>/ |
| P04 | Đăng nhập | /login/ |
| P05 | Đăng ký | /register/ |
| P06 | Giỏ hàng | /cart/ |
| P07 | Liên hệ cửa hàng | /contact/ |

Trạng thái giỏ hàng trống và giỏ hàng có sản phẩm
được xử lý trên cùng đường dẫn `/cart/`.

Chức năng đăng xuất được thực hiện thông qua
đường dẫn `/logout/` và không cần một trang riêng.

### 4.2. Trang quản trị

| Mã | Tên trang | Đường dẫn dự kiến |
|---|---|---|
| A01 | Đăng nhập Admin | /admin/login/ |
| A02 | Quản lý sản phẩm | /admin/ |
| A03 | Quản lý danh mục | /admin/ |
| A04 | Quản lý tài khoản | /admin/ |

Các đường dẫn quản lý chi tiết sẽ được xác định
khi cấu hình Django Admin.

## 5. Mô tả chức năng từng trang

### 5.1. Trang chủ

- Hiển thị logo và thanh điều hướng.
- Hiển thị banner giới thiệu cửa hàng.
- Hiển thị sản phẩm nổi bật.
- Hiển thị sản phẩm mới cập nhật.
- Hiển thị thông tin liên hệ.
- Điều hướng đến danh sách và chi tiết sản phẩm.

### 5.2. Danh sách sản phẩm

- Hiển thị danh sách điện thoại iPhone.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo dòng máy.
- Lọc sản phẩm theo khoảng giá.
- Lọc sản phẩm theo dung lượng.
- Lọc sản phẩm theo ngoại hình và tình trạng hàng.
- Sắp xếp sản phẩm.
- Phân trang danh sách sản phẩm.
- Hiển thị hình ảnh, giá bán và tình trạng hàng.
- Thêm sản phẩm còn hàng vào giỏ hàng.
- Điều hướng đến trang chi tiết sản phẩm.
- Hiển thị thông báo khi không tìm thấy sản phẩm.

### 5.3. Chi tiết sản phẩm

- Hiển thị hình ảnh chính và album ảnh sản phẩm.
- Hiển thị tên và mã sản phẩm.
- Hiển thị giá bán.
- Hiển thị dung lượng và màu sắc.
- Hiển thị tình trạng pin và ngoại hình.
- Hiển thị tình trạng còn hàng hoặc hết hàng.
- Hiển thị thông tin bảo hành.
- Hiển thị mô tả sản phẩm.
- Hiển thị thông số kỹ thuật.
- Hiển thị sản phẩm liên quan.
- Thêm sản phẩm còn hàng vào giỏ hàng.
- Liên hệ mua hàng.

### 5.4. Trang đăng nhập

- Nhập tên đăng nhập.
- Nhập mật khẩu.
- Hỗ trợ ẩn hoặc hiện mật khẩu.
- Kiểm tra thông tin đăng nhập.
- Thông báo kết quả đăng nhập.
- Điều hướng đến trang đăng ký.
- Điều hướng sau khi đăng nhập thành công.

### 5.5. Trang đăng ký

- Nhập thông tin tài khoản.
- Nhập mật khẩu.
- Xác nhận mật khẩu.
- Kiểm tra tính hợp lệ của dữ liệu.
- Kiểm tra tên đăng nhập trùng lặp.
- Tạo tài khoản khách hàng.
- Thông báo kết quả đăng ký.
- Điều hướng đến trang đăng nhập.

### 5.6. Trang giỏ hàng

#### a. Trạng thái có sản phẩm

- Hiển thị danh sách sản phẩm trong giỏ hàng.
- Hiển thị hình ảnh và tên sản phẩm.
- Hiển thị dung lượng, màu sắc, ngoại hình và pin.
- Hiển thị giá bán và tình trạng hàng.
- Chọn hoặc bỏ chọn từng sản phẩm.
- Chọn hoặc bỏ chọn tất cả sản phẩm còn hàng.
- Xóa một hoặc nhiều sản phẩm khỏi giỏ hàng.
- Hiển thị xác nhận trước khi xóa.
- Hiển thị tổng số sản phẩm trong giỏ hàng.
- Hiển thị tổng giá trị các sản phẩm còn hàng được chọn.
- Liên hệ cửa hàng để mua hàng.
- Tiếp tục mua sắm.

#### b. Trạng thái giỏ hàng trống

- Hiển thị biểu tượng giỏ hàng trống.
- Hiển thị thông báo giỏ hàng đang trống.
- Hiển thị nút Tiếp tục mua sắm.
- Gợi ý các sản phẩm còn hàng.

#### c. Trạng thái sản phẩm hết hàng

- Hiển thị thông báo sản phẩm hết hàng.
- Không cho phép chọn sản phẩm hết hàng để liên hệ mua.
- Không tính sản phẩm hết hàng vào tổng tiền.
- Cho phép xóa sản phẩm hết hàng khỏi giỏ hàng.

#### d. Nguyên tắc thiết kế giỏ hàng

- Mỗi mã sản phẩm tương ứng với một chiếc iPhone.
- Mỗi mã sản phẩm chỉ xuất hiện một lần.
- Không có nút tăng hoặc giảm số lượng.
- Không có chức năng nhập mã giảm giá.
- Không có chức năng thanh toán trực tuyến.
- Không có chức năng đặt hàng trực tuyến.
- Khách hàng phải đăng nhập để sử dụng giỏ hàng.

### 5.7. Trang liên hệ

- Hiển thị thông tin cửa hàng.
- Hiển thị địa chỉ cửa hàng.
- Hiển thị số điện thoại.
- Hiển thị giờ làm việc.
- Hỗ trợ gọi điện và SMS.
- Hỗ trợ liên hệ qua Zalo và Facebook.

### 5.8. Trang quản trị

- Đăng nhập quản trị viên.
- Thêm, sửa, xóa và ẩn sản phẩm.
- Quản lý danh mục sản phẩm.
- Quản lý hình ảnh và giá bán.
- Cập nhật tình trạng hàng.
- Quản lý tài khoản khách hàng.

Trang quản trị sử dụng giao diện Django Admin,
không xây dựng hệ thống quản trị riêng từ đầu.

## 6. Phân quyền truy cập

| Trang | Khách vãng lai | Khách hàng | Admin |
|---|---|---|---|
| Trang chủ | Có | Có | Có |
| Danh sách sản phẩm | Có | Có | Có |
| Chi tiết sản phẩm | Có | Có | Có |
| Đăng nhập | Có | Không cần | Không cần |
| Đăng ký | Có | Không cần | Không cần |
| Giỏ hàng | Không | Có | Không yêu cầu |
| Liên hệ | Có | Có | Có |
| Trang quản trị | Không | Không | Có |

Khách vãng lai khi truy cập giỏ hàng hoặc nhấn
nút Thêm vào giỏ hàng sẽ được yêu cầu đăng nhập.

## 7. Cấu trúc thanh điều hướng

### 7.1. Header

Các thành phần chung:

- Logo PH Store.
- Trang chủ.
- iPhone cũ.
- Liên hệ.
- Thanh tìm kiếm.
- Biểu tượng giỏ hàng.
- Số lượng sản phẩm trong giỏ hàng.

Khi chưa đăng nhập:

- Nút Đăng nhập.
- Nút Đăng ký.

Khi đã đăng nhập:

- Biểu tượng tài khoản.
- Tên tài khoản.
- Nút Đăng xuất.

### 7.2. Footer

- Logo và thông tin cửa hàng.
- Địa chỉ cửa hàng.
- Số điện thoại.
- Giờ làm việc.
- Liên kết Facebook.
- Liên kết Zalo.
- Thông tin bảo hành.
- Hướng dẫn liên hệ mua hàng.

### 7.3. Điều hướng trên thiết bị di động

- Sử dụng menu thu gọn khi cần thiết.
- Ưu tiên thanh tìm kiếm và giỏ hàng.
- Hiển thị các nút chức năng dễ thao tác.
- Hạn chế nội dung chiếm quá nhiều diện tích.
- Không hiển thị biểu tượng sản phẩm yêu thích.

## 8. Nguyên tắc thiết kế

- Hạn chế số lượng trang không cần thiết.
- Điều hướng đơn giản và dễ hiểu.
- Không bắt buộc đăng nhập để xem sản phẩm.
- Không bắt buộc đăng nhập để liên hệ trực tiếp.
- Bắt buộc đăng nhập để sử dụng giỏ hàng.
- Tách biệt giao diện khách hàng và quản trị viên.
- Tối ưu trải nghiệm trên thiết bị di động.
- Thống nhất màu sắc, biểu tượng và bố cục.
- Hiển thị phản hồi khi người dùng thao tác.
- Xử lý các trạng thái trống và lỗi.

## 9. Thiết kế giao diện đa thiết bị
## (Responsive Web Design)

Website PH Store được thiết kế theo hướng Responsive,
đảm bảo khả năng hiển thị và sử dụng trên nhiều thiết bị.

### 9.1. Thiết bị hỗ trợ

- Máy tính để bàn (Desktop/PC).
- Máy tính xách tay (Laptop).
- Máy tính bảng (Tablet).
- Điện thoại thông minh (Mobile).

### 9.2. Yêu cầu giao diện

- Tự động điều chỉnh theo kích thước màn hình.
- Hình ảnh sản phẩm tự động co giãn.
- Thanh điều hướng phù hợp với từng thiết bị.
- Không bị tràn nội dung theo chiều ngang.
- Văn bản rõ ràng, dễ đọc.
- Nút chức năng dễ thao tác bằng chuột và cảm ứng.
- Đảm bảo đầy đủ chức năng trên các thiết bị.
- Hỗ trợ chế độ màn hình ngang và dọc.

### 9.3. Bố cục hiển thị dự kiến

| Thiết bị | Chiều rộng viewport | Số cột sản phẩm |
|---|---|---|
| Mobile nhỏ | Dưới 576px | 1-2 cột |
| Mobile lớn | 576-767px | 2 cột |
| Tablet | 768-991px | 2-3 cột |
| PC và Laptop | Từ 992px | 4 cột |

Số cột có thể được điều chỉnh trong quá trình
lập trình và kiểm thử giao diện thực tế.

### 9.4. Bố cục giỏ hàng

#### Desktop và Laptop

- Danh sách sản phẩm ở bên trái.
- Tổng quan giỏ hàng ở bên phải.
- Hiển thị đầy đủ thông tin sản phẩm.

#### Tablet

- Bố cục hai cột nếu đủ chiều rộng.
- Chuyển sang một cột khi không đủ không gian.
- Điều chỉnh kích thước hình ảnh và nút chức năng.

#### Mobile

- Sử dụng bố cục một cột.
- Danh sách sản phẩm hiển thị phía trên.
- Tổng quan giỏ hàng hiển thị phía dưới.
- Các nút liên hệ mua hàng dễ thao tác.
- Không sử dụng bảng gây tràn ngang màn hình.

### 9.5. Công nghệ hỗ trợ

- Bootstrap Responsive Grid System.
- CSS Media Queries.
- CSS Flexbox và Grid.
- Responsive Images.

### 9.6. Kiểm thử giao diện

- Kiểm thử trên nhiều kích thước màn hình.
- Kiểm thử trên Chrome, Edge, Safari và Firefox.
- Kiểm thử thao tác tìm kiếm sản phẩm.
- Kiểm thử chức năng đăng nhập và đăng ký.
- Kiểm thử chức năng giỏ hàng.
- Kiểm thử trạng thái giỏ hàng trống.
- Kiểm thử các phương thức liên hệ mua hàng.
- Kiểm tra khả năng thao tác bằng cảm ứng.

### 9.7. Mục tiêu

Đảm bảo khách hàng có trải nghiệm thuận tiện,
thống nhất và dễ sử dụng khi truy cập website
PH Store từ các thiết bị phổ biến.

### 9.8. Tài liệu tham khảo

- https://getbootstrap.com/docs/5.3/layout/breakpoints/

## 10. Mức độ ưu tiên thiết kế giao diện

| Mã | Tên trang | Mức độ ưu tiên |
|---|---|---|
| P01 | Trang chủ | Rất cao |
| P02 | Danh sách sản phẩm | Rất cao |
| P03 | Chi tiết sản phẩm | Rất cao |
| P06 | Giỏ hàng | Cao |
| P04 | Đăng nhập | Cao |
| P05 | Đăng ký | Cao |
| P07 | Liên hệ cửa hàng | Trung bình |

## 11. Lịch sử điều chỉnh

### Ngày 18/12/2026

- Loại bỏ trang sản phẩm yêu thích.
- Loại bỏ biểu tượng yêu thích trên thanh điều hướng.
- Đơn giản hóa bố cục giỏ hàng.
- Loại bỏ chức năng tăng giảm số lượng.
- Bổ sung trạng thái giỏ hàng trống.
- Bổ sung trạng thái sản phẩm hết hàng.
- Bổ sung xác nhận xóa sản phẩm.
- Thống nhất quyền truy cập giỏ hàng.
- Cập nhật bố cục Responsive cho trang giỏ hàng.
- Đồng bộ cấu trúc website với phạm vi đồ án.
