# Bộ Ảnh Chibi Chuyện Tình Yêu (`public/images/chibi/`)

Thư mục này chứa 6 bức tranh chibi màu nước đồng bộ nhân vật (tông màu Botanical Sage – Kem Ngà – Vàng Nhạt) để dùng cho phần **Chuyện Tình Yêu** (`loveStory`) trong `src/weddingConfig.ts`.

## Danh sách file hiện có

| File | Bối cảnh | Đang dùng ở mốc |
|---|---|---|
| `chibi-01-moving-dorm.png` | Gặp gỡ tình cờ ngày chuyển phòng trọ thời sinh viên | Mốc 1 (`first-meet`) |
| `chibi-01-cafe.png` | Quán cà phê chiều mưa | Ảnh dự phòng |
| `chibi-02-pine-forest.png` | Tỏ tình dưới tán thông mờ sương | Mốc 2 (`confession`) |
| `chibi-03-beach-proposal.png` | Cầu hôn lãng mạn bên bờ biển hoàng hôn | Mốc 3 (`proposal`) |
| `chibi-04-university-campus.png` | Thời sinh viên dạo bước sân trường đại học | Ảnh dự phòng / thêm mốc mới |
| `chibi-05-student-library.png` | Cùng nhau ôn bài tại thư viện đại học | Ảnh dự phòng / thêm mốc mới |
| `chibi-06-graduation-day.png` | Kỷ niệm ngày tốt nghiệp đại học | Lưu sẵn cho mốc kỷ niệm / tốt nghiệp |

## Hướng dẫn tự thay hoặc thêm mốc Chuyện Tình Yêu

1. **Đổi ảnh của một mốc có sẵn:**
   Mở `src/weddingConfig.ts`, tìm mảng `loveStory` và sửa dòng `image`:
   ```ts
   image: '/images/chibi/chibi-04-university-campus.png',
   ```

2. **Thêm một mốc kỷ niệm mới (ví dụ thời sinh viên ở trường đại học):**
   Chèn thêm một object vào mảng `loveStory` trong `src/weddingConfig.ts` (trước mốc cuối `forever-home` để giữ khung icon ngôi nhà ở cuối):
   ```ts
   {
     id: 'university-days',
     time: 'THÁNG 09, 2019',
     title: 'Thanh xuân giảng đường đại học',
     subtitle: 'University Days',
     description: 'Những buổi tan trường cùng nhau qua hàng cây xanh và những ngày ôn thi tại thư viện.',
     image: '/images/chibi/chibi-04-university-campus.png',
     imageShape: 'rectangle', // 'rectangle' | 'rounded' | 'arch'
   },
   ```

3. **Tự thay bằng ảnh chibi riêng của bạn:**
   Chép file ảnh mới (`.png` / `.webp` / `.jpg`, tỉ lệ ngang ~4:3 hoặc 16:10) vào thư mục `public/images/chibi/` rồi trỏ `image: '/images/chibi/ten-file-cua-ban.png'` trong `src/weddingConfig.ts`.
