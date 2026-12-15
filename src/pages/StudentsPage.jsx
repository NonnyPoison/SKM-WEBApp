import { useMemo, useState } from 'react';
import { ArrowLeft, Calendar, GraduationCap, Search, Users } from 'lucide-react';
import { RouteLink } from '../context/RouterContext';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { useLang } from '../context/LangContext';
import { STUDENT_CLASSES } from '../data/studentsData';

const LEVEL_GROUPS = ['ทุกระดับ', 'อนุบาล', 'ประถมศึกษา', 'มัธยมศึกษาตอนต้น'];

export function StudentsPage() {
  const { schoolInfo, studentsByYear, activeStudentYear } = useSchoolStore();
  const { t, tr } = useLang();
  const years = useMemo(
    () => Object.keys(studentsByYear || { '2569': [] }).sort((a, b) => Number(b) - Number(a)),
    [studentsByYear]
  );

  const [selectedYear, setSelectedYear] = useState(activeStudentYear || '2569');
  const [selectedGroup, setSelectedGroup] = useState('ทุกระดับ');
  const [selectedClass, setSelectedClass] = useState('อบ.2');
  const [query, setQuery] = useState('');

  const yearStudents = useMemo(
    () => studentsByYear[selectedYear] || [],
    [studentsByYear, selectedYear]
  );

  const classCounts = useMemo(() => {
    const map = {};
    yearStudents.forEach((s) => {
      map[s.grade] = (map[s.grade] || 0) + 1;
    });
    return map;
  }, [yearStudents]);

  const visibleClasses = useMemo(() => {
    if (selectedGroup === 'ทุกระดับ') return STUDENT_CLASSES;
    return STUDENT_CLASSES.filter((c) => c.group === selectedGroup);
  }, [selectedGroup]);

  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return yearStudents.filter((s) => {
      const matchClass = selectedClass === 'ทั้งหมด' || s.grade === selectedClass;
      const matchGroup =
        selectedGroup === 'ทุกระดับ' ||
        STUDENT_CLASSES.find((c) => c.id === s.grade)?.group === selectedGroup;
      const matchQuery =
        !q ||
        s.studentId.toLowerCase().includes(q) ||
        s.fullName.toLowerCase().includes(q) ||
        s.grade.toLowerCase().includes(q);
      return matchClass && matchGroup && matchQuery;
    });
  }, [yearStudents, selectedClass, selectedGroup, query]);

  const currentClassMeta = STUDENT_CLASSES.find((c) => c.id === selectedClass);

  return (
    <div className="page-fade">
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <span className="section-kicker">
                {t(
                  `STUDENT DIRECTORY • ปีการศึกษา ${selectedYear}${selectedYear === activeStudentYear ? ' (ปีการศึกษาปัจจุบัน)' : ''}`,
                  `STUDENT DIRECTORY • ACADEMIC YEAR ${selectedYear}${selectedYear === activeStudentYear ? ' (CURRENT)' : ''}`
                )}
              </span>
              <h1 className="section-title" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
                {t(
                  `ข้อมูลนักเรียน ${schoolInfo.nameTh} (${yearStudents.length} คน)`,
                  `${schoolInfo.nameEn} Student Directory (${yearStudents.length})`
                )}
              </h1>
              <p className="section-subtitle">
                {t(
                  'แสดงเฉพาะเลขประจำตัวนักเรียน ชื่อ-นามสกุล และระดับชั้น ตามหลักคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
                  'Displays Student ID, Full Name, and Class only in compliance with PDPA privacy standards.'
                )}
              </p>
            </div>

            <div className="pill-row" role="tablist" aria-label={t('เลือกปีการศึกษา', 'Select academic year')}>
              {years.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={selectedYear === yr}
                  className={`pill-btn ${selectedYear === yr ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedYear(yr);
                    setSelectedClass('ทั้งหมด');
                  }}
                >
                  <Calendar size={13} style={{ marginRight: 5 }} />
                  {t(`ปีการศึกษา ${yr}${yr === activeStudentYear ? ' (ปัจจุบัน)' : ''}`, `Year ${yr}${yr === activeStudentYear ? ' (Current)' : ''}`)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            className="card"
            style={{
              padding: 20,
              marginBottom: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <div className="pill-row" role="tablist" aria-label="กรองตามช่วงชั้น">
                {LEVEL_GROUPS.map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    role="tab"
                    aria-selected={selectedGroup === grp}
                    className={`pill-btn ${selectedGroup === grp ? 'is-active' : ''}`}
                    onClick={() => {
                      setSelectedGroup(grp);
                      if (grp === 'ทุกระดับ') {
                        setSelectedClass('ทั้งหมด');
                      } else {
                        const first = STUDENT_CLASSES.find((c) => c.group === grp);
                        setSelectedClass(first ? first.id : 'ทั้งหมด');
                      }
                    }}
                  >
                    {tr(grp)}
                  </button>
                ))}
              </div>

              <div style={{ position: 'relative', minWidth: 260, flex: '0 1 320px' }}>
                <Search
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--ink-muted)',
                  }}
                />
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: 36 }}
                  placeholder={t('ค้นหาเลขประจำตัว หรือ ชื่อ-นามสกุล...', 'Search by Student ID or Name...')}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="pill-row" role="tablist" aria-label={t('เลือกห้องเรียน', 'Select classroom')}>
              <button
                type="button"
                role="tab"
                aria-selected={selectedClass === 'ทั้งหมด'}
                className={`pill-btn ${selectedClass === 'ทั้งหมด' ? 'is-active' : ''}`}
                onClick={() => setSelectedClass('ทั้งหมด')}
              >
                {t('ทุกห้อง', 'All Classes')} ({selectedGroup === 'ทุกระดับ'
                  ? yearStudents.length
                  : visibleClasses.reduce((sum, c) => sum + (classCounts[c.id] || 0), 0)})
              </button>
              {visibleClasses.map((cls) => (
                <button
                  key={cls.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedClass === cls.id}
                  className={`pill-btn ${selectedClass === cls.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedClass(cls.id)}
                >
                  {tr(cls.id)} ({classCounts[cls.id] || 0})
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              marginBottom: 14,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="quick-pill-icon">
                <GraduationCap size={20} />
              </div>
              <div>
                <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                  {selectedClass === 'ทั้งหมด'
                    ? t(`รายชื่อนักเรียนปีการศึกษา ${selectedYear} (${selectedGroup})`, `Students — Academic Year ${selectedYear} (${tr(selectedGroup)})`)
                    : t(`รายชื่อนักเรียนชั้น ${selectedClass} — ปีการศึกษา ${selectedYear}`, `Class ${tr(selectedClass)} Roster — Year ${selectedYear}`)}
                </h2>
                {currentClassMeta && (
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    {t('ครูประจำชั้น / ครูที่ปรึกษา:', 'Homeroom Teacher / Advisor:')} <strong>{currentClassMeta.teacher}</strong>
                  </div>
                )}
              </div>
            </div>
            <span className="tag-badge" style={{ padding: '6px 12px', fontSize: '0.84rem' }}>
              <Users size={14} style={{ marginRight: 6 }} />
              {t(`แสดง ${filteredStudents.length} คน`, `Showing ${filteredStudents.length} students`)}
            </span>
          </div>

          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
              <thead>
                <tr
                  style={{
                    background: 'var(--bg-subtle)',
                    borderBottom: '1px solid var(--border-light)',
                    textAlign: 'left',
                  }}
                >
                  <th style={{ padding: '14px 20px', width: 180, fontWeight: 700 }}>
                    {t('เลขประจำตัวนักเรียน', 'Student ID')}
                  </th>
                  <th style={{ padding: '14px 20px', fontWeight: 700 }}>{t('ชื่อ-นามสกุล', 'Full Name')}</th>
                  <th style={{ padding: '14px 20px', width: 120, fontWeight: 700 }}>{t('ชั้น', 'Class')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s) => (
                  <tr key={s.key} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td
                      className="tabular-nums"
                      style={{ padding: '12px 20px', fontWeight: 600, color: 'var(--blue-600)' }}
                    >
                      {s.studentId}
                    </td>
                    <td style={{ padding: '12px 20px' }}>{s.fullName}</td>
                    <td style={{ padding: '12px 20px' }}>
                      <span className="tag-badge">{tr(s.grade)}</span>
                    </td>
                  </tr>
                ))}
                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan={3} style={{ padding: 28, textAlign: 'center', color: 'var(--ink-muted)' }}>
                      {yearStudents.length === 0
                        ? `ยังไม่มีรายชื่อนักเรียนในปีการศึกษา ${selectedYear} (สามารถเพิ่มข้อมูลได้ในหน้า Admin)`
                        : `ไม่พบข้อมูลนักเรียนที่ตรงกับคำค้นหา “${query}”`}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
