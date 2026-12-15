import { BookOpen, CalendarDays, ClipboardCheck, MapPin } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

const QUICK_LINKS = [
  {
    href: '#admissions',
    icon: ClipboardCheck,
    title: 'สมัครเรียน ม.1 และ ม.4',
    desc: 'ลงทะเบียนสอบคัดเลือกและจองรอบเยี่ยมชมโรงเรียน',
  },
  {
    href: '#programs',
    icon: BookOpen,
    title: '6 แผนการเรียน',
    desc: 'หลักสูตร SMTE, EP, วิทย์-คณิต, นวัตกรรม และศิลป์-ภาษา',
  },
  {
    href: '#news',
    icon: CalendarDays,
    title: 'ปฏิทินการศึกษา',
    desc: 'กำหนดการสอบ กิจกรรมเปิดบ้าน และประกาศสำคัญ',
  },
  {
    href: '#contact',
    icon: MapPin,
    title: 'การเดินทางและติดต่อ',
    desc: 'ถนนพญาไท เขตราชเทวี ใกล้รถไฟฟ้า BTS พญาไท',
  },
];

export function HeroSection() {
  return (
    <div id="top">
      <section className="hero-section">
        <div className="hero-backdrop">
          <img
            src="/images/campus-hero.jpg"
            alt="บรรยากาศลานกิจกรรมและอาคารเรียน โรงเรียนวชิรปัญญาพิพัฒน์"
          />
          <div className="hero-scrim" />
        </div>

        <div className="container">
          <div className="hero-content">
            <span className="hero-motto">
              ก่อตั้ง {SCHOOL_INFO.foundedYear} • {SCHOOL_INFO.motto}
            </span>
            <h1 className="hero-title">
              สร้างรากฐานวิชาการที่มั่นคง พร้อมพื้นที่ให้ผู้เรียนค้นพบศักยภาพของตนเอง
            </h1>
            <p className="hero-lead">
              โรงเรียนมัธยมศึกษาตอนต้นและตอนปลายใจกลางกรุงเทพมหานคร ที่ผสานความเข้มข้นทางวิทยาศาสตร์
              ภาษา และโครงงานสร้างสรรค์เข้ากับการดูแลนักเรียนอย่างใกล้ชิด
            </p>
            <div className="hero-actions">
              <a href="#admissions" className="btn btn-primary">
                ยื่นใบสมัครปีการศึกษา 2570
              </a>
              <a href="#programs" className="btn hero-btn-outline">
                ดูโครงสร้างหลักสูตร
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="quick-strip">
        <div className="container">
          <div className="quick-strip-grid">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.title} href={item.href} className="quick-link-tile">
                  <div className="quick-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h2 className="quick-title">{item.title}</h2>
                    <p className="quick-desc">{item.desc}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
