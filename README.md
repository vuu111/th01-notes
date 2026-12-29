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
| Đóng gói Metro/Expo bundle (`npx expo export`) | Đã kiểm tra (xem kết quả chạy) |
| Mở danh sách, tạo hai ghi chú mới khác nhau | CHƯA THỬ trên thiết bị Expo Go |
| Chạm từng ghi chú mở đúng chi tiết rồi quay lại | CHƯA THỬ trên thiết bị Expo Go |
| Sửa nội dung ghi chú và kiểm tra cập nhật | CHƯA THỬ trên thiết bị Expo Go |
| Xóa ghi chú có xác nhận và kiểm tra trạng thái danh sách trống | CHƯA THỬ trên thiết bị Expo Go |
| Nhập tiêu đề/nội dung rỗng hoặc toàn khoảng trắng | CHƯA THỬ trên thiết bị Expo Go |
| Tìm kiếm có/không có kết quả | CHƯA THỬ trên thiết bị Expo Go |

> Trước khi nộp bài trên PLAI, hãy tự chạy ứng dụng trên Expo Go/giả lập, kiểm tra từng kịch bản trên và cập nhật lại trạng thái thành `PASS` hoặc ghi chú lỗi gặp phải.

## Ghi chú thực hành với PLAI
- (Tự cập nhật sau khi hỏi AI trên `https://troly.ngocminhtran.com` bằng tài khoản PLAI của bạn, ví dụ: vấn đề đã hỏi về luồng truyền `id` giữa `NotesListScreen` và `NoteDetailScreen`, và cách bạn tự kiểm chứng/chỉnh sửa.)
