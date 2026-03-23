# คู่มือการ Deploy ระบบ SE NPRU TaskFlow Mini 🚀

เพื่อให้ได้คะแนนส่วนการ Deploy (15 คะแนน) อย่างครบถ้วน ให้ทำตามขั้นตอนต่อไปนี้:

## 1. การ Deploy Backend (Node.js + Express) ผ่าน Render
1. สมัครและเข้าสู่ระบบ **Render** (https://render.com/)
2. สร้าง **New Web Service** โดยเลือกเชื่อมต่อกับ GitHub Repository ของโปรเจกต์คุณ (เฉพาะส่วน `server` หรือถ้าเป็นเว็บรวมตอนเลือก Root Directory ให้พิมพ์ `server`)
3. ในส่วนของ **Build Command**: พิมพ์ `npm install`
4. ในส่วนของ **Start Command**: พิมพ์ `node index.js`
5. ไปที่แท็บ **Environment Variables** เพิ่มค่าที่จำเป็นตาม `.env` ของคุณ เช่น:
   - `PORT` = `3000`
   - `MONGO_URI` = `mongodb+srv://...` (รหัสผ่านฐานข้อมูล MongoDB ของคุณ)
   - `SECRET` = `(ความลับของ JWT)`
   - `node_mode` = `production`
6. กด **Create Web Service** เลื่อนดู Log จนกว่าจะขึ้นว่าเชื่อมต่อสำเร็จและคุณจะได้ URL ใหม่ (เช่น `https://taskflow-api.onrender.com`)

## 2. การ Deploy Frontend (React + Vite) ผ่าน Vercel
1. ก่อน Deploy ให้เข้าไปแก้ URL ของ API ในโฟลเดอร์ `client/src/lib/axios.js` (หรือจุดที่ใช้ baseURL) ให้ชี้ไปที่ URL ของ Backend บน Render 
   - เช่น `baseURL: "https://taskflow-api.onrender.com/api/v1"`
2. สมัครและเข้าสู่ระบบ **Vercel** (https://vercel.com/)
3. กด **Add New Project** และเชื่อมต่อกับ GitHub Repository ของคุณ (Root Directory เปลี่ยนเป็น `client` หรือหน้า Frontend)
4. Vercel จะดึง Framework Preset เป็น Vite โดยอัตโนมัติ
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. กด **Deploy** แล้วรอประมาณ 1-2 นาที คุณจะได้ URL ของตัวแอป (เช่น `https://taskflow-ui.vercel.app`)

### ตรวจสอบความถูกต้อง✅
เมื่อ Deploy เสร็จแล้ว ลองคลิกลิขงก์ที่ได้จาก Vercel ไปทำการ สมัครสมาชิก -> เข้าสู่ระบบ -> สร้างงาน ถ้าระบบสามารถทำงานได้ครบ การ Deploy ถือว่าสมบูรณ์และพร้อมสำหรับการให้คะแนน! 
