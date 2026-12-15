import { useState } from 'react';
import { CalendarDays, X } from 'lucide-react';
import { CALENDAR_EVENTS, NEWS_ITEMS } from '../data/schoolData';

const CATEGORIES = ['ทั้งหมด', 'ประกาศรับสมัคร', 'วิชาการ', 'กิจกรรม'];

export function NewsAndCalendarSection() {
  const [activeCategory, setActiveCategory] = useState('ทั้งหมด');
  const [selectedNews, setSelectedNews] = useState(null);

  const filteredNews =
    activeCategory === 'ทั้งหมด'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="news" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">ข่าวประชาสัมพันธ์และปฏิทินการศึกษา</h2>
            <p className="section-subtitle">
              ติดตามประกาศสำคัญ ผลงานนักเรียน และกำหนดการเรียนการสอนประจำภาคเรียน
            </p>
          </div>
        </div>

        <div className="news-calendar-grid">
          <div>
            <div className="filter-pills" role="tablist" aria-label="หมวดหมู่ข่าว">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="news-list">
              {filteredNews.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="news-row"
                  onClick={() => setSelectedNews(item)}
                >
                  <div className="news-row-meta">
                    <span className="news-tag">{item.category}</span>
                    <span className="news-date">{item.date}</span>
                  </div>
                  <h3 className="news-row-title">{item.title}</h3>
                  <p className="news-row-excerpt">{item.excerpt}</p>
                </button>
              ))}
            </div>
          </div>

          <aside className="calendar-panel" aria-label="ปฏิทินกิจกรรมที่กำลังจะมาถึง">
            <h3 className="calendar-panel-title">
              <CalendarDays size={20} color="#1b4d3e" />
              กำหนดการสำคัญ
            </h3>
            <div className="calendar-list">
              {CALENDAR_EVENTS.map((ev) => (
                <div key={ev.id} className="calendar-item">
                  <div className="calendar-date-box">
                    <span className="calendar-day">{ev.day}</span>
                    <span className="calendar-month">{ev.month}</span>
                  </div>
                  <div>
                    <h4 className="calendar-event-title">{ev.title}</h4>
                    <p className="calendar-event-loc">
                      {ev.location} • {ev.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>

      {selectedNews && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setSelectedNews(null)}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="news-row-meta" style={{ marginBottom: 8 }}>
                  <span className="news-tag">{selectedNews.category}</span>
                  <span className="news-date">{selectedNews.date}</span>
                </div>
                <h3
                  id="news-modal-title"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.3rem',
                    lineHeight: 1.4,
                  }}
                >
                  {selectedNews.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="ปิดหน้าต่าง"
                onClick={() => setSelectedNews(null)}
              >
                <X size={18} />
              </button>
            </div>

            {selectedNews.content.map((para, idx) => (
              <p key={idx} style={{ color: 'var(--ink-secondary)', marginBottom: 14 }}>
                {para}
              </p>
            ))}

            <div style={{ marginTop: 22, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSelectedNews(null)}
              >
                ปิดประกาศ
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
