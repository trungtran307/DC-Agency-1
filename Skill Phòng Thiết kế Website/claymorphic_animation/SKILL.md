---
name: Web Design - Claymorphic Animation Effect
description: Kỹ năng thiết kế UI hình khối bằng đất sét phồng rộp (Claymorphism) mềm mại.
---

# Kỹ năng: Claymorphic Animation

## 1. Khái niệm & Ứng dụng
Một xu hướng tiến hóa từ Neumorphism nhưng thay vì bằng phẳng, các phần tử (Card, Button) trông giống như các khối đất sét nhào nặn 3D, bồng bềnh và đáng yêu.
- **Ứng dụng:** Giao diện cho trẻ em, App tài chính thân thiện, Game Web3, các trang web Metaverse 3D.

## 2. Tiêu chuẩn Kỹ thuật
- **CSS Shadows phức tạp:** Khác với Neumorphism (cùng màu nền), Claymorphism sử dụng 2 bóng đổ INSET (bên trong thẻ) cực lớn để tạo độ phồng của đất sét: 1 inset shadow màu trắng ở trên, và 1 inset shadow màu tối ở dưới. Thêm 1 drop-shadow bên ngoài để khối đất sét nổi lên khỏi nền. Đừng quên `border-radius` lớn (ví dụ 30px) để các góc bo thật tròn.
- **Floating Animation:** Các khối đất sét không nên đứng yên. Hãy áp dụng `@keyframes float { 0% {transform: translateY(0px)} 50% {transform: translateY(-10px)} 100% {transform: translateY(0px)} }` để chúng lơ lửng trên không trung.
