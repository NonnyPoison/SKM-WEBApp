# เว็บไซต์โรงเรียนศรีขวัญเมือง (SRIKHWANMUANG SCHOOL • ศ.ม.)
สังกัดสำนักงานเขตพื้นที่การศึกษาประถมศึกษาอุดรธานี เขต 3 (อ.บ้านดุง จ.อุดรธานี)

## ไฟล์ฐานข้อมูลสำหรับ GitHub
ข้อมูลทั้งหมดของโรงเรียนถูกจัดเก็บไว้ในไฟล์ JSON กลาง:
- `public/data/school-db.json` — เก็บข้อมูลทั่วไปของโรงเรียน, ข่าวประชาสัมพันธ์, วิดีโอข่าว (SKM News), ปฏิทินกิจกรรม, ทำเนียบบุคลากร (20 ท่าน), คลังสื่อการสอน, คำร้อง E-Services และรายชื่อนักเรียนแยกปีการศึกษา (249 คน 14 ห้องเรียน ตามหลัก PDPA)

### วิธีอัปเดตข้อมูลเมื่อ Deploy บน GitHub Pages
1. เข้าหน้าผู้ดูแลระบบที่ `/admin` (บัญชีเริ่มต้น: `admin` / `admin1234`)
2. แก้ไขหรือเพิ่มข้อมูล ข่าว วิดีโอข่าว รูปบุคลากร หรือข้อมูลนักเรียนรายปี
3. กดปุ่ม **ส่งออก `school-db.json`** ด้านบนขวาของหน้า Admin
4. นำไฟล์ `school-db.json` ที่ดาวน์โหลดไปวางทับไฟล์ `public/data/school-db.json` ใน GitHub Repository แล้ว `git push` ขึ้น branch `main` — GitHub Actions จะ Build และ Deploy เว็บไซต์อัตโนมัติ

## ขั้นตอน Deploy ขึ้น GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit: Srikhwanmuang School website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
จากนั้นไปที่ **Repository → Settings → Pages → Source** แล้วเลือก **GitHub Actions** (ระบบมีไฟล์ `.github/workflows/deploy.yml` พร้อมใช้งานแล้ว)
