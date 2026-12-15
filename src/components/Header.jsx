import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Contrast,
  Mail,
  Menu,
  Moon,
  Phone,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { RouteLink, useRouter } from '../context/RouterContext';
import { useLang } from '../context/LangContext';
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
        { th: 'ประวัติ วิสัยทัศน์ และอัตลักษณ์', en: 'History, Vision & Identity', descTh: 'ข้อมูลพื้นฐาน วิสัยทัศน์ และอัตลักษณ์โรงเรียน', descEn: 'School profile, philosophy, and identity', to: '/about' },
        { th: 'ทำเนียบผู้บริหารและบุคลากร', en: 'Leadership & Faculty', descTh: 'รายชื่อครูประจำวิชาและฝ่ายงาน', descEn: 'Directory of all 20 school personnel', to: '/staff' },
        { th: 'ทำเนียบเกียรติยศ (Hall of Pride)', en: 'Hall of Pride', descTh: 'ผลงานนักเรียน ครู และโรงเรียน', descEn: 'Student, teacher, and school honors', to: '/achievements' },
        { th: 'สำรวจอาคารสถานที่', en: 'Campus Explorer', descTh: 'ดูภาพอาคารเรียนและแหล่งเรียนรู้', descEn: 'Explore buildings and learning facilities', to: '/campus' },
      ],
      featured: {
        badge: 'SRIKHWANMUANG',
        titleTh: 'โรงเรียนศรีขวัญเมือง',
        titleEn: 'Srikhwanmuang School',
        descTh: 'สังกัด สพป.อุดรธานี เขต 3 จัดการศึกษา อ.2 – ม.3 อย่างมีคุณภาพ',
        descEn: 'Udon Thani PESAO 3 • Quality K.2 – M.3 extended-opportunity education',
        to: '/about',
        ctaTh: 'อ่านประวัติโรงเรียน',
        ctaEn: 'Read School Profile',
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
        { th: 'ข่าวประชาสัมพันธ์และประกาศ', en: 'News & Announcements', descTh: 'อัปเดตข่าวสารล่าสุดพร้อมภาพกิจกรรม', descEn: 'Latest school updates and announcements', to: '/news' },
        { th: 'ปฏิทินกิจกรรม (รองรับ .ics)', en: 'School Calendar (.ics)', descTh: 'บันทึกกำหนดการลงปฏิทินมือถือ', descEn: 'Download academic events to your calendar', to: '/calendar' },
        { th: 'วิดีโอข่าวโรงเรียน (SKM News)', en: 'SKM Video News', descTh: 'สรุปกิจกรรมและผลงานนักเรียน', descEn: 'Watch campus highlights and video reports', to: '/skm-news' },
      ],
      featured: {
        badge: 'iCal Ready',
        titleTh: 'ปฏิทินกิจกรรมโรงเรียน',
        titleEn: 'School Activity Calendar',
        descTh: 'กดเพิ่มกำหนดการสอบ RT / NT / O-NET และวันรับสมัครลงปฏิทินได้ทันที',
        descEn: 'Add exam dates and school events to your calendar in one click',
        to: '/calendar',
        ctaTh: 'เปิดหน้าปฏิทินกิจกรรม',
        ctaEn: 'Open Calendar',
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
        { th: 'ข้อมูลนักเรียน (แยกตามระดับชั้น)', en: 'Student Directory', descTh: 'รายชื่อนักเรียน อบ.2–ม.3 ทั้งหมด 249 คน', descEn: '249 students organized by class and academic year', to: '/students' },
        { th: 'School Big Data Dashboard', en: 'Big Data Dashboard', descTh: 'สถิตินักเรียน อบ.2–ม.3 และงบประมาณ', descEn: 'Enrollment analytics and budget overview', to: '/data-center' },
        { th: 'รายงานประเมินตนเอง SAR', en: 'SAR Quality Report', descTh: 'ผลประเมิน 3 มาตรฐานและตัวชี้วัด', descEn: 'Self-Assessment Report across 3 standards', to: '/sar' },
        { th: 'เปรียบเทียบผลทดสอบ O-NET ป.6', en: 'O-NET Comparison', descTh: 'เทียบโรงเรียน เขตพื้นที่ และประเทศ', descEn: 'School vs District vs National scores', to: '/onet' },
        { th: 'ข้อมูลเปิด Open Data (CSV / JSON)', en: 'Open Data (CSV / JSON)', descTh: 'ดาวน์โหลดชุดข้อมูลสาธารณะ CC BY 4.0', descEn: 'Download public school datasets (CC BY 4.0)', to: '/open-data' },
      ],
      featured: {
        badge: 'Open Data CC BY 4.0',
        titleTh: 'School Big Data Center',
        titleEn: 'School Big Data Center',
        descTh: 'โปร่งใส ตรวจสอบได้ ดาวน์โหลดข้อมูลสถิตินักเรียนและงบประมาณได้ทันที',
        descEn: 'Transparent school data available for instant CSV and JSON export',
        to: '/open-data',
        ctaTh: 'เปิดหน้า Open Data',
        ctaEn: 'Open Data Catalog',
      },
    },
  },
  { id: 'campus', th: 'อาคารสถานที่', en: 'Campus', to: '/campus', match: ['/campus'] },
  { id: 'obec', th: 'ระบบ E-Service สพฐ.', en: 'OBEC E-Service', to: '/obec-eservice', match: ['/obec-eservice'] },
];

export function Header({
  darkMode,
  setDarkMode,
  highContrast,
  setHighContrast,
  fontSize,
  setFontSize,
  onOpenSearch,
}) {
  const { schoolInfo } = useSchoolStore();
  const { lang, setLang, t } = useLang();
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
              {t(schoolInfo.districtTh, schoolInfo.districtEn)}
            </span>
          </div>

          <div className="utility-right">
            <RouteLink to="/obec-eservice" className="utility-item utility-link">
              {t('E-Service สพฐ.', 'OBEC E-Service')}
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

            <div className="a11y-group" role="group" aria-label={t('เครื่องมือการเข้าถึง', 'Accessibility tools')}>
              <button
                type="button"
                className={`a11y-btn ${fontSize === 'sm' ? 'is-active' : ''}`}
                onClick={() => setFontSize('sm')}
                title={t('ลดขนาดตัวอักษร', 'Decrease font size')}
              >
                A−
              </button>
              <button
                type="button"
                className={`a11y-btn ${fontSize === 'md' ? 'is-active' : ''}`}
                onClick={() => setFontSize('md')}
                title={t('ขนาดตัวอักษรปกติ', 'Default font size')}
              >
                A
              </button>
              <button
                type="button"
                className={`a11y-btn ${fontSize === 'lg' ? 'is-active' : ''}`}
                onClick={() => setFontSize('lg')}
                title={t('เพิ่มขนาดตัวอักษร', 'Increase font size')}
              >
                A+
              </button>
              <button
                type="button"
                className={`a11y-btn ${highContrast ? 'is-active' : ''}`}
                onClick={() => setHighContrast((v) => !v)}
                title={t('โหมดความต่างสีสูง', 'High contrast mode')}
                aria-label={t('โหมดความต่างสีสูง', 'High contrast mode')}
              >
                <Contrast size={13} />
              </button>
              <button
                type="button"
                className={`a11y-btn ${darkMode ? 'is-active' : ''}`}
                onClick={() => setDarkMode((v) => !v)}
                title={darkMode ? t('สลับเป็นโหมดสว่าง', 'Switch to light mode') : t('สลับเป็นโหมดมืด', 'Switch to dark mode')}
                aria-label={t('สลับโหมดมืด', 'Toggle dark mode')}
              >
                {darkMode ? <Sun size={13} /> : <Moon size={13} />}
              </button>
              <button
                type="button"
                className="a11y-btn is-active"
                onClick={() => setLang((l) => (l === 'th' ? 'en' : 'th'))}
                title={t('Switch to English', 'สลับเป็นภาษาไทย')}
              >
                {lang === 'th' ? 'TH → EN' : 'EN → TH'}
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
                  {t(schoolInfo.nameTh, schoolInfo.nameEn)}
                </span>
                <span className="brand-name-en">
                  {t(schoolInfo.nameEn, schoolInfo.nameTh)} • {t(schoolInfo.shortCode, 'SKM')}
                </span>
              </div>
            </RouteLink>

            <div className="header-tools">
              <button
                type="button"
                className="search-trigger"
                onClick={onOpenSearch}
                aria-label={t('ค้นหาข้อมูลโรงเรียน', 'Search school information')}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Search size={15} />
                  <span>{t('ค้นหาข้อมูลโรงเรียน...', 'Search school...')}</span>
                </span>
                <span className="kbd-badge">Ctrl K</span>
              </button>

              <button
                type="button"
                className="mobile-menu-btn"
                aria-label={t('เปิดเมนู', 'Open menu')}
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div className="nav-bar-row">
          <div className="container">
            <nav className="nav-desktop" aria-label={t('เมนูหลัก', 'Main navigation')}>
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
                              key={link.to + link.th}
                              to={link.to}
                              className="mega-link"
                              onClick={() => setOpenMega(null)}
                            >
                              <span className="mega-link-title">{t(link.th, link.en)}</span>
                              <span className="mega-link-desc">{t(link.descTh, link.descEn)}</span>
                            </RouteLink>
                          ))}
                        </div>
                        <div className="mega-featured">
                          <div>
                            <span className="mega-featured-badge">{item.mega.featured.badge}</span>
                            <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 6 }}>
                              {t(item.mega.featured.titleTh, item.mega.featured.titleEn)}
                            </div>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: '#cbd5e1' }}>
                              {t(item.mega.featured.descTh, item.mega.featured.descEn)}
                            </p>
                          </div>
                          <RouteLink
                            to={item.mega.featured.to}
                            className="btn btn-gold"
                            style={{ marginTop: 14, padding: '8px 12px', fontSize: '0.82rem' }}
                            onClick={() => setOpenMega(null)}
                          >
                            {t(item.mega.featured.ctaTh, item.mega.featured.ctaEn)}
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
        </div>
      </header>
    </>
  );
}
