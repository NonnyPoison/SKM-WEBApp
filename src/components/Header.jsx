import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Contrast,
  LogIn,
  Mail,
  Menu,
  Moon,
  Phone,
  Search,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { RouteLink, useRouter } from '../context/RouterContext';
import { SchoolCrest } from './SchoolCrest';

const NAV_ITEMS = [
  { id: 'home', th: 'หน้าหลัก', en: 'Home', to: '/', match: ['/'] },
  {
    id: 'about',
    th: 'เกี่ยวกับโรงเรียน',
    en: 'About',
    to: '/about',
    match: ['/about', '/staff', '/achievements'],
    mega: {
      links: [
        { title: 'ประวัติ วิสัยทัศน์ และอัตลักษณ์', desc: 'ข้อมูลพื้นฐาน วิสัยทัศน์ และอัตลักษณ์โรงเรียน', to: '/about' },
        { title: 'ทำเนียบผู้บริหารและบุคลากร', desc: 'รายชื่อครูประจำวิชาและฝ่ายงาน', to: '/staff' },
        { title: 'ทำเนียบเกียรติยศ (Hall of Pride)', desc: 'ผลงานนักเรียน ครู และโรงเรียน', to: '/achievements' },
        { title: 'สำรวจอาคารสถานที่', desc: 'Campus Explorer และความจุห้อง', to: '/campus' },
      ],
      featured: {
        badge: 'SRIKHWANMUANG',
        title: 'โรงเรียนศรีขวัญเมือง',
        desc: 'สังกัด สพป.อุดรธานี เขต 3 จัดการศึกษา อ.2 – ป.6 อย่างมีคุณภาพ',
        to: '/about',
        cta: 'อ่านประวัติโรงเรียน',
      },
    },
  },
  {
    id: 'news',
    th: 'ข่าวสาร',
    en: 'News',
    to: '/news',
    match: ['/news', '/calendar', '/skm-news'],
    mega: {
      links: [
        { title: 'ข่าวประชาสัมพันธ์และประกาศ', desc: 'อัปเดตข่าวสารล่าสุดพร้อมภาพกิจกรรม', to: '/news' },
        { title: 'ปฏิทินกิจกรรม (รองรับ .ics)', desc: 'บันทึกกำหนดการลงปฏิทินมือถือ', to: '/calendar' },
        { title: 'วิดีโอข่าวโรงเรียน (SKM News)', desc: 'สรุปกิจกรรมและผลงานนักเรียน', to: '/skm-news' },
      ],
      featured: {
        badge: 'iCal Ready',
        title: 'ปฏิทินกิจกรรมโรงเรียน',
        desc: 'กดเพิ่มกำหนดการสอบ RT / NT / O-NET และวันรับสมัครลงปฏิทินได้ทันที',
        to: '/calendar',
        cta: 'เปิดหน้าปฏิทินกิจกรรม',
      },
    },
  },
  {
    id: 'academics',
    th: 'คลังสื่อการสอน',
    en: 'Learning',
    to: '/learning-media',
    match: ['/learning-media'],
  },
  {
    id: 'datacenter',
    th: 'ข้อมูลสารสนเทศ',
    en: 'Big Data',
    to: '/data-center',
    match: ['/data-center', '/students', '/sar', '/onet', '/open-data'],
    mega: {
      links: [
        { title: 'ข้อมูลนักเรียน (แยกตามระดับชั้น)', desc: 'รายชื่อนักเรียน อบ.2–ม.3 ทั้งหมด 249 คน', to: '/students' },
        { title: 'School Big Data Dashboard', desc: 'สถิตินักเรียน อบ.2–ม.3 และงบประมาณ', to: '/data-center' },
        { title: 'รายงานประเมินตนเอง SAR', desc: 'ผลประเมิน 3 มาตรฐานและตัวชี้วัด', to: '/sar' },
        { title: 'เปรียบเทียบผลทดสอบ O-NET ป.6', desc: 'เทียบโรงเรียน เขตพื้นที่ และประเทศ', to: '/onet' },
        { title: 'ข้อมูลเปิด Open Data (CSV / JSON)', desc: 'ดาวน์โหลดชุดข้อมูลสาธารณะ CC BY 4.0', to: '/open-data' },
      ],
      featured: {
        badge: 'Open Data CC BY 4.0',
        title: 'School Big Data Center',
        desc: 'โปร่งใส ตรวจสอบได้ ดาวน์โหลดข้อมูลสถิตินักเรียนและงบประมาณได้ทันที',
        to: '/open-data',
        cta: 'เปิดหน้า Open Data',
      },
    },
  },
  {
    id: 'campus',
    th: 'อาคารและ สพฐ.',
    en: 'Campus',
    to: '/campus',
    match: ['/campus', '/obec-eservice'],
    mega: {
      links: [
        { title: 'สำรวจอาคารสถานที่ (Campus Explorer)', desc: 'ดูภาพอาคารเรียน ห้องแล็บ และจองห้อง', to: '/campus' },
        { title: 'ระบบ E-Service สพฐ. / สพป.อด.3', desc: 'AMSS++, DMC, Thai School Lunch, DPA', to: '/obec-eservice' },
      ],
      featured: {
        badge: 'OBEC & Campus',
        title: 'จองใช้ห้องและอาคารเรียน',
        desc: 'ตรวจสอบความจุห้องและส่งคำขอจองออนไลน์พร้อมตรวจเวลาชนอัตโนมัติ',
        to: '/campus',
        cta: 'เปิด Campus Explorer',
      },
    },
  },
  { id: 'services', th: 'บริการออนไลน์', en: 'E-Services', to: '/services', match: ['/services'] },
];

export function Header({
  lang,
  setLang,
  darkMode,
  setDarkMode,
  highContrast,
  setHighContrast,
  fontSize,
  setFontSize,
  onOpenSearch,
  onOpenPortal,
  portalUser,
}) {
  const { schoolInfo } = useSchoolStore();
  const { path } = useRouter();
  const [openMega, setOpenMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMega(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-bar-inner">
          <div className="utility-left">
            <span className="utility-item" style={{ fontWeight: 500 }}>
              {lang === 'th' ? schoolInfo.districtTh : schoolInfo.districtEn}
            </span>
          </div>

          <div className="utility-right">
            <RouteLink to="/services" className="utility-item utility-link">
              E-Services
            </RouteLink>
            <a href={`tel:${schoolInfo.phone}`} className="utility-item utility-link">
              <Phone size={13} />
              {schoolInfo.phone}
            </a>
            <a href={`mailto:${schoolInfo.email}`} className="utility-item utility-link">
              <Mail size={13} />
              {schoolInfo.email}
            </a>

            <span className="utility-divider" aria-hidden="true" />

            <div className="a11y-group" role="group" aria-label="เครื่องมือการเข้าถึง">
              <button
                type="button"
                className={`a11y-btn ${fontSize === 'sm' ? 'is-active' : ''}`}
                onClick={() => setFontSize('sm')}
                title="ลดขนาดตัวอักษร"
              >
                A−
              </button>
              <button
                type="button"
                className={`a11y-btn ${fontSize === 'md' ? 'is-active' : ''}`}
                onClick={() => setFontSize('md')}
                title="ขนาดตัวอักษรปกติ"
              >
                A
              </button>
              <button
                type="button"
                className={`a11y-btn ${fontSize === 'lg' ? 'is-active' : ''}`}
                onClick={() => setFontSize('lg')}
                title="เพิ่มขนาดตัวอักษร"
              >
                A+
              </button>
              <button
                type="button"
                className={`a11y-btn ${highContrast ? 'is-active' : ''}`}
                onClick={() => setHighContrast((v) => !v)}
                title="โหมดความต่างสีสูง"
                aria-label="โหมดความต่างสีสูง"
              >
                <Contrast size={13} />
              </button>
              <button
                type="button"
                className={`a11y-btn ${darkMode ? 'is-active' : ''}`}
                onClick={() => setDarkMode((v) => !v)}
                title={darkMode ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด'}
                aria-label="สลับโหมดมืด"
              >
                {darkMode ? <Sun size={13} /> : <Moon size={13} />}
              </button>
              <button
                type="button"
                className="a11y-btn is-active"
                onClick={() => setLang((l) => (l === 'th' ? 'en' : 'th'))}
                title="สลับภาษา TH / EN"
              >
                {lang === 'th' ? 'TH | EN' : 'EN | TH'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <header className="site-header" ref={navRef}>
        <div className="container">
          <div className="header-top-row">
            <RouteLink to="/" className="brand-link">
              <SchoolCrest size={46} />
              <div className="brand-titles">
                <span className="brand-name-th">
                  {lang === 'th' ? schoolInfo.nameTh : schoolInfo.nameEn}
                </span>
                <span className="brand-name-en">
                  {lang === 'th' ? schoolInfo.nameEn : schoolInfo.nameTh} •{' '}
                  {schoolInfo.shortCode}
                </span>
              </div>
            </RouteLink>

            <div className="header-tools">
              <button
                type="button"
                className="search-trigger"
                onClick={onOpenSearch}
                aria-label="ค้นหาข้อมูลโรงเรียน"
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Search size={15} />
                  <span>{lang === 'th' ? 'ค้นหาข้อมูลโรงเรียน...' : 'Search school...'}</span>
                </span>
                <span className="kbd-badge">Ctrl K</span>
              </button>

              <button
                type="button"
                className="mobile-menu-btn"
                aria-label="เปิดเมนู"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div className="nav-bar-row">
          <div className="container">
            <nav className="nav-desktop" aria-label="เมนูหลัก">
              {NAV_ITEMS.map((item) => {
                const primary = lang === 'th' ? item.th : item.en;
                const secondary = lang === 'th' ? item.en : item.th;
                const isOpen = openMega === item.id;
                const isActive = item.match ? item.match.includes(path) : path === item.to;

                if (!item.mega) {
                  return (
                    <RouteLink
                      key={item.id}
                      to={item.to}
                      className={`nav-tab-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setOpenMega(null)}
                    >
                      <span className="nav-tab-stack">
                        <span className="nav-primary-label">{primary}</span>
                        <span className="nav-secondary-label">{secondary}</span>
                      </span>
                    </RouteLink>
                  );
                }

                return (
                  <div key={item.id} className="nav-item-wrap">
                    <button
                      type="button"
                      className={`nav-tab-btn ${isActive ? 'is-active' : ''} ${isOpen ? 'is-open' : ''}`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenMega(isOpen ? null : item.id)}
                    >
                      <span className="nav-tab-stack">
                        <span className="nav-primary-label">{primary}</span>
                        <span className="nav-secondary-label">{secondary}</span>
                      </span>
                      <ChevronDown size={14} style={{ opacity: 0.7 }} />
                    </button>

                    {isOpen && (
                      <div className="mega-menu-panel" role="menu">
                        <div className="mega-links-grid">
                          {item.mega.links.map((link) => (
                            <RouteLink
                              key={link.title}
                              to={link.to}
                              className="mega-link"
                              onClick={() => setOpenMega(null)}
                            >
                              <span className="mega-link-title">{link.title}</span>
                              <span className="mega-link-desc">{link.desc}</span>
                            </RouteLink>
                          ))}
                        </div>
                        <div className="mega-featured">
                          <div>
                            <span className="mega-featured-badge">{item.mega.featured.badge}</span>
                            <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 6 }}>
                              {item.mega.featured.title}
                            </div>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: '#cbd5e1' }}>
                              {item.mega.featured.desc}
                            </p>
                          </div>
                          <RouteLink
                            to={item.mega.featured.to}
                            className="btn btn-gold"
                            style={{ marginTop: 14, padding: '8px 12px', fontSize: '0.82rem' }}
                            onClick={() => setOpenMega(null)}
                          >
                            {item.mega.featured.cta}
                          </RouteLink>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <RouteLink
              key={item.id}
              to={item.to}
              className={`nav-tab-btn ${path === item.to ? 'is-active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {lang === 'th' ? `${item.th} (${item.en})` : `${item.en} (${item.th})`}
            </RouteLink>
          ))}
          <RouteLink
            to="/admin"
            className="btn btn-gold"
            style={{ marginTop: 6 }}
            onClick={() => setMobileOpen(false)}
          >
            ระบบจัดการ Admin
          </RouteLink>
        </div>
      </header>
    </>
  );
}
