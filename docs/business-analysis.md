
# PHÂN TÍCH NGHIỆP VỤ - PH STORE

## 1. Tổng quan

PH Store là website giới thiệu và hỗ trợ kinh doanh
điện thoại iPhone trực tuyến.

Hệ thống giúp khách hàng tìm kiếm, lựa chọn sản phẩm,
sử dụng giỏ hàng và liên hệ trực tiếp với cửa hàng
để mua sản phẩm.

Website tập trung vào trải nghiệm người dùng,
khả năng hiển thị thông tin sản phẩm và hỗ trợ
sử dụng trên nhiều thiết bị.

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
- Hỗ trợ khách hàng sử dụng giỏ hàng.
- Đơn giản hóa quá trình liên hệ mua hàng.
- Hỗ trợ chủ cửa hàng quản lý sản phẩm.
- Tối ưu trải nghiệm trên PC, Laptop, Tablet và Mobile.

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

Nếu không tìm thấy sản phẩm phù hợp, hệ thống
hiển thị thông báo và cho phép thay đổi bộ lọc.

### 5.2. Nghiệp vụ đăng ký tài khoản

1. Người dùng truy cập trang đăng ký.
2. Nhập thông tin tài khoản.
3. Hệ thống kiểm tra tính hợp lệ.
4. Hệ thống tạo tài khoản nếu thông tin hợp lệ.
5. Thông báo đăng ký thành công.
6. Điều hướng người dùng đến trang đăng nhập.

### 5.3. Nghiệp vụ đăng nhập và đăng xuất

1. Người dùng nhập thông tin đăng nhập.
2. Hệ thống kiểm tra thông tin.
3. Nếu hợp lệ, hệ thống cho phép đăng nhập.
4. Nếu không hợp lệ, hệ thống thông báo lỗi.
5. Khách hàng có thể đăng xuất khỏi hệ thống.

### 5.4. Nghiệp vụ giỏ hàng

#### a. Thêm sản phẩm vào giỏ hàng

1. Người dùng lựa chọn sản phẩm.
2. Nhấn nút Thêm vào giỏ hàng.
3. Hệ thống kiểm tra trạng thái đăng nhập.
4. Nếu chưa đăng nhập, yêu cầu người dùng đăng nhập.
5. Hệ thống kiểm tra tình trạng còn hàng.
6. Hệ thống kiểm tra sản phẩm đã có trong giỏ hàng.
7. Nếu hợp lệ, thêm sản phẩm vào giỏ hàng.
8. Thông báo kết quả cho khách hàng.

#### b. Quản lý giỏ hàng

1. Khách hàng truy cập trang giỏ hàng.
2. Hệ thống hiển thị danh sách sản phẩm.
3. Khách hàng xem thông tin và giá bán từng sản phẩm.
4. Khách hàng chọn hoặc bỏ chọn sản phẩm.
5. Hệ thống cập nhật tổng giá trị các sản phẩm
   còn hàng được chọn.
6. Khách hàng có thể xóa một hoặc nhiều sản phẩm.
7. Hệ thống yêu cầu xác nhận trước khi xóa.
8. Hệ thống cập nhật lại giỏ hàng.

#### c. Giỏ hàng trống

Khi khách hàng chưa thêm sản phẩm hoặc đã xóa hết
sản phẩm trong giỏ hàng, hệ thống:

- Hiển thị thông báo giỏ hàng đang trống.
- Hiển thị nút Tiếp tục mua sắm.
- Gợi ý các sản phẩm còn hàng.

#### d. Sản phẩm hết hàng trong giỏ hàng

Nếu sản phẩm đã được thêm vào giỏ hàng nhưng
sau đó hết hàng, hệ thống:

- Hiển thị trạng thái hết hàng.
- Không cho phép chọn sản phẩm để liên hệ mua.
- Không tính sản phẩm vào tổng tiền.
- Cho phép khách hàng xóa sản phẩm khỏi giỏ hàng.

#### e. Nguyên tắc quản lý giỏ hàng

- Mỗi mã sản phẩm tương ứng với một chiếc iPhone.
- Mỗi mã sản phẩm chỉ xuất hiện một lần trong giỏ hàng.
- Không hỗ trợ tăng hoặc giảm số lượng.
- Khách hàng có thể thêm nhiều máy có mã khác nhau.
- Giỏ hàng không đồng nghĩa với việc đặt hàng.
- Thêm sản phẩm vào giỏ hàng không giữ chỗ sản phẩm.
- Giá bán và tình trạng hàng được cập nhật theo
  dữ liệu hiện tại của hệ thống.

### 5.5. Nghiệp vụ liên hệ mua hàng

1. Người dùng lựa chọn sản phẩm muốn mua.
2. Nhấn nút Liên hệ mua hàng.
3. Lựa chọn phương thức liên hệ:

   - Gọi điện.
   - SMS.
   - Zalo.
   - Facebook.

4. Hệ thống hỗ trợ chuyển đến phương thức liên hệ.
5. Khách hàng và cửa hàng trao đổi trực tiếp.
6. Cửa hàng xác nhận tình trạng sản phẩm và giao dịch.

Người dùng có thể liên hệ trực tiếp từ trang
chi tiết sản phẩm mà không cần đăng nhập.

Khi liên hệ từ giỏ hàng, khách hàng phải chọn
ít nhất một sản phẩm còn hàng.

Website không thực hiện thanh toán trực tuyến
và không quản lý đơn hàng.

### 5.6. Nghiệp vụ quản lý sản phẩm

1. Quản trị viên đăng nhập trang quản trị.
2. Truy cập chức năng quản lý sản phẩm.
3. Thực hiện thêm, sửa, xóa hoặc ẩn sản phẩm.
4. Cập nhật thông tin và hình ảnh sản phẩm.
5. Cập nhật giá bán và tình trạng hàng.
6. Hệ thống kiểm tra và lưu thông tin.
7. Website hiển thị thông tin sản phẩm đã cập nhật.

Thông tin của mỗi sản phẩm bao gồm:

- Mã sản phẩm.
- Tên sản phẩm.
- Danh mục hoặc dòng iPhone.
- Dung lượng.
- Màu sắc.
- Tình trạng ngoại hình.
- Tình trạng pin.
- Giá bán.
- Hình ảnh sản phẩm.
- Thông tin bảo hành.
- Mô tả sản phẩm.
- Thông số kỹ thuật.
- Tình trạng còn hàng hoặc hết hàng.
- Trạng thái hiển thị.

Quản trị viên có thể quản lý danh mục để phân loại
và tổ chức danh sách sản phẩm.

### 5.7. Nghiệp vụ quản lý tài khoản

1. Quản trị viên đăng nhập trang quản trị.
2. Xem danh sách tài khoản khách hàng.
3. Xem thông tin tài khoản.
4. Khóa hoặc mở khóa tài khoản khi cần thiết.

## 6. Quy tắc nghiệp vụ (Business Rules)

| Mã | Quy tắc nghiệp vụ |
|---|---|
| BR01 | Tên đăng nhập không được trùng lặp |
| BR02 | Khách hàng phải đăng nhập để sử dụng giỏ hàng |
| BR05 | Giá bán sản phẩm phải lớn hơn 0 |
| BR06 | Mỗi mã sản phẩm chỉ xuất hiện một lần trong giỏ hàng của một khách hàng |
| BR07 | Sản phẩm hết hàng không được thêm vào giỏ hàng |
| BR08 | Chỉ quản trị viên được quản lý sản phẩm |
| BR09 | Khách hàng không được truy cập trang quản trị |
| BR10 | Liên hệ mua hàng không đồng nghĩa với giao dịch thành công |
| BR11 | Mỗi chiếc iPhone có một mã sản phẩm riêng biệt |
| BR12 | Tổng tiền chỉ tính các sản phẩm còn hàng và được chọn |
| BR13 | Thêm sản phẩm vào giỏ hàng không làm thay đổi tình trạng tồn kho |
| BR14 | Hệ thống phải xác nhận trước khi xóa sản phẩm khỏi giỏ hàng |

Ghi chú: BR03 và BR04 đã được loại bỏ cùng với
chức năng sản phẩm yêu thích.

Các mã nghiệp vụ cũ được giữ lại để thuận tiện
theo dõi lịch sử điều chỉnh.

## 7. Phạm vi nghiệp vụ

### 7.1. Trong phạm vi

- Quản lý tài khoản.
- Hiển thị sản phẩm.
- Tìm kiếm và lọc sản phẩm.
- Quản lý giỏ hàng.
- Liên hệ mua hàng.
- Quản trị sản phẩm.
- Quản trị danh mục.
- Quản trị tài khoản khách hàng.
- Hiển thị giao diện đa thiết bị.

### 7.2. Ngoài phạm vi

- Sản phẩm yêu thích.
- Bình luận và đánh giá sản phẩm.
- Thanh toán trực tuyến.
- Quản lý đơn hàng.
- Quản lý vận chuyển.
- Thống kê doanh thu.
- Tính toán trả góp.
- Quản lý nghiệp vụ thu cũ đổi mới.
- Trí tuệ nhân tạo.
- Các nghiệp vụ kinh doanh phức tạp.

## 8. Kết luận

Hệ thống PH Store tập trung vào các nghiệp vụ
cốt lõi của website giới thiệu và kinh doanh điện thoại.

Ưu tiên giao diện hiện đại, dễ sử dụng, thao tác
đơn giản và khả năng ứng dụng trong thực tế.

Giỏ hàng hỗ trợ khách hàng tập hợp các sản phẩm
quan tâm trước khi liên hệ trực tiếp với cửa hàng.

Phạm vi nghiệp vụ được thu gọn nhằm đảm bảo
chất lượng sản phẩm và phù hợp với thời gian
thực hiện đồ án trong 7 tuần.

## 9. Lịch sử điều chỉnh

### Ngày 18/12/2026

- Loại bỏ chức năng sản phẩm yêu thích.
- Đơn giản hóa nghiệp vụ giỏ hàng.
- Quản lý mỗi chiếc iPhone bằng một mã sản phẩm riêng.
- Loại bỏ chức năng tăng giảm số lượng trong giỏ hàng.
- Bổ sung chức năng chọn và bỏ chọn sản phẩm.
- Bổ sung xác nhận xóa sản phẩm.
- Bổ sung trạng thái giỏ hàng trống.
- Bổ sung xử lý sản phẩm hết hàng trong giỏ hàng.
- Đồng bộ nghiệp vụ với thiết kế UI/UX.
