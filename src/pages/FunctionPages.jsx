import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Building2,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Database,
  Download,
  ExternalLink,
  FileSearch,
  FileSpreadsheet,
  FileText,
  MapPin,
  Play,
  Search,
  TrendingUp,
  Video,
  X,
} from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { RouteLink } from '../context/RouterContext';
import { IDENTITY_EN, useLang } from '../context/LangContext';
import {
  BUDGET_PLANS,
  CAMPUS_BUILDINGS,
  ENROLLMENT_BY_YEAR,
  HALL_OF_PRIDE,
  OBEC_ESERVICES,
  ONET_DATA,
  SAR_STANDARDS,
  SCHOOL_IDENTITY,
} from '../data/schoolData';
import { parseVideoEmbed } from '../utils/videoEmbed';
import { assetUrl } from '../utils/assetUrl';
import { getCalendarRelativeStatus } from '../utils/calendarSort';

function PageBanner({ kicker, title, subtitle }) {
  const { t } = useLang();
  return (
    <section className="section section-dark" style={{ padding: '42px 0' }}>
      <div className="container">
        <RouteLink
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.84rem',
            color: '#93d0ff',
            marginBottom: 12,
          }}
        >
          <ArrowLeft size={15} />
          {t('กลับหน้าหลัก (Index)', 'Back to Home')}
        </RouteLink>
        <div>
          <span className="section-kicker">{kicker}</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
            {title}
          </h1>
          <p className="section-subtitle">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}

/* ==================== 1. ABOUT PAGE (/about) ==================== */
export function AboutPage() {
  const { schoolInfo } = useSchoolStore();
  const { lang, t, tr } = useLang();
  const [identityTab, setIdentityTab] = useState('philosophy');
  const currentId = lang === 'en' ? IDENTITY_EN[identityTab] : SCHOOL_IDENTITY[identityTab];

  return (
    <div>
      <PageBanner
        kicker="ABOUT SRIKHWANMUANG SCHOOL"
        title={t(`ประวัติ วิสัยทัศน์ และอัตลักษณ์ ${schoolInfo.nameTh}`, `History, Vision & Identity — ${schoolInfo.nameEn}`)}
        subtitle={t(`${schoolInfo.districtTh} • ก่อตั้ง ${schoolInfo.foundedYear}`, `${schoolInfo.districtEn} • Founded 1982 (B.E. 2525)`)}
      />
      <section className="section">
        <div className="container">
          <div className="identity-grid">
            <div className="card" style={{ padding: 24 }}>
              <div className="pill-row">
                {Object.entries(SCHOOL_IDENTITY).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    className={`pill-btn ${identityTab === key ? 'is-active' : ''}`}
                    onClick={() => setIdentityTab(key)}
                  >
                    {lang === 'en' ? IDENTITY_EN[key].label : item.label}
                  </button>
                ))}
              </div>
              <h2 style={{ margin: '18px 0 8px', fontFamily: 'var(--font-serif)' }}>{currentId.title}</h2>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{currentId.desc}</p>
            </div>

            <div className="card" style={{ padding: 22 }}>
              <div className="fact-mini-grid">
                <div className="fact-mini-card">
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{t('ก่อตั้งเมื่อ', 'Founded')}</div>
                  <strong>{t(`${schoolInfo.foundedYear} (${schoolInfo.ageYears} ปี)`, `1982 / B.E. 2525 (${schoolInfo.ageYears} yrs)`)}</strong>
                </div>
                <div className="fact-mini-card">
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{t('ระดับที่เปิดสอน', 'Grade Levels')}</div>
                  <strong>{tr(schoolInfo.stats.levels)}</strong>
                </div>
                <div className="fact-mini-card">
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{t('ผู้อำนวยการ', 'School Director')}</div>
                  <strong>{schoolInfo.director}</strong>
                </div>
                <div className="fact-mini-card">
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{t('ที่ตั้ง', 'Location')}</div>
                  <strong>{t('อ.บ้านดุง จ.อุดรธานี', 'Ban Dung, Udon Thani')}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 2. STAFF PAGE (/staff) ==================== */
export function StaffPage() {
  const { schoolInfo, staffList } = useSchoolStore();
  const { t, tr } = useLang();
  const [staffDept, setStaffDept] = useState('ทุกฝ่าย');
  const depts = ['ทุกฝ่าย', 'ฝ่ายบริหาร', 'ระดับปฐมวัย', 'ระดับประถมศึกษา', 'ระดับมัธยมศึกษาตอนต้น'];
  const filteredStaff =
    staffDept === 'ทุกฝ่าย' ? staffList : staffList.filter((s) => s.dept === staffDept);

  return (
    <div>
      <PageBanner
        kicker="FACULTY & STAFF DIRECTORY"
        title={t(`ทำเนียบผู้บริหารและบุคลากร ${schoolInfo.nameTh}`, `${schoolInfo.nameEn} — Leadership & Faculty`)}
        subtitle={t(`คณะผู้บริหาร ครูผู้สอน และบุคลากรทางการศึกษาทั้งหมด ${staffList.length} ท่าน`, `All ${staffList.length} school executives, homeroom teachers, and specialists`)}
      />
      <section className="section">
        <div className="container">
          <div className="pill-row" style={{ marginBottom: 20 }}>
            {depts.map((d) => (
              <button
                key={d}
                type="button"
                className={`pill-btn ${staffDept === d ? 'is-active' : ''}`}
                onClick={() => setStaffDept(d)}
              >
                {tr(d)}
              </button>
            ))}
          </div>

          <div className="staff-grid">
            {filteredStaff.map((p) => (
              <article key={p.id || p.name} className="card staff-card" style={{ textAlign: 'center' }}>
                {p.photo ? (
                  <img
                    src={p.photo}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      margin: '0 auto 14px',
                      border: '3px solid var(--gold-400)',
                    }}
                  />
                ) : (
                  <div
                    className="staff-avatar"
                    style={{ width: 72, height: 72, fontSize: '1.25rem', margin: '0 auto 14px' }}
                  >
                    {p.initials}
                  </div>
                )}
                <h2 style={{ margin: '0 0 4px', fontSize: '1rem' }}>{p.name}</h2>
                <div style={{ fontSize: '0.84rem', color: 'var(--blue-600)', fontWeight: 600 }}>{tr(p.role)}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: 6 }}>
                  {tr(p.dept)} • {p.subject}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 3. ACHIEVEMENTS PAGE (/achievements) ==================== */
export function AchievementsPage() {
  const { schoolInfo } = useSchoolStore();
  const { t, tr } = useLang();
  const [prideGroup, setPrideGroup] = useState('ทั้งหมด');
  const filteredPride =
    prideGroup === 'ทั้งหมด' ? HALL_OF_PRIDE : HALL_OF_PRIDE.filter((a) => a.group === prideGroup);

  return (
    <div>
      <PageBanner
        kicker="HALL OF PRIDE"
        title={t(`ทำเนียบเกียรติยศ ผลงานและรางวัล ${schoolInfo.nameTh}`, `${schoolInfo.nameEn} — Hall of Pride`)}
        subtitle={t('ความภาคภูมิใจของนักเรียน คณะครู และสถานศึกษาในระดับเขตพื้นที่และระดับประเทศ', 'Recognizing outstanding achievements of our students, teachers, and school')}
      />
      <section className="section">
        <div className="container">
          <div className="pill-row">
            {['ทั้งหมด', 'นักเรียน', 'ครูและบุคลากร', 'โรงเรียน'].map((g) => (
              <button
                key={g}
                type="button"
                className={`pill-btn ${prideGroup === g ? 'is-active' : ''}`}
                onClick={() => setPrideGroup(g)}
              >
                {tr(g)}
              </button>
            ))}
          </div>
          <div className="awards-grid">
            {filteredPride.map((aw) => (
              <article key={aw.id} className="card award-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span className="tag-badge gold">{tr(aw.group)}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{t(`ปี ${aw.year}`, `Year ${aw.year}`)}</span>
                </div>
                <h2 style={{ margin: '0 0 8px', fontSize: '1rem' }}>{aw.title}</h2>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {t('ผู้ได้รับรางวัล:', 'Recipient:')} <strong>{aw.recipient}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 4. NEWS PAGE (/news) ==================== */
export function NewsPage() {
  const { schoolInfo, newsItems } = useSchoolStore();
  const { t, tr } = useLang();
  const [cat, setCat] = useState('ทั้งหมด');
  const [selectedNews, setSelectedNews] = useState(null);
  const filtered = cat === 'ทั้งหมด' ? newsItems : newsItems.filter((n) => n.category === cat);

  return (
    <div>
      <PageBanner
        kicker="SCHOOL NEWS & ANNOUNCEMENTS"
        title={t('ข่าวประชาสัมพันธ์และประกาศ', 'News & Announcements')}
        subtitle={t(`ติดตามข่าวสารและกิจกรรมล่าสุดของ${schoolInfo.nameTh}`, `Latest updates and announcements from ${schoolInfo.nameEn}`)}
      />
      <section className="section">
        <div className="container">
          <div className="pill-row">
            {['ทั้งหมด', 'ประกาศรับสมัคร', 'กิจกรรม', 'วิชาการ', 'รางวัล', 'ประชาสัมพันธ์'].map((c) => (
              <button
                key={c}
                type="button"
                className={`pill-btn ${cat === c ? 'is-active' : ''}`}
                onClick={() => setCat(c)}
              >
                {tr(c)}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 20,
              marginTop: 20,
            }}
          >
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className="card news-card"
                style={{ padding: 0, overflow: 'hidden' }}
                onClick={() => setSelectedNews(item)}
              >
                {item.image && (
                  <img
                    src={assetUrl(item.image)}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: 180, objectFit: 'cover' }}
                  />
                )}
                <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.78rem' }}>
                    <span className={`tag-badge ${item.category === 'รางวัล' ? 'gold' : ''}`}>{item.category}</span>
                    <span style={{ color: 'var(--ink-muted)' }}>{item.date}</span>
                  </div>
                  <h2 style={{ margin: 0, fontSize: '1.04rem', lineHeight: 1.42 }}>{item.title}</h2>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>{item.excerpt}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedNews && (
        <div className="modal-overlay" onClick={() => setSelectedNews(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="tag-badge">{selectedNews.category}</span>{' '}
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{selectedNews.date}</span>
                <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-serif)' }}>{selectedNews.title}</h3>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setSelectedNews(null)}><X size={18} /></button>
            </div>
            {selectedNews.image && (
              <img
                src={assetUrl(selectedNews.image)}
                alt={selectedNews.title}
                style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 10, marginBottom: 14 }}
              />
            )}
            {(selectedNews.content || [selectedNews.excerpt]).map((p, i) => (
              <p key={i} style={{ color: 'var(--ink-secondary)' }}>{p}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== 5. CALENDAR PAGE (/calendar) ==================== */
function downloadIcsEvent(ev, schoolName) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `SUMMARY:${ev.title}`,
    `DTSTART:${ev.isoStart || '20270115T083000'}`,
    `DTEND:${ev.isoEnd || '20270115T160000'}`,
    `LOCATION:${ev.location}`,
    `DESCRIPTION:กิจกรรม${schoolName}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ev.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export function CalendarPage() {
  const { schoolInfo, calendarEvents } = useSchoolStore();
  const { t, tr } = useLang();

  return (
    <div>
      <PageBanner
        kicker="SCHOOL CALENDAR • iCal (.ics)"
        title={t('ปฏิทินกิจกรรมและกำหนดการสำคัญ', 'School Calendar & Key Dates')}
        subtitle={t(`กำหนดการสอบ กิจกรรม และวันรับสมัครของ${schoolInfo.nameTh} สามารถดาวน์โหลดไฟล์ .ics ลงปฏิทินได้ทันที`, `Academic schedules and school events for ${schoolInfo.nameEn} with .ics export`)}
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="card calendar-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <CalendarDays size={22} color="#1668b8" />
                {t(`รายการกิจกรรมทั้งหมด (${calendarEvents.length})`, `All Scheduled Events (${calendarEvents.length})`)}
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                {t('เรียงตามวันที่ใกล้จะมาถึงก่อน', 'Sorted by nearest upcoming date')}
              </span>
            </div>
            {calendarEvents.map((ev) => {
              const rel = getCalendarRelativeStatus(ev);
              return (
                <div key={ev.id} className={`calendar-event-row ${rel.state === 'past' ? 'is-past' : ''}`}>
                  <div className="cal-date-pill">
                    <strong>{ev.day}</strong>
                    <span style={{ fontSize: '0.72rem' }}>{ev.month}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.96rem' }}>{ev.title}</span>
                        {rel.labelTh && (
                          <span className={`cal-status-chip is-${rel.state}`}>
                            {t(rel.labelTh, rel.labelEn)}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{ev.location} • {tr(ev.type)}</div>
                    </div>
                    <button
                      type="button"
                      className="cal-ics-btn"
                      onClick={() => downloadIcsEvent(ev, schoolInfo.nameTh)}
                    >
                      <CalendarPlus size={14} />
                      {t('เพิ่มในปฏิทิน (.ics)', 'Add to Calendar (.ics)')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 6. SKM VIDEO NEWS PAGE (/skm-news) ==================== */
export function SkmNewsPage() {
  const { videoNews } = useSchoolStore();
  const { t } = useLang();
  const [selectedVideo, setSelectedVideo] = useState(null);

  const activeEmbedUrl = selectedVideo
    ? selectedVideo.embedUrl || parseVideoEmbed(selectedVideo.embedInput || '').embedUrl
    : '';

  return (
    <div>
      <PageBanner
        kicker={t('SKM NEWS • วิดีโอข่าวโรงเรียน', 'SKM NEWS • SCHOOL VIDEO REPORTS')}
        title={t('ศรีขวัญเมืองนิวส์ (SKM News)', 'Srikhwanmuang Video News (SKM News)')}
        subtitle={t('รวมตอนรายงานข่าว กิจกรรมนักเรียน และวิดีโอจาก YouTube / Facebook ของโรงเรียนศรีขวัญเมือง', 'Campus highlights, student stories, and YouTube/Facebook video embeds')}
      />
      <section className="section section-dark" style={{ paddingTop: 28 }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
            <span className="tag-badge gold" style={{ padding: '6px 12px' }}>
              <Video size={14} style={{ marginRight: 6 }} />
              {t(`ทั้งหมด ${videoNews.length} ตอน`, `${videoNews.length} Episodes`)}
            </span>
          </div>
          <div className="video-grid">
            {videoNews.map((vid) => (
              <button key={vid.id} type="button" className="video-card" onClick={() => setSelectedVideo(vid)}>
                <div className="video-thumb">
                  <img src={assetUrl(vid.thumb || '/images/campus-hero.jpg')} alt={vid.title} loading="lazy" />
                  <span className="video-play-circle"><Play size={22} fill="currentColor" /></span>
                  <span className="video-duration">{vid.duration}</span>
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontSize: '0.76rem', color: '#f5c443', fontWeight: 600 }}>
                    {vid.ep} • {vid.date} {vid.platform ? `• ${vid.platform}` : ''}
                  </div>
                  <h2 style={{ margin: '6px 0 0', fontSize: '0.98rem' }}>{vid.title}</h2>
                </div>
              </button>
            ))}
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
              <button type="button" className="modal-close-btn" onClick={() => setSelectedVideo(null)} aria-label="ปิด"><X size={18} /></button>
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

/* ==================== 7. LEARNING MEDIA PAGE (/learning-media) ==================== */
export function LearningMediaPage() {
  const { learningMedia } = useSchoolStore();
  const { t, tr } = useLang();
  const [grade, setGrade] = useState('ทั้งหมด');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const grades = ['ทั้งหมด', 'อ.2–อ.3', 'ป.1', 'ป.2', 'ป.3', 'ป.4', 'ป.5', 'ป.6'];
  const filtered = learningMedia.filter((m) => {
    const okGrade = grade === 'ทั้งหมด' || m.grade === grade;
    const q = query.trim().toLowerCase();
    const okQ = !q || m.title.toLowerCase().includes(q) || m.subject.toLowerCase().includes(q);
    return okGrade && okQ;
  });

  return (
    <div>
      <PageBanner
        kicker="ONLINE TEACHING MEDIA HUB"
        title={t('คลังสื่อการสอนออนไลน์ (อ.2 – ป.6)', 'Online Teaching Media Hub (K.2 – G.6)')}
        subtitle={t('รวบรวมบทเรียนวิดีโอ ใบงาน และสื่อโต้ตอบจาก DLTV สสวท. Project 14 และครูโรงเรียนศรีขวัญเมือง', 'Digital video lessons, worksheets, and interactive media from DLTV & IPST Project 14')}
      />
      <section className="section section-dark" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="media-controls-bar">
            <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#cbd5e1' }} />
              <input
                type="text"
                className="media-search-input"
                style={{ paddingLeft: 36, width: '100%' }}
                placeholder={t('ค้นหาบทเรียน เช่น RT, NT, O-NET, Scratch, นิทาน...', 'Search lessons (e.g., RT, NT, O-NET, Scratch)...')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="pill-row">
              {grades.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`pill-btn ${grade === g ? 'is-active' : ''}`}
                  onClick={() => setGrade(g)}
                >
                  {tr(g)}
                </button>
              ))}
            </div>
          </div>

          <div className="media-cards-grid">
            {filtered.map((unit) => (
              <article key={unit.id} className="media-unit-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                  <span style={{ color: '#93d0ff', fontWeight: 700 }}>{tr(unit.grade)} • {unit.subject}</span>
                  <span style={{ color: '#cbd5e1' }}>{unit.items} {t('สื่อ', 'items')}</span>
                </div>
                <h2 style={{ margin: 0, fontSize: '0.98rem' }}>{unit.title}</h2>
                <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{unit.format} • {unit.source}</div>
                <div style={{ marginTop: 'auto', paddingTop: 10 }}>
                  <button type="button" className="btn btn-gold" style={{ padding: '7px 14px', fontSize: '0.82rem' }} onClick={() => setSelected(unit)}>
                    <BookOpen size={14} /> {t('เปิดบทเรียน', 'Open Lesson')}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="tag-badge">{selected.grade} • {selected.subject}</span>
                <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-serif)' }}>{selected.title}</h3>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setSelected(null)}><X size={18} /></button>
            </div>
            <p style={{ color: 'var(--ink-secondary)' }}>
              แหล่งสื่อ: <strong>{selected.source}</strong> • รูปแบบ: {selected.format} ({selected.items} รายการ)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== 8. DATA CENTER PAGE (/data-center) ==================== */
export function DataCenterPage() {
  const { schoolInfo } = useSchoolStore();
  const { t, tr } = useLang();
  const [enrollYear, setEnrollYear] = useState(2569);
  const enroll = ENROLLMENT_BY_YEAR[enrollYear];
  const maxCount = Math.max(...enroll.levels.map((l) => l.count));

  return (
    <div>
      <PageBanner
        kicker="SCHOOL BIG DATA DASHBOARD"
        title={t(`แดชบอร์ดข้อมูลสารสนเทศ ${schoolInfo.nameTh}`, `${schoolInfo.nameEn} — Big Data Dashboard`)}
        subtitle={t('สถิติจำนวนนักเรียน อบ.2–ม.3 และความคืบหน้าแผนปฏิบัติการงบประมาณประจำปี', 'Enrollment analytics (K.2–M.3) and annual budget transparency')}
      />
      <section className="section">
        <div className="container">
          <div className="datacenter-grid" style={{ marginTop: 0 }}>
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>{t('จำนวนนักเรียนรายชั้น (อบ.2 – ม.3)', 'Enrollment by Grade Level')}</h2>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    {t(
                      `รวม ${enroll.total} คน • ชาย ${enroll.male} / หญิง ${enroll.female} • ครูต่อนักเรียน ${enroll.ratio}`,
                      `Total ${enroll.total} • Male ${enroll.male} / Female ${enroll.female} • Teacher Ratio ${enroll.ratio}`
                    )}
                  </div>
                </div>
                <div className="pill-row">
                  {[2569, 2568].map((y) => (
                    <button key={y} type="button" className={`pill-btn ${enrollYear === y ? 'is-active' : ''}`} onClick={() => setEnrollYear(y)}>
                      {t(`ปี ${y}`, `Year ${y}`)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="bar-chart-rows">
                {enroll.levels.map((row) => (
                  <div key={row.level} className="bar-row">
                    <strong>{tr(row.level)}</strong>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${Math.round((row.count / maxCount) * 100)}%` }} />
                    </div>
                    <span style={{ textAlign: 'right', fontWeight: 600 }}>{row.count} {t('คน', '')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 24 }}>
              <h2 style={{ margin: '0 0 6px', fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>{t('แผนปฏิบัติการและงบประมาณ ปี 2569', 'Action Plan & Budget (2026)')}</h2>
              <p style={{ margin: '0 0 16px', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>{t('ความโปร่งใส 23 โครงการ ใน 3 แผนงาน', '23 projects across 3 strategic plans')}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {BUDGET_PLANS.map((b) => (
                  <div key={b.plan}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: 5 }}>
                      <strong>{b.plan}</strong>
                      <span style={{ color: 'var(--blue-600)', fontWeight: 700 }}>{b.progress}%</span>
                    </div>
                    <div className="bar-track" style={{ height: 10 }}>
                      <div className="bar-fill" style={{ width: `${b.progress}%` }} />
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                      {t(`${b.projects} โครงการ • งบประมาณ ${b.budget}`, `${b.projects} projects • Budget ${b.budget}`)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 9. SAR REPORT PAGE (/sar) ==================== */
export function SarPage() {
  const { t, tr } = useLang();
  const [sarSort, setSarSort] = useState('code');
  const [expandedStds, setExpandedStds] = useState({ 'std-1': true, 'std-2': true, 'std-3': true });
  const sortedStds = [...SAR_STANDARDS].sort((a, b) =>
    sarSort === 'score' ? b.score - a.score : a.code.localeCompare(b.code)
  );

  return (
    <div>
      <PageBanner
        kicker="SAR QUALITY ASSESSMENT • 2568"
        title={t('รายงานการประเมินตนเองของสถานศึกษา (SAR) — 86.60% (ยอดเยี่ยม)', 'Self-Assessment Report (SAR) — 86.60% (Excellent)')}
        subtitle={t('ตรวจสอบคะแนนประเมินคุณภาพทั้ง 3 มาตรฐานและตัวชี้วัดเทียบค่าเป้าหมาย', 'Quality scores across all 3 national standards vs benchmark targets')}
      />
      <section className="section section-dark" style={{ paddingTop: 28 }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="pill-row" style={{ marginBottom: 18 }}>
            <button type="button" className={`pill-btn ${sarSort === 'code' ? 'is-active' : ''}`} onClick={() => setSarSort('code')}>{t('เรียงตามมาตรฐาน', 'Sort by Standard')}</button>
            <button type="button" className={`pill-btn ${sarSort === 'score' ? 'is-active' : ''}`} onClick={() => setSarSort('score')}>{t('คะแนนสูง → ต่ำ', 'Score High → Low')}</button>
          </div>
          {sortedStds.map((std) => {
            const isOpen = !!expandedStds[std.id];
            return (
              <div key={std.id} className="sar-std-card">
                <button
                  type="button"
                  className="sar-std-header"
                  onClick={() => setExpandedStds((prev) => ({ ...prev, [std.id]: !prev[std.id] }))}
                >
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#93d0ff', fontWeight: 700 }}>{tr(std.code)} • {tr(std.level)}</div>
                    <div style={{ fontWeight: 600 }}>{std.title}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <strong style={{ color: '#93d0ff' }}>{std.score.toFixed(1)}%</strong>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>
                {isOpen && (
                  <div className="sar-std-body">
                    {std.indicators.map((ind) => (
                      <div key={ind.code} className="sar-indicator">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem' }}>
                          <span>{ind.code} {ind.name}</span>
                          <strong style={{ color: ind.score >= ind.target ? '#86efac' : '#fde047' }}>{ind.score}% ({t('เป้า', 'Target')} {ind.target}%)</strong>
                        </div>
                        <div className="sar-progress-track">
                          <div className="sar-progress-fill" style={{ width: `${ind.score}%` }} />
                          <div className="sar-target-marker" style={{ left: `${ind.target}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ==================== 10. O-NET PAGE (/onet) ==================== */
export function OnetPage() {
  const { t, tr } = useLang();
  const [showSeries, setShowSeries] = useState({ school: true, district: true, national: true });

  return (
    <div>
      <PageBanner
        kicker="NATIONAL TEST COMPARISON"
        title={t('เปรียบเทียบผลทดสอบทางการศึกษาระดับชาติ (O-NET ป.6)', 'National O-NET Benchmark Comparison (Grade 6)')}
        subtitle={t('เปรียบเทียบคะแนนเฉลี่ยโรงเรียนศรีขวัญเมือง กับ สพป.อุดรธานี เขต 3 และระดับประเทศ', 'Srikhwanmuang School average scores vs Udon Thani PESAO 3 and National averages')}
      />
      <section className="section section-dark" style={{ paddingTop: 28 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="onet-panel">
            <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--font-serif)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={20} color="#93d0ff" />
              {t('คะแนนเฉลี่ยรายวิชา O-NET ป.6 ปีการศึกษา 2568', 'O-NET Grade 6 Average Scores (2025)')}
            </h2>
            <div className="pill-row" style={{ marginBottom: 20 }}>
              <button type="button" className={`pill-btn ${showSeries.school ? 'is-active' : ''}`} onClick={() => setShowSeries((s) => ({ ...s, school: !s.school }))}>{t('โรงเรียนศรีขวัญเมือง', 'School')}</button>
              <button type="button" className={`pill-btn ${showSeries.district ? 'is-active' : ''}`} onClick={() => setShowSeries((s) => ({ ...s, district: !s.district }))}>{t('สพป.อุดรธานี เขต 3', 'District')}</button>
              <button type="button" className={`pill-btn ${showSeries.national ? 'is-active' : ''}`} onClick={() => setShowSeries((s) => ({ ...s, national: !s.national }))}>{t('ระดับประเทศ', 'National')}</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {ONET_DATA.map((row) => (
                <div key={row.subject}>
                  <div style={{ fontSize: '0.92rem', fontWeight: 600, marginBottom: 6 }}>{tr(row.subject)}</div>
                  {showSeries.school && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem' }}>
                      <span style={{ width: 84, color: '#ff9ca6' }}>{t('โรงเรียน', 'School')}</span>
                      <div className="sar-progress-track" style={{ flex: 1, marginTop: 0 }}>
                        <div style={{ width: `${row.school}%`, height: '100%', borderRadius: 999, background: '#c22737' }} />
                      </div>
                      <strong style={{ width: 42, textAlign: 'right' }}>{row.school}</strong>
                    </div>
                  )}
                  {showSeries.district && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem', marginTop: 5 }}>
                      <span style={{ width: 84, color: '#93d0ff' }}>{t('เขตพื้นที่', 'District')}</span>
                      <div className="sar-progress-track" style={{ flex: 1, marginTop: 0 }}>
                        <div style={{ width: `${row.district}%`, height: '100%', borderRadius: 999, background: '#38bdf8' }} />
                      </div>
                      <span style={{ width: 42, textAlign: 'right' }}>{row.district}</span>
                    </div>
                  )}
                  {showSeries.national && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem', marginTop: 5 }}>
                      <span style={{ width: 84, color: '#cbd5e1' }}>{t('ประเทศ', 'National')}</span>
                      <div className="sar-progress-track" style={{ flex: 1, marginTop: 0 }}>
                        <div style={{ width: `${row.national}%`, height: '100%', borderRadius: 999, background: '#94a3b8' }} />
                      </div>
                      <span style={{ width: 42, textAlign: 'right' }}>{row.national}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 11. OPEN DATA PAGE (/open-data) ==================== */
function triggerDownload(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function OpenDataPage() {
  const { schoolInfo } = useSchoolStore();
  const { t } = useLang();
  const enroll = ENROLLMENT_BY_YEAR[2569];

  const datasets = [
    {
      title: t('สถิตินักเรียนรายชั้น ปีการศึกษา 2569 (อบ.2 – ม.3)', 'Enrollment Statistics by Grade — Year 2026 (K.2 – M.3)'),
      desc: t('จำนวนนักเรียนแยกตามระดับชั้นและเพศของโรงเรียนศรีขวัญเมือง', 'Student counts broken down by grade level and gender'),
      csv: () => {
        const rows = ['Year,Grade,Count', ...enroll.levels.map((l) => `2569,${l.level},${l.count}`)];
        triggerDownload('skm-students-2569.csv', '\uFEFF' + rows.join('\n'), 'text/csv;charset=utf-8');
      },
      json: () => triggerDownload('skm-students-2569.json', JSON.stringify(enroll, null, 2), 'application/json'),
    },
    {
      title: t('รายงานผลประเมินคุณภาพ SAR และคะแนน O-NET ป.6', 'SAR Quality Assessment & O-NET Grade 6 Scores'),
      desc: t('ชุดข้อมูลคะแนนรายมาตรฐาน SAR 3 มาตรฐานและคะแนนเปรียบเทียบ O-NET', 'Quality assessment standards and O-NET benchmark comparison data'),
      csv: () => {
        const rows = ['Subject,School,District,National', ...ONET_DATA.map((r) => `${r.subject},${r.school},${r.district},${r.national}`)];
        triggerDownload('skm-onet-2568.csv', '\uFEFF' + rows.join('\n'), 'text/csv;charset=utf-8');
      },
      json: () => triggerDownload('skm-sar-onet.json', JSON.stringify({ sar: SAR_STANDARDS, onet: ONET_DATA }, null, 2), 'application/json'),
    },
    {
      title: t('แผนปฏิบัติการและงบประมาณประจำปี 2569', 'Annual Action Plan & Budget (2026)'),
      desc: t('ความโปร่งใสโครงการและอัตราการเบิกจ่ายงบประมาณตามแผนงาน', 'Project transparency and budget disbursement rates by strategic plan'),
      csv: () => {
        const rows = ['Plan,Projects,Budget,ProgressPct', ...BUDGET_PLANS.map((b) => `"${b.plan}",${b.projects},"${b.budget}",${b.progress}`)];
        triggerDownload('skm-budget-2569.csv', '\uFEFF' + rows.join('\n'), 'text/csv;charset=utf-8');
      },
      json: () => triggerDownload('skm-budget-2569.json', JSON.stringify(BUDGET_PLANS, null, 2), 'application/json'),
    },
  ];

  return (
    <div>
      <PageBanner
        kicker="OPEN DATA CATALOG • CC BY 4.0"
        title={t(`ชุดข้อมูลเปิดเพื่อสาธารณะ ${schoolInfo.nameTh}`, `${schoolInfo.nameEn} — Public Open Data`)}
        subtitle={t('เผยแพร่ข้อมูลในรูปแบบมาตรฐานเปิด (CSV / JSON) เพื่อความโปร่งใสและนำไปใช้ประโยชน์ทางวิชาการ', 'Download public datasets in standard CSV / JSON formats under CC BY 4.0')}
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 920, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {datasets.map((ds) => (
            <div key={ds.title} className="card opendata-strip" style={{ marginTop: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="kpi-icon-box" style={{ background: 'var(--blue-soft)', color: 'var(--blue-600)' }}>
                  <Database size={22} />
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>{ds.title}</div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>{ds.desc}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="btn btn-outline" onClick={ds.csv}>
                  <FileSpreadsheet size={16} /> CSV
                </button>
                <button type="button" className="btn btn-blue" onClick={ds.json}>
                  <Download size={16} /> JSON
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ==================== 12. CAMPUS EXPLORER PAGE (/campus) ==================== */
export function CampusPage() {
  const { t } = useLang();
  const [selectedBuilding, setSelectedBuilding] = useState(CAMPUS_BUILDINGS[0]);

  return (
    <div>
      <PageBanner
        kicker="CAMPUS EXPLORER"
        title={t('สำรวจอาคารสถานที่และแหล่งเรียนรู้', 'Campus Facilities & Learning Spaces')}
        subtitle={t('ดูรายละเอียดอาคารเรียน ห้องปฏิบัติการ และพื้นที่การเรียนรู้ของโรงเรียนศรีขวัญเมือง', 'Explore classrooms, science/computer labs, library, and multipurpose spaces')}
      />
      <section className="section">
        <div className="container">
          <div className="campus-explorer-grid">
            <div className="card" style={{ padding: 20 }}>
              <img src={assetUrl(selectedBuilding.image)} alt={selectedBuilding.name} className="campus-viewer-img" />
              <div style={{ marginTop: 16 }}>
                <span className="tag-badge">{selectedBuilding.type}</span>
                <h2 style={{ margin: '8px 0 4px', fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>{selectedBuilding.name}</h2>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{selectedBuilding.desc}</p>
              </div>
              <div style={{ display: 'flex', gap: 18, marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-light)', fontSize: '0.82rem', color: 'var(--ink-muted)', flexWrap: 'wrap' }}>
                <span>{t('สร้างเมื่อ:', 'Built:')} <strong>{selectedBuilding.yearBuilt}</strong></span>
                <span>{t('พื้นที่:', 'Spaces:')} <strong>{selectedBuilding.rooms}</strong></span>
                <span>{t('รองรับสูงสุด:', 'Capacity:')} <strong>{selectedBuilding.capacity}</strong></span>
              </div>
            </div>

            <div className="building-list">
              {CAMPUS_BUILDINGS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`building-item-btn ${selectedBuilding.id === b.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedBuilding(b)}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{b.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{b.type} • {b.capacity}</div>
                  </div>
                  <MapPin size={16} color="var(--blue-600)" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 13. OBEC E-SERVICE DIRECTORY PAGE (/obec-eservice) ==================== */
export function ObecEServicePage() {
  const { t, tr } = useLang();
  const [obecCat, setObecCat] = useState('ทั้งหมด');
  const cats = ['ทั้งหมด', 'ข้อมูลสารสนเทศ', 'บุคลากรและเงินเดือน', 'วิชาการและการแข่งขัน', 'งบประมาณและพัสดุ', 'ดูแลนักเรียน'];
  const filteredObec = obecCat === 'ทั้งหมด' ? OBEC_ESERVICES : OBEC_ESERVICES.filter((i) => i.category === obecCat);

  return (
    <div>
      <PageBanner
        kicker="OBEC & DISTRICT E-SERVICES"
        title={t('รวมระบบ E-Service สพฐ. และ สพป.อุดรธานี เขต 3', 'OBEC & Udon Thani PESAO 3 E-Service Directory')}
        subtitle={t('ศูนย์รวมทางลัดระบบงานอิเล็กทรอนิกส์สำหรับครูและบุคลากรทางการศึกษา', 'Quick directory of Ministry of Education & OBEC electronic systems for staff')}
      />
      <section className="section">
        <div className="container">
          <div className="pill-row">
            {cats.map((c) => (
              <button key={c} type="button" className={`pill-btn ${obecCat === c ? 'is-active' : ''}`} onClick={() => setObecCat(c)}>
                {tr(c)}
              </button>
            ))}
          </div>
          <div className="eservice-dir-grid">
            {filteredObec.map((sys) => (
              <div key={sys.name} className="card eservice-chip">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.92rem' }}>{sys.name}</strong>
                  <ExternalLink size={14} color="var(--ink-muted)" />
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>{sys.desc}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--blue-600)', fontWeight: 600 }}>{tr(sys.category)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== 14. ONE-STOP E-SERVICES PAGE (/services) ==================== */
const REQUEST_TYPES = [
  'ขอใบรับรองผลการเรียน (ปพ.1 / ปพ.7)',
  'แจ้งลาหยุดเรียน / ขออนุญาตผู้ปกครอง',
  'แจ้งซ่อมอุปกรณ์ / อาคารสถานที่',
  'นัดพบครูประจำชั้น / เยี่ยมชมโรงเรียน',
  'ร้องเรียน / แจ้งเบาะแสความโปร่งใส (ITA)',
  'คำขอใช้สิทธิ์ข้อมูลส่วนบุคคล (PDPA)',
];

export function ServicesPage({ activeTab, setActiveTab }) {
  const { petitions, addPetition } = useSchoolStore();
  const [adm, setAdm] = useState({ studentName: '', level: 'อนุบาล 2', parentName: '', phone: '' });
  const [admResult, setAdmResult] = useState(null);
  const [req, setReq] = useState({ type: REQUEST_TYPES[0], requester: '', phone: '', detail: '' });
  const [reqResult, setReqResult] = useState(null);
  const [trackCode, setTrackCode] = useState(petitions[0]?.id || 'REQ-2569-1024');

  function submitAdmissions(e) {
    e.preventDefault();
    if (!adm.studentName.trim() || !adm.parentName.trim() || !adm.phone.trim()) return;
    const code = `SKM-2570-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = { id: code, type: `สมัครเรียน ${adm.level}`, requester: adm.studentName, date: 'วันนี้', status: 'รับลงทะเบียนออนไลน์แล้ว รอตรวจสูติบัตร', step: 1 };
    addPetition(record);
    setAdmResult(record);
    setTrackCode(code);
  }

  function submitRequest(e) {
    e.preventDefault();
    if (!req.requester.trim() || !req.phone.trim()) return;
    const code = `REQ-2569-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = { id: code, type: req.type, requester: req.requester, date: 'วันนี้', status: 'ส่งคำร้องเข้าสู่ระบบธุรการเรียบร้อยแล้ว', step: 1 };
    addPetition(record);
    setReqResult(record);
    setTrackCode(code);
  }

  const foundPetition = petitions.find((p) => p.id.toLowerCase() === trackCode.trim().toLowerCase());
  const safeTab = activeTab === 'booking' ? 'admissions' : activeTab;

  return (
    <div>
      <PageBanner
        kicker="ONE-STOP E-SERVICES"
        title="บริการออนไลน์ (สมัครเรียน / คำร้อง / ติดตาม)"
        subtitle="ยื่นเรื่องออนไลน์และรับรหัสติดตามสถานะได้ทันที ตลอด 24 ชั่วโมง"
      />
      <section className="section">
        <div className="container">
          <div className="card eservices-hub">
            <div className="pill-row" style={{ marginBottom: 24 }}>
              <button type="button" className={`pill-btn ${safeTab === 'admissions' ? 'is-active' : ''}`} onClick={() => setActiveTab('admissions')}>
                <ClipboardCheck size={14} style={{ marginRight: 6 }} /> สมัครเรียน อ.2 / ป.1
              </button>
              <button type="button" className={`pill-btn ${safeTab === 'request' ? 'is-active' : ''}`} onClick={() => setActiveTab('request')}>
                <FileText size={14} style={{ marginRight: 6 }} /> ยื่นคำร้อง E-Service
              </button>
              <button type="button" className={`pill-btn ${safeTab === 'track' ? 'is-active' : ''}`} onClick={() => setActiveTab('track')}>
                <FileSearch size={14} style={{ marginRight: 6 }} /> ติดตามคำร้อง ({petitions.length})
              </button>
            </div>

            {safeTab === 'admissions' && (
              <form onSubmit={submitAdmissions}>
                <div className="form-grid">
                  <div className="form-field">
                    <label className="form-label">ชื่อ-นามสกุลนักเรียน *</label>
                    <input className="form-input" required placeholder="เช่น ด.ช. ภูมิพัฒน์ ใจดี" value={adm.studentName} onChange={(e) => setAdm({ ...adm, studentName: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label className="form-label">ระดับชั้นที่ต้องการสมัคร</label>
                    <select className="form-select" value={adm.level} onChange={(e) => setAdm({ ...adm, level: e.target.value })}>
                      <option>อนุบาล 2</option>
                      <option>อนุบาล 3 (ย้ายเข้า)</option>
                      <option>ประถมศึกษาปีที่ 1</option>
                      <option>ประถมศึกษาปีที่ 2 – 6 (ย้ายเข้า)</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">ชื่อผู้ปกครอง *</label>
                    <input className="form-input" required value={adm.parentName} onChange={(e) => setAdm({ ...adm, parentName: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label className="form-label">เบอร์โทรศัพท์ *</label>
                    <input className="form-input" required value={adm.phone} onChange={(e) => setAdm({ ...adm, phone: e.target.value })} />
                  </div>
                </div>
                <div style={{ marginTop: 18, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-blue">ยืนยันลงทะเบียนสมัครเรียน</button>
                  {admResult && <span className="status-banner"><CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} /> รหัสติดตาม: <strong>{admResult.id}</strong></span>}
                </div>
              </form>
            )}

            {safeTab === 'request' && (
              <form onSubmit={submitRequest}>
                <div className="form-grid">
                  <div className="form-field full">
                    <label className="form-label">ประเภทคำร้อง</label>
                    <select className="form-select" value={req.type} onChange={(e) => setReq({ ...req, type: e.target.value })}>
                      {REQUEST_TYPES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">ชื่อผู้ยื่นคำร้อง *</label>
                    <input className="form-input" required value={req.requester} onChange={(e) => setReq({ ...req, requester: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label className="form-label">เบอร์โทรศัพท์ *</label>
                    <input className="form-input" required value={req.phone} onChange={(e) => setReq({ ...req, phone: e.target.value })} />
                  </div>
                  <div className="form-field full">
                    <label className="form-label">รายละเอียด</label>
                    <textarea rows={2} className="form-textarea" value={req.detail} onChange={(e) => setReq({ ...req, detail: e.target.value })} />
                  </div>
                </div>
                <div style={{ marginTop: 18, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-blue">ส่งคำร้องออนไลน์</button>
                  {reqResult && <span className="status-banner"><CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} /> รหัสติดตาม: <strong>{reqResult.id}</strong></span>}
                </div>
              </form>
            )}

            {safeTab === 'track' && (
              <div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                  <input className="form-input" style={{ maxWidth: 320 }} value={trackCode} onChange={(e) => setTrackCode(e.target.value)} />
                  <div className="pill-row">
                    {petitions.slice(0, 4).map((p) => (
                      <button key={p.id} type="button" className="pill-btn" onClick={() => setTrackCode(p.id)}>{p.id}</button>
                    ))}
                  </div>
                </div>
                {foundPetition ? (
                  <div className="status-banner">
                    <strong>รหัส: {foundPetition.id}</strong> • วันที่ยื่น: {foundPetition.date}
                    <div style={{ marginTop: 6, fontWeight: 600 }}>{foundPetition.type}</div>
                    <div style={{ fontSize: '0.88rem' }}>ผู้ยื่น: {foundPetition.requester}</div>
                    <div style={{ marginTop: 8 }}>สถานะปัจจุบัน: <strong>{foundPetition.status}</strong> (ขั้นตอน {foundPetition.step}/4)</div>
                  </div>
                ) : (
                  <p style={{ color: 'var(--ink-muted)' }}>ไม่พบรหัสคำร้อง “{trackCode}”</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
