# PHÂN TÍCH NGHIỆP VỤ - PH STORE

## 1. Tổng quan

PH Store là website giới thiệu và hỗ trợ kinh doanh
điện thoại iPhone trực tuyến.

Hệ thống giúp khách hàng tìm kiếm, lựa chọn, lưu
sản phẩm yêu thích, sử dụng giỏ hàng và liên hệ
trực tiếp với cửa hàng để mua sản phẩm.

## 2. Phân tích hiện trạng

### 2.1. Hình thức kinh doanh hiện tại

- Bán điện thoại trực tiếp tại cửa hàng.
- Đăng bài giới thiệu sản phẩm trên Facebook.
- Tư vấn khách hàng qua tin nhắn và điện thoại.
- Cập nhật thông tin sản phẩm thủ công.

### 2.2. Hạn chế

- Thông tin sản phẩm nằm rải rác trên các bài đăng.
- Khách hàng khó tìm kiếm sản phẩm theo nhu cầu.
- Khách hàng phải liên hệ để hỏi thông tin sản phẩm.
- Chưa có hệ thống giới thiệu sản phẩm tập trung.
- Việc cập nhật giá bán chưa được tối ưu.

## 3. Giải pháp đề xuất

Xây dựng website PH Store nhằm:

- Tập trung thông tin sản phẩm tại một website.
- Hỗ trợ tìm kiếm và lọc sản phẩm.
- Cung cấp hình ảnh và thông tin sản phẩm rõ ràng.
- Cho phép khách hàng lưu sản phẩm yêu thích.
- Hỗ trợ khách hàng sử dụng giỏ hàng.
- Đơn giản hóa quá trình liên hệ mua hàng.
- Hỗ trợ chủ cửa hàng quản lý sản phẩm.

## 4. Đối tượng sử dụng (Actor)

| Mã | Đối tượng | Mô tả |
|---|---|---|
| ACT01 | Khách vãng lai | Người truy cập chưa đăng nhập |
| ACT02 | Khách hàng | Người dùng đã đăng nhập |
| ACT03 | Quản trị viên | Người quản lý hệ thống |

## 5. Phân tích quy trình nghiệp vụ

### 5.1. Nghiệp vụ xem và tìm kiếm sản phẩm

1. Người dùng truy cập website.
2. Hệ thống hiển thị danh sách sản phẩm.
3. Người dùng tìm kiếm hoặc lọc sản phẩm.
4. Người dùng lựa chọn sản phẩm.
5. Hệ thống hiển thị thông tin chi tiết.

### 5.2. Nghiệp vụ đăng ký tài khoản

1. Người dùng truy cập trang đăng ký.
2. Nhập thông tin tài khoản.
3. Hệ thống kiểm tra tính hợp lệ.
4. Hệ thống tạo tài khoản nếu thông tin hợp lệ.
5. Thông báo đăng ký thành công.

### 5.3. Nghiệp vụ đăng nhập

1. Người dùng nhập thông tin đăng nhập.
2. Hệ thống kiểm tra thông tin.
3. Nếu hợp lệ, hệ thống cho phép đăng nhập.
4. Nếu không hợp lệ, hệ thống thông báo lỗi.

### 5.4. Nghiệp vụ sản phẩm yêu thích

1. Khách hàng đăng nhập.
2. Khách hàng lựa chọn sản phẩm.
3. Nhấn biểu tượng yêu thích.
4. Hệ thống lưu sản phẩm vào danh sách yêu thích.
5. Khách hàng có thể xem hoặc xóa sản phẩm đã lưu.

### 5.5. Nghiệp vụ giỏ hàng

1. Khách hàng đăng nhập.
2. Khách hàng lựa chọn sản phẩm.
3. Thêm sản phẩm vào giỏ hàng.
4. Hệ thống cập nhật giỏ hàng.
5. Khách hàng có thể thay đổi số lượng hoặc xóa sản phẩm.
6. Hệ thống tính tổng giá trị giỏ hàng.

### 5.6. Nghiệp vụ liên hệ mua hàng

1. Người dùng lựa chọn sản phẩm muốn mua.
2. Nhấn nút Mua ngay hoặc Liên hệ mua hàng.
3. Lựa chọn phương thức liên hệ:

   - Gọi điện.
   - SMS.
   - Zalo.
   - Facebook.

4. Hệ thống hỗ trợ chuyển đến phương thức liên hệ.
5. Khách hàng và cửa hàng trao đổi trực tiếp.

Website không thực hiện thanh toán trực tuyến
và không quản lý đơn hàng.

### 5.7. Nghiệp vụ quản lý sản phẩm

1. Quản trị viên đăng nhập trang quản trị.
2. Truy cập chức năng quản lý sản phẩm.
3. Thực hiện thêm, sửa, xóa hoặc ẩn sản phẩm.
4. Cập nhật hình ảnh, giá bán và tình trạng hàng.
5. Hệ thống kiểm tra và lưu thông tin.
6. Website hiển thị thông tin sản phẩm đã cập nhật.

### 5.8. Nghiệp vụ quản lý tài khoản

1. Quản trị viên đăng nhập trang quản trị.
2. Xem danh sách tài khoản khách hàng.
3. Xem thông tin tài khoản.
4. Khóa hoặc mở khóa tài khoản khi cần thiết.

## 6. Quy tắc nghiệp vụ (Business Rules)

| Mã | Quy tắc nghiệp vụ |
|---|---|
| BR01 | Tên đăng nhập không được trùng lặp |
| BR02 | Khách hàng phải đăng nhập để sử dụng giỏ hàng |
| BR03 | Khách hàng phải đăng nhập để lưu sản phẩm yêu thích |
| BR04 | Một sản phẩm không được lưu trùng trong danh sách yêu thích |
| BR05 | Giá bán sản phẩm phải lớn hơn 0 |
| BR06 | Số lượng sản phẩm trong giỏ hàng phải lớn hơn 0 |
| BR07 | Sản phẩm hết hàng không được thêm vào giỏ hàng |
| BR08 | Chỉ quản trị viên được quản lý sản phẩm |
| BR09 | Khách hàng không được truy cập trang quản trị |
| BR10 | Liên hệ mua hàng không đồng nghĩa với giao dịch thành công |

## 7. Phạm vi nghiệp vụ

### 7.1. Trong phạm vi

- Quản lý tài khoản.
- Hiển thị sản phẩm.
- Tìm kiếm và lọc sản phẩm.
- Quản lý sản phẩm yêu thích.
- Quản lý giỏ hàng.
- Liên hệ mua hàng.
- Quản trị sản phẩm.
- Quản trị tài khoản khách hàng.

### 7.2. Ngoài phạm vi

- Bình luận và đánh giá sản phẩm.
- Thanh toán trực tuyến.
- Quản lý đơn hàng.
- Quản lý vận chuyển.
- Thống kê doanh thu.
- Tính toán trả góp.
- Trí tuệ nhân tạo.

## 8. Kết luận

Hệ thống PH Store tập trung vào các nghiệp vụ
cốt lõi của website giới thiệu và kinh doanh điện thoại.

Ưu tiên giao diện hiện đại, dễ sử dụng, thao tác
đơn giản và khả năng ứng dụng trong thực tế.

Phạm vi nghiệp vụ được thu gọn nhằm đảm bảo
chất lượng sản phẩm và phù hợp với thời gian
thực hiện đồ án trong 7 tuần.
