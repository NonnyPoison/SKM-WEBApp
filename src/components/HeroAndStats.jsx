import {
  Award,
  BarChart3,
  Building2,
  CalendarDays,
  FileCheck2,
  GraduationCap,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { KPI_STATS, SCHOOL_INFO } from '../data/schoolData';

const QUICK_ACCESS = [
  { href: '#news', icon: CalendarDays, th: 'ปฏิทินกิจกรรม', en: 'School Calendar' },
  { href: '#eservices-hub', icon: FileCheck2, th: 'บริการ E-Services', en: 'E-Services' },
  { href: '#data-center', icon: BarChart3, th: 'School Big Data', en: 'Big Data Center' },
  { href: '#obec-eservice', icon: Layers, th: 'E-Service สพฐ.', en: 'OBEC Systems' },
  { href: '#hall-of-pride', icon: Award, th: 'ผลงานและรางวัล', en: 'Hall of Pride' },
  { href: '#staff', icon: Users, th: 'ทำเนียบบุคลากร', en: 'Faculty & Staff' },
];

const KPI_ICONS = {
  students: GraduationCap,
  staff: Users,
  rooms: Building2,
  awards: Award,
  levels: ShieldCheck,
};

export function HeroAndStats({ lang }) {
  return (
    <div id="top">
      <section className="hero-section">
        <div className="hero-backdrop">
          <img
            src="/images/campus-hero.jpg"
            alt="บรรยากาศโรงเรียนวชิรปัญญาพิพัฒน์"
          />
          <div className="hero-scrim" />
        </div>

        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-eyebrow">
                <span>—</span>
                <span>{SCHOOL_INFO.nameEn.toUpperCase()}</span>
              </div>
              <h1 className="hero-title">
                {lang === 'th'
                  ? 'อนาคตที่สดใส เริ่มต้นที่โรงเรียนของเรา'
                  : 'A brighter future begins here.'}
              </h1>
              <p className="hero-motto">
                {lang === 'th' ? SCHOOL_INFO.mottoTh : SCHOOL_INFO.mottoEn}
              </p>
              <p className="hero-lead">
                {lang === 'th'
                  ? `${SCHOOL_INFO.nameTh} (${SCHOOL_INFO.foundedYear}) จัดการศึกษาระดับมัธยมศึกษาตอนต้น–ตอนปลาย ผสานระบบข้อมูลสารสนเทศ School Big Data คลังสื่อการสอนออนไลน์ และบริการดิจิทัลครบวงจร`
                  : `${SCHOOL_INFO.nameEn} delivers modern secondary education powered by transparent School Big Data, online learning resources, and one-stop digital services.`}
              </p>
              <div className="hero-actions">
                <a href="#identity" className="btn btn-gold">
                  {lang === 'th' ? 'เกี่ยวกับโรงเรียน' : 'About Our School'}
                </a>
                <a href="#data-center" className="btn btn-frosted">
                  <BarChart3 size={17} />
                  School Big Data Center
                </a>
              </div>
            </div>

            <aside className="hero-welcome-card">
              <span className="hero-welcome-badge">
                {lang === 'th' ? 'ยินดีต้อนรับสู่ปีการศึกษา 2569' : 'Welcome • Academic Year 2026'}
              </span>
              <h2
                style={{
                  margin: '0 0 6px',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.25rem',
                }}
              >
                {SCHOOL_INFO.nameTh} ยินดีต้อนรับ
              </h2>
              <p style={{ margin: 0, fontSize: '0.84rem', color: '#dbeafe' }}>
                ศูนย์รวมข้อมูลข่าวสาร ผลประเมินคุณภาพ SAR และบริการออนไลน์สำหรับนักเรียน ผู้ปกครอง
                และครู
              </p>
              <ul className="hero-welcome-list">
                <li>
                  <span>เปิดรับสมัคร ม.1 / ม.4</span>
                  <strong style={{ color: '#f5c443' }}>15–19 ก.พ. 70</strong>
                </li>
                <li>
                  <span>ผลประเมินคุณภาพ SAR 2568</span>
                  <strong style={{ color: '#86efac' }}>88.40% ยอดเยี่ยม</strong>
                </li>
                <li>
                  <span>งานเปิดบ้าน Open House</span>
                  <strong>23 ม.ค. 2570</strong>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <div className="container quick-access-wrap">
        <div className="quick-access-bar" role="navigation" aria-label="ทางลัดบริการหลัก">
          {QUICK_ACCESS.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.th} href={item.href} className="quick-pill-item">
                <span className="quick-pill-icon">
                  <Icon size={20} />
                </span>
                <span className="quick-pill-label">
                  {lang === 'th' ? item.th : item.en}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <section className="kpi-strip" aria-label="ตัวเลขสำคัญของโรงเรียน">
        <div className="container">
          <div className="kpi-grid">
            {KPI_STATS.map((stat) => {
              const Icon = KPI_ICONS[stat.id];
              return (
                <a key={stat.id} href="#data-center" className="kpi-card">
                  <div
                    className="kpi-icon-box"
                    style={{ background: stat.tint, color: stat.color }}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className="kpi-value">{stat.value}</div>
                    <div className="kpi-label">
                      {lang === 'th' ? stat.labelTh : stat.labelEn}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
