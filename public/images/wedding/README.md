# Wedding Photos (`public/images/wedding/`)

Thư mục này chứa toàn bộ ảnh cưới đã được sao chép và chuẩn hóa tên file (ASCII, không dấu, không khoảng trắng) để dùng trong `src/weddingConfig.ts`.

## Bảng ánh xạ tên file

| Tên file trong dự án | Tên file gốc | Vai trò |
|---|---|---|
| `groom.webp` | `LDUY9200 copy 3.webp` | Ảnh riêng Chú Rể |
| `bride.webp` | `LDUY9171 copy 3.webp` | Ảnh riêng Cô Dâu |
| `wedding-01.webp` | `LDUY8985 copy 4.webp` | Ảnh cưới chung |
| `wedding-02.webp` | `LDUY8991 copy 4.webp` | Ảnh cưới chung |
| `wedding-03.webp` | `LDUY8994 copy 4.webp` | Ảnh cưới chung |
| `wedding-04.webp` | `LDUY9009 copy 5.webp` | Ảnh cưới chung |
| `wedding-05.webp` | `LDUY9065 copy 4.webp` | Ảnh cưới chung |
| `wedding-06.webp` | `LDUY9100 copy 4.webp` | Ảnh cưới chung |
| `wedding-07.webp` | `LDUY9130 copy 4.webp` | Ảnh cưới chung |
| `wedding-08.webp` | `LDUY9142 copy 4.jpg đổi chú rể.webp` | Ảnh cưới chung |
| `wedding-09.webp` | `LDUY9493 copy 4.webp` | Ảnh cưới chung |
| `wedding-10.webp` | `LDUY9504 copy 3.webp` | Ảnh cưới chung |
| `wedding-11.webp` | `LDUY9513 copy 3.webp` | Ảnh cưới chung |
| `wedding-12.webp` | `LDUY9531 copy 4.webp` | Ảnh cưới chung |
| `wedding-13.webp` | `LDUY9551 copy 3.webp` | Ảnh cưới chung |
| `wedding-14.webp` | `LDUY9553 copy 5.webp` | Ảnh cưới chung |

## Cách thay đổi ảnh nhanh

- Muốn đổi ảnh ở Hero, Lời cảm ơn hoặc Album ảnh cưới, chỉ cần sửa đường dẫn `/images/wedding/wedding-XX.webp` trong `src/weddingConfig.ts`.
- Nếu khung ảnh cắt chưa ưng ý, bạn có thể chỉnh thêm thuộc tính `avatarPosition` (cho Cô Dâu / Chú Rể) hoặc `objectPosition` (cho ảnh Album), ví dụ `'center 20%'` hoặc `'50% 30%'`.
