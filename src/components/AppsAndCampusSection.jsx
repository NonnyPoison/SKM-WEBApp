import { useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  ExternalLink,
  FileCheck2,
  FileSearch,
  MapPin,
  ShieldCheck,
  Video,
} from 'lucide-react';
import {
  CAMPUS_BUILDINGS,
  HALL_OF_PRIDE,
  OBEC_ESERVICES,
  SCHOOL_TIMELINE,
  STAFF_DIRECTORY,
} from '../data/schoolData';

const OBEC_CATS = [
  'ทั้งหมด',
  'ข้อมูลสารสนเทศ',
  'บุคลากรและเงินเดือน',
  'วิชาการและการแข่งขัน',
  'งบประมาณและพัสดุ',
  'ดูแลนักเรียน',
];

const PRIDE_GROUPS = ['ทั้งหมด', 'นักเรียน', 'ครูและบุคลากร', 'โรงเรียน'];
const STAFF_DEPTS = ['ทุกฝ่าย', 'ฝ่ายบริหาร', 'งานวิชาการ', 'งานงบประมาณ', 'งานบุคคล', 'งานบริหารทั่วไป'];

export function AppsAndCampusSection({
  onOpenCertModal,
  onJumpToTracker,
  onBookFacility,
}) {
  const [obecCat, setObecCat] = useState('ทั้งหมด');
  const [prideGroup, setPrideGroup] = useState('ทั้งหมด');
  const [staffDept, setStaffDept] = useState('ทุกฝ่าย');
  const [selectedBuilding, setSelectedBuilding] = useState(CAMPUS_BUILDINGS[0]);

  const filteredObec =
    obecCat === 'ทั้งหมด'
      ? OBEC_ESERVICES
      : OBEC_ESERVICES.filter((item) => item.category === obecCat);

  const filteredPride =
    prideGroup === 'ทั้งหมด'
      ? HALL_OF_PRIDE
      : HALL_OF_PRIDE.filter((a) => a.group === prideGroup);

  const filteredStaff =
    staffDept === 'ทุกฝ่าย'
      ? STAFF_DIRECTORY
      : STAFF_DIRECTORY.filter((s) => s.dept === staffDept);

  const appTiles = [
    { icon: BarChart3, title: 'ข้อมูลเปิดโรงเรียน', desc: 'Open Data CSV / JSON', href: '#open-data' },
    { icon: Award, title: 'ผลงานและรางวัล', desc: 'ทำเนียบเกียรติยศ ว.ป.พ.', href: '#hall-of-pride' },
    { icon: CalendarDays, title: 'ปฏิทินกิจกรรม', desc: 'รองรับไฟล์ .ics', href: '#news' },
    { icon: BookOpen, title: 'คลังสื่อการสอน', desc: 'DLTV / สสวท. ม.1–ม.6', href: '#learning-media' },
    { icon: Video, title: 'วชิรปัญญานิวส์', desc: 'วิดีโอข่าวและกิจกรรม', href: '#video-news' },
    { icon: FileCheck2, title: 'บริการออนไลน์', desc: 'ยื่นคำร้อง / จองห้อง', href: '#eservices-hub' },
    { icon: ShieldCheck, title: 'ตรวจสอบเกียรติบัตร', desc: 'ตรวจรหัสเกียรติบัตรดิจิทัล', action: onOpenCertModal },
    { icon: FileSearch, title: 'ติดตามคำร้อง', desc: 'ตรวจสถานะคำร้องด้วยรหัส', action: onJumpToTracker },
  ];

  return (
    <>
      {/* 1. App Center */}
      <section id="app-center" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">APP CENTER • ศูนย์รวมแอปโรงเรียน</span>
              <h2 className="section-title">บริการและแอปพลิเคชันดิจิทัลในจุดเดียว</h2>
            </div>
          </div>

          <div className="app-center-grid">
            {appTiles.map((tile) => {
              const Icon = tile.icon;
              if (tile.action) {
                return (
                  <button
                    key={tile.title}
                    type="button"
                    className="card app-tile"
                    onClick={tile.action}
                  >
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
                <a key={tile.title} href={tile.href} className="card app-tile">
                  <span className="quick-pill-icon" style={{ flexShrink: 0 }}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{tile.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{tile.desc}</div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. District & OBEC E-Service Directory */}
      <section id="obec-eservice" className="section" style={{ paddingTop: 10 }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 16 }}>
            <div>
              <span className="section-kicker">E-SERVICE DIRECTORY</span>
              <h2 className="section-title">รวมระบบงาน สพฐ. และกระทรวงศึกษาธิการสำหรับครู</h2>
            </div>
          </div>

          <div className="pill-row">
            {OBEC_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-btn ${obecCat === cat ? 'is-active' : ''}`}
                onClick={() => setObecCat(cat)}
              >
                {cat}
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
                <span style={{ fontSize: '0.72rem', color: 'var(--blue-600)', fontWeight: 600 }}>
                  {sys.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Hall of Pride */}
      <section id="hall-of-pride" className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 16 }}>
            <div>
              <span className="section-kicker">HALL OF PRIDE</span>
              <h2 className="section-title">ทำเนียบเกียรติยศ ผลงานและรางวัล</h2>
            </div>
            <div className="pill-row">
              {PRIDE_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={`pill-btn ${prideGroup === g ? 'is-active' : ''}`}
                  onClick={() => setPrideGroup(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="awards-grid">
            {filteredPride.map((aw) => (
              <article key={aw.id} className="card award-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span className="tag-badge gold">{aw.group}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>ปี {aw.year}</span>
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '0.98rem', lineHeight: 1.45 }}>
                  {aw.title}
                </h3>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  ผู้ได้รับรางวัล: <strong>{aw.recipient}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 61-Year Timeline + Staff Directory */}
      <section id="timeline" className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 14 }}>
            <div>
              <span className="section-kicker">61 YEARS HERITAGE</span>
              <h2 className="section-title">เส้นทางพัฒนา 61 ปี โรงเรียนวชิรปัญญาพิพัฒน์</h2>
            </div>
          </div>

          <div className="timeline-row">
            {SCHOOL_TIMELINE.map((t) => (
              <article key={t.year} className="card timeline-card">
                <span className="tag-badge">{t.year}</span>
                <h3 style={{ margin: '10px 0 6px', fontSize: '0.98rem' }}>{t.title}</h3>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {t.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="staff" className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 16 }}>
            <div>
              <span className="section-kicker">FACULTY & STAFF DIRECTORY</span>
              <h2 className="section-title">ทำเนียบผู้บริหาร ครู และบุคลากร</h2>
            </div>
            <div className="pill-row">
              {STAFF_DEPTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  className={`pill-btn ${staffDept === dept ? 'is-active' : ''}`}
                  onClick={() => setStaffDept(dept)}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="staff-grid">
            {filteredStaff.map((person) => (
              <article key={person.name} className="card staff-card">
                <div className="staff-avatar" aria-hidden="true">
                  {person.initials}
                </div>
                <h3 style={{ margin: '0 0 2px', fontSize: '0.96rem' }}>{person.name}</h3>
                <div style={{ fontSize: '0.82rem', color: 'var(--blue-600)', fontWeight: 600 }}>
                  {person.role}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 6 }}>
                  {person.dept} • {person.subject}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Campus Explorer */}
      <section id="campus-explorer" className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">CAMPUS EXPLORER • สำรวจอาคารสถานที่</span>
              <h2 className="section-title">แผนผังอาคาร แหล่งเรียนรู้ และระบบจองใช้สถานที่</h2>
            </div>
          </div>

          <div className="campus-explorer-grid">
            <div className="card" style={{ padding: 20 }}>
              <img
                src={selectedBuilding.image}
                alt={selectedBuilding.name}
                className="campus-viewer-img"
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                  marginTop: 16,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <span className="tag-badge">{selectedBuilding.type}</span>
                  <h3 style={{ margin: '8px 0 4px', fontFamily: 'var(--font-serif)' }}>
                    {selectedBuilding.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    {selectedBuilding.desc}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-blue"
                  onClick={() => onBookFacility(selectedBuilding.name)}
                >
                  <Building2 size={16} />
                  จองใช้สถานที่นี้
                </button>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 18,
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: '1px solid var(--border-light)',
                  fontSize: '0.82rem',
                  color: 'var(--ink-muted)',
                  flexWrap: 'wrap',
                }}
              >
                <span>สร้างเมื่อ: <strong>{selectedBuilding.yearBuilt}</strong></span>
                <span>พื้นที่: <strong>{selectedBuilding.rooms}</strong></span>
                <span>รองรับสูงสุด: <strong>{selectedBuilding.capacity}</strong></span>
              </div>
            </div>

            <div className="building-list" role="listbox" aria-label="เลือกอาคาร">
              {CAMPUS_BUILDINGS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  role="option"
                  aria-selected={selectedBuilding.id === b.id}
                  className={`building-item-btn ${selectedBuilding.id === b.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedBuilding(b)}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{b.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {b.type} • {b.capacity}
                    </div>
                  </div>
                  <MapPin size={16} color="var(--blue-600)" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
