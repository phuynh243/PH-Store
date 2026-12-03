# SITEMAP - WEBSITE PH STORE

## 1. Thông tin chung

- Dự án: PH Store
- Ngày thực hiện: 03/12/2026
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
    B --> B6[Sản phẩm yêu thích]
    B --> B7[Giỏ hàng]
    B --> B8[Liên hệ cửa hàng]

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
| P03 | Chi tiết sản phẩm | /products/slug/ |
| P04 | Đăng nhập | /login/ |
| P05 | Đăng ký | /register/ |
| P06 | Sản phẩm yêu thích | /favorites/ |
| P07 | Giỏ hàng | /cart/ |
| P08 | Liên hệ cửa hàng | /contact/ |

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

### 5.2. Danh sách sản phẩm

- Hiển thị danh sách điện thoại iPhone.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo dòng máy và giá bán.
- Hiển thị hình ảnh, giá bán và tình trạng hàng.
- Điều hướng đến trang chi tiết sản phẩm.

### 5.3. Chi tiết sản phẩm

- Hiển thị hình ảnh sản phẩm.
- Hiển thị tên và giá bán.
- Hiển thị dung lượng và màu sắc.
- Hiển thị tình trạng pin và ngoại hình.
- Hiển thị thông tin bảo hành.
- Hiển thị mô tả sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Thêm sản phẩm vào danh sách yêu thích.
- Liên hệ mua hàng.

### 5.4. Trang đăng nhập

- Nhập tên đăng nhập.
- Nhập mật khẩu.
- Kiểm tra thông tin đăng nhập.
- Thông báo kết quả đăng nhập.

### 5.5. Trang đăng ký

- Nhập thông tin tài khoản.
- Kiểm tra tính hợp lệ của dữ liệu.
- Tạo tài khoản khách hàng.

### 5.6. Trang sản phẩm yêu thích

- Hiển thị danh sách sản phẩm đã lưu.
- Xóa sản phẩm khỏi danh sách.
- Điều hướng đến trang chi tiết sản phẩm.

### 5.7. Trang giỏ hàng

- Hiển thị sản phẩm trong giỏ hàng.
- Hiển thị giá bán và số lượng.
- Cập nhật số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Hiển thị tổng giá trị giỏ hàng.
- Liên hệ cửa hàng để mua hàng.

### 5.8. Trang liên hệ

- Hiển thị địa chỉ cửa hàng.
- Hiển thị số điện thoại.
- Hỗ trợ gọi điện và SMS.
- Hỗ trợ liên hệ qua Zalo và Facebook.

### 5.9. Trang quản trị

- Đăng nhập quản trị viên.
- Thêm, sửa, xóa và ẩn sản phẩm.
- Quản lý danh mục sản phẩm.
- Quản lý hình ảnh và giá bán.
- Cập nhật tình trạng hàng.
- Quản lý tài khoản khách hàng.

## 6. Phân quyền truy cập

| Trang | Khách vãng lai | Khách hàng | Admin |
|---|---|---|---|
| Trang chủ | Có | Có | Có |
| Danh sách sản phẩm | Có | Có | Có |
| Chi tiết sản phẩm | Có | Có | Có |
| Đăng nhập | Có | Không cần | Không cần |
| Đăng ký | Có | Không cần | Không cần |
| Sản phẩm yêu thích | Không | Có | Không yêu cầu |
| Giỏ hàng | Không | Có | Không yêu cầu |
| Liên hệ | Có | Có | Có |
| Trang quản trị | Không | Không | Có |

## 7. Cấu trúc thanh điều hướng

### Header

- Logo PH Store.
- Trang chủ.
- Sản phẩm.
- Liên hệ.
- Thanh tìm kiếm.
- Biểu tượng tài khoản.
- Biểu tượng yêu thích.
- Biểu tượng giỏ hàng.

### Footer

- Thông tin cửa hàng.
- Địa chỉ cửa hàng.
- Số điện thoại.
- Liên kết Facebook.
- Liên kết Zalo.
- Thông tin bảo hành.

## 8. Nguyên tắc thiết kế

- Hạn chế số lượng trang không cần thiết.
- Điều hướng đơn giản và dễ hiểu.
- Không bắt buộc đăng nhập để xem sản phẩm.
- Yêu cầu đăng nhập khi lưu sản phẩm yêu thích
  hoặc sử dụng giỏ hàng.
- Tách biệt giao diện khách hàng và quản trị viên.
- Tối ưu trải nghiệm trên thiết bị di động.

## 9. Thiết kế giao diện đa thiết bị (Responsive Web Design)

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

### 9.4. Công nghệ hỗ trợ

- Bootstrap Responsive Grid System.
- CSS Media Queries.
- CSS Flexbox và Grid.
- Responsive Images.

### 9.5. Kiểm thử giao diện

- Kiểm thử trên nhiều kích thước màn hình.
- Kiểm thử trên Chrome, Edge, Safari và Firefox.
- Kiểm thử thao tác tìm kiếm sản phẩm.
- Kiểm thử đăng nhập, yêu thích và giỏ hàng.
- Kiểm thử các phương thức liên hệ mua hàng.
- Kiểm tra khả năng thao tác bằng cảm ứng.

### 9.6. Mục tiêu

Đảm bảo khách hàng có trải nghiệm thuận tiện,
thống nhất và dễ sử dụng khi truy cập website
PH Store từ bất kỳ thiết bị phổ biến nào.

### 9.7. Tài liệu tham khảo

- https://getbootstrap.com/docs/5.3/layout/breakpoints/
