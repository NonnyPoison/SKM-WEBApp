import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardCheck,
  FileCheck2,
  FileSearch,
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
import { parseVideoEmbed } from '../utils/videoEmbed';
import { assetUrl } from '../utils/assetUrl';

const PERSONAS = {
  parent: {
    id: 'parent',
    label: 'ผู้ปกครอง',
    icon: Users,
    headlineTh: 'ดูแลบุตรหลานอย่างใกล้ชิด ตั้งแต่ อ.2 ถึง ม.3',
    leadTh: 'สมัครเรียนออนไลน์ ติดตามคำร้อง ปพ.1/ปพ.7 ดูปฏิทินสอบ และตรวจสอบผลประเมินคุณภาพ SAR 86.60% ได้ครบในที่เดียว',
    primaryCta: { label: 'สมัครเรียน อ.2 / ป.1 / ม.1', to: '/services' },
    secondaryCta: { label: 'ดูปฏิทินสอบและกิจกรรม', to: '/calendar' },
    recommended: [
      { title: 'สมัครเรียนออนไลน์ 2570', desc: 'ลงทะเบียนล่วงหน้าและรับรหัสติดตามทันที', to: '/services', tab: 'admissions' },
      { title: 'ขอใบรับรอง ปพ.1 / ปพ.7', desc: 'ยื่นคำร้องออนไลน์ ไม่ต้องรอคิว', to: '/services', tab: 'request' },
      { title: 'ดูรายชื่อครูประจำชั้น', desc: 'ทำเนียบครูครบทั้ง 20 ท่าน อ.2–ม.3', to: '/staff' },
    ],
  },
  student: {
    id: 'student',
    label: 'นักเรียน',
    icon: GraduationCap,
    headlineTh: 'เรียนรู้ได้ทุกที่ ด้วยคลังสื่อและข้อสอบออนไลน์',
    leadTh: 'รวมบทเรียน DLTV, สสวท. Project 14, เตรียมสอบ RT/NT/O-NET และตรวจสอบเกียรติบัตรดิจิทัลได้ตลอด 24 ชม.',
    primaryCta: { label: 'เข้าสู่คลังสื่อการสอน', to: '/learning-media' },
    secondaryCta: { label: 'ดูวิดีโอ SKM News', to: '/skm-news' },
    recommended: [
      { title: 'คลังสื่อการสอน อ.2 – ม.3', desc: 'วิดีโอ ใบงาน และสื่อโต้ตอบครบทุกวิชา', to: '/learning-media' },
      { title: 'เปรียบเทียบผล O-NET', desc: 'ดูคะแนนเฉลี่ยและแนวทางเตรียมสอบ', to: '/onet' },
      { title: 'ทำเนียบเกียรติยศนักเรียน', desc: 'ผลงานเหรียญทองศิลปหัตถกรรม', to: '/achievements' },
    ],
  },
  teacher: {
    id: 'teacher',
    label: 'ครูและบุคลากร',
    icon: BookOpen,
    headlineTh: 'ศูนย์รวมระบบงาน สพฐ. ข้อมูล Big Data และ Admin CMS',
    leadTh: 'เข้าถึง AMSS++, DMC, DPA, Thai School Lunch, ระบบจองห้องเรียน และหน้าจัดการข่าวสารได้ในคลิกเดียว',
    primaryCta: { label: 'เปิดระบบ E-Service สพฐ.', to: '/obec-eservice' },
    secondaryCta: { label: 'เข้าหน้า Admin CMS', to: '/admin' },
    recommended: [
      { title: 'รวมระบบงาน สพป.อุดรธานี เขต 3', desc: 'AMSS++, DMC, School MIS, DPA', to: '/obec-eservice' },
      { title: 'จองห้องประชุม / อาคารเรียน', desc: 'ตรวจสอบคิวว่างและป้องกันเวลาชนอัตโนมัติ', to: '/services', tab: 'booking' },
      { title: 'รายงาน SAR และ Open Data', desc: 'ดาวน์โหลดไฟล์ CSV / JSON เพื่อทำรายงาน', to: '/open-data' },
    ],
  },
  visitor: {
    id: 'visitor',
    label: 'บุคคลทั่วไป',
    icon: User,
    headlineTh: 'โปร่งใส ทันสมัย ด้วยระบบ School Big Data',
    leadTh: 'สำรวจประวัติโรงเรียนศรีขวัญเมือง ผลงานระดับเขตพื้นที่ อาคารสถานที่ และชุดข้อมูลเปิด Open Data CC BY 4.0',
    primaryCta: { label: 'เกี่ยวกับโรงเรียน', to: '/about' },
    secondaryCta: { label: 'School Big Data Center', to: '/data-center' },
    recommended: [
      { title: 'สำรวจอาคารสถานที่', desc: 'ดูภาพอาคารเรียน ห้องแล็บ และห้องสมุด', to: '/campus' },
      { title: 'รายงานประเมินตนเอง SAR', desc: 'ผลประเมิน 86.60% ระดับยอดเยี่ยม', to: '/sar' },
      { title: 'ชุดข้อมูลเปิด CC BY 4.0', desc: 'ดาวน์โหลดข้อมูลสถิติและงบประมาณ', to: '/open-data' },
    ],
  },
};

const QUICK_ACCESS = [
  { to: '/calendar', icon: CalendarDays, th: 'ปฏิทินกิจกรรม', en: 'Calendar' },
  { to: '/services', icon: FileCheck2, th: 'บริการ E-Services', en: 'E-Services' },
  { to: '/data-center', icon: BarChart3, th: 'School Big Data', en: 'Big Data' },
  { to: '/obec-eservice', icon: Layers, th: 'E-Service สพฐ.', en: 'OBEC Systems' },
  { to: '/staff', icon: Users, th: 'ทำเนียบบุคลากร', en: 'Faculty & Staff' },
];

export function HomePage({
  lang,
  persona,
  setPersona,
  onOpenCertModal,
  onJumpToTracker,
  onJumpToServiceTab,
  onOpenChat,
}) {
  const { schoolInfo, newsItems, videoNews, calendarEvents } = useSchoolStore();
  const { navigate } = useRouter();
  const [selectedVideo, setSelectedVideo] = useState(null);
  const activePersona = PERSONAS[persona] || PERSONAS.parent;
  const activeEmbedUrl = selectedVideo
    ? selectedVideo.embedUrl || parseVideoEmbed(selectedVideo.embedInput || '').embedUrl
    : '';

  const kpiCards = [
    { icon: GraduationCap, value: schoolInfo.stats.students, labelTh: 'นักเรียนทั้งหมด', labelEn: 'Students', tint: '#e8f3fc', color: '#1668b8' },
    { icon: Users, value: schoolInfo.stats.staff, labelTh: 'ครูและบุคลากร', labelEn: 'Teachers & Staff', tint: '#fdecee', color: '#c22737' },
    { icon: Building2, value: schoolInfo.stats.rooms, labelTh: 'ห้องเรียนและแล็บ', labelEn: 'Classrooms', tint: '#e8f3fc', color: '#0e4a84' },
    { icon: ShieldCheck, value: schoolInfo.stats.levels, labelTh: 'ระดับชั้นที่เปิดสอน', labelEn: 'Grade Levels', tint: '#fdecee', color: '#a31e2c' },
  ];

  const appTiles = [
    { icon: BarChart3, title: 'School Big Data & SAR', desc: 'สถิตินักเรียน O-NET และ Open Data', to: '/data-center' },
    { icon: Award, title: 'ทำเนียบเกียรติยศ', desc: 'ผลงานนักเรียน ครู และโรงเรียน', to: '/achievements' },
    { icon: CalendarDays, title: 'ปฏิทินกิจกรรม (.ics)', desc: 'กำหนดการสอบและกิจกรรมสำคัญ', to: '/calendar' },
    { icon: BookOpen, title: 'คลังสื่อการสอนออนไลน์', desc: 'DLTV / สสวท. ระดับ อ.2 – ม.3', to: '/learning-media' },
    { icon: Layers, title: 'อาคารสถานที่และ สพฐ.', desc: 'Campus Explorer และระบบเขตพื้นที่', to: '/campus' },
    { icon: FileCheck2, title: 'บริการออนไลน์ E-Services', desc: 'สมัครเรียน ยื่นคำร้อง จองห้อง', to: '/services' },
    { icon: ShieldCheck, title: 'ตรวจสอบเกียรติบัตร', desc: 'ตรวจรหัสเกียรติบัตรดิจิทัล', action: onOpenCertModal },
    { icon: FileSearch, title: 'ติดตามสถานะคำร้อง', desc: 'ตรวจความคืบหน้าคำร้องด้วยรหัส', action: onJumpToTracker },
  ];

  return (
    <div className="page-fade">
      {/* Hero Banner with Personalized Experience Switcher */}
      <section className="hero-section">
        <div className="hero-backdrop">
          <img
            src={assetUrl('/images/campus-hero.jpg')}
            alt={`บรรยากาศ${schoolInfo.nameTh}`}
          />
          <div className="hero-scrim" />
        </div>

        <div className="container">
          <div className="hero-grid">
            <div>
              {/* Personalized Audience Switcher */}
              <div className="persona-switcher stagger-1" role="tablist" aria-label="เลือกกลุ่มผู้ใช้งานเพื่อปรับเนื้อหา">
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
                      {p.label}
                    </button>
                  );
                })}
              </div>

              <div className="hero-eyebrow stagger-2">
                <span>—</span>
                <span>{schoolInfo.nameTh} • {schoolInfo.nameEn}</span>
              </div>

              <h1 key={persona} className="hero-title stagger-2">
                {lang === 'th' ? activePersona.headlineTh : schoolInfo.nameEn}
              </h1>

              <p className="hero-motto stagger-3">
                {lang === 'th' ? schoolInfo.mottoTh : schoolInfo.mottoEn}
              </p>

              <p className="hero-lead stagger-3">
                {lang === 'th'
                  ? activePersona.leadTh
                  : `${schoolInfo.districtEn} — Quality education (${schoolInfo.stats.levels}) with School Big Data and AI-assisted digital services.`}
              </p>

              <div className="hero-actions stagger-4">
                <RouteLink to={activePersona.primaryCta.to} className="btn btn-gold">
                  {activePersona.primaryCta.label}
                  <ArrowRight size={16} />
                </RouteLink>
                <RouteLink to={activePersona.secondaryCta.to} className="btn btn-frosted">
                  {activePersona.secondaryCta.label}
                </RouteLink>
                <button type="button" className="btn btn-frosted" onClick={onOpenChat}>
                  <Sparkles size={15} />
                  ถาม AI โรงเรียน
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping 6-icon Quick Access Bar */}
      <div className="container quick-access-wrap stagger-4">
        <div className="quick-access-bar" role="navigation" aria-label="ทางลัดบริการหลัก">
          {QUICK_ACCESS.map((item) => {
            const Icon = item.icon;
            return (
              <RouteLink key={item.to} to={item.to} className="quick-pill-item">
                <span className="quick-pill-icon">
                  <Icon size={20} />
                </span>
                <span className="quick-pill-label">
                  {lang === 'th' ? item.th : item.en}
                </span>
              </RouteLink>
            );
          })}
        </div>
      </div>

      {/* 5 KPI Cards */}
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
                    <div className="kpi-label">
                      {lang === 'th' ? stat.labelTh : stat.labelEn}
                    </div>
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
                <Sparkles size={13} /> บริการรวดเร็วใน 1 คลิก
              </span>
              <h2 className="section-title" style={{ fontSize: '1.45rem', marginBottom: 6 }}>
                ต้องการติดต่อโรงเรียนหรือยื่นคำร้องเรื่องใด?
              </h2>
              <p className="section-subtitle" style={{ marginBottom: 14 }}>
                เลือกบริการที่ต้องการเพื่อเข้าสู่แบบฟอร์มทันที หรือคุยกับผู้ช่วย AI ของโรงเรียนได้ตลอด 24 ชม.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href={`tel:${schoolInfo.phone}`} className="btn btn-outline">
                  <Phone size={15} /> โทร. {schoolInfo.phone}
                </a>
                <button type="button" className="btn btn-blue" onClick={onOpenChat}>
                  <MessageCircle size={15} /> คุยกับผู้ช่วย AI ทันที
                </button>
              </div>
            </div>

            <div className="conversion-steps">
              <button
                type="button"
                className="conversion-action-card"
                onClick={() => onJumpToServiceTab('admissions')}
              >
                <ClipboardCheck size={20} color="var(--blue-600)" />
                <strong style={{ fontSize: '0.92rem' }}>สมัครเรียน 2570</strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  ระดับชั้น อ.2 – ม.3 รับรหัสยืนยันทันที
                </span>
              </button>
              <button
                type="button"
                className="conversion-action-card"
                onClick={() => onJumpToServiceTab('request')}
              >
                <FileCheck2 size={20} color="#15803d" />
                <strong style={{ fontSize: '0.92rem' }}>ขอเอกสาร ปพ.1/ปพ.7</strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  ยื่นคำร้องออนไลน์ ติดตามสถานะได้
                </span>
              </button>
              <button
                type="button"
                className="conversion-action-card"
                onClick={() => onJumpToServiceTab('booking')}
              >
                <Building2 size={20} color="#b45309" />
                <strong style={{ fontSize: '0.92rem' }}>นัดเยี่ยมชม / จองห้อง</strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  เช็กคิวว่างและจองล่วงหน้าอัตโนมัติ
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Index Preview: Latest News & Upcoming Calendar */}
      <section className="section">
        <div className="container">
          <div className="news-calendar-grid">
            <div>
              <div className="section-header" style={{ marginBottom: 16 }}>
                <div>
                  <span className="section-kicker">LATEST NEWS</span>
                  <h2 className="section-title">ข่าวประชาสัมพันธ์ล่าสุด</h2>
                </div>
                <RouteLink to="/news" className="btn btn-outline">
                  ดูข่าวทั้งหมด ({newsItems.length}) <ArrowRight size={15} />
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
                          {item.category}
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
                  ปฏิทินกิจกรรม
                </h3>
                <RouteLink to="/calendar" style={{ fontSize: '0.82rem', color: 'var(--blue-600)', fontWeight: 600 }}>
                  ดูทั้งหมด
                </RouteLink>
              </div>
              {calendarEvents.slice(0, 3).map((ev) => (
                <div key={ev.id} className="calendar-event-row">
                  <div className="cal-date-pill">
                    <strong style={{ fontSize: '0.94rem' }}>{ev.day}</strong>
                    <span style={{ fontSize: '0.72rem' }}>{ev.month}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{ev.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {ev.location} • {ev.type}
                    </div>
                  </div>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      {/* School Video News Band (SKM News) right after Latest News */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">SKM NEWS • วิดีโอข่าวโรงเรียน</span>
              <h2 className="section-title">วิดีโอข่าวโรงเรียนศรีขวัญเมือง</h2>
              <p className="section-subtitle">
                รับชมประมวลภาพกิจกรรม ผลงานนักเรียน และวิดีโอจาก YouTube / Facebook ของโรงเรียน
              </p>
            </div>
            <RouteLink to="/skm-news" className="btn btn-gold">
              <Video size={16} />
              ดูทุกตอน ({videoNews.length})
              <ArrowRight size={15} />
            </RouteLink>
          </div>

          <div className="video-grid">
            {videoNews.slice(0, 3).map((vid) => (
              <button
                key={vid.id}
                type="button"
                className="video-card"
                onClick={() => setSelectedVideo(vid)}
              >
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
                  <div style={{ fontSize: '0.76rem', color: '#f5c443', fontWeight: 600 }}>
                    {vid.ep} • {vid.date} {vid.platform ? `• ${vid.platform}` : ''}
                  </div>
                  <h3 style={{ margin: '6px 0 0', fontSize: '0.96rem', lineHeight: 1.45 }}>
                    {vid.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* App Center */}
      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">APP CENTER • ศูนย์รวมระบบงานโรงเรียน</span>
              <h2 className="section-title">เลือกเข้าใช้งานหน้าบริการต่าง ๆ</h2>
            </div>
          </div>

          <div className="app-center-grid">
            {appTiles.map((tile) => {
              const Icon = tile.icon;
              if (tile.action) {
                return (
                  <button key={tile.title} type="button" className="card app-tile" onClick={tile.action}>
                    <span className="quick-pill-icon" style={{ flexShrink: 0 }}>
                      <Icon size={20} />
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{tile.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{tile.desc}</div>
                    </div>
                  </button>
                );
              }
              return (
                <RouteLink key={tile.title} to={tile.to} className="card app-tile">
                  <span className="quick-pill-icon" style={{ flexShrink: 0 }}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{tile.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{tile.desc}</div>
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
              โปร่งใสด้วยข้อมูล School Big Data และคลังสื่อการสอน อ.2 – ม.3
            </h2>
            <p className="section-subtitle">
              ตรวจสอบผลประเมิน SAR 86.60%, เปรียบเทียบผล O-NET ป.6 หรือดาวน์โหลดชุดข้อมูลเปิด CC BY 4.0 ได้ทันที
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <RouteLink to="/sar" className="btn btn-gold">
              <BarChart3 size={17} />
              ดูรายงาน SAR 2568
            </RouteLink>
            <RouteLink to="/learning-media" className="btn btn-frosted">
              <Video size={17} />
              เข้าสู่คลังสื่อการสอน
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
              <button type="button" className="modal-close-btn" onClick={() => setSelectedVideo(null)} aria-label="ปิด">
                <X size={18} />
              </button>
            </div>
            {activeEmbedUrl ? (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: 12,
                  overflow: 'hidden',
                  background: '#000',
                  marginBottom: 14,
                }}
              >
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
              <img
                src={assetUrl(selectedVideo.thumb || '/images/campus-hero.jpg')}
                alt={selectedVideo.title}
                style={{ width: '100%', borderRadius: 10, marginBottom: 12 }}
              />
            )}
            <p style={{ color: 'var(--ink-secondary)', marginBottom: 0 }}>{selectedVideo.summary}</p>
          </div>
        </div>
      )}
    </div>
  );
}
