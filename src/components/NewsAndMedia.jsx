import { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  CalendarPlus,
  Play,
  Search,
  Video,
  X,
} from 'lucide-react';
import {
  CALENDAR_EVENTS,
  LEARNING_MEDIA,
  NEWS_ITEMS,
  VIDEO_NEWS,
} from '../data/schoolData';

const NEWS_CATEGORIES = ['ทั้งหมด', 'ประกาศรับสมัคร', 'กิจกรรม', 'วิชาการ', 'รางวัล'];
const GRADES = ['ทั้งหมด', 'ม.1', 'ม.2', 'ม.3', 'ม.4', 'ม.5', 'ม.6'];

function downloadIcsEvent(ev) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wachira Panyapipat School//Calendar//TH',
    'BEGIN:VEVENT',
    `SUMMARY:${ev.title}`,
    `DTSTART:${ev.isoStart}`,
    `DTEND:${ev.isoEnd}`,
    `LOCATION:${ev.location}`,
    `DESCRIPTION:กิจกรรมโรงเรียนวชิรปัญญาพิพัฒน์ (${ev.type})`,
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

export function NewsAndMedia() {
  const [newsCat, setNewsCat] = useState('ทั้งหมด');
  const [selectedNews, setSelectedNews] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [mediaGrade, setMediaGrade] = useState('ทั้งหมด');
  const [mediaQuery, setMediaQuery] = useState('');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const filteredNews =
    newsCat === 'ทั้งหมด'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((n) => n.category === newsCat);

  const filteredMedia = LEARNING_MEDIA.filter((item) => {
    const matchGrade = mediaGrade === 'ทั้งหมด' || item.grade === mediaGrade;
    const q = mediaQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      item.source.toLowerCase().includes(q);
    return matchGrade && matchQuery;
  });

  return (
    <>
      {/* 1. Latest News + Calendar */}
      <section id="news" className="section">
        <div className="container">
          <div className="news-calendar-grid">
            <div>
              <div className="section-header" style={{ marginBottom: 16 }}>
                <div>
                  <span className="section-kicker">ข่าวสารและประกาศ</span>
                  <h2 className="section-title">ข่าวประชาสัมพันธ์ล่าสุด</h2>
                </div>
              </div>

              <div className="pill-row" role="tablist" aria-label="หมวดหมู่ข่าว">
                {NEWS_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={newsCat === cat}
                    className={`pill-btn ${newsCat === cat ? 'is-active' : ''}`}
                    onClick={() => setNewsCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="news-card-list">
                {filteredNews.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="card news-card"
                    onClick={() => setSelectedNews(item)}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        fontSize: '0.78rem',
                      }}
                    >
                      <span className={`tag-badge ${item.category === 'รางวัล' ? 'gold' : ''}`}>
                        {item.category}
                      </span>
                      <span style={{ color: 'var(--ink-muted)' }}>{item.date}</span>
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1rem', lineHeight: 1.42 }}>
                      {item.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                      {item.excerpt}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <aside className="card calendar-panel" aria-label="ปฏิทินกิจกรรม">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 12,
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.18rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <CalendarDays size={20} color="#1565c0" />
                  ปฏิทินกิจกรรม
                </h3>
                <span className="tag-badge">iCal (.ics)</span>
              </div>

              {CALENDAR_EVENTS.map((ev) => (
                <div key={ev.id} className="calendar-event-row">
                  <div className="cal-date-pill">
                    <strong style={{ fontSize: '0.96rem', lineHeight: 1.1 }}>{ev.day}</strong>
                    <span style={{ fontSize: '0.72rem' }}>{ev.month}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', lineHeight: 1.35 }}>
                      {ev.title}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                      {ev.location} • {ev.type}
                    </div>
                    <button
                      type="button"
                      className="cal-ics-btn"
                      onClick={() => downloadIcsEvent(ev)}
                    >
                      <CalendarPlus size={13} />
                      เพิ่มในปฏิทิน (.ics)
                    </button>
                  </div>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Dark Band: WPP Video News */}
      <section id="video-news" className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">WPP NEWS • วิดีโอข่าวโรงเรียน</span>
              <h2 className="section-title">วชิรปัญญานิวส์ สรุปกิจกรรมและเรื่องเด่น</h2>
              <p className="section-subtitle">
                รายงานข่าวและสารคดีสั้นโดยชุมนุมสื่อสร้างสรรค์และงานประชาสัมพันธ์โรงเรียน
              </p>
            </div>
            <span className="tag-badge gold" style={{ fontSize: '0.84rem', padding: '6px 12px' }}>
              <Video size={15} style={{ marginRight: 6 }} />
              ออกอากาศแล้ว 42 ตอน
            </span>
          </div>

          <div className="video-grid">
            {VIDEO_NEWS.map((vid) => (
              <button
                key={vid.id}
                type="button"
                className="video-card"
                onClick={() => setSelectedVideo(vid)}
              >
                <div className="video-thumb">
                  <img src={vid.thumb} alt={vid.title} loading="lazy" />
                  <span className="video-play-circle">
                    <Play size={22} fill="currentColor" />
                  </span>
                  <span className="video-duration">{vid.duration}</span>
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontSize: '0.76rem', color: '#f5c443', fontWeight: 600 }}>
                    {vid.ep} • {vid.date}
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

      {/* 3. Online Teaching Media Hub */}
      <section id="learning-media" className="section section-dark" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">ONLINE TEACHING MEDIA HUB</span>
              <h2 className="section-title">คลังสื่อการสอนออนไลน์ (DLTV / สสวท. / ครูประจำวิชา)</h2>
              <p className="section-subtitle">
                ค้นหาบทเรียนวิดีโอ ใบงาน แผนการสอน และสื่อโต้ตอบ แยกตามระดับชั้น ม.1 – ม.6
              </p>
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: '0.86rem', color: '#dbeafe' }}>
              <div>
                <strong style={{ fontSize: '1.2rem', color: '#f5c443', display: 'block' }}>
                  1,840+
                </strong>
                รายการสื่อทั้งหมด
              </div>
              <div>
                <strong style={{ fontSize: '1.2rem', color: '#86efac', display: 'block' }}>
                  6 ระดับชั้น
                </strong>
                ม.1 – ม.6 ครบ 8 กลุ่มสาระ
              </div>
            </div>
          </div>

          <div className="media-controls-bar">
            <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#cbd5e1',
                }}
              />
              <input
                type="text"
                className="media-search-input"
                style={{ paddingLeft: 36, width: '100%' }}
                placeholder="ค้นหาชื่อหน่วยการเรียนรู้ วิชา หรือแหล่งสื่อ (เช่น Python, ฟิสิกส์, A-Level)..."
                value={mediaQuery}
                onChange={(e) => setMediaQuery(e.target.value)}
              />
            </div>

            <div className="pill-row">
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`pill-btn ${mediaGrade === g ? 'is-active' : ''}`}
                  onClick={() => setMediaGrade(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="media-cards-grid">
            {filteredMedia.map((unit) => (
              <article key={unit.id} className="media-unit-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.78rem',
                  }}
                >
                  <span style={{ color: '#f5c443', fontWeight: 700 }}>
                    {unit.grade} • {unit.subject}
                  </span>
                  <span style={{ color: '#cbd5e1' }}>{unit.items} สื่อ</span>
                </div>
                <h3 style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.42 }}>
                  {unit.title}
                </h3>
                <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                  รูปแบบ: {unit.format} • แหล่งที่มา: {unit.source}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className="btn btn-gold"
                    style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                    onClick={() => setSelectedMedia(unit)}
                  >
                    <BookOpen size={14} />
                    เปิดดูบทเรียน
                  </button>
                </div>
              </article>
            ))}
            {filteredMedia.length === 0 && (
              <div style={{ gridColumn: '1 / -1', color: '#cbd5e1', padding: '20px 0' }}>
                ไม่พบสื่อการสอนที่ตรงกับคำค้นหา ลองเปลี่ยนระดับชั้นหรือคำค้นใหม่
              </div>
            )}
          </div>
        </div>
      </section>

      {/* News Modal */}
      {selectedNews && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setSelectedNews(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="tag-badge">{selectedNews.category}</span>{' '}
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  {selectedNews.date}
                </span>
                <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-serif)' }}>
                  {selectedNews.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedNews(null)}
                aria-label="ปิด"
              >
                <X size={18} />
              </button>
            </div>
            {selectedNews.content.map((p, idx) => (
              <p key={idx} style={{ color: 'var(--ink-secondary)' }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Video Episode Modal */}
      {selectedVideo && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setSelectedVideo(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="tag-badge gold">{selectedVideo.ep}</span>{' '}
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  {selectedVideo.date} • ความยาว {selectedVideo.duration}
                </span>
                <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-serif)' }}>
                  {selectedVideo.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedVideo(null)}
                aria-label="ปิด"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={selectedVideo.thumb}
              alt={selectedVideo.title}
              style={{ width: '100%', borderRadius: 10, marginBottom: 14 }}
            />
            <p style={{ color: 'var(--ink-secondary)', marginTop: 0 }}>{selectedVideo.summary}</p>
          </div>
        </div>
      )}

      {/* Learning Media Preview Modal */}
      {selectedMedia && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setSelectedMedia(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="tag-badge">{selectedMedia.grade} • {selectedMedia.subject}</span>
                <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-serif)' }}>
                  {selectedMedia.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedMedia(null)}
                aria-label="ปิด"
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ color: 'var(--ink-secondary)' }}>
              แหล่งสื่อ: <strong>{selectedMedia.source}</strong> • รูปแบบ: {selectedMedia.format} •
              จำนวน {selectedMedia.items} รายการย่อย
            </p>
            <div
              style={{
                padding: 16,
                borderRadius: 10,
                background: 'var(--bg-subtle)',
                fontSize: '0.88rem',
              }}
            >
              <div>• วิดีโอบรรยายสรุปแนวคิดหลัก (HD)</div>
              <div>• ใบงานฝึกปฏิบัติและเฉลยละเอียด (PDF)</div>
              <div>• แบบทดสอบก่อนเรียน–หลังเรียนแบบตรวจผลอัตโนมัติ</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
