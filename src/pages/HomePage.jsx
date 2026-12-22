import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  GraduationCap,
  Layers,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { RouteLink, useRouter } from '../context/RouterContext';
import { useLang } from '../context/LangContext';
import { parseVideoEmbed } from '../utils/videoEmbed';
import { assetUrl } from '../utils/assetUrl';
import { getCalendarRelativeStatus } from '../utils/calendarSort';

const PERSONAS = {
  parent: {
    id: 'parent',
    labelTh: 'ผู้ปกครอง',
    labelEn: 'Parents',
    icon: Users,
    headlineTh: 'ดูแลบุตรหลานอย่างใกล้ชิด ตั้งแต่ อ.2 ถึง ม.3',
    headlineEn: 'Caring for Every Learner from Kindergarten to Grade 9',
    leadTh: 'ตรวจสอบรายชื่อนักเรียนแยกตามชั้น ดูทำเนียบครูประจำชั้น ปฏิทินสอบ และรายงานประเมินคุณภาพ SAR 86.60% ได้ครบในที่เดียว',
    leadEn: 'Check class-by-class student directories, homeroom teachers, exam calendars, and our 86.60% Excellent SAR report in one place.',
    primaryCta: { labelTh: 'ดูข้อมูลนักเรียน อ.2 – ม.3', labelEn: 'View Student Directory (K.2–M.3)', to: '/students' },
    secondaryCta: { labelTh: 'ดูปฏิทินสอบและกิจกรรม', labelEn: 'School Calendar', to: '/calendar' },
  },
  student: {
    id: 'student',
    labelTh: 'นักเรียน',
    labelEn: 'Students',
    icon: GraduationCap,
    headlineTh: 'เรียนรู้ได้ทุกที่ ด้วยคลังสื่อและข้อสอบออนไลน์',
    headlineEn: 'Learn Anywhere with Online Teaching Media & Exam Prep',
    leadTh: 'รวมบทเรียน DLTV, สสวท. Project 14, เตรียมสอบ RT/NT/O-NET และตรวจสอบเกียรติบัตรดิจิทัลได้ตลอด 24 ชม.',
    leadEn: 'Access DLTV lessons, IPST Project 14 resources, RT/NT/O-NET practice, and digital certificate verification 24/7.',
    primaryCta: { labelTh: 'เข้าสู่คลังสื่อการสอน', labelEn: 'Open Learning Media Hub', to: '/learning-media' },
    secondaryCta: { labelTh: 'ดูวิดีโอ SKM News', labelEn: 'Watch SKM News', to: '/skm-news' },
  },
  teacher: {
    id: 'teacher',
    labelTh: 'ครูและบุคลากร',
    labelEn: 'Teachers & Staff',
    icon: BookOpen,
    headlineTh: 'ศูนย์รวมระบบงาน สพฐ. ข้อมูล Big Data และ Admin CMS',
    headlineEn: 'Unified OBEC Systems, School Big Data & Admin CMS',
    leadTh: 'เข้าถึง AMSS++, DMC, DPA, Thai School Lunch, ข้อมูลนักเรียนรายปี และรายงานคุณภาพ SAR ได้ในคลิกเดียว',
    leadEn: 'One-click access to AMSS++, DMC, DPA, Thai School Lunch, multi-year student records, and SAR quality dashboards.',
    primaryCta: { labelTh: 'เปิดระบบ E-Service สพฐ.', labelEn: 'Open OBEC E-Services', to: '/obec-eservice' },
    secondaryCta: { labelTh: 'เปิด School Big Data', labelEn: 'Open School Big Data', to: '/data-center' },
  },
  visitor: {
    id: 'visitor',
    labelTh: 'บุคคลทั่วไป',
    labelEn: 'Visitors',
    icon: User,
    headlineTh: 'โปร่งใส ทันสมัย ด้วยระบบ School Big Data',
    headlineEn: 'Transparent, Modern Education Powered by School Big Data',
    leadTh: 'สำรวจประวัติโรงเรียนศรีขวัญเมือง อาคารสถานที่ ทำเนียบบุคลากร และชุดข้อมูลเปิด Open Data CC BY 4.0',
    leadEn: 'Explore Srikhwanmuang School profile, campus facilities, faculty directory, and public Open Data CC BY 4.0 datasets.',
    primaryCta: { labelTh: 'เกี่ยวกับโรงเรียน', labelEn: 'About Our School', to: '/about' },
    secondaryCta: { labelTh: 'School Big Data Center', labelEn: 'School Big Data Center', to: '/data-center' },
  },
};

const QUICK_ACCESS = [
  { to: '/calendar', icon: CalendarDays, th: 'ปฏิทินกิจกรรม', en: 'Calendar' },
  { to: '/students', icon: GraduationCap, th: 'ข้อมูลนักเรียน', en: 'Students' },
  { to: '/data-center', icon: BarChart3, th: 'School Big Data', en: 'Big Data' },
  { to: '/obec-eservice', icon: Layers, th: 'E-Service สพฐ.', en: 'OBEC Systems' },
  { to: '/staff', icon: Users, th: 'ทำเนียบบุคลากร', en: 'Faculty & Staff' },
];

export function HomePage({ persona, setPersona, onOpenCertModal, onOpenChat }) {
  const { schoolInfo, newsItems, videoNews, calendarEvents } = useSchoolStore();
  const { t, tr } = useLang();
  const { navigate } = useRouter();
  const [selectedVideo, setSelectedVideo] = useState(null);
  const activePersona = PERSONAS[persona] || PERSONAS.parent;
  const activeEmbedUrl = selectedVideo
    ? selectedVideo.embedUrl || parseVideoEmbed(selectedVideo.embedInput || '').embedUrl
    : '';

  const kpiCards = [
    { icon: GraduationCap, value: schoolInfo.stats.students, labelTh: 'นักเรียนทั้งหมด', labelEn: 'Total Students', tint: '#e8f3fc', color: '#1668b8' },
    { icon: Users, value: schoolInfo.stats.staff, labelTh: 'ครูและบุคลากร', labelEn: 'Teachers & Staff', tint: '#fdecee', color: '#c22737' },
    { icon: Building2, value: schoolInfo.stats.rooms, labelTh: 'ห้องเรียนและแล็บ', labelEn: 'Classrooms & Labs', tint: '#e8f3fc', color: '#0e4a84' },
    { icon: ShieldCheck, value: tr(schoolInfo.stats.levels), labelTh: 'ระดับชั้นที่เปิดสอน', labelEn: 'Grade Levels', tint: '#fdecee', color: '#a31e2c' },
  ];

  const appTiles = [
    { icon: BarChart3, titleTh: 'School Big Data & SAR', titleEn: 'School Big Data & SAR', descTh: 'สถิตินักเรียน O-NET และ Open Data', descEn: 'Enrollment, O-NET & Open Data', to: '/data-center' },
    { icon: GraduationCap, titleTh: 'ข้อมูลนักเรียน อ.2 – ม.3', titleEn: 'Student Directory', descTh: 'รายชื่อนักเรียนแยกตามชั้นและปีการศึกษา', descEn: 'Students by class & academic year', to: '/students' },
    { icon: CalendarDays, titleTh: 'ปฏิทินกิจกรรม (.ics)', titleEn: 'School Calendar (.ics)', descTh: 'กำหนดการสอบและกิจกรรมสำคัญ', descEn: 'Exam schedules & key events', to: '/calendar' },
    { icon: BookOpen, titleTh: 'คลังสื่อการสอนออนไลน์', titleEn: 'Online Learning Media', descTh: 'DLTV / สสวท. ระดับ อ.2 – ม.3', descEn: 'DLTV & IPST digital lessons', to: '/learning-media' },
    { icon: Building2, titleTh: 'อาคารสถานที่', titleEn: 'Campus Explorer', descTh: 'สำรวจอาคารเรียนและแหล่งเรียนรู้', descEn: 'Classrooms, labs & library', to: '/campus' },
    { icon: Layers, titleTh: 'ระบบ E-Service สพฐ.', titleEn: 'OBEC E-Services', descTh: 'AMSS++, DMC, DPA, Thai School Lunch', descEn: 'AMSS++, DMC, DPA & more', to: '/obec-eservice' },
    { icon: Users, titleTh: 'ทำเนียบบุคลากร', titleEn: 'Faculty & Staff', descTh: 'คณะผู้บริหารและครูประจำชั้น 20 ท่าน', descEn: '20 school leaders & teachers', to: '/staff' },
    { icon: ShieldCheck, titleTh: 'ตรวจสอบเกียรติบัตร', titleEn: 'Verify Certificate', descTh: 'ตรวจรหัสเกียรติบัตรดิจิทัล', descEn: 'Verify official digital certificates', action: onOpenCertModal },
  ];

  return (
    <div className="page-fade">
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="hero-backdrop">
          <img
            src={assetUrl('/images/campus-hero.jpg')}
            alt={t(`บรรยากาศ${schoolInfo.nameTh}`, `${schoolInfo.nameEn} Campus`)}
          />
          <div className="hero-scrim" />
        </div>

        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="persona-switcher stagger-1" role="tablist" aria-label={t('เลือกกลุ่มผู้ใช้งาน', 'Select visitor role')}>
                {Object.values(PERSONAS).map((p) => {
                  const Icon = p.icon;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={persona === p.id}
                      className={`persona-btn ${persona === p.id ? 'is-active' : ''}`}
                      onClick={() => setPersona(p.id)}
                    >
                      <Icon size={14} />
                      {t(p.labelTh, p.labelEn)}
                    </button>
                  );
                })}
              </div>

              <div className="hero-eyebrow stagger-2">
                <span>—</span>
                <span>{t(`${schoolInfo.nameTh} • ${schoolInfo.nameEn}`, `${schoolInfo.nameEn} • UDON THANI PESAO 3`)}</span>
              </div>

              <h1 key={persona} className="hero-title stagger-2">
                {t(activePersona.headlineTh, activePersona.headlineEn)}
              </h1>

              <p className="hero-motto stagger-3">
                {t(schoolInfo.mottoTh, schoolInfo.mottoEn)}
              </p>

              <p className="hero-lead stagger-3">
                {t(activePersona.leadTh, activePersona.leadEn)}
              </p>

              <div className="hero-actions stagger-4">
                <RouteLink to={activePersona.primaryCta.to} className="btn btn-gold">
                  {t(activePersona.primaryCta.labelTh, activePersona.primaryCta.labelEn)}
                  <ArrowRight size={16} />
                </RouteLink>
                <RouteLink to={activePersona.secondaryCta.to} className="btn btn-frosted">
                  {t(activePersona.secondaryCta.labelTh, activePersona.secondaryCta.labelEn)}
                </RouteLink>
                <button type="button" className="btn btn-frosted" onClick={onOpenChat}>
                  <Sparkles size={15} />
                  {t('ถาม AI โรงเรียน', 'Ask School AI')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Quick Access Bar */}
      <div className="container quick-access-wrap stagger-4">
        <div className="quick-access-bar" role="navigation" aria-label={t('ทางลัดบริการหลัก', 'Quick links')}>
          {QUICK_ACCESS.map((item) => {
            const Icon = item.icon;
            return (
              <RouteLink key={item.to} to={item.to} className="quick-pill-item">
                <span className="quick-pill-icon">
                  <Icon size={20} />
                </span>
                <span className="quick-pill-label">{t(item.th, item.en)}</span>
              </RouteLink>
            );
          })}
        </div>
      </div>

      {/* 4 KPI Cards */}
      <section className="kpi-strip">
        <div className="container">
          <div className="kpi-grid">
            {kpiCards.map((stat) => {
              const Icon = stat.icon;
              return (
                <RouteLink key={stat.labelTh} to="/data-center" className="kpi-card">
                  <div className="kpi-icon-box" style={{ background: stat.tint, color: stat.color }}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className="kpi-value">{stat.value}</div>
                    <div className="kpi-label">{t(stat.labelTh, stat.labelEn)}</div>
                  </div>
                </RouteLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conversion-Focused Quick Action Funnel */}
      <section className="section" style={{ paddingBottom: 16 }}>
        <div className="container">
          <div className="conversion-band">
            <div>
              <span className="ai-badge" style={{ marginBottom: 10 }}>
                <Sparkles size={13} /> {t('บริการรวดเร็วใน 1 คลิก', '1-Click Quick Access')}
              </span>
              <h2 className="section-title" style={{ fontSize: '1.45rem', marginBottom: 6 }}>
                {t('ค้นหาข้อมูลโรงเรียนหรือติดต่อเราได้ทันที', 'Find School Information or Contact Us Instantly')}
              </h2>
              <p className="section-subtitle" style={{ marginBottom: 14 }}>
                {t(
                  'เลือกบริการที่ต้องการด้านขวา หรือสอบถามผู้ช่วย AI จากข้อมูลจริงของโรงเรียนได้ตลอด 24 ชม.',
                  'Choose a shortcut on the right or ask our School AI Assistant 24/7.'
                )}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href={`tel:${schoolInfo.phone}`} className="btn btn-outline">
                  <Phone size={15} /> {t(`โทร. ${schoolInfo.phone}`, `Call ${schoolInfo.phone}`)}
                </a>
                <button type="button" className="btn btn-blue" onClick={onOpenChat}>
                  <MessageCircle size={15} /> {t('คุยกับผู้ช่วย AI ทันที', 'Chat with School AI')}
                </button>
              </div>
            </div>

            <div className="conversion-steps">
              <button type="button" className="conversion-action-card" onClick={() => navigate('/students')}>
                <GraduationCap size={20} color="var(--blue-600)" />
                <strong style={{ fontSize: '0.92rem' }}>{t('ตรวจสอบข้อมูลนักเรียน', 'Student Directory')}</strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  {t('แยกตามระดับชั้น อ.2 – ม.3 และปีการศึกษา', 'Browse K.2 – M.3 by class & year')}
                </span>
              </button>
              <button type="button" className="conversion-action-card" onClick={() => navigate('/obec-eservice')}>
                <Layers size={20} color="#15803d" />
                <strong style={{ fontSize: '0.92rem' }}>{t('ระบบ E-Service สพฐ.', 'OBEC E-Services')}</strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  AMSS++, DMC, DPA, Thai School Lunch
                </span>
              </button>
              <button type="button" className="conversion-action-card" onClick={() => navigate('/campus')}>
                <Building2 size={20} color="#c22737" />
                <strong style={{ fontSize: '0.92rem' }}>{t('สำรวจอาคารสถานที่', 'Campus Facilities')}</strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  {t('อาคารเรียน ห้องปฏิบัติการ และห้องสมุด', 'Classrooms, labs & learning spaces')}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News & Calendar */}
      <section className="section">
        <div className="container">
          <div className="news-calendar-grid">
            <div>
              <div className="section-header" style={{ marginBottom: 16 }}>
                <div>
                  <span className="section-kicker">LATEST NEWS</span>
                  <h2 className="section-title">{t('ข่าวประชาสัมพันธ์ล่าสุด', 'Latest News & Announcements')}</h2>
                </div>
                <RouteLink to="/news" className="btn btn-outline">
                  {t(`ดูข่าวทั้งหมด (${newsItems.length})`, `View All News (${newsItems.length})`)} <ArrowRight size={15} />
                </RouteLink>
              </div>

              <div className="news-card-list">
                {newsItems.slice(0, 2).map((item) => (
                  <RouteLink key={item.id} to="/news" className="card news-card" style={{ padding: 0, overflow: 'hidden' }}>
                    {item.image && (
                      <img
                        src={assetUrl(item.image)}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: '100%',
                          height: 155,
                          objectFit: 'cover',
                          outline: '1px solid var(--img-outline)',
                          outlineOffset: -1,
                        }}
                      />
                    )}
                    <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.78rem' }}>
                        <span className={`tag-badge ${item.category === 'รางวัล' ? 'gold' : ''}`}>
                          {tr(item.category)}
                        </span>
                        <span style={{ color: 'var(--ink-muted)' }}>{item.date}</span>
                      </div>
                      <h3 style={{ margin: 0, fontSize: '1rem', lineHeight: 1.42 }}>{item.title}</h3>
                      <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                        {item.excerpt}
                      </p>
                    </div>
                  </RouteLink>
                ))}
              </div>
            </div>

            <aside className="card calendar-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.15rem', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <CalendarDays size={19} color="#1668b8" />
                  {t('ปฏิทินกิจกรรม', 'School Calendar')}
                </h3>
                <RouteLink to="/calendar" style={{ fontSize: '0.82rem', color: 'var(--blue-600)', fontWeight: 600 }}>
                  {t('ดูทั้งหมด', 'View All')}
                </RouteLink>
              </div>
              {calendarEvents.slice(0, 4).map((ev) => {
                const rel = getCalendarRelativeStatus(ev);
                return (
                  <div key={ev.id} className={`calendar-event-row ${rel.state === 'past' ? 'is-past' : ''}`}>
                    <div className="cal-date-pill">
                      <strong style={{ fontSize: '0.94rem' }}>{ev.day}</strong>
                      <span style={{ fontSize: '0.72rem' }}>{ev.month}</span>
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{ev.title}</span>
                        {rel.labelTh && (
                          <span className={`cal-status-chip is-${rel.state}`}>
                            {t(rel.labelTh, rel.labelEn)}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {ev.location} • {tr(ev.type)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </aside>
          </div>
        </div>
      </section>

      {/* School Video News Band (SKM News) */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t('SKM NEWS • วิดีโอข่าวโรงเรียน', 'SKM NEWS • SCHOOL VIDEO REPORTS')}</span>
              <h2 className="section-title">{t('วิดีโอข่าวโรงเรียนศรีขวัญเมือง', 'Srikhwanmuang School Video News')}</h2>
              <p className="section-subtitle">
                {t(
                  'รับชมประมวลภาพกิจกรรม ผลงานนักเรียน และวิดีโอจาก YouTube / Facebook ของโรงเรียน',
                  'Watch campus highlights, student showcases, and YouTube/Facebook video stories.'
                )}
              </p>
            </div>
            <RouteLink to="/skm-news" className="btn btn-gold">
              <Video size={16} />
              {t(`ดูทุกตอน (${videoNews.length})`, `All Episodes (${videoNews.length})`)}
              <ArrowRight size={15} />
            </RouteLink>
          </div>

          <div className="video-grid">
            {videoNews.slice(0, 3).map((vid) => (
              <button key={vid.id} type="button" className="video-card" onClick={() => setSelectedVideo(vid)}>
                <div className="video-thumb">
                  <img
                    src={assetUrl(vid.thumb || '/images/campus-hero.jpg')}
                    alt={vid.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="video-play-circle">
                    <Play size={22} fill="currentColor" />
                  </span>
                  <span className="video-duration">{vid.duration}</span>
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontSize: '0.76rem', color: '#93d0ff', fontWeight: 600 }}>
                    {vid.ep} • {vid.date} {vid.platform ? `• ${vid.platform}` : ''}
                  </div>
                  <h3 style={{ margin: '6px 0 0', fontSize: '0.96rem', lineHeight: 1.45 }}>{vid.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* App Center */}
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">{t('APP CENTER • ศูนย์รวมระบบงานโรงเรียน', 'APP CENTER • SCHOOL DIGITAL SERVICES')}</span>
              <h2 className="section-title">{t('เลือกเข้าใช้งานหน้าบริการต่าง ๆ', 'Explore School Applications & Portals')}</h2>
            </div>
          </div>

          <div className="app-center-grid">
            {appTiles.map((tile) => {
              const Icon = tile.icon;
              if (tile.action) {
                return (
                  <button key={tile.titleTh} type="button" className="card app-tile" onClick={tile.action}>
                    <span className="quick-pill-icon" style={{ flexShrink: 0 }}>
                      <Icon size={20} />
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{t(tile.titleTh, tile.titleEn)}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{t(tile.descTh, tile.descEn)}</div>
                    </div>
                  </button>
                );
              }
              return (
                <RouteLink key={tile.titleTh} to={tile.to} className="card app-tile">
                  <span className="quick-pill-icon" style={{ flexShrink: 0 }}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{t(tile.titleTh, tile.titleEn)}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{t(tile.descTh, tile.descEn)}</div>
                  </div>
                </RouteLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Highlight Band */}
      <section className="section section-dark">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <span className="section-kicker">SAR QUALITY & LEARNING HUB</span>
            <h2 className="section-title" style={{ marginBottom: 6 }}>
              {t('โปร่งใสด้วยข้อมูล School Big Data และคลังสื่อการสอน อ.2 – ม.3', 'Transparent School Big Data & K.2–M.3 Online Learning Hub')}
            </h2>
            <p className="section-subtitle">
              {t(
                'ตรวจสอบผลประเมิน SAR 86.60%, เปรียบเทียบผล O-NET ป.6 หรือดาวน์โหลดชุดข้อมูลเปิด CC BY 4.0 ได้ทันที',
                'Review our 86.60% Excellent SAR assessment, O-NET benchmarks, or download CC BY 4.0 Open Data.'
              )}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <RouteLink to="/sar" className="btn btn-gold">
              <BarChart3 size={17} />
              {t('ดูรายงาน SAR 2568', 'View SAR Report')}
            </RouteLink>
            <RouteLink to="/learning-media" className="btn btn-frosted">
              <Video size={17} />
              {t('เข้าสู่คลังสื่อการสอน', 'Learning Media Hub')}
            </RouteLink>
          </div>
        </div>
      </section>

      {selectedVideo && (
        <div className="modal-overlay" onClick={() => setSelectedVideo(null)}>
          <div className="modal-dialog" style={{ maxWidth: 740 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="tag-badge gold">{selectedVideo.ep}</span>
                  {selectedVideo.platform && <span className="tag-badge">{selectedVideo.platform}</span>}
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{selectedVideo.date}</span>
                </div>
                <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-serif)' }}>{selectedVideo.title}</h3>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setSelectedVideo(null)} aria-label={t('ปิด', 'Close')}>
                <X size={18} />
              </button>
            </div>
            {activeEmbedUrl ? (
              <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', borderRadius: 12, overflow: 'hidden', background: '#000', marginBottom: 14 }}>
                <iframe
                  src={activeEmbedUrl}
                  title={selectedVideo.title}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <img src={assetUrl(selectedVideo.thumb || '/images/campus-hero.jpg')} alt={selectedVideo.title} style={{ width: '100%', borderRadius: 10, marginBottom: 12 }} />
            )}
            <p style={{ color: 'var(--ink-secondary)', marginBottom: 0 }}>{selectedVideo.summary}</p>
          </div>
        </div>
      )}
    </div>
  );
}
