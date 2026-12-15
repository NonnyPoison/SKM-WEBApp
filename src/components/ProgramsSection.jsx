import { useState } from 'react';
import { X } from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../data/schoolData';

export function ProgramsSection({ onSelectProgramForApply }) {
  const [activeTab, setActiveTab] = useState('lower');
  const [selectedProgram, setSelectedProgram] = useState(null);

  const programs = ACADEMIC_PROGRAMS[activeTab];

  return (
    <section id="programs" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">หลักสูตรและแผนการเรียน</h2>
            <p className="section-subtitle">
              เลือกดูรายละเอียดโครงสร้างรายวิชา จำนวนรับ และค่าบำรุงการศึกษาในแต่ละระดับชั้น
            </p>
          </div>

          <div className="segmented-control" role="tablist" aria-label="ระดับชั้น">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lower'}
              className={`segmented-btn ${activeTab === 'lower' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('lower')}
            >
              มัธยมศึกษาตอนต้น (ม.1–ม.3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'upper'}
              className={`segmented-btn ${activeTab === 'upper' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('upper')}
            >
              มัธยมศึกษาตอนปลาย (ม.4–ม.6)
            </button>
          </div>
        </div>

        <div className="programs-grid">
          {programs.map((prog) => (
            <article key={prog.id} className="program-card">
              <div className="program-meta">
                <span>รับสมัคร {prog.seats}</span>
              </div>
              <h3 className="program-title">{prog.title}</h3>
              <p className="program-summary">{prog.summary}</p>
              <div className="program-footer">
                <span className="program-tuition">{prog.tuition}</span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setSelectedProgram(prog)}
                >
                  ดูรายละเอียด
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProgram && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          onClick={() => setSelectedProgram(null)}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div style={{ fontSize: '0.84rem', color: '#1b4d3e', fontWeight: 600 }}>
                  {selectedProgram.level}
                </div>
                <h3
                  id="program-modal-title"
                  style={{
                    margin: '4px 0 0',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.3rem',
                  }}
                >
                  {selectedProgram.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="ปิดหน้าต่าง"
                onClick={() => setSelectedProgram(null)}
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ color: 'var(--ink-secondary)', marginTop: 0 }}>
              {selectedProgram.summary}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                padding: '12px 14px',
                background: 'var(--bg-page)',
                borderRadius: 8,
                marginBottom: 18,
                fontSize: '0.9rem',
              }}
            >
              <div>
                <div style={{ color: 'var(--ink-muted)', fontSize: '0.8rem' }}>จำนวนที่เปิดรับ</div>
                <strong>{selectedProgram.seats}</strong>
              </div>
              <div>
                <div style={{ color: 'var(--ink-muted)', fontSize: '0.8rem' }}>ค่าบำรุงการศึกษา</div>
                <strong>{selectedProgram.tuition}</strong>
              </div>
            </div>

            <h4 style={{ margin: '0 0 8px', fontSize: '0.96rem' }}>จุดเด่นของหลักสูตร</h4>
            <ul className="modal-list">
              {selectedProgram.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 style={{ margin: '18px 0 6px', fontSize: '0.96rem' }}>รายวิชาหลัก</h4>
            <div className="subject-chips">
              {selectedProgram.coreSubjects.map((sub) => (
                <span key={sub} className="subject-chip">
                  {sub}
                </span>
              ))}
            </div>

            <div
              style={{
                marginTop: 24,
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 10,
              }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSelectedProgram(null)}
              >
                ปิดหน้าต่าง
              </button>
              <a
                href="#admissions"
                className="btn btn-primary"
                onClick={() => {
                  onSelectProgramForApply(selectedProgram.title);
                  setSelectedProgram(null);
                }}
              >
                เลือกสมัครแผนการเรียนนี้
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
