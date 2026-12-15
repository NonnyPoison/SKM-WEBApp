import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { RouteLink } from '../context/RouterContext';
import { SchoolCrest } from './SchoolCrest';

export function Footer() {
  const { schoolInfo } = useSchoolStore();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim() || !consent) return;
    setSubscribed(true);
    setEmail('');
  }

  return (
    <>
      <section className="prefooter">
        <div className="container prefooter-inner">
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f5c443', letterSpacing: '0.06em' }}>
              GROW TOGETHER, GO FURTHER
            </div>
            <h2 style={{ margin: '6px 0 4px', fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }}>
              พร้อมก้าวสู่อนาคตไปกับ {schoolInfo.nameTh}
            </h2>
            <p style={{ margin: 0, color: '#dbeafe', fontSize: '0.94rem' }}>
              {schoolInfo.districtTh} • ติดตามข่าวสาร ข้อมูลนักเรียน และระบบสารสนเทศโรงเรียนได้ตลอด 24 ชม.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <RouteLink to="/obec-eservice" className="btn btn-gold">
              ระบบ E-Service สพฐ.
            </RouteLink>
            <RouteLink to="/data-center" className="btn btn-frosted">
              School Big Data Center
            </RouteLink>
          </div>
        </div>
      </section>

      <footer id="contact" className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <SchoolCrest size={42} />
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, color: '#fff', fontSize: '1.08rem' }}>
                    {schoolInfo.nameTh}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    {schoolInfo.nameEn}
                  </div>
                </div>
              </div>
              <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: '#f5c443' }}>
                {schoolInfo.districtTh}
              </p>
              <p style={{ margin: '0 0 12px', fontSize: '0.86rem' }}>{schoolInfo.address}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.84rem' }}>
                <span className="utility-item"><Phone size={14} /> {schoolInfo.phone} • ฝ่ายทะเบียน {schoolInfo.registrarPhone}</span>
                <span className="utility-item"><Mail size={14} /> {schoolInfo.email}</span>
                <span className="utility-item"><MapPin size={14} /> {schoolInfo.officeHours}</span>
              </div>
            </div>

            <div>
              <h3 className="footer-heading">หน้าบริการหลัก</h3>
              <ul className="footer-links">
                <li><RouteLink to="/">หน้าหลัก (Index)</RouteLink></li>
                <li><RouteLink to="/about">เกี่ยวกับโรงเรียนและบุคลากร</RouteLink></li>
                <li><RouteLink to="/news">ข่าวประชาสัมพันธ์และปฏิทิน</RouteLink></li>
                <li><RouteLink to="/learning-media">คลังสื่อการสอนออนไลน์</RouteLink></li>
                <li><RouteLink to="/data-center">School Big Data & SAR</RouteLink></li>
                <li><RouteLink to="/campus">อาคารสถานที่</RouteLink></li>
                <li><RouteLink to="/obec-eservice">ระบบ E-Service สพฐ.</RouteLink></li>
                <li><RouteLink to="/admin" style={{ color: '#f5c443' }}>ระบบจัดการผู้ดูแล (Admin)</RouteLink></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">หน่วยงานภาคีเครือข่าย</h3>
              <ul className="footer-links">
                <li>สพป.อุดรธานี เขต 3</li>
                <li>สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน (สพฐ.)</li>
                <li>กระทรวงศึกษาธิการ (ศธ.)</li>
                <li>สทศ. (O-NET / NT / RT)</li>
                <li>สสวท. (Project 14) & DLTV</li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">รับข่าวสารโรงเรียน (Stay Connected)</h3>
              {subscribed ? (
                <div style={{ color: '#86efac', fontSize: '0.86rem' }}>
                  ลงทะเบียนรับข่าวสารเรียบร้อยแล้ว ขอบคุณครับ
                </div>
              ) : (
                <form onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    required
                    className="form-input"
                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.2)', marginBottom: 8 }}
                    placeholder="อีเมลผู้ปกครองหรือนักเรียน"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <label style={{ display: 'flex', gap: 6, fontSize: '0.76rem', marginBottom: 8 }}>
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    ยินยอมรับข่าวสารตามนโยบาย PDPA
                  </label>
                  <button type="submit" className="btn btn-gold" style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
                    สมัครรับข่าวสาร
                  </button>
                </form>
              )}

              <div className="visitor-counter" aria-label="สถิติผู้เข้าชมเว็บไซต์">
                <div className="visitor-box">
                  <div style={{ fontWeight: 700, color: '#f5c443' }}>142</div>
                  <div style={{ fontSize: '0.7rem' }}>วันนี้</div>
                </div>
                <div className="visitor-box">
                  <div style={{ fontWeight: 700, color: '#ffffff' }}>3,890</div>
                  <div style={{ fontSize: '0.7rem' }}>เดือนนี้</div>
                </div>
                <div className="visitor-box">
                  <div style={{ fontWeight: 700, color: '#f3c6d0' }}>86,420</div>
                  <div style={{ fontSize: '0.7rem' }}>ทั้งหมด</div>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2569 {schoolInfo.nameTh} ({schoolInfo.nameEn}) • สพป.อุดรธานี เขต 3</span>
            <span>นโยบายความเป็นส่วนตัว • Open Data CC BY 4.0 • การเข้าถึงเว็บไซต์</span>
          </div>
        </div>
      </footer>
    </>
  );
}
