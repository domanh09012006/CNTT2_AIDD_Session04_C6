# Lời giao cho từng bước

Họ tên: Đỗ Đức Mạnh
Lớp: HN_KS24_CNTT2

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Bổ sung tùy chọn `--han <YYYY-MM-DD>` ở cuối lệnh `add` trong `todo.js` để thêm công việc có hạn hoàn thành, lưu thêm trường `due` vào `todos.json` và in ra `Đã thêm #<số>: <tên việc> (hạn <ngày>)`.

Bối cảnh: App Todo chạy bằng Node 22 (JavaScript) trong terminal với `todo.js` ở thư mục gốc, dùng `node:fs` và `node:path`, lưu dữ liệu trong `todos.json` cùng thư mục dạng `{ nextId, tasks }` với mỗi việc là `{ id, title, done }`. Hiện có ba lệnh `add "<tên việc>"` (`Đã thêm #<số>: <tên việc>`), `list`, `done <số>`. Theo `HOP_DONG_V2.md`, tùy chọn `--han <ngày>` luôn đặt ở cuối lệnh `add` và phần đứng trước nó là tên việc (có thể nhiều từ không cần dấu nháy); ngày phải theo mẫu `YYYY-MM-DD` và có thật trên lịch. Khi lệnh không làm được phải in đúng một dòng lý do ra `stderr`, thoát mã `1` và giữ nguyên `todos.json`.

Ràng buộc: Chỉ sửa `todo.js`, không sửa `HOP_DONG.md`, `HOP_DONG_V2.md`, `mau_du_lieu/todos_cu.json` hay tệp khác. Không cài gói npm ngoài. Không đổi tên hay vị trí `todos.json`. Nếu không có `--han` thì lệnh `add` chạy y như cũ và không thêm trường `due` vào object công việc. Nếu có `--han` thì phải kiểm tra: tên việc trước `--han` không rỗng, có giá trị sau `--han`, ngày đúng định dạng `YYYY-MM-DD` và tồn tại thật trên lịch (loại `2026-02-30`). Giữ nguyên hoàn toàn hành vi `list`, `done` và lệnh `add` không `--han`.

Tiêu chí hoàn thành:
- Có hạn với tên nhiều từ không nháy: chạy `node todo.js add Gửi lịch demo --han 2026-12-21` in ra chính xác `Đã thêm #1: Gửi lịch demo (hạn 2026-12-21)` (mã thoát `0`) và lưu `"due": "2026-12-21"` trong `todos.json`.
- Không dùng `--han`: chạy `node todo.js add "Đặt phòng họp"` in ra chính xác `Đã thêm #1: Đặt phòng họp` (mã thoát `0`) và object công việc trong `todos.json` không có trường `due`.
- Ngày sai định dạng hoặc không có thật trên lịch: chạy `node todo.js add "A" --han 20-12-2026` và `node todo.js add "A" --han 2026-02-30` đều in một dòng lý do trên `stderr`, thoát mã `1` và giữ nguyên `todos.json`.
- Thiếu giá trị sau `--han`: chạy `node todo.js add "A" --han` in một dòng lý do trên `stderr`, thoát mã `1` và giữ nguyên `todos.json`.
- Tên việc rỗng khi có `--han`: chạy `node todo.js add --han 2026-12-20` và `node todo.js add "   " --han 2026-12-20` đều in một dòng lý do trên `stderr`, thoát mã `1` và giữ nguyên `todos.json`.
- Ba lệnh cũ không đổi: với dữ liệu `mau_du_lieu/todos_cu.json`, chạy `node todo.js list` vẫn in đúng 3 dòng như cũ và chạy `node todo.js done 1` in `Đã xong #1: Đặt phòng họp` (mã thoát `0`).
```

## Bước 2

```text
Mục tiêu: Cập nhật lệnh `list` trong `todo.js` để hiển thị thêm `(hạn <ngày>)` ở cuối dòng cho những công việc có trường `due`, đồng thời giữ nguyên định dạng của việc không có hạn và dữ liệu cũ.

Bối cảnh: Bước 1 đã hoàn thành: lệnh `add` trong `todo.js` đã hỗ trợ `--han <YYYY-MM-DD>`, lưu thêm trường `due` vào `todos.json` cho việc có hạn và không thêm trường `due` cho việc không hạn. Hiện tại `list()` đang in mỗi việc dạng `#<số> [ ] <tên việc>` hoặc `#<số> [x] <tên việc>` (tăng dần theo `id`), và dữ liệu cũ `mau_du_lieu/todos_cu.json` không có trường `due`. Theo `HOP_DONG_V2.md`, khi `list` chạy, việc có hạn phải in `#<số> [ ] <tên việc> (hạn <ngày>)` (hoặc `[x]` nếu đã xong), còn việc không có `due` giữ nguyên như cũ.

Ràng buộc: Chỉ sửa `todo.js`, không sửa `HOP_DONG.md`, `HOP_DONG_V2.md`, `mau_du_lieu/todos_cu.json` hay tệp khác. Không cài gói npm ngoài. Không làm sập hoặc in `(hạn undefined)` khi công việc trong `todos.json` không có trường `due`. Lệnh `done` không được làm mất trường `due` của công việc có hạn. Giữ nguyên hành vi `add` (cả có và không có `--han`) và `done`.

Tiêu chí hoàn thành:
- Danh sách lẫn việc có hạn và không hạn: khi có việc `#1 [ ] A` hạn `2026-12-20` và `#2 [ ] B` không hạn, chạy `node todo.js list` in ra lần lượt 2 dòng `#1 [ ] A (hạn 2026-12-20)` và `#2 [ ] B` (mã thoát `0`).
- Việc đã xong vẫn hiển thị hạn và `done` giữ nguyên `due`: sau khi thêm việc `#1` hạn `2026-12-20` rồi chạy `node todo.js done 1`, chạy `node todo.js list` in ra `#1 [x] A (hạn 2026-12-20)` (mã thoát `0`) và trường `due` vẫn còn trong `todos.json`.
- Tương thích dữ liệu cũ `mau_du_lieu/todos_cu.json`: khi `todos.json` chứa dữ liệu từ `mau_du_lieu/todos_cu.json`, chạy `node todo.js list` in chính xác 3 dòng `#1 [ ] Đặt phòng họp`, `#2 [x] Gửi lịch demo`, `#3 [ ] Soát lại báo cáo tuần` (mã thoát `0`).
- Ba lệnh cũ và Bước 1 giữ nguyên: chạy `node todo.js add "A" --han 2026-12-20`, `node todo.js add "B"`, `node todo.js done 1` in đúng mẫu trước đó (mã thoát `0`) và `node kiem_tra.js 2` đạt toàn bộ 14/14 tình huống.
```

## Bước 3

```text
Mục tiêu: Bổ sung lệnh `due [<ngày>]` vào `todo.js` để liệt kê các công việc chưa xong có hạn đến hoặc trước `<ngày>` (mặc định hôm nay theo giờ máy), sắp xếp theo hạn tăng dần và đánh dấu quá hạn theo `HOP_DONG_V2.md`.

Bối cảnh: Bước 1 và Bước 2 đã hoàn thành: trong `todo.js`, `add --han <YYYY-MM-DD>` đã lưu trường `due` cho công việc có hạn (và `parseValidDate` đã kiểm tra ngày hợp lệ có thật trên lịch), còn `list` đã hiển thị `(hạn <ngày>)` cho việc có hạn và giữ nguyên định dạng cho việc không hạn cũng như dữ liệu cũ `mau_du_lieu/todos_cu.json`. Theo `HOP_DONG_V2.md`, lệnh mới `node todo.js due [<ngày>]` lọc các việc chưa xong (`!done`), có `due` và `due <= <ngày>` (nếu không truyền `<ngày>` thì dùng ngày hôm nay theo giờ địa phương của máy, dạng `YYYY-MM-DD`); sắp xếp hạn tăng dần, cùng hạn thì `id` nhỏ trước; nếu `due < <ngày>` thì gắn `, quá hạn` trước dấu đóng ngoặc thành `#<số> [ ] <tên việc> (hạn <ngày>, quá hạn)`; nếu không có việc nào khớp thì in `Không có việc đến hạn.` và thoát mã `0`; nếu `<ngày>` sai định dạng hoặc không có thật thì in một dòng lý do ra `stderr` và thoát mã `1`.

Ràng buộc: Chỉ sửa `todo.js`, không sửa `HOP_DONG.md`, `HOP_DONG_V2.md`, `mau_du_lieu/todos_cu.json` hay tệp khác. Không cài gói npm ngoài. Lệnh `due` chỉ đọc, tuyệt đối không ghi hay làm thay đổi `todos.json`. Khi không truyền `<ngày>`, phải lấy ngày hôm nay theo giờ địa phương (`getFullYear()`, `getMonth() + 1`, `getDate()`), tuyệt đối không dùng `toISOString().slice(0, 10)` gây lệch múi giờ UTC. Khi truyền `<ngày>` sai định dạng hoặc không có thật trên lịch (hoặc truyền dư tham số), phải in đúng một dòng lý do ra `stderr` và thoát mã `1`. Giữ nguyên hoàn toàn hành vi `add`, `list`, `done`.

Tiêu chí hoàn thành:
- Lọc, sắp xếp và đánh dấu quá hạn: với các việc chưa xong hạn `2026-12-18` (`#1`, `#4`), `2026-12-20` (`#2`), `2026-12-30` (`#5`), việc không hạn (`#3`) và việc đã xong (`#6`), chạy `node todo.js due 2026-12-20` in ra lần lượt 3 dòng `#1 [ ] Nộp báo cáo (hạn 2026-12-18, quá hạn)`, `#4 [ ] Đặt vé (hạn 2026-12-18, quá hạn)`, `#2 [ ] Họp nhóm (hạn 2026-12-20)` (mã thoát `0`).
- Không có việc đến hạn: khi mọi việc đều không có hạn, đã xong hoặc có hạn sau mốc kiểm tra, chạy `node todo.js due 2026-12-01` in ra chính xác `Không có việc đến hạn.` và thoát mã `0`.
- Mặc định ngày hôm nay theo giờ máy: khi có việc `#1` hạn đúng ngày hôm nay (giờ địa phương) và việc `#2` hạn `2999-01-01`, chạy `node todo.js due` in ra đúng một dòng `#1 [ ] Hôm nay (hạn <hôm nay>)` và thoát mã `0`.
- Ngày sai định dạng hoặc không có thật: chạy `node todo.js due 2026-13-40` và `node todo.js due abc` đều in đúng một dòng lý do trên `stderr`, thoát mã `1` và giữ nguyên `todos.json`.
- Lệnh `due` chỉ đọc dữ liệu: sau khi chạy `node todo.js due 2026-12-31` (hoặc `node todo.js due`), nội dung tệp `todos.json` giữ nguyên từng byte so với trước khi chạy.
- Tương thích dữ liệu cũ và các lệnh trước đó: với dữ liệu `mau_du_lieu/todos_cu.json`, chạy `node todo.js due 2026-12-31` in `Không có việc đến hạn.`, `node todo.js list` vẫn in nguyên 3 dòng cũ và `node kiem_tra.js 3` đạt toàn bộ 20/20 tình huống.
```
