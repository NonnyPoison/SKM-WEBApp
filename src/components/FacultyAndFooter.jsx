import { Mail, MapPin, Phone } from 'lucide-react';
import { FACULTY_LEADERS, SCHOOL_INFO } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';

export function FacultySection() {
  return (
    <section id="faculty" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">คณะผู้บริหารและหัวหน้างานวิชาการ</h2>
            <p className="section-subtitle">
              ทีมคณาจารย์ผู้ดูแลหลักสูตรและระบบดูแลช่วยเหลือนักเรียนอย่างใกล้ชิด
            </p>
          </div>
        </div>

        <div className="faculty-grid">
          {FACULTY_LEADERS.map((person) => (
            <article key={person.name} className="faculty-card">
              <div className="faculty-avatar" aria-hidden="true">
                {person.initials}
              </div>
              <h3 className="faculty-name">{person.name}</h3>
              <p className="faculty-role">{person.role}</p>
              <p className="faculty-note">{person.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <SchoolCrest size={42} />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    color: '#ffffff',
                  }}
                >
                  {SCHOOL_INFO.nameTh}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  {SCHOOL_INFO.nameEn} ({SCHOOL_INFO.shortCode})
                </div>
              </div>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '0.9rem', maxWidth: '42ch' }}>
              {SCHOOL_INFO.address}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.88rem' }}>
              <span className="utility-item">
                <Phone size={15} /> โทรศัพท์กลาง {SCHOOL_INFO.phone} • ฝ่ายทะเบียน{' '}
                {SCHOOL_INFO.registrarPhone}
              </span>
              <span className="utility-item">
                <Mail size={15} /> {SCHOOL_INFO.email}
              </span>
              <span className="utility-item">
                <MapPin size={15} /> เดินทางสะดวกด้วยรถไฟฟ้า BTS สถานีพญาไท (ทางออก 3) เดิน 450 เมตร
              </span>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">เมนูหลัก</h3>
            <ul className="footer-list">
              <li>
                <a href="#programs">หลักสูตรและแผนการเรียน</a>
              </li>
              <li>
                <a href="#campus">บรรยากาศและแหล่งเรียนรู้</a>
              </li>
              <li>
                <a href="#news">ข่าวประชาสัมพันธ์และปฏิทิน</a>
              </li>
              <li>
                <a href="#admissions">ระบบรับสมัครนักเรียน 2570</a>
              </li>
              <li>
                <a href="#faculty">คณะผู้บริหารและบุคลากร</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">บริการสำหรับนักเรียนและผู้ปกครอง</h3>
            <ul className="footer-list">
              <li>
                <a href="#admissions">จองรอบเยี่ยมชมโรงเรียน (Open House)</a>
              </li>
              <li>
                <a href="#news">กำหนดการสอบกลางภาคและปลายภาค</a>
              </li>
              <li>
                <a href="#programs">ตรวจสอบค่าบำรุงการศึกษา</a>
              </li>
              <li>
                <span>เวลาทำการ: {SCHOOL_INFO.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2569 {SCHOOL_INFO.nameTh} สงวนลิขสิทธิ์
          </span>
          <span>{SCHOOL_INFO.motto}</span>
        </div>
      </div>
    </footer>
  );
}
