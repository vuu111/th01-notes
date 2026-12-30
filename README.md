# TH01 — Sổ tay ghi chú đa màn hình

Ứng dụng ghi chú di động xây dựng bằng React Native (Expo, JavaScript) với ba màn hình: danh sách ghi chú, chi tiết ghi chú và biểu mẫu thêm/sửa ghi chú.

## Hình ảnh giao diện
> Ảnh chụp thực tế từ ứng dụng chạy trên **Expo Web (khung màn hình di động 390×844)**.

| Danh sách ghi chú | Chi tiết ghi chú | Biểu mẫu thêm / sửa |
| :---: | :---: | :---: |
| ![Danh sách ghi chú](screenshots/01-notes-list.png) | ![Chi tiết ghi chú](screenshots/02-note-detail.png) | ![Biểu mẫu sửa ghi chú](screenshots/03-note-form.png) |

## Chức năng

### Đã hoàn thành
- Màn hình danh sách ghi chú (`NotesListScreen.js`) dùng `FlatList`, hiển thị số lượng ghi chú, ô tìm kiếm theo tiêu đề/nội dung và trạng thái danh sách rỗng/không có kết quả.
- Màn hình chi tiết ghi chú (`NoteDetailScreen.js`) hiển thị tiêu đề, thời gian cập nhật, nội dung đầy đủ, có nút quay lại danh sách, nút **Sửa** và nút **Xóa** (có hộp thoại xác nhận `Alert.alert`).
- Màn hình thêm/sửa ghi chú (`NoteFormScreen.js`) dùng chung cho cả tạo mới và chỉnh sửa, sử dụng `TextInput` có `onChangeText`, đếm ký tự và kiểm tra đầu vào rỗng/chỉ khoảng trắng trước khi lưu.
- Component tái sử dụng `NoteCard.js` hiển thị từng thẻ ghi chú (tiêu đề, thời gian, trích đoạn nội dung 2 dòng).
- Quản lý trạng thái và điều hướng tập trung tại `App.js` bằng `useState`.

### Chưa thực hiện (tùy chọn mở rộng)
- Lưu ghi chú bền vững trên thiết bị sau khi tắt ứng dụng (dữ liệu hiện lưu trong `useState` theo yêu cầu TH01).

## Công nghệ và cấu trúc
- React Native (`0.88.2`), Expo (`~58.1.5`), JavaScript (`.js`).
- Cấu trúc mã nguồn:
  ```text
  th01-notes/
  ├── App.js
  ├── index.js
  ├── app.json
  ├── package.json
  ├── README.md
  ├── screenshots/
  │   ├── 01-notes-list.png
  │   ├── 02-note-detail.png
  │   └── 03-note-form.png
  └── src/
      ├── screens/
      │   ├── NotesListScreen.js
      │   ├── NoteDetailScreen.js
      │   └── NoteFormScreen.js
      └── components/
          └── NoteCard.js
  ```

## Chạy chương trình
```bash
npm install
npx expo start
```
Mở bằng **Expo Go** trên Android/iOS (hoặc trình giả lập Android/iOS). Có thể chạy `npm run web` để xem nhanh giao diện trên trình duyệt.

## Tự kiểm thử
| Kịch bản | Trạng thái |
| --- | --- |
| Đóng gói Metro/Expo bundle Android & Web (`npx expo export`) | PASS |
| Giao diện danh sách → chi tiết → biểu mẫu sửa (Expo Web `390×844`) | PASS |
| Xác nhận xóa tương thích đa nền tảng (`Alert.alert` trên mobile, `confirm` trên Web) | Đã bổ sung |
| Tạo hai ghi chú mới khác nhau, mở đúng chi tiết rồi quay lại | CHƯA THỬ trên Expo Go (Android/iOS) |
| Sửa nội dung, xóa ghi chú và kiểm tra danh sách trống | CHƯA THỬ trên Expo Go (Android/iOS) |
| Nhập tiêu đề/nội dung rỗng hoặc toàn khoảng trắng | CHƯA THỬ trên Expo Go (Android/iOS) |
| Tìm kiếm có/không có kết quả | CHƯA THỬ trên Expo Go (Android/iOS) |

> Trước khi xác nhận hoàn tất cuối cùng, hãy chạy thử thêm trên thiết bị Expo Go thật và cập nhật các dòng `CHƯA THỬ` sang kết quả thực tế.

## Ghi chú thực hành với PLAI
- Đã hỏi trợ lý PLAI (`https://troly.ngocminhtran.com`) về cách kiểm tra luồng truyền `id` ghi chú giữa `NotesListScreen` và `NoteDetailScreen`, cách cập nhật mảng `notes` bất biến bằng `useState` khi thêm/sửa/xóa và xử lý trường hợp biên khi danh sách trống.
- Tự rà soát lại mã nguồn: đảm bảo `NoteDetailScreen` có trạng thái dự phòng khi không tìm thấy `note`, `NoteFormScreen` kiểm tra `.trim()` trước khi lưu, và bổ sung xác nhận xóa tương thích cả Web lẫn mobile.
