# State Management Strategy

สำหรับโปรเจกต์ **SE NPRU TaskFlow Mini** สถาปัตยกรรม State Management ที่เลือกใช้คือ **Zustand**

## เหตุผลที่เลือกใช้ Zustand
1. **ความเบาบางและรวดเร็ว (Lightweight & Performance)**: Zustand มีขนาดเล็กมากเมื่อเทียบกับ Redux และไม่ต้องใช้ Boilerplate Code เยอะ (ไม่ต้องมี Reducers, Actions types ฯลฯ) ทำให้เหมาะกับการทำงานเร็วโดยยังคงประสิทธิภาพสูง
2. **Global State ที่จัดการง่าย (Simplicity)**: 
   - รองรับ State แยกระบบเป็นโมดูลย่อยได้อย่างสมดุล เช่น แยกระหว่าง `useAuthStore` ที่ใช้จัดการสถานะผู้ใช้ และ `useTaskStore` ที่จัดการรายการงาน 
   - เมื่อต้องการเรียกใช้ใน Component ใด สามารถดึงแค่บาง Field ของ State มาใช้งาน (Selectors) เพื่อไม่ให้เกิด Unnecessary Re-renders.
3. **การทำงานร่วมกับ Async Action**: Zustand รองรับฟังก์ชันแบบ Async natively เราสามารถเชื่อมต่อกับ axios (`axiosInstance`) ได้โดยตรงภายใน Store action โดยไม่ต้องลง Middleware เพิ่ม (เช่น redux-thunk หรือ redux-saga)

## โครงสร้าง Store กลาง

*ระบบมีการแยก Store สองส่วนหลักๆ (Separation of Concerns):*

### 1. `useAuthStore.js` (สำหรับ Authentication)
- **State**: `authUser` (ข้อมูลผู้ใช้ปัจจุบัน), `isSigningUp`, `isLoggingIn`, `isCheckingAuth`
- **Actions**:
  - `checkAuth()`: ใช้ดึงข้อมูล `/auth/me` เมื่อแอปพลิเคชันเริ่มทำงาน เพื่อเก็บ session ผู้ใช้
  - `signup(data)`: ประมวลผลและเก็บข้อมูลผู้ใช้ล็อกอินเมื่อสำเร็จ
  - `login(data)`: รับ Request และเปลี่ยนสถานะ Global authentication
  - `logout()`: เข้าตรวจสอบและตั้งค่า `authUser` เป็น `null` ทั่วทั้งแอปพลิเคชัน
  
### 2. `useTaskStore.js` (สำหรับ Business Logic ของ Task)
- **State**: 
  - `tasks`: Array สถานะงานทั้งหมดของผู้ใช้ปัจจุบัน
  - `isFetchingTasks`: Loading state ตรงกลางระหว่างแสดงรายการงาน 
  - `taskDetail`: Object เก็บข้อมูลงานเดี่ยว (ใช้สำหรับหน้า Task Detail)
  - `isFetchingTaskDetail`: Loading state สำหรับข้อมูลรายละเอียดงาน
- **Actions**:
  - `fetchTasks()`: ดึงงานทั้งหมด เข้าสู่อาเรย์ `tasks` พร้อม trigger loading UI ในหน้า Dashboard
  - `fetchTaskById(id)`: ดึงข้อมูลงานเป็นรายตัว รองรับการแสดงผลหน้า Detail
  - `createTask(data)`: สร้างข้อมูลผ่านระบบและ Push task สู่ Global Array บน Client อัตโนมัติ (Optimistic like)
  - `updateTask(id, data)`: อัปเดตงาน เช่นทำ Checkbox หรือ Status กลับมาพร้อมอัปเดต state ตัวงานที่อยู่ใน Store
  - `deleteTask(id)`: Filter state ออกพร้อมบอก Database ให้จัดการลบ

ระบบนี้ถูกออกแบบมาเพื่อรองรับเงื่อนไข Full-stack ได้อย่างสมบูรณ์ ตอบสนองต่อ Loading Feedback แจ้งเตือนผ่าน Toast และรักษา State กลางร่วมกันทั้งหมด.
