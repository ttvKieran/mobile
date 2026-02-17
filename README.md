# Smart Food Management System

Trợ lý thực phẩm AI của bạn - Ứng dụng quản lý thực phẩm thông minh với AI

## 🚀 Tính năng

### Phase 1: Onboarding & Thiết lập
- ✅ Màn hình Splash với logo và tagline
- ✅ Đăng nhập bằng Google
- ✅ Cấp quyền (Camera, Thông báo, Vị trí)
- ✅ Tạo Nhà Chung và mời thành viên
- ✅ Cá nhân hóa AI (Dị ứng, chế độ ăn, khẩu vị, trình độ)
- ✅ Kết nối Google Fit / Apple Health

### Phase 2: Số hóa tủ lạnh
- ✅ Quét thông minh với AI
- ✅ Quét hóa đơn OCR
- ✅ Xác nhận tồn kho
- ✅ Quản lý kho với phân loại và cảnh báo hết hạn

### Phase 3: Vòng lặp hằng ngày
- ✅ Trang chủ với gợi ý món ăn AI
- ✅ Kế hoạch tuần với calendar
- ✅ Danh sách mua sắm tự động
- ✅ Chế độ nấu ăn với AI chatbot
- ✅ Đánh giá sau bữa ăn

### Phase 4: Tổng kết tuần
- ✅ Báo cáo tuần dạng Story
- ✅ Phân tích dinh dưỡng
- ✅ Thống kê lãng phí
- ✅ Tổng kết tài chính

### Tính năng toàn cục
- ✅ Bottom Navigation (6 tabs)
- ✅ Đồng bộ thời gian thực
- ✅ Cộng đồng chia sẻ
- ✅ Bảng xếp hạng
- ✅ Thử thách tuần
- ✅ Profile & Settings

## 🛠️ Công nghệ

- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## 📱 Thiết kế

- **Kích thước**: iPhone 14 (428x926px)
- **Màu sắc**: Xanh lá nhạt (#22c55e) + Cam ấm (#f97316)
- **Style**: Card-based, bo góc mềm, micro-interactions
- **Ngôn ngữ**: 100% Tiếng Việt

## 🚀 Cài đặt

```bash
# Clone repository
cd mobile

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build for production
npm run build
```

## 📂 Cấu trúc thư mục

```
src/
├── components/          # Reusable components
│   ├── UI.jsx          # Button, Card, Badge, Input, etc.
│   ├── BottomNav.jsx   # Bottom navigation
│   └── Header.jsx      # Header component
├── screens/            # All screen components
│   ├── SplashScreen.jsx
│   ├── LoginScreen.jsx
│   ├── HomeScreen.jsx
│   ├── StorageScreen.jsx
│   └── ...
├── App.jsx            # Main app with routing
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## 🎨 Design System

### Colors
- Primary: Green (#22c55e)
- Accent: Orange (#f97316)
- Gray scale cho text và backgrounds

### Typography
- Font: System fonts (-apple-system, BlinkMacSystemFont)
- Sizes: từ xs (12px) đến 4xl (36px+)

### Components
- Button: 3 sizes, 5 variants
- Card: rounded-2xl với shadow
- Badge: rounded-full với variants
- Chip: selectable tags
- Progress bar với gradient

## 🌟 Highlights

- ✨ UI/UX cao cấp như startup thực sự
- 🤖 AI-powered suggestions
- 📊 Real-time sync indicators
- 🎯 Gamification với points và challenges
- 👥 Community features
- 📱 Fully responsive cho mobile
- 🇻🇳 100% Vietnamese language

## 📝 License

MIT License - Tự do sử dụng cho dự án cá nhân và thương mại

---

Made with ❤️ for Vietnamese users
# mobile
