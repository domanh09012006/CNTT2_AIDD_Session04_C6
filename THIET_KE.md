# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: Đỗ Đức Mạnh
Lớp: HN_KS24_CNTT2

Đọc `HOP_DONG_V2.md` trước. Điền cả bốn mục. Mục 1 và 2 viết **trước khi giao bất cứ việc gì** cho agent.

## 1. Khung tổng cho cả tính năng

Khung này nói về tính năng nhìn từ xa (chưa tách bước). Tiêu chí hoàn thành 6 đến 10 gạch, mỗi gạch là một lệnh cộng kết quả mong đợi, phải có cả dữ liệu cũ và các trường hợp lỗi.

```text
Mục tiêu: Bổ sung tính năng "hạn của việc" vào app Todo trong `todo.js` theo `HOP_DONG_V2.md`, gồm tùy chọn `--han <YYYY-MM-DD>` cho lệnh `add`, hiển thị hạn khi `list`, và lệnh mới `due [<ngày>]` lọc các việc chưa xong đến hạn hoặc quá hạn.

Bối cảnh: App Todo chạy bằng Node 22 (JavaScript) trong terminal với cú pháp `node todo.js <lệnh> [tham số]`. Tệp chạy chính là `todo.js` ở thư mục gốc, dùng hai mô-đun có sẵn `node:fs` và `node:path`, lưu dữ liệu trong `todos.json` cùng thư mục dạng `{ nextId, tasks }` với mỗi phần tử là `{ id, title, done }` (dữ liệu cũ như `mau_du_lieu/todos_cu.json` không có trường `due`). Hiện có ba lệnh: `add "<tên việc>"` (`Đã thêm #<số>: <tên việc>`), `list` (`#<số> [ ] <tên việc>` hoặc `#<số> [x] <tên việc>`, rỗng in `Chưa có việc nào.`), và `done <số>` (`Đã xong #<số>: <tên việc>`). Theo `HOP_DONG_V2.md`, ngày luôn có dạng `YYYY-MM-DD` và phải có thật trên lịch; việc thêm có `--han <ngày>` lưu thêm trường chuỗi `due`, còn việc không `--han` không có trường `due`. Khi lệnh không làm được phải in đúng một dòng lý do ra `stderr`, thoát mã `1` và giữ nguyên `todos.json`.

Ràng buộc: Chỉ sửa tệp `todo.js`, không sửa `HOP_DONG.md`, `HOP_DONG_V2.md`, `mau_du_lieu/todos_cu.json` hay các tệp khác. Chỉ dùng Node.js thuần (`node:fs`, `node:path`), tuyệt đối không cài gói npm ngoài. Tùy chọn `--han <ngày>` luôn nằm ở cuối lệnh `add`; không có `--han` thì giữ nguyên hành vi cũ và không lưu trường `due`. Phải kiểm tra ngày hợp lệ có thật trên lịch (tránh `new Date()` tự tràn ngày như `2026-02-30` và tránh lệch múi giờ UTC khi lấy ngày hôm nay của máy). Đọc/in dữ liệu cũ không có `due` giữ nguyên như bản cũ; lệnh `done` không làm mất `due`. Lệnh `due` chỉ đọc, tuyệt đối không ghi dữ liệu. Giữ nguyên hoàn toàn hành vi ba lệnh cũ (`add`, `list`, `done`).

Tiêu chí hoàn thành:
- Thêm việc có hạn (nhiều từ không dấu nháy): chạy `node todo.js add Gửi lịch demo --han 2026-12-21` in ra `Đã thêm #1: Gửi lịch demo (hạn 2026-12-21)` (mã thoát `0`) và lưu `"due": "2026-12-21"` trong `todos.json`.
- Thêm việc không có `--han`: chạy `node todo.js add "Đặt phòng họp"` in ra `Đã thêm #1: Đặt phòng họp` (mã thoát `0`) và công việc trong `todos.json` không có trường `due`.
- Lỗi ở lệnh `add --han`: chạy `node todo.js add "A" --han 20-12-2026`, `node todo.js add "A" --han 2026-02-30`, `node todo.js add "A" --han` và `node todo.js add --han 2026-12-20` đều in một dòng lý do trên `stderr`, thoát mã `1` và giữ nguyên `todos.json`.
- Lệnh `list` hiện hạn và giữ tương thích dữ liệu cũ: khi có việc `#1 [x] A` hạn `2026-12-20` và `#2 [ ] B` không hạn, `node todo.js list` in `#1 [x] A (hạn 2026-12-20)` và `#2 [ ] B`; với `mau_du_lieu/todos_cu.json`, `node todo.js list` in nguyên 3 dòng như bản cũ (mã thoát `0`).
- Lệnh `due <ngày>` lọc, sắp xếp và đánh dấu quá hạn: với các việc chưa xong hạn `2026-12-18` (`#1`, `#4`), `2026-12-20` (`#2`), `2026-12-30` (`#5`), việc không hạn (`#3`) và việc đã xong (`#6`), `node todo.js due 2026-12-20` in lần lượt `#1 [ ] Nộp báo cáo (hạn 2026-12-18, quá hạn)`, `#4 [ ] Đặt vé (hạn 2026-12-18, quá hạn)`, `#2 [ ] Họp nhóm (hạn 2026-12-20)` (mã thoát `0`).
- Lệnh `due` không có việc khớp và mặc định hôm nay: khi không có việc hạn `<= 2026-12-01`, `node todo.js due 2026-12-01` in `Không có việc đến hạn.` (mã thoát `0`); chạy `node todo.js due` lấy đúng ngày hôm nay của máy và không sửa `todos.json`.
- Lỗi ở lệnh `due`: chạy `node todo.js due 2026-13-40` hoặc `node todo.js due abc` đều in đúng một dòng lý do trên `stderr`, thoát mã `1` và giữ nguyên `todos.json`.
- Ba lệnh cũ giữ nguyên hành vi và giữ `due` khi `done`: trên việc có hạn `#1`, `node todo.js done 1` in `Đã xong #1: A` (mã thoát `0`) và giữ nguyên `"due"` trong `todos.json`; chạy `node todo.js add "A"`, `node todo.js list`, `node todo.js done 1` không `--han` in như bản cũ.
```

## 2. Chia thành ba bước

Mỗi bước phải: (a) làm xong thì app **vẫn chạy được** và kiểm được ngay, (b) nhỏ đủ để đọc hết diff trong vài phút, (c) có lệnh kiểm riêng. Bước sau dựa trên bước trước.

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Thêm tùy chọn `--han <YYYY-MM-DD>` ở cuối lệnh `add` (hỗ trợ tên nhiều từ không dấu nháy, kiểm tra ngày hợp lệ có thật trên lịch, lưu `due` vào `todos.json`; lỗi in 1 dòng ra `stderr`, thoát mã `1` và giữ nguyên dữ liệu). | Chạy `node kiem_tra.js 1` (đạt `10/10` nhóm 0 & 1); `node todo.js add "Đặt phòng họp" --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)`; `node todo.js add "A" --han 2026-02-30` thoát mã `1`; `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` rỗng. | Đây là bước tạo dữ liệu `due` đầu vào; sau khi xong, `add` không `--han`, `list` và `done` vẫn chạy ổn định và có sẵn dữ liệu thật để bước 2 kiểm tra hiển thị. |
| 2 | Cập nhật lệnh `list` hiển thị thêm `(hạn <ngày>)` cho việc có trường `due` (cả `[ ]` và `[x]`), giữ nguyên định dạng in của việc không hạn và đọc đúng dữ liệu cũ `mau_du_lieu/todos_cu.json`. | Chạy `node kiem_tra.js 2` (đạt `14/14` nhóm 0, 1, 2); `node todo.js list` in `#1 [ ] A (hạn 2026-12-20)` và `#2 [ ] B`; với `todos_cu.json`, `node todo.js list` in đúng 3 dòng cũ; `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` rỗng. | Cần có dữ liệu mang trường `due` từ bước 1 để kiểm chứng việc hiển thị hạn của `list` và đảm bảo tương thích ngược với dữ liệu cũ trước khi làm lệnh `due`. |
| 3 | Thêm lệnh `due [<ngày>]` lọc việc chưa xong có hạn `<= <ngày>` (mặc định hôm nay theo giờ máy), xếp hạn tăng dần rồi `id` tăng dần, thêm `, quá hạn` nếu hạn `< <ngày>`, in `Không có việc đến hạn.` khi rỗng, lỗi ngày thoát mã `1`, chỉ đọc. | Chạy `node kiem_tra.js 3` (đạt `20/20`); `node todo.js due 2026-12-20` in đúng danh sách xếp hạn/đánh dấu quá hạn; `node todo.js due 2026-13-40` thoát mã `1`; `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` rỗng. | Lệnh `due` phụ thuộc vào trường `due` (bước 1) và định dạng dòng có hạn (bước 2), đặt cuối để hai bước trước đã ổn định hoàn toàn. |

## 3. Cách giao cho Antigravity cho từng bước

Với mỗi bước chọn **chế độ** (Fast hay Planning) và **mức hỏi trước** (xin duyệt từng lệnh, duyệt từng thay đổi tệp), kèm lý do ngắn. Bước nào dễ lệch hơn thì cần duyệt kỹ hơn.

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Fast | Duyệt từng thay đổi tệp và hỏi trước khi chạy lệnh terminal | Phạm vi nhỏ gọn trong `add()` và hàm kiểm tra ngày của `todo.js`, nhưng vẫn cần duyệt diff để chắc chắn kiểm tra đúng ngày có thật trên lịch và không làm hỏng `add` không `--han`. |
| 2 | Fast | Duyệt từng thay đổi tệp và hỏi trước khi chạy lệnh terminal | Sửa đổi rất ngắn ở hàm `list()`, dùng Fast cho nhanh gọn nhưng vẫn duyệt diff để bảo vệ định dạng của dữ liệu cũ không có `due`. |
| 3 | Planning | Duyệt kế hoạch trước khi sửa, duyệt từng thay đổi tệp và hỏi trước khi chạy lệnh terminal | Lệnh `due` nhiều quy tắc phối hợp (lọc, sắp xếp 2 mức, đánh dấu quá hạn, ngày hôm nay theo giờ địa phương, chỉ đọc); dùng Planning để chốt thuật toán trước khi sửa code. |

## 4. Rủi ro đoán trước

Ghi **ít nhất 4 chỗ** bạn đoán agent dễ làm sai hoặc làm thừa trong tính năng này, và cách bạn sẽ phát hiện từng chỗ (lệnh nào, thấy gì). Cuối bài, bạn so với thực tế ở `TONG_KET.md`.

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Ngày đúng định dạng `YYYY-MM-DD` nhưng không có thật trên lịch (như `2026-02-30`) | Nếu chỉ kiểm tra regex hoặc gọi `new Date('2026-02-30')`, JS tự tràn sang tháng 3 thay vì báo lỗi. | Chạy `node todo.js add "A" --han 2026-02-30` và `node todo.js due 2026-02-30`: phải in 1 dòng lỗi trên `stderr`, thoát mã `1` và không đổi `todos.json`. |
| Lệch múi giờ khi dùng `new Date().toISOString().slice(0, 10)` cho ngày hôm nay | `toISOString()` lấy theo UTC nên ở Việt Nam (UTC+7) trước 07:00 sáng có thể ra ngày hôm qua, làm lệch mốc quá hạn của `due`. | Chạy `node todo.js due` khi có việc hạn đúng ngày hôm nay theo giờ máy và kiểm tra `node kiem_tra.js 3` (ca `due không đưa ngày: dùng ngày hôm nay của máy`). |
| Cho phép thêm việc có tên rỗng khi người dùng chỉ truyền `--han <ngày>` | Khi tách tham số theo cờ `--han`, dễ chỉ kiểm tra chuỗi ngày mà quên kiểm tra phần tên đứng trước `--han` có rỗng hoặc toàn khoảng trắng không. | Chạy `node todo.js add --han 2026-12-20` hoặc `node todo.js add "   " --han 2026-12-20`: phải in 1 dòng lỗi (`Tên việc không được rỗng.`), thoát mã `1` và giữ nguyên `todos.json`. |
| Làm sai định dạng in hoặc sập khi đọc dữ liệu cũ `mau_du_lieu/todos_cu.json` (thiếu trường `due`) | Nếu `list` mặc định ghép `(hạn ${t.due})` khi `t.due` không tồn tại sẽ in `(hạn undefined)`, phá vỡ tương thích ngược. | Sao chép `mau_du_lieu/todos_cu.json` sang `todos.json`, chạy `node todo.js list > ../ban_sau_b2.txt` rồi chạy `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` (phải không in gì) và `node kiem_tra.js 2`. |
| Thêm tệp/log thừa hoặc làm mất trường `due` khi chạy `done` | Agent hay tự tạo `README.md`, để sót `console.log` gỡ lỗi hoặc ghi đè object task làm mất `due`. | Chạy `git status --short` (chỉ có `M todo.js`), chạy `node kiem_tra.js 2` (ca `done trên dữ liệu có hạn không làm mất hạn`) và đọc trực tiếp `git diff`. |
