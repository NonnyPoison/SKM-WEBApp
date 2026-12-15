import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Database,
  Download,
  FileSpreadsheet,
  TrendingUp,
} from 'lucide-react';
import {
  BUDGET_PLANS,
  ENROLLMENT_BY_YEAR,
  ONET_DATA,
  SAR_STANDARDS,
  SCHOOL_IDENTITY,
  SCHOOL_INFO,
} from '../data/schoolData';

function triggerDownload(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function DataCenterSection() {
  const [identityTab, setIdentityTab] = useState('philosophy');
  const [enrollYear, setEnrollYear] = useState(2569);
  const [sarSort, setSarSort] = useState('code'); // 'code' | 'score'
  const [expandedStds, setExpandedStds] = useState({ 'std-1': true });
  const [showSeries, setShowSeries] = useState({
    school: true,
    district: true,
    national: true,
  });

  const currentIdentity = SCHOOL_IDENTITY[identityTab];
  const enroll = ENROLLMENT_BY_YEAR[enrollYear];
  const maxCount = Math.max(...enroll.levels.map((l) => l.count));
  const malePct = Math.round((enroll.male / enroll.total) * 100);

  const sortedStandards = [...SAR_STANDARDS].sort((a, b) =>
    sarSort === 'score' ? b.score - a.score : a.code.localeCompare(b.code)
  );

  function toggleAllStds() {
    const allOpen = SAR_STANDARDS.every((s) => expandedStds[s.id]);
    if (allOpen) {
      setExpandedStds({});
    } else {
      const next = {};
      SAR_STANDARDS.forEach((s) => {
        next[s.id] = true;
      });
      setExpandedStds(next);
    }
  }

  function exportStudentsCsv() {
    const rows = [
      'AcademicYear,GradeLevel,StudentCount',
      ...enroll.levels.map((l) => `${enrollYear},${l.level},${l.count}`),
    ];
    triggerDownload(
      `wpp-students-${enrollYear}.csv`,
      '\uFEFF' + rows.join('\n'),
      'text/csv;charset=utf-8'
    );
  }

  function exportOpenDataJson() {
    const payload = {
      school: SCHOOL_INFO.nameTh,
      license: 'CC BY 4.0',
      academicYear: enrollYear,
      enrollment: enroll,
      sarStandards: SAR_STANDARDS,
      onetComparison: ONET_DATA,
      budgetPlans: BUDGET_PLANS,
    };
    triggerDownload(
      `wpp-open-data-${enrollYear}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
  }

  return (
    <>
      {/* 1. School Identity & Basic Facts */}
      <section id="identity" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">SCHOOL IDENTITY & BIG DATA</span>
              <h2 className="section-title">อัตลักษณ์โรงเรียนและข้อมูลสารสนเทศ</h2>
            </div>
          </div>

          <div className="identity-grid">
            <div className="card" style={{ padding: 24 }}>
              <div className="pill-row" role="tablist" aria-label="อัตลักษณ์โรงเรียน">
                {Object.entries(SCHOOL_IDENTITY).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={identityTab === key}
                    className={`pill-btn ${identityTab === key ? 'is-active' : ''}`}
                    onClick={() => setIdentityTab(key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <h3
                style={{
                  margin: '18px 0 8px',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.3rem',
                }}
              >
                {currentIdentity.title}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{currentIdentity.desc}</p>
            </div>

            <div className="card" style={{ padding: 22 }}>
              <div className="fact-mini-grid">
                <div className="fact-mini-card">
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>ก่อตั้งเมื่อ</div>
                  <strong>{SCHOOL_INFO.foundedYear} ({SCHOOL_INFO.ageYears} ปี)</strong>
                </div>
                <div className="fact-mini-card">
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>ระดับที่เปิดสอน</div>
                  <strong>มัธยมศึกษา ม.1 – ม.6</strong>
                </div>
                <div className="fact-mini-card">
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>ผู้อำนวยการ</div>
                  <strong>{SCHOOL_INFO.director}</strong>
                </div>
                <div className="fact-mini-card">
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>พื้นที่ตั้ง</div>
                  <strong>เขตพญาไท กรุงเทพฯ</strong>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Enrollment Interactive Chart + Budget Summary */}
          <div id="data-center" className="datacenter-grid">
            <div className="card" style={{ padding: 24 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                    สถิติจำนวนนักเรียนรายชั้น (Enrollment)
                  </h3>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    รวม {enroll.total.toLocaleString()} คน • ชาย {enroll.male} ({malePct}%) / หญิง{' '}
                    {enroll.female} ({100 - malePct}%) • อัตราส่วนครูต่อนักเรียน {enroll.ratio}
                  </div>
                </div>
                <div className="pill-row">
                  {[2569, 2568].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      className={`pill-btn ${enrollYear === yr ? 'is-active' : ''}`}
                      onClick={() => setEnrollYear(yr)}
                    >
                      ปี {yr}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bar-chart-rows">
                {enroll.levels.map((row) => (
                  <div key={row.level} className="bar-row">
                    <strong>{row.level}</strong>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{ width: `${Math.round((row.count / maxCount) * 100)}%` }}
                      />
                    </div>
                    <span style={{ textAlign: 'right', fontWeight: 600 }}>{row.count} คน</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                แผนปฏิบัติการและงบประมาณ ปี 2569
              </h3>
              <p style={{ margin: '0 0 16px', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                ความโปร่งใสการดำเนินงาน 24 โครงการ ใน 3 แผนงานหลัก
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {BUDGET_PLANS.map((b) => (
                  <div key={b.plan}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.86rem',
                        marginBottom: 5,
                      }}
                    >
                      <strong>{b.plan}</strong>
                      <span style={{ color: 'var(--blue-600)', fontWeight: 700 }}>
                        {b.progress}%
                      </span>
                    </div>
                    <div className="bar-track" style={{ height: 10 }}>
                      <div className="bar-fill" style={{ width: `${b.progress}%` }} />
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                      {b.projects} โครงการ • งบประมาณ {b.budget}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Open Data Export Strip */}
          <div id="open-data" className="card opendata-strip">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                className="kpi-icon-box"
                style={{ background: 'var(--blue-soft)', color: 'var(--blue-600)' }}
              >
                <Database size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                  ชุดข้อมูลเปิดเพื่อสาธารณะ (School Open Data • CC BY 4.0)
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  ดาวน์โหลดข้อมูลสถิตินักเรียน รายงาน SAR และงบประมาณในรูปแบบมาตรฐานเพื่อนำไปวิเคราะห์ต่อ
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline" onClick={exportStudentsCsv}>
                <FileSpreadsheet size={16} />
                ดาวน์โหลด CSV (นักเรียน {enrollYear})
              </button>
              <button type="button" className="btn btn-blue" onClick={exportOpenDataJson}>
                <Download size={16} />
                ดาวน์โหลด JSON (ชุดข้อมูลรวม)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark Band: SAR Educational Quality Assessment + O-NET Comparison */}
      <section id="sar-report" className="section section-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">SAR QUALITY REPORT • ปี 2568 ขั้นพื้นฐาน</span>
              <h2 className="section-title">
                รายงานการประเมินตนเอง (SAR) — คะแนนรวม 88.40% (ยอดเยี่ยม)
              </h2>
              <p className="section-subtitle">
                ตรวจสอบคะแนนรายมาตรฐานเทียบค่าเป้าหมาย พร้อมผลเปรียบเทียบการทดสอบระดับชาติ O-NET
              </p>
            </div>
            <div className="pill-row">
              <button
                type="button"
                className={`pill-btn ${sarSort === 'code' ? 'is-active' : ''}`}
                onClick={() => setSarSort('code')}
              >
                เรียงตามมาตรฐาน
              </button>
              <button
                type="button"
                className={`pill-btn ${sarSort === 'score' ? 'is-active' : ''}`}
                onClick={() => setSarSort('score')}
              >
                คะแนนสูง → ต่ำ
              </button>
              <button type="button" className="pill-btn" onClick={toggleAllStds}>
                ขยาย / ย่อทั้งหมด
              </button>
            </div>
          </div>

          <div className="sar-grid">
            <div>
              {sortedStandards.map((std) => {
                const isOpen = !!expandedStds[std.id];
                return (
                  <div key={std.id} className="sar-std-card">
                    <button
                      type="button"
                      className="sar-std-header"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setExpandedStds((prev) => ({ ...prev, [std.id]: !prev[std.id] }))
                      }
                    >
                      <div>
                        <div style={{ fontSize: '0.78rem', color: '#f5c443', fontWeight: 700 }}>
                          {std.code} • ระดับ{std.level}
                        </div>
                        <div style={{ fontWeight: 600, fontSize: '0.98rem' }}>{std.title}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <strong style={{ fontSize: '1.15rem', color: '#f5c443' }}>
                          {std.score.toFixed(1)}%
                        </strong>
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="sar-std-body">
                        {std.indicators.map((ind) => (
                          <div key={ind.code} className="sar-indicator">
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: '0.84rem',
                                gap: 12,
                              }}
                            >
                              <span>
                                {ind.code} {ind.name}
                              </span>
                              <strong
                                style={{
                                  color: ind.score >= ind.target ? '#86efac' : '#fde047',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {ind.score}% (เป้า {ind.target}%)
                              </strong>
                            </div>
                            <div className="sar-progress-track">
                              <div
                                className="sar-progress-fill"
                                style={{ width: `${ind.score}%` }}
                              />
                              <div
                                className="sar-target-marker"
                                style={{ left: `${ind.target}%` }}
                                title={`เป้าหมาย ${ind.target}%`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <aside className="onet-panel">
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
                    fontSize: '1.12rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <TrendingUp size={18} color="#f5c443" />
                  เปรียบเทียบผลทดสอบ O-NET
                </h3>
              </div>

              <div className="pill-row" style={{ marginBottom: 16 }}>
                <button
                  type="button"
                  className={`pill-btn ${showSeries.school ? 'is-active' : ''}`}
                  onClick={() => setShowSeries((s) => ({ ...s, school: !s.school }))}
                >
                  โรงเรียน
                </button>
                <button
                  type="button"
                  className={`pill-btn ${showSeries.district ? 'is-active' : ''}`}
                  onClick={() => setShowSeries((s) => ({ ...s, district: !s.district }))}
                >
                  เขตพื้นที่
                </button>
                <button
                  type="button"
                  className={`pill-btn ${showSeries.national ? 'is-active' : ''}`}
                  onClick={() => setShowSeries((s) => ({ ...s, national: !s.national }))}
                >
                  ประเทศ
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {ONET_DATA.map((row) => (
                  <div key={row.subject}>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, marginBottom: 4 }}>
                      {row.subject}
                    </div>
                    {showSeries.school && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem' }}>
                        <span style={{ width: 56, color: '#f5c443' }}>โรงเรียน</span>
                        <div className="sar-progress-track" style={{ flex: 1, marginTop: 0 }}>
                          <div
                            style={{
                              width: `${row.school}%`,
                              height: '100%',
                              borderRadius: 999,
                              background: '#f5c443',
                            }}
                          />
                        </div>
                        <strong style={{ width: 38, textAlign: 'right' }}>{row.school}</strong>
                      </div>
                    )}
                    {showSeries.district && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', marginTop: 4 }}>
                        <span style={{ width: 56, color: '#7dd3fc' }}>เขตพื้นที่</span>
                        <div className="sar-progress-track" style={{ flex: 1, marginTop: 0 }}>
                          <div
                            style={{
                              width: `${row.district}%`,
                              height: '100%',
                              borderRadius: 999,
                              background: '#38bdf8',
                            }}
                          />
                        </div>
                        <span style={{ width: 38, textAlign: 'right' }}>{row.district}</span>
                      </div>
                    )}
                    {showSeries.national && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', marginTop: 4 }}>
                        <span style={{ width: 56, color: '#cbd5e1' }}>ประเทศ</span>
                        <div className="sar-progress-track" style={{ flex: 1, marginTop: 0 }}>
                          <div
                            style={{
                              width: `${row.national}%`,
                              height: '100%',
                              borderRadius: 999,
                              background: '#94a3b8',
                            }}
                          />
                        </div>
                        <span style={{ width: 38, textAlign: 'right' }}>{row.national}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
