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
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```
