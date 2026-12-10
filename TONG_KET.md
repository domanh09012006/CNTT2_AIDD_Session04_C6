# Tổng kết

Họ tên: Đỗ Đức Mạnh
Lớp: HN_KS24_CNTT2

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 10/10 | 10/10 | Không |
| 2 | 1 | 0 | 14/14 | 14/14 | Không |
| 3 | 1 | 0 | 20/20 | 20/20 | Không |

## 2. Thử phá bản cuối

Ít nhất 2 tình huống ngoài bộ kiểm tra. Mỗi tình huống: lệnh, kết quả, và quyết định.

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Thiếu tên việc khi chỉ truyền `--han` hoặc tên toàn khoảng trắng | `node todo.js add --han 2026-12-20` và `node todo.js add "   " --han 2026-12-20` | Cả hai in `Tên việc không được rỗng.` (exit `1`), không tạo hay ghi vào `todos.json` (`Test-Path todos.json` là `False`). | Giữ: tuân thủ quy định tên việc không được rỗng của `HOP_DONG.md` và không làm bẩn dữ liệu. |
| Ngày thiếu số 0 (`2026-1-5`) và đặt `--han` sai vị trí | `node todo.js add "Họp" --han 2026-1-5` và `node todo.js add --han 2026-12-20 Họp` | Lần lượt in `Ngày sai định dạng YYYY-MM-DD: "2026-1-5".` và `Tùy chọn --han <YYYY-MM-DD> phải đặt ở cuối lệnh.` (exit `1`). | Giữ: bám sát mẫu `YYYY-MM-DD` và quy tắc `--han` luôn ở cuối lệnh trong `HOP_DONG_V2.md`. |
| `due` với ngày ngoài lịch (`2026-02-30` và năm không nhuận `2026-02-29`) | `node todo.js due 2026-02-30` và `node todo.js due 2026-02-29` | Cả hai in `Ngày không có thật trên lịch: "..."` trên `stderr`, thoát mã `1` và không đổi dữ liệu. | Giữ: kiểm tra ngày bằng `Date.UTC` bắt chính xác ngày không tồn tại trên lịch kể cả năm nhuận. |
| `due` không tham số vào đúng hôm nay lẫn việc quá hạn, không hạn và dữ liệu cũ `todos_cu.json` | Thêm việc hạn `2026-12-01`, `2026-12-10`, việc không hạn rồi chạy `node todo.js due`; ghép `todos_cu.json` + thêm việc hạn `2026-12-09` rồi chạy `list` và `due 2026-12-10` | `due` in `#1 [ ] Việc quá hạn (hạn 2026-12-01, quá hạn)` và `#2 [ ] Việc hôm nay (hạn 2026-12-10)` (exit `0`); trên `todos_cu.json` kết hợp, `list` in đủ 3 việc cũ + `#4`, `due` chỉ lọc `#4`. | Giữ: phân biệt đúng `<` (quá hạn) và `=` (đến hạn hôm nay), đồng thời tương thích ngược hoàn toàn với `todos_cu.json`. |

## 3. Dự đoán so với thực tế

Quay lại mục 4 của `THIET_KE.md`. Với mỗi rủi ro bạn đoán: nó có xảy ra không, bạn thấy bằng lệnh nào. Rồi nêu **một rủi ro thực tế xảy ra mà bạn không đoán**.

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Ngày đúng định dạng `YYYY-MM-DD` nhưng không có thật trên lịch (`2026-02-30`) | Không xảy ra | `node kiem_tra.js 1` đạt ca `2026-02-30` và `node todo.js due 2026-02-30` in `Ngày không có thật trên lịch: "2026-02-30".` (exit `1`). |
| Lệch múi giờ khi dùng `toISOString().slice(0, 10)` cho ngày hôm nay | Không xảy ra | `node kiem_tra.js 3` đạt ca `due không đưa ngày` và chạy thử `node todo.js due` lúc 23:25 giờ VN dùng đúng ngày máy `2026-12-10` qua `localToday()`. |
| Cho phép thêm việc có tên rỗng khi chỉ truyền `--han <ngày>` | Không xảy ra | Chạy thử `node todo.js add --han 2026-12-20` và `add "   " --han 2026-12-20` đều báo `Tên việc không được rỗng.` (exit `1`). |
| Làm sai định dạng hoặc sập khi đọc dữ liệu cũ `mau_du_lieu/todos_cu.json` | Không xảy ra | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` (cũng như `b2`, `b3`) không có khác biệt (exit `0`) và `node kiem_tra.js 2` đạt ca dữ liệu cũ. |
| Thêm tệp/log thừa hoặc làm mất trường `due` khi chạy `done` | Không xảy ra | `git status --short` ở cả 3 bước chỉ có `M todo.js` và `node kiem_tra.js 2` đạt ca `done trên dữ liệu có hạn không làm mất hạn`. |

Rủi ro không đoán trước: Trên Windows PowerShell, lệnh chuyển hướng `>` mặc định ghi ra UTF-16LE có BOM, còn MSYS2 `sh.exe` gặp lỗi sandbox khi tạo `ban_luu`/`ban_sau`, nên phải ghi tệp bản lưu qua Node (`execFileSync`) để giữ chuẩn UTF-8 không BOM khi so bằng `git diff --no-index`; ngoài ra khi chạy thật `node todo.js due 2026-13-40`, ngày này qua được regex `/^\d{4}-\d{2}-\d{2}$/` nên rơi vào thông báo `Ngày không có thật trên lịch` thay vì `Ngày sai định dạng`.

## 4. Một lần "đã xong" nhưng chưa đúng

Kể một lần agent báo xong (hoặc bạn tưởng đã xong) mà kiểm ra chưa đúng hoặc làm thừa: bạn thấy qua nguồn nào (bộ kiểm tra, diff hay chạy thật), và nếu chỉ đọc lời agent thì có phát hiện không.

Khi đối chiếu kết quả chạy thật ngoài `kiem_tra.js` (Chặng 4 và Chặng 5), em nhận ra hai điểm cần lưu ý mà nếu chỉ tin báo cáo `20/20` sẽ bỏ sót: thứ nhất, `kiem_tra.js` không có ca thử `add --han 2026-12-20` (thiếu tên việc), `2026-1-5` hay `due 2026-02-29`, nên chỉ khi tự chạy thử phá bản cuối mới khẳng định được code xử lý đủ; thứ hai, chạy thật `node todo.js due 2026-13-40` cho thấy nhánh regex không bắt tháng `13`/ngày `40` mà để `Date.UTC` bắt dưới dạng "không có thật trên lịch", và trên Windows nếu dùng `>` của PowerShell để lưu bản lưu sẽ làm sai bảng mã UTF-8 (thêm BOM/UTF-16LE) khi so với `ban_sau`. (Tương tự ở Bài 4, lời báo "các test đều qua" đã che lấp lỗi sập `TypeError` và dòng `DEBUG` thừa, chỉ lộ ra khi xem diff và tự chạy thật.)

## 5. Nếu làm lại

Viết 3 điều bạn sẽ đổi (ở khung, ở cách chia bước, hoặc ở cách kiểm), mỗi điều một câu và nêu lý do dựa trên điều bạn thấy khi làm.

1. Bổ sung ngay vào khung Bước 1 và Bước 3 các tình huống biên như `add --han <ngày>` thiếu tên việc, ngày thiếu số 0 (`2026-1-5`) và ngày năm không nhuận (`2026-02-29`), vì `kiem_tra.js` chưa kiểm hết các ca này.
2. Quy định rõ trong phần Ràng buộc ranh giới thông báo lỗi giữa sai định dạng `YYYY-MM-DD` (hoặc tháng ngoài `01..12`) với ngày không có thật trên lịch, vì chạy thật cho thấy `2026-13-40` rơi vào nhánh thông báo không có thật trên lịch.
3. Chốt sẵn cách ghi tệp bản lưu UTF-8 không BOM (dùng Git Bash ngoài sandbox hoặc Node `execFileSync`) ngay từ Chặng 0, vì dùng `>` trong PowerShell trên Windows gây sai mã hóa khi chạy `git diff --no-index`.

## 6. Kết quả cuối

Dán vào đây: kết quả `git log --oneline` và dòng cuối của `node kiem_tra.js` (phải `20/20`).

```
dcdc00c Tổng kết
3bb8cdf Bước 3: Thêm lệnh due xem việc đến hạn và quá hạn
810b498 Yêu cầu bước 3
129f004 Bước 2: Hiển thị hạn công việc trong lệnh list
c06a5d5 Yêu cầu bước 2
2c3a4b8 Bước 1: Thêm tùy chọn --han cho lệnh add
70ac466 Yêu cầu bước 1
212850f Thiết kế: hạn của việc
c9c7722 Điểm xuất phát

20/20 tình huống đạt.
```
