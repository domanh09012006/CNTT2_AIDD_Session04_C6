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
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```

## Bước 3

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```
