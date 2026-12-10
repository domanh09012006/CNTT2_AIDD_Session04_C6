# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: Đỗ Đức Mạnh
- Lớp: HN_KS24_CNTT2
- Ngày làm: 10/12/2026

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Fast, duyệt từng thay đổi tệp và hỏi trước khi chạy lệnh terminal

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | `10/10 tình huống đạt.` (nhóm 0: 3/3, nhóm 1: 7/7, exit `0`); hỏng (nếu có): Không có |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ có `todo.js` (`M todo.js`; `todo.js \| 48 ++++++++++++++++++++++++++++++++++++++++++++----`, `1 file changed, 44 insertions(+), 4 deletions(-)`) |
| Chạy thật | `node todo.js add Gửi lịch demo --han 2026-12-21`, `node todo.js add "A" --han 2026-02-30`, `node todo.js add --han 2026-12-20`, `node todo.js add "A" --han` | `Đã thêm #1: Gửi lịch demo (hạn 2026-12-21)` (exit `0`); các ca lỗi in 1 dòng (`Ngày không có thật trên lịch: "2026-02-30".`, `Tên việc không được rỗng.`, `Thiếu giá trị ngày sau --han.`), exit `1` |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Không in ra dòng khác biệt nào, mã thoát `0` (dữ liệu cũ `todos_cu.json` in nguyên vẹn) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Hàm `parseValidDate()` và logic `--han` trong `add()` của `todo.js` | Giữ | Đạt `10/10` ở `node kiem_tra.js 1`, kiểm tra lịch bằng `Date.UTC` tránh tràn ngày `2026-02-30`, giữ nguyên `add` không `--han` không có trường `due`. |
| Chỉ thay đổi duy nhất tệp `todo.js` | Giữ | Đúng phạm vi `HOP_DONG_V2.md`, không thêm tệp thừa, dữ liệu cũ `todos_cu.json` không bị ảnh hưởng. |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 10/10 | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Fast, duyệt từng thay đổi tệp và hỏi trước khi chạy lệnh terminal

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | `14/14 tình huống đạt.` (nhóm 0: 3/3, nhóm 1: 7/7, nhóm 2: 4/4, exit `0`) |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ có `todo.js` (`M todo.js`; `todo.js \| 3 ++-`, `1 file changed, 2 insertions(+), 1 deletion(-)`) |
| Chạy thật | `node todo.js add "A" --han 2026-12-20`, `node todo.js add "B"`, `node todo.js done 1`, `node todo.js list` | In `#1 [x] A (hạn 2026-12-20)` và `#2 [ ] B` (exit `0`), giữ nguyên hạn sau `done` |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Không in ra dòng khác biệt nào, mã thoát `0` (dữ liệu cũ `todos_cu.json` in nguyên 3 dòng như cũ) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Kiểm tra `t.due ? \` (hạn ${t.due})\` : ''` trong `list()` của `todo.js` | Giữ | Đạt `14/14` ở `node kiem_tra.js 2`, hiển thị hạn cho cả việc `[ ]` và `[x]`, không làm sai định dạng dữ liệu cũ `todos_cu.json` không có `due`. |
| Chỉ sửa duy nhất tệp `todo.js` (`+2/-1` dòng) | Giữ | Thay đổi gọn đúng phạm vi hợp đồng, `done` không làm mất trường `due`. |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 14/14 | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Planning, duyệt kế hoạch trước khi sửa, duyệt từng thay đổi tệp và hỏi trước khi chạy lệnh terminal

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | `20/20 tình huống đạt.` (nhóm 0: 3/3, nhóm 1: 7/7, nhóm 2: 4/4, nhóm 3: 6/6, exit `0`) |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ có `todo.js` (`M todo.js`; `todo.js \| 33 +++++++++++++++++++++++++++++++--`, `1 file changed, 31 insertions(+), 2 deletions(-)`) |
| Chạy thật | `node todo.js due 2026-12-20`, `node todo.js due 2026-12-01`, `node todo.js due 2026-13-40`, `node todo.js due 2026-12-31` trên `todos_cu.json` | Sắp xếp đúng `#1 (hạn 2026-12-18, quá hạn)`, `#3 (hạn 2026-12-18, quá hạn)`, `#2 (hạn 2026-12-20)` (exit `0`); không có việc in `Không có việc đến hạn.` (exit `0`); `2026-13-40` in `Ngày không có thật trên lịch: "2026-13-40".` (exit `1`) |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | Không in ra dòng khác biệt nào, mã thoát `0` (dữ liệu cũ `todos_cu.json` in nguyên 3 dòng như cũ) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Hàm `localToday()` và `due(args)` trong `todo.js` | Giữ | Đạt `20/20` ở `node kiem_tra.js 3`, dùng giờ địa phương tránh lệch múi giờ UTC, chỉ đọc không ghi `todos.json`, lọc/sắp xếp/đánh dấu quá hạn đúng `HOP_DONG_V2.md`. |
| Chỉ sửa duy nhất tệp `todo.js` (`+31/-2` dòng) | Giữ | Không sửa `HOP_DONG_V2.md` hay tệp khác; tương thích ngược hoàn toàn với `todos_cu.json` (`due` in `Không có việc đến hạn.`). |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 20/20 | Sau khi xử lý: 20/20
