import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { RouteLink } from '../context/RouterContext';
import { useLang } from '../context/LangContext';
import { SchoolCrest } from './SchoolCrest';

export function Footer() {
  const { schoolInfo } = useSchoolStore();
  const { t } = useLang();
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
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#93d0ff', letterSpacing: '0.06em' }}>
              GROW TOGETHER, GO FURTHER
            </div>
            <h2 style={{ margin: '6px 0 4px', fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }}>
              {t(`พร้อมก้าวสู่อนาคตไปกับ ${schoolInfo.nameTh}`, `Build a Brighter Future with ${schoolInfo.nameEn}`)}
            </h2>
            <p style={{ margin: 0, color: '#dbeafe', fontSize: '0.94rem' }}>
              {t(
                `${schoolInfo.districtTh} • ติดตามข่าวสาร ข้อมูลนักเรียน และระบบสารสนเทศโรงเรียนได้ตลอด 24 ชม.`,
                `${schoolInfo.districtEn} • Access school news, student directory, and Big Data 24/7.`
              )}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <RouteLink to="/obec-eservice" className="btn btn-gold">
              {t('ระบบ E-Service สพฐ.', 'OBEC E-Service Directory')}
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
                    {t(schoolInfo.nameTh, schoolInfo.nameEn)}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    {t(schoolInfo.nameEn, schoolInfo.nameTh)}
                  </div>
                </div>
              </div>
              <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: '#93d0ff' }}>
                {t(schoolInfo.districtTh, schoolInfo.districtEn)}
              </p>
              <p style={{ margin: '0 0 12px', fontSize: '0.86rem' }}>
                {t(schoolInfo.address, 'Si Suttho, Ban Dung District, Udon Thani 41190, Thailand')}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.84rem' }}>
                <span className="utility-item">
                  <Phone size={14} /> {schoolInfo.phone} • {t(`ฝ่ายทะเบียน ${schoolInfo.registrarPhone}`, `Registrar: ${schoolInfo.registrarPhone}`)}
                </span>
                <span className="utility-item"><Mail size={14} /> {schoolInfo.email}</span>
                <span className="utility-item">
                  <MapPin size={14} /> {t(schoolInfo.officeHours, 'Mon – Fri, 07:30 – 16:30')}
                </span>
              </div>
            </div>

            <div>
              <h3 className="footer-heading">{t('หน้าบริการหลัก', 'Main Pages')}</h3>
              <ul className="footer-links">
                <li><RouteLink to="/">{t('หน้าหลัก (Index)', 'Home')}</RouteLink></li>
                <li><RouteLink to="/about">{t('เกี่ยวกับโรงเรียน', 'About School')}</RouteLink></li>
                <li><RouteLink to="/staff">{t('ทำเนียบผู้บริหารและบุคลากร', 'Faculty & Staff')}</RouteLink></li>
                <li><RouteLink to="/news">{t('ข่าวประชาสัมพันธ์', 'News & Announcements')}</RouteLink></li>
                <li><RouteLink to="/learning-media">{t('คลังสื่อการสอนออนไลน์', 'Online Learning Media')}</RouteLink></li>
                <li><RouteLink to="/students">{t('ข้อมูลนักเรียน', 'Student Directory')}</RouteLink></li>
                <li><RouteLink to="/data-center">School Big Data & SAR</RouteLink></li>
                <li><RouteLink to="/campus">{t('อาคารสถานที่', 'Campus Facilities')}</RouteLink></li>
                <li><RouteLink to="/obec-eservice">{t('ระบบ E-Service สพฐ.', 'OBEC E-Services')}</RouteLink></li>
                <li><RouteLink to="/admin" style={{ color: '#93d0ff' }}>{t('ระบบจัดการผู้ดูแล (Admin)', 'Admin CMS')}</RouteLink></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">{t('หน่วยงานภาคีเครือข่าย', 'Partner Agencies')}</h3>
              <ul className="footer-links">
                <li>{t('สพป.อุดรธานี เขต 3', 'Udon Thani PESAO 3')}</li>
                <li>{t('สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน (สพฐ.)', 'OBEC Thailand')}</li>
                <li>{t('กระทรวงศึกษาธิการ (ศธ.)', 'Ministry of Education')}</li>
                <li>{t('สทศ. (O-NET / NT / RT)', 'NIETS (O-NET / NT / RT)')}</li>
                <li>{t('สสวท. (Project 14) & DLTV', 'IPST Project 14 & DLTV')}</li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">{t('รับข่าวสารโรงเรียน (Stay Connected)', 'Stay Connected')}</h3>
              {subscribed ? (
                <div style={{ color: '#86efac', fontSize: '0.86rem' }}>
                  {t('ลงทะเบียนรับข่าวสารเรียบร้อยแล้ว ขอบคุณครับ', 'Subscribed to school updates. Thank you!')}
                </div>
              ) : (
                <form onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    required
                    className="form-input"
                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: 'rgba(255,255,255,0.2)', marginBottom: 8 }}
                    placeholder={t('อีเมลผู้ปกครองหรือนักเรียน', 'Parent or student email')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <label style={{ display: 'flex', gap: 6, fontSize: '0.76rem', marginBottom: 8 }}>
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    {t('ยินยอมรับข่าวสารตามนโยบาย PDPA', 'I consent to receive updates under PDPA policy')}
                  </label>
                  <button type="submit" className="btn btn-gold" style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
                    {t('สมัครรับข่าวสาร', 'Subscribe')}
                  </button>
                </form>
              )}

              <div className="visitor-counter" aria-label={t('สถิติผู้เข้าชมเว็บไซต์', 'Visitor statistics')}>
                <div className="visitor-box">
                  <div style={{ fontWeight: 700, color: '#ffffff' }}>142</div>
                  <div style={{ fontSize: '0.7rem' }}>{t('วันนี้', 'Today')}</div>
                </div>
                <div className="visitor-box">
                  <div style={{ fontWeight: 700, color: '#ffffff' }}>3,890</div>
                  <div style={{ fontSize: '0.7rem' }}>{t('เดือนนี้', 'This Month')}</div>
                </div>
                <div className="visitor-box">
                  <div style={{ fontWeight: 700, color: '#93d0ff' }}>86,420</div>
                  <div style={{ fontSize: '0.7rem' }}>{t('ทั้งหมด', 'Total')}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {t('2569', '2026')} {t(schoolInfo.nameTh, schoolInfo.nameEn)} • {t('สพป.อุดรธานี เขต 3', 'Udon Thani PESAO 3')}
            </span>
            <span>
              {t('นโยบายความเป็นส่วนตัว • Open Data CC BY 4.0 • การเข้าถึงเว็บไซต์', 'Privacy Policy • Open Data CC BY 4.0 • Accessibility')}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
