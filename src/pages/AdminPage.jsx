import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  CloudUpload,
  Database,
  Download,
  Edit3,
  GraduationCap,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  MessageSquareHeart,
  Newspaper,
  Palette,
  Plus,
  RotateCcw,
  Save,
  Search,
  Settings,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useSchoolStore } from '../context/SchoolStoreContext';
import { RouteLink } from '../context/RouterContext';
import { useLang } from '../context/LangContext';
import { readAndResizeImage } from '../utils/imageUpload';
import { parseVideoEmbed } from '../utils/videoEmbed';
import { STUDENT_CLASSES } from '../data/studentsData';
import { loadGithubConfig, saveGithubConfig } from '../utils/githubDbSync';
import { assetUrl } from '../utils/assetUrl';
import {
  DEFAULT_FESTIVAL_THEME,
  DEFAULT_WELCOME_CONFIG,
  FESTIVAL_PRESETS,
  getFestivalPresetById,
} from '../data/festivalThemes';
import {
  formatThaiMonthYearFromDate,
  getCalendarRelativeStatus,
  parseCalendarEventDates,
} from '../utils/calendarSort';

export function AdminPage() {
  const {
    schoolInfo,
    newsItems,
    videoNews,
    calendarEvents,
    staffList,
    learningMedia,
    petitions,
    studentsByYear,
    activeStudentYear,
    welcomeConfig,
    festivalTheme,
    updateSchoolInfo,
    updateWelcomeConfig,
    updateFestivalTheme,
    addNews,
    updateNews,
    deleteNews,
    addVideoNews,
    updateVideoNews,
    deleteVideoNews,
    addCalendarEvent,
    updateCalendarEvent,
    deleteCalendarEvent,
    addStaff,
    updateStaff,
    deleteStaff,
    addLearningMedia,
    deleteLearningMedia,
    updatePetitionStatus,
    addAcademicYear,
    setActiveStudentYear,
    addStudent,
    updateStudent,
    deleteStudent,
    dbSyncStatus,
    saveDatabaseNow,
    exportDatabaseJson,
    importDatabaseJson,
    resetAllData,
  } = useSchoolStore();

  const { t } = useLang();
  const [ghModalOpen, setGhModalOpen] = useState(false);
  const [ghConfig, setGhConfig] = useState(() => loadGithubConfig());

  const [isAuthed, setIsAuthed] = useState(() => {
    try {
      return sessionStorage.getItem('skm_admin_auth') === '1';
    } catch {
      return false;
    }
  });
  const [loginForm, setLoginForm] = useState({ user: '', pass: '' });
  const [loginErr, setLoginErr] = useState('');
  const [tab, setTab] = useState('school');
  const [toast, setToast] = useState('');

  // School Info form state
  const [infoForm, setInfoForm] = useState(schoolInfo);

  // Welcome Popup form state
  const [welcomeForm, setWelcomeForm] = useState(() => ({
    ...DEFAULT_WELCOME_CONFIG,
    ...(welcomeConfig || {}),
  }));

  // Festival Theme form state
  const [festivalForm, setFestivalForm] = useState(() => ({
    ...DEFAULT_FESTIVAL_THEME,
    ...(festivalTheme || {}),
  }));

  useEffect(() => {
    setInfoForm(schoolInfo);
  }, [schoolInfo]);

  useEffect(() => {
    if (welcomeConfig) {
      setWelcomeForm((prev) => ({ ...prev, ...welcomeConfig }));
    }
  }, [welcomeConfig]);

  useEffect(() => {
    if (festivalTheme) {
      setFestivalForm((prev) => ({ ...prev, ...festivalTheme }));
    }
  }, [festivalTheme]);

  // News form state (add or edit)
  const [editingNewsId, setEditingNewsId] = useState(null);
  const [newsForm, setNewsForm] = useState({
    title: '',
    category: 'ประชาสัมพันธ์',
    date: '15 ธ.ค. 2569',
    image: '',
    excerpt: '',
    body: '',
  });

  // Video News form state (add or edit)
  const [editingVideoId, setEditingVideoId] = useState(null);
  const [videoForm, setVideoForm] = useState({
    ep: 'EP.39',
    title: '',
    date: '15 ธ.ค. 2569',
    duration: '04:00',
    embedInput: '',
    thumb: '',
    summary: '',
  });
  const parsedVideoEmbed = parseVideoEmbed(videoForm.embedInput);

  // Calendar form (add or edit)
  const [editingCalId, setEditingCalId] = useState(null);
  const [calDatePicker, setCalDatePicker] = useState('');
  const [calForm, setCalForm] = useState({
    day: '10',
    month: 'ม.ค. 70',
    title: '',
    location: 'อาคารอเนกประสงค์',
    type: 'กิจกรรม',
  });

  // Staff form (add or edit)
  const [editingStaffId, setEditingStaffId] = useState(null);
  const [staffForm, setStaffForm] = useState({
    name: '',
    role: 'ครูชำนาญการ',
    dept: 'ระดับประถมศึกษา',
    subject: '',
    initials: '',
    photo: '',
  });

  // Students Multi-Year Management state
  const studentYears = Object.keys(studentsByYear || { '2569': [] }).sort(
    (a, b) => Number(b) - Number(a)
  );
  const [selectedStudentYear, setSelectedStudentYear] = useState(activeStudentYear || '2569');
  const [newYearInput, setNewYearInput] = useState('2570');
  const [studentFilterClass, setStudentFilterClass] = useState('ทั้งหมด');
  const [studentSearch, setStudentSearch] = useState('');
  const [editingStudentKey, setEditingStudentKey] = useState(null);
  const [studentForm, setStudentForm] = useState({
    studentId: '',
    fullName: '',
    grade: 'อบ.2',
  });

  const currentYearStudents = studentsByYear[selectedStudentYear] || [];
  const filteredAdminStudents = currentYearStudents.filter((s) => {
    const matchCls = studentFilterClass === 'ทั้งหมด' || s.grade === studentFilterClass;
    const q = studentSearch.trim().toLowerCase();
    const matchQ =
      !q ||
      s.studentId.toLowerCase().includes(q) ||
      s.fullName.toLowerCase().includes(q) ||
      s.grade.toLowerCase().includes(q);
    return matchCls && matchQ;
  });

  // Media form
  const [mediaForm, setMediaForm] = useState({
    grade: 'ป.4',
    subject: 'วิทยาศาสตร์และเทคโนโลยี',
    title: '',
    format: 'วิดีโอ + ใบงาน',
    items: 12,
    source: 'ครูโรงเรียนศรีขวัญเมือง',
  });

  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  }

  function handleLogin(e) {
    e.preventDefault();
    if (loginForm.user.trim() === 'NonnyPoison' && loginForm.pass === 'DWDark1145') {
      try {
        sessionStorage.setItem('skm_admin_auth', '1');
      } catch {
        // ignore
      }
      setIsAuthed(true);
      setLoginErr('');
    } else {
      setLoginErr('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
  }

  function handleLogout() {
    try {
      sessionStorage.removeItem('skm_admin_auth');
    } catch {
      // ignore
    }
    setIsAuthed(false);
  }

  if (!isAuthed) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 460 }}>
          <div className="card" style={{ padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div className="quick-pill-icon">
                <Lock size={20} />
              </div>
              <div>
                <h1 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
                  เข้าสู่ระบบผู้ดูแล (Admin CMS)
                </h1>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  {schoolInfo.nameTh} • สพป.อุดรธานี เขต 3
                </div>
              </div>
            </div>

            <form onSubmit={handleLogin}>
              <div className="form-field" style={{ marginBottom: 12 }}>
                <label className="form-label" htmlFor="adm-user">ชื่อผู้ใช้</label>
                <input
                  id="adm-user"
                  className="form-input"
                  value={loginForm.user}
                  onChange={(e) => setLoginForm({ ...loginForm, user: e.target.value })}
                />
              </div>
              <div className="form-field" style={{ marginBottom: 14 }}>
                <label className="form-label" htmlFor="adm-pass">รหัสผ่าน</label>
                <input
                  id="adm-pass"
                  type="password"
                  className="form-input"
                  value={loginForm.pass}
                  onChange={(e) => setLoginForm({ ...loginForm, pass: e.target.value })}
                />
              </div>
              {loginErr && (
                <div style={{ color: '#b91c1c', fontSize: '0.84rem', marginBottom: 12 }}>
                  {loginErr}
                </div>
              )}
              <button type="submit" className="btn btn-blue" style={{ width: '100%' }}>
                เข้าสู่ระบบผู้ดูแล
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="section section-dark" style={{ padding: '32px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <RouteLink to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', color: '#93d0ff', marginBottom: 8 }}>
              <ArrowLeft size={15} /> {t('กลับดูหน้าเว็บไซต์โรงเรียน', 'Back to School Website')}
            </RouteLink>
            <h1 className="section-title" style={{ margin: 0 }}>
              {t('ระบบจัดการข้อมูลโรงเรียน (Admin CMS)', 'School Administration CMS')}
            </h1>
            <p className="section-subtitle">
              {t('แก้ไขข้อมูลทั่วไป เพิ่ม/แก้ไข/ลบข่าว วิดีโอ ปฏิทิน บุคลากร นักเรียน และบันทึกลงฐานข้อมูล GitHub', 'Manage school info, news, videos, calendar, faculty, students, and sync to GitHub DB')}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-gold"
              disabled={dbSyncStatus.state === 'saving'}
              onClick={async () => {
                const res = await saveDatabaseNow('chore(admin): save changes to school-db.json');
                if (res.needsToken) {
                  setGhModalOpen(true);
                }
                notify(res.message);
              }}
            >
              <CloudUpload size={15} />
              {dbSyncStatus.state === 'saving' ? 'กำลังบันทึก...' : 'บันทึกลงฐานข้อมูล GitHub'}
            </button>
            <button
              type="button"
              className="btn btn-frosted"
              onClick={() => setGhModalOpen(true)}
            >
              <KeyRound size={15} />
              {ghConfig.token ? 'เชื่อมต่อ GitHub แล้ว' : 'ตั้งค่าฐานข้อมูล GitHub'}
            </button>
            <button
              type="button"
              className="btn btn-frosted"
              onClick={() => {
                exportDatabaseJson();
                notify('ส่งออกไฟล์ฐานข้อมูล school-db.json เรียบร้อย');
              }}
            >
              <Download size={15} /> ส่งออก JSON
            </button>
            <label className="btn btn-frosted" style={{ cursor: 'pointer' }}>
              <Upload size={15} /> นำเข้า JSON
              <input
                type="file"
                accept="application/json,.json"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    try {
                      importDatabaseJson(String(ev.target?.result || ''));
                      notify('นำเข้าฐานข้อมูล school-db.json เรียบร้อยแล้ว');
                    } catch (err) {
                      notify(err.message || 'ไม่สามารถอ่านไฟล์ JSON ได้');
                    }
                  };
                  reader.readAsText(file, 'utf-8');
                }}
              />
            </label>
            <button
              type="button"
              className="btn btn-frosted"
              onClick={() => {
                resetAllData();
                setInfoForm(schoolInfo);
                notify('รีเซ็ตข้อมูลกลับเป็นค่าเริ่มต้นเรียบร้อยแล้ว');
              }}
            >
              <RotateCcw size={15} /> รีเซ็ต
            </button>
            <button type="button" className="btn btn-frosted" onClick={handleLogout}>
              <LogOut size={15} /> ออก
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {toast && (
            <div className="status-banner" role="status" style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={18} color="#15803d" />
              <strong>{toast}</strong>
            </div>
          )}

          {dbSyncStatus.message && (
            <div
              role="status"
              style={{
                marginBottom: 16,
                padding: '10px 14px',
                borderRadius: 10,
                fontSize: '0.84rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background:
                  dbSyncStatus.state === 'error'
                    ? '#fef2f2'
                    : dbSyncStatus.state === 'saved'
                      ? 'var(--emerald-soft)'
                      : 'var(--blue-soft)',
                color: dbSyncStatus.state === 'error' ? '#991b1b' : 'var(--ink-primary)',
                border: '1px solid var(--border-light)',
              }}
            >
              <Database size={16} />
              <span>{dbSyncStatus.message}</span>
            </div>
          )}

          <div className="pill-row" style={{ marginBottom: 24 }}>
            <button type="button" className={`pill-btn ${tab === 'school' ? 'is-active' : ''}`} onClick={() => setTab('school')}>
              <Settings size={14} style={{ marginRight: 6 }} /> {t('ข้อมูลโรงเรียน & KPI', 'School Info & KPI')}
            </button>
            <button type="button" className={`pill-btn ${tab === 'news' ? 'is-active' : ''}`} onClick={() => setTab('news')}>
              <Newspaper size={14} style={{ marginRight: 6 }} /> {t('จัดการข่าว', 'News')} ({newsItems.length})
            </button>
            <button type="button" className={`pill-btn ${tab === 'videos' ? 'is-active' : ''}`} onClick={() => setTab('videos')}>
              <Video size={14} style={{ marginRight: 6 }} /> {t('วิดีโอข่าว', 'Videos')} ({videoNews.length})
            </button>
            <button type="button" className={`pill-btn ${tab === 'calendar' ? 'is-active' : ''}`} onClick={() => setTab('calendar')}>
              <CalendarDays size={14} style={{ marginRight: 6 }} /> {t('ปฏิทิน', 'Calendar')} ({calendarEvents.length})
            </button>
            <button type="button" className={`pill-btn ${tab === 'staff' ? 'is-active' : ''}`} onClick={() => setTab('staff')}>
              <Users size={14} style={{ marginRight: 6 }} /> {t('บุคลากร', 'Faculty')} ({staffList.length})
            </button>
            <button type="button" className={`pill-btn ${tab === 'students' ? 'is-active' : ''}`} onClick={() => setTab('students')}>
              <GraduationCap size={14} style={{ marginRight: 6 }} /> {t('นักเรียน', 'Students')} ({(studentsByYear[activeStudentYear] || []).length})
            </button>
            <button type="button" className={`pill-btn ${tab === 'media' ? 'is-active' : ''}`} onClick={() => setTab('media')}>
              <BookOpen size={14} style={{ marginRight: 6 }} /> {t('คลังสื่อ', 'Media')} ({learningMedia.length})
            </button>
            <button type="button" className={`pill-btn ${tab === 'welcome' ? 'is-active' : ''}`} onClick={() => setTab('welcome')}>
              <MessageSquareHeart size={14} style={{ marginRight: 6 }} /> {t('หน้าต้อนรับ', 'Welcome Popup')}
            </button>
            <button type="button" className={`pill-btn ${tab === 'festival' ? 'is-active' : ''}`} onClick={() => setTab('festival')}>
              <Palette size={14} style={{ marginRight: 6 }} /> {t('ธีมเทศกาล', 'Festival Theme')}
            </button>
          </div>

          {/* TAB 1: SCHOOL INFO & KPI */}
          {tab === 'school' && (
            <form
              className="card"
              style={{ padding: 26 }}
              onSubmit={(e) => {
                e.preventDefault();
                updateSchoolInfo(infoForm);
                notify('บันทึกข้อมูลโรงเรียนและตัวเลข KPI เรียบร้อยแล้ว');
              }}
            >
              <h2 style={{ margin: '0 0 18px', fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                แก้ไขข้อมูลทั่วไปของโรงเรียน
              </h2>
              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label">ชื่อโรงเรียน (ภาษาไทย)</label>
                  <input className="form-input" value={infoForm.nameTh} onChange={(e) => setInfoForm({ ...infoForm, nameTh: e.target.value })} />
                </div>
                <div className="form-field">
                  <label className="form-label">ชื่อโรงเรียน (ภาษาอังกฤษ)</label>
                  <input className="form-input" value={infoForm.nameEn} onChange={(e) => setInfoForm({ ...infoForm, nameEn: e.target.value })} />
                </div>
                <div className="form-field full">
                  <label className="form-label">สังกัดสำนักงานเขตพื้นที่การศึกษา</label>
                  <input className="form-input" value={infoForm.districtTh} onChange={(e) => setInfoForm({ ...infoForm, districtTh: e.target.value })} />
                </div>
                <div className="form-field">
                  <label className="form-label">คำขวัญโรงเรียน</label>
                  <input className="form-input" value={infoForm.mottoTh} onChange={(e) => setInfoForm({ ...infoForm, mottoTh: e.target.value })} />
                </div>
                <div className="form-field">
                  <label className="form-label">ผู้อำนวยการโรงเรียน</label>
                  <input className="form-input" value={infoForm.director} onChange={(e) => setInfoForm({ ...infoForm, director: e.target.value })} />
                </div>
                <div className="form-field full">
                  <label className="form-label">ที่อยู่โรงเรียน</label>
                  <input className="form-input" value={infoForm.address} onChange={(e) => setInfoForm({ ...infoForm, address: e.target.value })} />
                </div>
                <div className="form-field">
                  <label className="form-label">โทรศัพท์</label>
                  <input className="form-input" value={infoForm.phone} onChange={(e) => setInfoForm({ ...infoForm, phone: e.target.value })} />
                </div>
                <div className="form-field">
                  <label className="form-label">อีเมล</label>
                  <input className="form-input" value={infoForm.email} onChange={(e) => setInfoForm({ ...infoForm, email: e.target.value })} />
                </div>

                <div className="form-field">
                  <label className="form-label">จำนวนนักเรียนทั้งหมด (KPI)</label>
                  <input className="form-input" value={infoForm.stats.students} onChange={(e) => setInfoForm({ ...infoForm, stats: { ...infoForm.stats, students: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label className="form-label">จำนวนครูและบุคลากร (KPI)</label>
                  <input className="form-input" value={infoForm.stats.staff} onChange={(e) => setInfoForm({ ...infoForm, stats: { ...infoForm.stats, staff: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label className="form-label">จำนวนห้องเรียน (KPI)</label>
                  <input className="form-input" value={infoForm.stats.rooms} onChange={(e) => setInfoForm({ ...infoForm, stats: { ...infoForm.stats, rooms: e.target.value } })} />
                </div>
              </div>
              <div style={{ marginTop: 20 }}>
                <button type="submit" className="btn btn-blue">
                  <Save size={16} /> บันทึกการเปลี่ยนแปลง
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: NEWS CRUD */}
          {tab === 'news' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, alignItems: 'start' }}>
              <form
                className="card"
                style={{ padding: 24 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newsForm.title.trim()) return;
                  const payload = {
                    title: newsForm.title,
                    category: newsForm.category,
                    date: newsForm.date,
                    image: newsForm.image || '',
                    excerpt: newsForm.excerpt || newsForm.title,
                    content: newsForm.body ? newsForm.body.split('\n').filter(Boolean) : [newsForm.excerpt || newsForm.title],
                  };
                  if (editingNewsId) {
                    updateNews(editingNewsId, payload);
                    notify('อัปเดตข่าวและรูปภาพเรียบร้อยแล้ว');
                    setEditingNewsId(null);
                  } else {
                    addNews(payload);
                    notify('เพิ่มข่าวประชาสัมพันธ์ใหม่เรียบร้อยแล้ว');
                  }
                  setNewsForm({ title: '', category: 'ประชาสัมพันธ์', date: '15 ธ.ค. 2569', image: '', excerpt: '', body: '' });
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
                  <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
                    {editingNewsId ? 'แก้ไขข่าวประชาสัมพันธ์' : 'เพิ่มข่าวประชาสัมพันธ์ใหม่'}
                  </h2>
                  <button
                    type="button"
                    className="btn btn-gold"
                    style={{ padding: '6px 12px', minHeight: 34, fontSize: '0.8rem' }}
                    onClick={() => {
                      const topic = newsForm.title.trim() || 'กิจกรรมพัฒนาผู้เรียนประจำภาคเรียนที่ 2';
                      setNewsForm((prev) => ({
                        ...prev,
                        title: topic,
                        excerpt: `${schoolInfo.nameTh} (${schoolInfo.districtTh}) จัดกิจกรรม "${topic}" เพื่อส่งเสริมศักยภาพนักเรียนและสร้างการมีส่วนร่วมของชุมชน`,
                        body: `${schoolInfo.nameTh} สังกัด${schoolInfo.districtTh} ภายใต้การนำของ ${schoolInfo.director} ผู้อำนวยการโรงเรียน ขอประชาสัมพันธ์ "${topic}" ประจำปีการศึกษา ${schoolInfo.academicYear}\nกิจกรรมดังกล่าวจัดขึ้นเพื่อพัฒนาทักษะการเรียนรู้ คุณธรรมจริยธรรม และเปิดโอกาสให้นักเรียนระดับชั้น ${schoolInfo.stats.levels} ได้ลงมือปฏิบัติจริงร่วมกับคณะครูและผู้ปกครอง\nผู้ปกครองและผู้สนใจสามารถสอบถามรายละเอียดเพิ่มเติมได้ที่ฝ่ายธุรการ โทร. ${schoolInfo.phone} หรือติดตามข่าวสารผ่านหน้าเว็บไซต์โรงเรียนได้ตลอด 24 ชั่วโมง`,
                      }));
                      notify('AI ร่างคำโปรยและเนื้อหาข่าวให้เรียบร้อยแล้ว สามารถตรวจแก้ก่อนเผยแพร่ได้ครับ');
                    }}
                  >
                    <Sparkles size={14} /> ให้ AI ช่วยร่างข่าวอัตโนมัติ
                  </button>
                </div>
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">หัวข้อข่าว *</label>
                  <input className="form-input" required value={newsForm.title} onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })} placeholder="ระบุพาดหัวข่าว" />
                </div>
                <div className="form-grid" style={{ marginBottom: 12 }}>
                  <div className="form-field">
                    <label className="form-label">หมวดหมู่</label>
                    <select className="form-select" value={newsForm.category} onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}>
                      <option>ประกาศรับสมัคร</option>
                      <option>กิจกรรม</option>
                      <option>วิชาการ</option>
                      <option>รางวัล</option>
                      <option>ประชาสัมพันธ์</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">วันที่เผยแพร่</label>
                    <input className="form-input" value={newsForm.date} onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })} />
                  </div>
                </div>
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">รูปภาพประกอบข่าว (อัปโหลดไฟล์หรือวาง URL)</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <label className="btn btn-outline" style={{ padding: '7px 12px', fontSize: '0.82rem', cursor: 'pointer' }}>
                      <ImagePlus size={15} /> เลือกรูปจากเครื่อง
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const dataUrl = await readAndResizeImage(file, 720, 0.78);
                            setNewsForm((prev) => ({ ...prev, image: dataUrl }));
                          } catch (err) {
                            notify(err.message);
                          }
                        }}
                      />
                    </label>
                    <input
                      className="form-input"
                      style={{ flex: 1, minWidth: 160 }}
                      placeholder="หรือวางลิงก์รูปภาพ เช่น /images/campus-hero.jpg"
                      value={newsForm.image}
                      onChange={(e) => setNewsForm({ ...newsForm, image: e.target.value })}
                    />
                  </div>
                  {newsForm.image && (
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img
                        src={newsForm.image}
                        alt="ตัวอย่างรูปข่าว"
                        style={{ width: 120, height: 72, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border-light)' }}
                      />
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '5px 10px', fontSize: '0.78rem', color: '#b91c1c' }}
                        onClick={() => setNewsForm((prev) => ({ ...prev, image: '' }))}
                      >
                        ลบรูปออก
                      </button>
                    </div>
                  )}
                </div>
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">คำโปรยสั้น ๆ</label>
                  <input className="form-input" value={newsForm.excerpt} onChange={(e) => setNewsForm({ ...newsForm, excerpt: e.target.value })} placeholder="สรุปใจความสำคัญ 1–2 บรรทัด" />
                </div>
                <div className="form-field" style={{ marginBottom: 16 }}>
                  <label className="form-label">เนื้อหาข่าวฉบับเต็ม</label>
                  <textarea rows={3} className="form-textarea" value={newsForm.body} onChange={(e) => setNewsForm({ ...newsForm, body: e.target.value })} />
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-blue">
                    <Plus size={16} /> {editingNewsId ? 'บันทึกการแก้ไข' : 'เผยแพร่ข่าวใหม่'}
                  </button>
                  {editingNewsId && (
                    <button type="button" className="btn btn-outline" onClick={() => { setEditingNewsId(null); setNewsForm({ title: '', category: 'ประชาสัมพันธ์', date: '15 ธ.ค. 2569', image: '', excerpt: '', body: '' }); }}>
                      ยกเลิก
                    </button>
                  )}
                </div>
              </form>

              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ margin: '0 0 12px', fontSize: '1.05rem' }}>รายการข่าวทั้งหมดในระบบ ({newsItems.length})</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {newsItems.map((n) => (
                    <div key={n.id} style={{ padding: 12, borderRadius: 10, border: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        {n.image && (
                          <img
                            src={n.image}
                            alt={n.title}
                            style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
                          />
                        )}
                        <div>
                          <span className="tag-badge" style={{ marginRight: 8 }}>{n.category}</span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{n.date}</span>
                          <div style={{ fontWeight: 600, fontSize: '0.92rem', marginTop: 4 }}>{n.title}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '6px 10px' }}
                          onClick={() => {
                            setEditingNewsId(n.id);
                            setNewsForm({
                              title: n.title,
                              category: n.category,
                              date: n.date,
                              image: n.image || '',
                              excerpt: n.excerpt,
                              body: (n.content || []).join('\n'),
                            });
                          }}
                          title="แก้ไข"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '6px 10px', color: '#b91c1c' }}
                          onClick={() => {
                            deleteNews(n.id);
                            notify('ลบข่าวเรียบร้อยแล้ว');
                          }}
                          title="ลบ"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2.5: VIDEO NEWS CRUD (YOUTUBE / FACEBOOK EMBED) */}
          {tab === 'videos' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, alignItems: 'start' }}>
              <form
                className="card"
                style={{ padding: 24 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!videoForm.title.trim()) return;
                  const parsed = parseVideoEmbed(videoForm.embedInput);
                  if (videoForm.embedInput.trim() && parsed.platform === 'invalid') {
                    notify('รูปแบบลิงก์หรือโค้ดฝังไม่ถูกต้อง กรุณาใช้ลิงก์ https:// หรือโค้ด <iframe> จาก YouTube/Facebook');
                    return;
                  }
                  const payload = {
                    ep: videoForm.ep || 'EP.ใหม่',
                    title: videoForm.title.trim(),
                    date: videoForm.date || 'วันนี้',
                    duration: videoForm.duration || '03:00',
                    embedInput: videoForm.embedInput.trim(),
                    embedUrl: parsed.embedUrl,
                    platform: parsed.platform,
                    thumb: videoForm.thumb.trim() || parsed.autoThumb || '/images/campus-hero.jpg',
                    summary: videoForm.summary.trim() || videoForm.title.trim(),
                  };
                  if (editingVideoId) {
                    updateVideoNews(editingVideoId, payload);
                    setEditingVideoId(null);
                    notify('อัปเดตวิดีโอข่าวโรงเรียนเรียบร้อยแล้ว');
                  } else {
                    addVideoNews(payload);
                    notify('เพิ่มวิดีโอข่าวโรงเรียนเรียบร้อยแล้ว (แสดงผลทันทีที่หน้า /skm-news)');
                  }
                  setVideoForm({
                    ep: `EP.${videoNews.length + 37}`,
                    title: '',
                    date: '15 ธ.ค. 2569',
                    duration: '04:00',
                    embedInput: '',
                    thumb: '',
                    summary: '',
                  });
                }}
              >
                <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
                  {editingVideoId ? 'แก้ไขวิดีโอข่าวโรงเรียน' : 'เพิ่มวิดีโอข่าว (ฝัง YouTube / Facebook)'}
                </h2>

                <div className="form-grid" style={{ marginBottom: 12 }}>
                  <div className="form-field">
                    <label className="form-label">ตอนที่ (EP)</label>
                    <input
                      className="form-input"
                      placeholder="เช่น EP.39"
                      value={videoForm.ep}
                      onChange={(e) => setVideoForm({ ...videoForm, ep: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">วันที่ / ความยาว</label>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <input
                        className="form-input"
                        placeholder="15 ธ.ค. 2569"
                        value={videoForm.date}
                        onChange={(e) => setVideoForm({ ...videoForm, date: e.target.value })}
                      />
                      <input
                        className="form-input"
                        style={{ width: 88 }}
                        placeholder="04:00"
                        value={videoForm.duration}
                        onChange={(e) => setVideoForm({ ...videoForm, duration: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">ชื่อตอน / หัวข้อวิดีโอข่าว *</label>
                  <input
                    className="form-input"
                    required
                    placeholder="เช่น ประมวลภาพกิจกรรมวันเด็กแห่งชาติ โรงเรียนศรีขวัญเมือง"
                    value={videoForm.title}
                    onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                  />
                </div>

                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">
                    โค้ดฝัง (&lt;iframe&gt;...) หรือ ลิงก์ YouTube / Facebook
                  </label>
                  <textarea
                    rows={3}
                    className="form-textarea"
                    placeholder='วางลิงก์เช่น https://www.youtube.com/watch?v=... หรือ https://www.facebook.com/.../videos/... หรือวางโค้ด <iframe src="..."></iframe> ได้เลย'
                    value={videoForm.embedInput}
                    onChange={(e) => setVideoForm({ ...videoForm, embedInput: e.target.value })}
                  />
                  {parsedVideoEmbed.embedUrl && (
                    <div style={{ marginTop: 8 }}>
                      <div style={{ fontSize: '0.78rem', color: '#15803d', fontWeight: 600, marginBottom: 6 }}>
                        ตรวจพบแพลตฟอร์ม: {parsedVideoEmbed.platform} — พรีวิวตัวเล่นวิดีโอ:
                      </div>
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          aspectRatio: '16 / 9',
                          borderRadius: 10,
                          overflow: 'hidden',
                          border: '1px solid var(--border-light)',
                          background: '#000',
                        }}
                      >
                        <iframe
                          src={parsedVideoEmbed.embedUrl}
                          title="ตัวอย่างวิดีโอฝัง"
                          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                  {parsedVideoEmbed.platform === 'invalid' && (
                    <div style={{ fontSize: '0.78rem', color: '#b91c1c', marginTop: 4 }}>
                      กรุณาวางลิงก์ที่ขึ้นต้นด้วย https:// หรือโค้ด &lt;iframe&gt; ที่ถูกต้อง
                    </div>
                  )}
                </div>

                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">รูปปกวิดีโอ (ถ้าเป็น YouTube ระบบดึงปกให้อัตโนมัติ)</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <label className="btn btn-outline" style={{ padding: '7px 12px', fontSize: '0.82rem', cursor: 'pointer' }}>
                      <ImagePlus size={15} /> อัปโหลดรูปปก
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const dataUrl = await readAndResizeImage(file, 720, 0.78);
                            setVideoForm((prev) => ({ ...prev, thumb: dataUrl }));
                          } catch (err) {
                            notify(err.message);
                          }
                        }}
                      />
                    </label>
                    <input
                      className="form-input"
                      style={{ flex: 1, minWidth: 160 }}
                      placeholder="หรือวาง URL รูปปก (เว้นว่างได้)"
                      value={videoForm.thumb}
                      onChange={(e) => setVideoForm({ ...videoForm, thumb: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field" style={{ marginBottom: 16 }}>
                  <label className="form-label">คำอธิบายวิดีโอ</label>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    placeholder="สรุปรายละเอียดของวิดีโอข่าวตอนนี้"
                    value={videoForm.summary}
                    onChange={(e) => setVideoForm({ ...videoForm, summary: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-blue">
                    <Plus size={16} /> {editingVideoId ? 'บันทึกการแก้ไขวิดีโอ' : 'เผยแพร่วิดีโอข่าว'}
                  </button>
                  {editingVideoId && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setEditingVideoId(null);
                        setVideoForm({ ep: 'EP.39', title: '', date: '15 ธ.ค. 2569', duration: '04:00', embedInput: '', thumb: '', summary: '' });
                      }}
                    >
                      ยกเลิก
                    </button>
                  )}
                </div>
              </form>

              <div className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem' }}>รายการวิดีโอข่าวทั้งหมด ({videoNews.length})</h3>
                  <RouteLink to="/skm-news" style={{ fontSize: '0.82rem', color: 'var(--blue-600)', fontWeight: 600 }}>
                    ดูหน้า /skm-news
                  </RouteLink>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {videoNews.map((v) => (
                    <div
                      key={v.id}
                      style={{
                        padding: 12,
                        borderRadius: 10,
                        border: '1px solid var(--border-light)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 12,
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        {v.thumb && (
                          <img
                            src={v.thumb}
                            alt={v.title}
                            style={{ width: 72, height: 48, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
                          />
                        )}
                        <div>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                            <span className="tag-badge gold">{v.ep}</span>
                            {v.platform && <span className="tag-badge">{v.platform}</span>}
                            <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{v.date} • {v.duration}</span>
                          </div>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: 4 }}>{v.title}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '6px 10px' }}
                          title="แก้ไข"
                          onClick={() => {
                            setEditingVideoId(v.id);
                            setVideoForm({
                              ep: v.ep || '',
                              title: v.title || '',
                              date: v.date || '',
                              duration: v.duration || '',
                              embedInput: v.embedInput || v.embedUrl || '',
                              thumb: v.thumb || '',
                              summary: v.summary || '',
                            });
                          }}
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '6px 10px', color: '#b91c1c' }}
                          title="ลบ"
                          onClick={() => {
                            deleteVideoNews(v.id);
                            notify('ลบวิดีโอข่าวเรียบร้อยแล้ว');
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CALENDAR CRUD (AUTO-SORTED BY NEAREST UPCOMING DATE) */}
          {tab === 'calendar' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, alignItems: 'start' }}>
              <form
                className="card"
                style={{ padding: 24 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!calForm.title.trim()) return;
                  const parsed = parseCalendarEventDates(calForm);
                  const payload = {
                    ...calForm,
                    isoStart: parsed?.isoStart || '20270110T083000',
                    isoEnd: parsed?.isoEnd || '20270110T160000',
                  };
                  if (editingCalId) {
                    updateCalendarEvent(editingCalId, payload);
                    setEditingCalId(null);
                    notify('อัปเดตกำหนดการและจัดเรียงตามวันที่ใกล้จะมาถึงเรียบร้อยแล้ว');
                  } else {
                    addCalendarEvent(payload);
                    notify('เพิ่มกิจกรรมในปฏิทินเรียบร้อยแล้ว (จัดเรียงวันที่ใกล้จะมาถึงขึ้นบนสุดอัตโนมัติ)');
                  }
                  setCalDatePicker('');
                  setCalForm({ day: '10', month: 'ม.ค. 70', title: '', location: 'อาคารอเนกประสงค์', type: 'กิจกรรม' });
                }}
              >
                <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
                  {editingCalId ? 'แก้ไขกำหนดการปฏิทิน' : 'เพิ่มกำหนดการใหม่'}
                </h2>
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">เลือกจากปฏิทิน (กรอกวันที่และเดือน พ.ศ. ให้อัตโนมัติ)</label>
                  <input
                    type="date"
                    className="form-input"
                    value={calDatePicker}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCalDatePicker(val);
                      const formatted = formatThaiMonthYearFromDate(val);
                      if (formatted) {
                        setCalForm((prev) => ({
                          ...prev,
                          day: formatted.day,
                          month: formatted.month,
                        }));
                      }
                    }}
                  />
                </div>
                <div className="form-grid" style={{ marginBottom: 12 }}>
                  <div className="form-field">
                    <label className="form-label">วันที่ (ระบุช่วงวันได้ เช่น 24-25)</label>
                    <input
                      className="form-input"
                      placeholder="เช่น 23 หรือ 24-25"
                      value={calForm.day}
                      onChange={(e) => setCalForm({ ...calForm, day: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">เดือน / ปี พ.ศ. ย่อ</label>
                    <input
                      className="form-input"
                      placeholder="เช่น ธ.ค. 69 หรือ ม.ค. 70"
                      value={calForm.month}
                      onChange={(e) => setCalForm({ ...calForm, month: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">ชื่อกิจกรรม *</label>
                  <input className="form-input" required value={calForm.title} onChange={(e) => setCalForm({ ...calForm, title: e.target.value })} />
                </div>
                <div className="form-grid" style={{ marginBottom: 16 }}>
                  <div className="form-field">
                    <label className="form-label">สถานที่</label>
                    <input className="form-input" value={calForm.location} onChange={(e) => setCalForm({ ...calForm, location: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label className="form-label">ประเภท</label>
                    <select className="form-select" value={calForm.type} onChange={(e) => setCalForm({ ...calForm, type: e.target.value })}>
                      <option>กิจกรรม</option>
                      <option>วิชาการ</option>
                      <option>รับสมัคร</option>
                      <option>วันสำคัญ</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-blue">
                    <Plus size={16} /> {editingCalId ? 'บันทึกการแก้ไข' : 'เพิ่มในปฏิทิน'}
                  </button>
                  {editingCalId && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setEditingCalId(null);
                        setCalDatePicker('');
                        setCalForm({ day: '10', month: 'ม.ค. 70', title: '', location: 'อาคารอเนกประสงค์', type: 'กิจกรรม' });
                      }}
                    >
                      ยกเลิก
                    </button>
                  )}
                </div>
              </form>

              <div className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem' }}>รายการปฏิทินทั้งหมด ({calendarEvents.length})</h3>
                  <span style={{ fontSize: '0.78rem', color: 'var(--blue-600)', fontWeight: 600 }}>
                    เรียงวันที่ใกล้จะมาถึงไว้บนสุดอัตโนมัติ
                  </span>
                </div>
                {calendarEvents.map((ev) => {
                  const rel = getCalendarRelativeStatus(ev);
                  return (
                    <div
                      key={ev.id}
                      style={{
                        padding: '10px 0',
                        borderBottom: '1px solid var(--border-light)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                        opacity: rel.state === 'past' ? 0.65 : 1,
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <strong>{ev.day} {ev.month}</strong> — {ev.title}
                          {rel.labelTh && (
                            <span className={`cal-status-chip is-${rel.state}`}>{rel.labelTh}</span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{ev.location} • {ev.type}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '6px 10px' }}
                          title="แก้ไข"
                          onClick={() => {
                            setEditingCalId(ev.id);
                            setCalForm({
                              day: ev.day || '',
                              month: ev.month || '',
                              title: ev.title || '',
                              location: ev.location || '',
                              type: ev.type || 'กิจกรรม',
                            });
                          }}
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '6px 10px', color: '#b91c1c' }}
                          title="ลบ"
                          onClick={() => {
                            deleteCalendarEvent(ev.id);
                            notify('ลบกำหนดการแล้ว');
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: STAFF CRUD WITH PHOTO UPLOAD */}
          {tab === 'staff' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, alignItems: 'start' }}>
              <form
                className="card"
                style={{ padding: 24 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!staffForm.name.trim()) return;
                  const payload = {
                    ...staffForm,
                    initials: staffForm.initials || staffForm.name.slice(0, 2),
                  };
                  if (editingStaffId) {
                    updateStaff(editingStaffId, payload);
                    setEditingStaffId(null);
                    notify('อัปเดตข้อมูลและรูปบุคลากรเรียบร้อยแล้ว');
                  } else {
                    addStaff(payload);
                    notify('เพิ่มข้อมูลบุคลากรเรียบร้อยแล้ว');
                  }
                  setStaffForm({ name: '', role: 'ครูชำนาญการ', dept: 'งานวิชาการ', subject: '', initials: '', photo: '' });
                }}
              >
                <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
                  {editingStaffId ? 'แก้ไขข้อมูลและรูปบุคลากร' : 'เพิ่มครูและบุคลากร'}
                </h2>
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">รูปถ่ายบุคลากร (อัปโหลดไฟล์หรือวาง URL)</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <label className="btn btn-outline" style={{ padding: '7px 12px', fontSize: '0.82rem', cursor: 'pointer' }}>
                      <ImagePlus size={15} /> อัปโหลดรูปบุคลากร
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const dataUrl = await readAndResizeImage(file, 220, 0.76);
                            setStaffForm((prev) => ({ ...prev, photo: dataUrl }));
                          } catch (err) {
                            notify(err.message);
                          }
                        }}
                      />
                    </label>
                    <input
                      className="form-input"
                      style={{ flex: 1, minWidth: 160 }}
                      placeholder="หรือวาง URL รูปภาพ"
                      value={staffForm.photo}
                      onChange={(e) => setStaffForm({ ...staffForm, photo: e.target.value })}
                    />
                  </div>
                  {staffForm.photo && (
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img
                        src={staffForm.photo}
                        alt="ตัวอย่างรูปบุคลากร"
                        style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: '50%', border: '2px solid var(--gold-400)' }}
                      />
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '5px 10px', fontSize: '0.78rem', color: '#b91c1c' }}
                        onClick={() => setStaffForm((prev) => ({ ...prev, photo: '' }))}
                      >
                        ลบรูปออก
                      </button>
                    </div>
                  )}
                </div>
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">ชื่อ-นามสกุล *</label>
                  <input className="form-input" required value={staffForm.name} onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })} />
                </div>
                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">ตำแหน่ง</label>
                  <input className="form-input" value={staffForm.role} onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })} />
                </div>
                <div className="form-grid" style={{ marginBottom: 16 }}>
                  <div className="form-field">
                    <label className="form-label">ฝ่ายงาน</label>
                    <select className="form-select" value={staffForm.dept} onChange={(e) => setStaffForm({ ...staffForm, dept: e.target.value })}>
                      <option>ฝ่ายบริหาร</option>
                      <option>ระดับปฐมวัย</option>
                      <option>ระดับประถมศึกษา</option>
                      <option>ระดับมัธยมศึกษาตอนต้น</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">วิชา / ความรับผิดชอบ</label>
                    <input className="form-input" value={staffForm.subject} onChange={(e) => setStaffForm({ ...staffForm, subject: e.target.value })} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-blue">
                    <Plus size={16} /> {editingStaffId ? 'บันทึกการแก้ไข' : 'เพิ่มบุคลากร'}
                  </button>
                  {editingStaffId && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setEditingStaffId(null);
                        setStaffForm({ name: '', role: 'ครูชำนาญการ', dept: 'งานวิชาการ', subject: '', initials: '', photo: '' });
                      }}
                    >
                      ยกเลิก
                    </button>
                  )}
                </div>
              </form>

              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ margin: '0 0 12px', fontSize: '1.05rem' }}>รายชื่อบุคลากร ({staffList.length})</h3>
                {staffList.map((s) => (
                  <div key={s.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {s.photo ? (
                        <img
                          src={s.photo}
                          alt={s.name}
                          style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gold-400)' }}
                        />
                      ) : (
                        <div className="staff-avatar" style={{ width: 40, height: 40, fontSize: '0.84rem', marginBottom: 0 }}>
                          {s.initials}
                        </div>
                      )}
                      <div>
                        <strong>{s.name}</strong> ({s.role})
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{s.dept} • {s.subject}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '6px 10px' }}
                        title="แก้ไข / ใส่รูป"
                        onClick={() => {
                          setEditingStaffId(s.id);
                          setStaffForm({
                            name: s.name,
                            role: s.role,
                            dept: s.dept,
                            subject: s.subject,
                            initials: s.initials,
                            photo: s.photo || '',
                          });
                        }}
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '6px 10px', color: '#b91c1c' }}
                        title="ลบ"
                        onClick={() => {
                          deleteStaff(s.id);
                          notify('ลบรายชื่อบุคลากรแล้ว');
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4.5: MULTI-YEAR STUDENTS CRUD */}
          {tab === 'students' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Academic Year Manager Bar */}
              <div className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <div>
                    <h2 style={{ margin: '0 0 4px', fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
                      จัดการข้อมูลนักเรียนแยกตามปีการศึกษา
                    </h2>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                      ปีการศึกษาปัจจุบันของเว็บไซต์: <strong>พ.ศ. {activeStudentYear}</strong> • เลือกปีด้านล่างหรือเพิ่มปีการศึกษาใหม่สำหรับใช้งานในอนาคต
                    </div>
                  </div>
                  <form
                    style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      const clean = newYearInput.trim();
                      if (!/^\d{4}$/.test(clean)) {
                        notify('กรุณากรอกปีการศึกษาเป็นตัวเลข 4 หลัก เช่น 2570');
                        return;
                      }
                      if (studentsByYear[clean]) {
                        setSelectedStudentYear(clean);
                        notify(`มีปีการศึกษา ${clean} อยู่แล้ว ระบบสลับไปยังปี ${clean} ให้แล้ว`);
                        return;
                      }
                      addAcademicYear(clean);
                      setSelectedStudentYear(clean);
                      setNewYearInput(String(Number(clean) + 1));
                      notify(`สร้างฐานข้อมูลนักเรียนปีการศึกษา ${clean} เรียบร้อยแล้ว`);
                    }}
                  >
                    <input
                      className="form-input"
                      style={{ width: 120 }}
                      placeholder="เช่น 2570"
                      value={newYearInput}
                      onChange={(e) => setNewYearInput(e.target.value)}
                    />
                    <button type="submit" className="btn btn-gold" style={{ padding: '8px 14px' }}>
                      <Plus size={15} /> เพิ่มปีการศึกษาใหม่
                    </button>
                  </form>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
                  <div className="pill-row">
                    {studentYears.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        className={`pill-btn ${selectedStudentYear === yr ? 'is-active' : ''}`}
                        onClick={() => {
                          setSelectedStudentYear(yr);
                          setEditingStudentKey(null);
                          setStudentForm({ studentId: '', fullName: '', grade: 'อบ.2' });
                        }}
                      >
                        ปีการศึกษา {yr} ({(studentsByYear[yr] || []).length} คน)
                        {yr === activeStudentYear ? ' ★' : ''}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {selectedStudentYear !== activeStudentYear && (
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                        onClick={() => {
                          setActiveStudentYear(selectedStudentYear);
                          notify(`ตั้งปีการศึกษา ${selectedStudentYear} เป็นปีการศึกษาปัจจุบันเรียบร้อยแล้ว`);
                        }}
                      >
                        ตั้งปี {selectedStudentYear} เป็นปีปัจจุบัน
                      </button>
                    )}
                    <RouteLink to="/students" className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.82rem' }}>
                      ดูหน้า /students
                    </RouteLink>
                  </div>
                </div>
              </div>

              {/* Add/Edit Student Form + Student List */}
              <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.35fr', gap: 24, alignItems: 'start' }}>
                <form
                  className="card"
                  style={{ padding: 24 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!studentForm.studentId.trim() || !studentForm.fullName.trim()) return;
                    const payload = {
                      studentId: studentForm.studentId.trim(),
                      fullName: studentForm.fullName.trim(),
                      grade: studentForm.grade,
                    };
                    if (editingStudentKey) {
                      updateStudent(selectedStudentYear, editingStudentKey, payload);
                      setEditingStudentKey(null);
                      notify(`อัปเดตข้อมูลนักเรียนปีการศึกษา ${selectedStudentYear} เรียบร้อยแล้ว`);
                    } else {
                      addStudent(selectedStudentYear, payload);
                      notify(`เพิ่มนักเรียนเข้าชั้น ${payload.grade} (ปี ${selectedStudentYear}) เรียบร้อยแล้ว`);
                    }
                    setStudentForm({ studentId: '', fullName: '', grade: studentForm.grade });
                  }}
                >
                  <h3 style={{ margin: '0 0 14px', fontFamily: 'var(--font-serif)', fontSize: '1.12rem' }}>
                    {editingStudentKey
                      ? `แก้ไขข้อมูลนักเรียน (ปี ${selectedStudentYear})`
                      : `เพิ่มนักเรียนใหม่ (ปีการศึกษา ${selectedStudentYear})`}
                  </h3>
                  <div className="form-field" style={{ marginBottom: 12 }}>
                    <label className="form-label">เลขประจำตัวนักเรียน *</label>
                    <input
                      className="form-input"
                      required
                      placeholder="เช่น 3901"
                      value={studentForm.studentId}
                      onChange={(e) => setStudentForm({ ...studentForm, studentId: e.target.value })}
                    />
                  </div>
                  <div className="form-field" style={{ marginBottom: 12 }}>
                    <label className="form-label">ชื่อ-นามสกุล *</label>
                    <input
                      className="form-input"
                      required
                      placeholder="เช่น เด็กชายธนกฤต ใจดี"
                      value={studentForm.fullName}
                      onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })}
                    />
                  </div>
                  <div className="form-field" style={{ marginBottom: 16 }}>
                    <label className="form-label">ระดับชั้น / ห้อง</label>
                    <select
                      className="form-select"
                      value={studentForm.grade}
                      onChange={(e) => setStudentForm({ ...studentForm, grade: e.target.value })}
                    >
                      {STUDENT_CLASSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id} ({c.group})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="submit" className="btn btn-blue">
                      <Plus size={16} /> {editingStudentKey ? 'บันทึกการแก้ไข' : 'เพิ่มนักเรียน'}
                    </button>
                    {editingStudentKey && (
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => {
                          setEditingStudentKey(null);
                          setStudentForm({ studentId: '', fullName: '', grade: 'อบ.2' });
                        }}
                      >
                        ยกเลิก
                      </button>
                    )}
                  </div>
                </form>

                <div className="card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
                    <h3 style={{ margin: 0, fontSize: '1.05rem' }}>
                      รายชื่อนักเรียนปี {selectedStudentYear} ({filteredAdminStudents.length} คน)
                    </h3>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <select
                        className="form-select"
                        style={{ width: 130, padding: '6px 10px', fontSize: '0.84rem' }}
                        value={studentFilterClass}
                        onChange={(e) => setStudentFilterClass(e.target.value)}
                      >
                        <option value="ทั้งหมด">ทุกห้อง</option>
                        {STUDENT_CLASSES.map((c) => (
                          <option key={c.id} value={c.id}>{c.id}</option>
                        ))}
                      </select>
                      <div style={{ position: 'relative' }}>
                        <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }} />
                        <input
                          className="form-input"
                          style={{ padding: '6px 10px 6px 30px', fontSize: '0.84rem', width: 190 }}
                          placeholder="ค้นหารหัส / ชื่อ..."
                          value={studentSearch}
                          onChange={(e) => setStudentSearch(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div style={{ maxHeight: 420, overflowY: 'auto' }}>
                    {filteredAdminStudents.map((s) => (
                      <div
                        key={s.key}
                        style={{
                          padding: '9px 0',
                          borderBottom: '1px solid var(--border-light)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                          <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--blue-600)', minWidth: 52 }}>
                            {s.studentId}
                          </span>
                          <span style={{ fontWeight: 500 }}>{s.fullName}</span>
                          <span className="tag-badge">{s.grade}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '5px 9px', minHeight: 32 }}
                            title="แก้ไข"
                            onClick={() => {
                              setEditingStudentKey(s.key);
                              setStudentForm({
                                studentId: s.studentId,
                                fullName: s.fullName,
                                grade: s.grade,
                              });
                            }}
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '5px 9px', minHeight: 32, color: '#b91c1c' }}
                            title="ลบ"
                            onClick={() => {
                              deleteStudent(selectedStudentYear, s.key);
                              notify(`ลบข้อมูล ${s.fullName} เรียบร้อยแล้ว`);
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                    {filteredAdminStudents.length === 0 && (
                      <div style={{ padding: 20, textAlign: 'center', color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
                        ยังไม่มีข้อมูลนักเรียนในปีการศึกษา {selectedStudentYear} ที่ตรงกับเงื่อนไข — เพิ่มนักเรียนใหม่ได้จากฟอร์มด้านซ้ายครับ
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: LEARNING MEDIA CRUD */}
          {tab === 'media' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, alignItems: 'start' }}>
              <form
                className="card"
                style={{ padding: 24 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!mediaForm.title.trim()) return;
                  addLearningMedia(mediaForm);
                  setMediaForm({ grade: 'ป.4', subject: 'วิทยาศาสตร์และเทคโนโลยี', title: '', format: 'วิดีโอ + ใบงาน', items: 12, source: 'ครูโรงเรียนศรีขวัญเมือง' });
                  notify('เพิ่มสื่อการสอนในคลังเรียบร้อยแล้ว');
                }}
              >
                <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>เพิ่มสื่อการสอนออนไลน์</h2>
                <div className="form-grid" style={{ marginBottom: 12 }}>
                  <div className="form-field">
                    <label className="form-label">ระดับชั้น</label>
                    <select className="form-select" value={mediaForm.grade} onChange={(e) => setMediaForm({ ...mediaForm, grade: e.target.value })}>
                      {['อ.2–อ.3', 'ป.1', 'ป.2', 'ป.3', 'ป.4', 'ป.5', 'ป.6'].map((g) => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">กลุ่มสาระ / วิชา</label>
                    <input className="form-input" value={mediaForm.subject} onChange={(e) => setMediaForm({ ...mediaForm, subject: e.target.value })} />
                  </div>
                </div>
                <div className="form-field" style={{ marginBottom: 16 }}>
                  <label className="form-label">ชื่อหน่วยการเรียนรู้ *</label>
                  <input className="form-input" required value={mediaForm.title} onChange={(e) => setMediaForm({ ...mediaForm, title: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-blue"><Plus size={16} /> เพิ่มสื่อการสอน</button>
              </form>

              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ margin: '0 0 12px', fontSize: '1.05rem' }}>สื่อในคลังทั้งหมด ({learningMedia.length})</h3>
                {learningMedia.map((m) => (
                  <div key={m.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span className="tag-badge" style={{ marginRight: 8 }}>{m.grade}</span>
                      <strong>{m.title}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{m.subject} • {m.source}</div>
                    </div>
                    <button type="button" className="btn btn-outline" style={{ padding: '6px 10px', color: '#b91c1c' }} onClick={() => { deleteLearningMedia(m.id); notify('ลบสื่อการสอนแล้ว'); }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: WELCOME POPUP CUSTOMIZER */}
          {tab === 'welcome' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 24, alignItems: 'start' }}>
              <form
                className="card"
                style={{ padding: 24 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  updateWelcomeConfig({
                    ...welcomeForm,
                    updatedKey: `w-${Date.now()}`,
                  });
                  try {
                    localStorage.removeItem('skm_hide_welcome_v2');
                  } catch {
                    // ignore
                  }
                  notify('บันทึกหน้ายินดีต้อนรับเรียบร้อยแล้ว (ผู้เข้าชมทุกคนจะเห็นหน้าต้อนรับชุดใหม่ทันที)');
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
                  <div>
                    <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                      ตั้งค่าหน้าต่างยินดีต้อนรับ (Welcome Popup)
                    </h2>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                      เปลี่ยนรูปภาพ โปสเตอร์กิจกรรม หัวข้อ และข้อความต้อนรับเมื่อผู้ชมเข้าสู่เว็บไซต์
                    </div>
                  </div>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 12px',
                      borderRadius: 999,
                      background: welcomeForm.enabled ? 'var(--emerald-soft)' : 'var(--bg-subtle)',
                      fontWeight: 600,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(welcomeForm.enabled)}
                      onChange={(e) => setWelcomeForm({ ...welcomeForm, enabled: e.target.checked })}
                    />
                    {welcomeForm.enabled ? 'เปิดแสดงผลอยู่' : 'ปิดการแสดงผล'}
                  </label>
                </div>

                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">รูปแบบการจัดวาง</label>
                  <select
                    className="form-select"
                    value={welcomeForm.layout || 'standard'}
                    onChange={(e) => setWelcomeForm({ ...welcomeForm, layout: e.target.value })}
                  >
                    <option value="standard">การ์ดมาตรฐาน (รูปภาพแบนเนอร์ + หัวข้อ + ข้อความ)</option>
                    <option value="poster">โปสเตอร์เต็มกรอบ (แสดงรูปโปสเตอร์ทั้งภาพโดยไม่ตัดขอบ)</option>
                  </select>
                </div>

                <div className="form-field" style={{ marginBottom: 14 }}>
                  <label className="form-label">รูปภาพหน้ายินดีต้อนรับ (อัปโหลดรูปจากเครื่อง หรือเลือกภาพโรงเรียน)</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <label className="btn btn-outline" style={{ padding: '7px 12px', fontSize: '0.82rem', cursor: 'pointer' }}>
                      <ImagePlus size={15} /> อัปโหลดรูปภาพใหม่
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const dataUrl = await readAndResizeImage(file, 840, 0.8);
                            setWelcomeForm((prev) => ({ ...prev, image: dataUrl }));
                            notify('อัปโหลดรูปตัวอย่างเรียบร้อย กด "บันทึกหน้ายินดีต้อนรับ" เพื่อใช้งานจริง');
                          } catch (err) {
                            notify(err.message);
                          }
                        }}
                      />
                    </label>
                    <input
                      className="form-input"
                      style={{ flex: 1, minWidth: 180 }}
                      placeholder="หรือวาง URL รูปภาพ เช่น /images/campus-hero.jpg"
                      value={welcomeForm.image || ''}
                      onChange={(e) => setWelcomeForm({ ...welcomeForm, image: e.target.value })}
                    />
                  </div>
                  <div className="pill-row" style={{ marginTop: 8 }}>
                    {[
                      { label: 'ภาพอาคารเรียนหลัก', url: '/images/campus-hero.jpg' },
                      { label: 'ภาพห้องสมุด', url: '/images/library.jpg' },
                      { label: 'ภาพห้องวิทยาศาสตร์', url: '/images/science-lab.jpg' },
                    ].map((presetImg) => (
                      <button
                        key={presetImg.url}
                        type="button"
                        className="pill-btn"
                        style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                        onClick={() => setWelcomeForm({ ...welcomeForm, image: presetImg.url })}
                      >
                        {presetImg.label}
                      </button>
                    ))}
                    {welcomeForm.image && (
                      <button
                        type="button"
                        className="pill-btn"
                        style={{ fontSize: '0.76rem', padding: '4px 10px', color: '#b91c1c' }}
                        onClick={() => setWelcomeForm({ ...welcomeForm, image: '' })}
                      >
                        ไม่แสดงรูปภาพ
                      </button>
                    )}
                  </div>
                </div>

                <div className="form-grid" style={{ marginBottom: 12 }}>
                  <div className="form-field">
                    <label className="form-label">ป้ายกำกับด้านบน (ภาษาไทย)</label>
                    <input
                      className="form-input"
                      placeholder="เช่น สพป.อุดรธานี เขต 3 หรือ ประกาศสำคัญ"
                      value={welcomeForm.badgeTh || ''}
                      onChange={(e) => setWelcomeForm({ ...welcomeForm, badgeTh: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">ป้ายกำกับด้านบน (ภาษาอังกฤษ)</label>
                    <input
                      className="form-input"
                      placeholder="e.g. Special Announcement"
                      value={welcomeForm.badgeEn || ''}
                      onChange={(e) => setWelcomeForm({ ...welcomeForm, badgeEn: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid" style={{ marginBottom: 12 }}>
                  <div className="form-field">
                    <label className="form-label">หัวข้อต้อนรับ (ภาษาไทย)</label>
                    <input
                      className="form-input"
                      placeholder="เช่น ยินดีต้อนรับสู่ โรงเรียนศรีขวัญเมือง"
                      value={welcomeForm.titleTh || ''}
                      onChange={(e) => setWelcomeForm({ ...welcomeForm, titleTh: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">หัวข้อต้อนรับ (ภาษาอังกฤษ)</label>
                    <input
                      className="form-input"
                      placeholder="e.g. Welcome to Srikhwanmuang School"
                      value={welcomeForm.titleEn || ''}
                      onChange={(e) => setWelcomeForm({ ...welcomeForm, titleEn: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">ข้อความรายละเอียด (ภาษาไทย)</label>
                  <textarea
                    rows={3}
                    className="form-textarea"
                    placeholder="ข้อความประชาสัมพันธ์หรือคำอวยพร..."
                    value={welcomeForm.messageTh || ''}
                    onChange={(e) => setWelcomeForm({ ...welcomeForm, messageTh: e.target.value })}
                  />
                </div>

                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">ข้อความรายละเอียด (ภาษาอังกฤษ — เว้นว่างเพื่อใช้ภาษาไทยได้)</label>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    placeholder="English welcome message (optional)..."
                    value={welcomeForm.messageEn || ''}
                    onChange={(e) => setWelcomeForm({ ...welcomeForm, messageEn: e.target.value })}
                  />
                </div>

                <div className="form-grid" style={{ marginBottom: 16 }}>
                  <div className="form-field">
                    <label className="form-label">ข้อความปุ่มหลัก</label>
                    <input
                      className="form-input"
                      value={welcomeForm.buttonTextTh || ''}
                      onChange={(e) => setWelcomeForm({ ...welcomeForm, buttonTextTh: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">ลิงก์ปุ่มเสริม (ไม่บังคับ เช่น /news, /calendar)</label>
                    <input
                      className="form-input"
                      placeholder="เว้นว่างหากไม่ต้องการปุ่มลิงก์เสริม"
                      value={welcomeForm.linkUrl || ''}
                      onChange={(e) => setWelcomeForm({ ...welcomeForm, linkUrl: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-blue">
                    <Save size={16} /> บันทึกหน้ายินดีต้อนรับ
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setWelcomeForm(DEFAULT_WELCOME_CONFIG);
                      notify('โหลดค่ามาตรฐานแล้ว กดบันทึกเพื่อยืนยัน');
                    }}
                  >
                    คืนค่าข้อความมาตรฐาน
                  </button>
                </div>
              </form>

              {/* LIVE PREVIEW OF WELCOME MODAL */}
              <div className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem' }}>ตัวอย่างหน้ายินดีต้อนรับ (Live Preview)</h3>
                  <span className={`tag-badge ${welcomeForm.enabled ? 'gold' : ''}`}>
                    {welcomeForm.enabled ? 'เปิดใช้งาน' : 'ปิดอยู่'}
                  </span>
                </div>
                <div
                  style={{
                    padding: 18,
                    borderRadius: 14,
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-card)',
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 12 }}>
                    <div>
                      {welcomeForm.badgeTh && <span className="tag-badge gold">{welcomeForm.badgeTh}</span>}
                      {welcomeForm.titleTh && (
                        <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
                          {welcomeForm.titleTh}
                        </h3>
                      )}
                    </div>
                  </div>
                  {welcomeForm.image && (
                    <img
                      src={assetUrl(welcomeForm.image)}
                      alt="ตัวอย่างหน้าต้อนรับ"
                      style={{
                        width: '100%',
                        maxHeight: welcomeForm.layout === 'poster' ? 340 : 210,
                        objectFit: welcomeForm.layout === 'poster' ? 'contain' : 'cover',
                        background: 'var(--bg-subtle)',
                        borderRadius: 10,
                        marginBottom: 12,
                      }}
                    />
                  )}
                  {welcomeForm.messageTh && (
                    <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: 'var(--ink-secondary)', whiteSpace: 'pre-line' }}>
                      {welcomeForm.messageTh}
                    </p>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>☐ ไม่ต้องแสดงอีกในวันนี้</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {welcomeForm.linkUrl?.trim() && (
                        <span className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem', pointerEvents: 'none' }}>
                          {welcomeForm.linkTextTh || 'ดูรายละเอียด'}
                        </span>
                      )}
                      <span className="btn btn-blue" style={{ padding: '6px 14px', fontSize: '0.82rem', pointerEvents: 'none' }}>
                        {welcomeForm.buttonTextTh || 'เข้าสู่เว็บไซต์'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: SEASONAL & FESTIVAL THEME MANAGER */}
          {tab === 'festival' && (
            <form
              className="card"
              style={{ padding: 26 }}
              onSubmit={(e) => {
                e.preventDefault();
                updateFestivalTheme(festivalForm);
                notify(
                  festivalForm.presetId === 'none'
                    ? 'กลับไปใช้ธีมมาตรฐานของโรงเรียนเรียบร้อยแล้ว'
                    : `เปิดใช้งานธีม "${getFestivalPresetById(festivalForm.presetId).nameTh}" เรียบร้อยแล้ว!`
                );
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
                <div>
                  <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                    ระบบจัดการธีมตามเทศกาลและวันสำคัญ
                  </h2>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    เลือกบรรยากาศเทศกาล แถบคำอวยพรด้านบน เอฟเฟกต์เคลื่อนไหว หรือโหมดไว้อาลัยให้แสดงผลทั่วทั้งเว็บไซต์
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {festivalForm.presetId !== 'none' && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setFestivalForm(DEFAULT_FESTIVAL_THEME);
                        updateFestivalTheme(DEFAULT_FESTIVAL_THEME);
                        notify('ปิดธีมเทศกาลและกลับสู่ธีมปกติของโรงเรียนแล้ว');
                      }}
                    >
                      ปิดธีมเทศกาล (กลับสู่ปกติ)
                    </button>
                  )}
                  <button type="submit" className="btn btn-blue">
                    <Save size={16} /> บันทึกธีมเทศกาล
                  </button>
                </div>
              </div>

              {/* PRESET SELECTOR CARDS */}
              <div className="festival-preset-grid" style={{ marginBottom: 22 }}>
                {FESTIVAL_PRESETS.map((preset) => {
                  const selected = festivalForm.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`festival-preset-card ${selected ? 'is-selected' : ''}`}
                      onClick={() => {
                        setFestivalForm({
                          ...festivalForm,
                          presetId: preset.id,
                          icon: preset.icon,
                          effect: preset.effect,
                          showBanner: preset.showBanner,
                          showParticles: preset.showParticles,
                          applyColorAccent: preset.applyColorAccent,
                          bannerTextTh: preset.bannerTextTh,
                          bannerTextEn: preset.bannerTextEn,
                        });
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.4rem' }}>{preset.icon}</span>
                        {selected && <span className="tag-badge gold">เลือกอยู่</span>}
                      </div>
                      <strong style={{ fontSize: '0.92rem' }}>{preset.nameTh}</strong>
                      <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{preset.seasonHint}</span>
                    </button>
                  );
                })}
              </div>

              {/* LIVE BANNER PREVIEW */}
              {festivalForm.presetId !== 'none' && (
                <div style={{ marginBottom: 20 }}>
                  <div className="form-label" style={{ marginBottom: 6 }}>ตัวอย่างแถบป้ายเทศกาลด้านบนสุดของเว็บไซต์:</div>
                  <div
                    style={{
                      background: getFestivalPresetById(festivalForm.presetId).bannerGradient,
                      color: getFestivalPresetById(festivalForm.presetId).bannerTextColor || '#fff',
                      padding: '10px 16px',
                      borderRadius: 10,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontWeight: 600,
                      fontSize: '0.88rem',
                    }}
                  >
                    <span style={{ fontSize: '1.1rem' }}>{festivalForm.icon || '✨'}</span>
                    <span>{festivalForm.bannerTextTh || '(ยังไม่ได้ระบุข้อความแถบเทศกาล)'}</span>
                  </div>
                </div>
              )}

              {/* CUSTOMIZATION CONTROLS */}
              <div style={{ padding: 18, borderRadius: 12, background: 'var(--bg-subtle)', border: '1px solid var(--border-light)' }}>
                <h3 style={{ margin: '0 0 12px', fontSize: '1rem' }}>ปรับแต่งรายละเอียดธีมเทศกาลเพิ่มเติม</h3>

                <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginBottom: 14 }}>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(festivalForm.showBanner)}
                      onChange={(e) => setFestivalForm({ ...festivalForm, showBanner: e.target.checked })}
                    />
                    แสดงแถบข้อความเทศกาลด้านบนสุดของเว็บ
                  </label>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(festivalForm.showParticles)}
                      onChange={(e) => setFestivalForm({ ...festivalForm, showParticles: e.target.checked })}
                    />
                    แสดงเอฟเฟกต์เทศกาล / ริบบิ้นบนหน้าจอ
                  </label>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(festivalForm.applyColorAccent)}
                      onChange={(e) => setFestivalForm({ ...festivalForm, applyColorAccent: e.target.checked })}
                    />
                    ปรับโทนสีไฮไลต์ตามเทศกาล
                  </label>
                </div>

                <div className="form-grid" style={{ marginBottom: 12 }}>
                  <div className="form-field">
                    <label className="form-label">รูปแบบเอฟเฟกต์บนหน้าจอ</label>
                    <select
                      className="form-select"
                      value={festivalForm.effect || 'none'}
                      onChange={(e) => setFestivalForm({ ...festivalForm, effect: e.target.value })}
                    >
                      <option value="none">ไม่แสดงเอฟเฟกต์ลอย</option>
                      <option value="snow">หิมะและประกายดาวสีทอง (ปีใหม่)</option>
                      <option value="confetti">ดาวและริบบิ้นสีสดใส (วันเด็ก / กิจกรรมโรงเรียน)</option>
                      <option value="songkran">หยดน้ำและดอกมะลิ (สงกรานต์)</option>
                      <option value="jasmine">กลีบดอกมะลิสีขาวบริสุทธิ์ (วันแม่)</option>
                      <option value="lanterns">โคมไฟและละอองแสงสีทองลอยขึ้น (ลอยกระทง / วันพระ)</option>
                      <option value="gold_petals">กลีบดอกไม้สีเหลืองทอง (วันพ่อ)</option>
                      <option value="mourning_ribbon">ริบบิ้นสีดำไว้อาลัยมุมขวาบน</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">ความหนาแน่นของเอฟเฟกต์ / ไอคอนหน้าป้าย</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <select
                        className="form-select"
                        value={festivalForm.intensity || 'medium'}
                        onChange={(e) => setFestivalForm({ ...festivalForm, intensity: e.target.value })}
                      >
                        <option value="subtle">เบาบาง สุภาพ (14 ชิ้น)</option>
                        <option value="medium">ปานกลาง กำลังดี (24 ชิ้น)</option>
                        <option value="festive">จัดเต็ม สีสันสดใส (36 ชิ้น)</option>
                      </select>
                      <input
                        className="form-input"
                        style={{ width: 74, textAlign: 'center' }}
                        placeholder="✨"
                        value={festivalForm.icon || ''}
                        onChange={(e) => setFestivalForm({ ...festivalForm, icon: e.target.value })}
                        title="ไอคอนหรืออีโมจิหน้าแถบป้าย"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">ข้อความแถบเทศกาล (ภาษาไทย)</label>
                  <input
                    className="form-input"
                    placeholder="เช่น สวัสดีปีใหม่ ๒๕๗๐ โรงเรียนศรีขวัญเมือง ขอส่งความสุขแด่ทุกครอบครัว..."
                    value={festivalForm.bannerTextTh || ''}
                    onChange={(e) => setFestivalForm({ ...festivalForm, bannerTextTh: e.target.value })}
                  />
                </div>

                <div className="form-field" style={{ marginBottom: 12 }}>
                  <label className="form-label">ข้อความแถบเทศกาล (ภาษาอังกฤษ — สำหรับโหมด EN)</label>
                  <input
                    className="form-input"
                    placeholder="English seasonal greeting..."
                    value={festivalForm.bannerTextEn || ''}
                    onChange={(e) => setFestivalForm({ ...festivalForm, bannerTextEn: e.target.value })}
                  />
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label className="form-label">ลิงก์ปุ่มบนแถบเทศกาล (ไม่บังคับ เช่น /calendar หรือ /news)</label>
                    <input
                      className="form-input"
                      placeholder="เว้นว่างหากไม่ต้องการแสดงปุ่มบนแถบ"
                      value={festivalForm.ctaUrl || ''}
                      onChange={(e) => setFestivalForm({ ...festivalForm, ctaUrl: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">ข้อความปุ่มบนแถบเทศกาล</label>
                    <input
                      className="form-input"
                      placeholder="เช่น ดูกิจกรรม"
                      value={festivalForm.ctaTextTh || ''}
                      onChange={(e) => setFestivalForm({ ...festivalForm, ctaTextTh: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <button type="submit" className="btn btn-blue">
                  <Save size={16} /> บันทึกและเปิดใช้ธีมเทศกาล
                </button>
              </div>
            </form>
          )}

          {/* TAB 6: PETITIONS STATUS MANAGER */}
          {tab === 'petitions' && (
            <div className="card" style={{ padding: 24 }}>
              <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                จัดการสถานะคำร้อง E-Services ({petitions.length} รายการ)
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {petitions.map((p) => (
                  <div key={p.id} style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                    <div>
                      <strong>{p.id}</strong> — {p.type}
                      <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                        ผู้ยื่น: {p.requester} • สถานะ: <strong>{p.status}</strong> (ขั้น {p.step}/4)
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                        onClick={() => {
                          updatePetitionStatus(p.id, 'เจ้าหน้าที่กำลังดำเนินการตรวจสอบ', 2);
                          notify(`อัปเดตสถานะ ${p.id} เป็นกำลังตรวจสอบแล้ว`);
                        }}
                      >
                        กำลังตรวจสอบ (2/4)
                      </button>
                      <button
                        type="button"
                        className="btn btn-blue"
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                        onClick={() => {
                          updatePetitionStatus(p.id, 'ดำเนินการเสร็จสิ้น พร้อมรับเอกสาร/ยืนยันสิทธิ์', 4);
                          notify(`อัปเดตสถานะ ${p.id} เป็นเสร็จสิ้นแล้ว`);
                        }}
                      >
                        เสร็จสิ้น (4/4)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {ghModalOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setGhModalOpen(false)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Database size={20} color="var(--blue-600)" />
                <strong>เชื่อมต่อฐานข้อมูล GitHub (school-db.json)</strong>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setGhModalOpen(false)} aria-label="ปิด">
                <X size={18} />
              </button>
            </div>

            <p style={{ marginTop: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              เมื่อใส่ <strong>GitHub Personal Access Token</strong> (สิทธิ์ <code>Contents: Read and write</code>) ทุกการแก้ไขในหน้า Admin จะบันทึกลงไฟล์ <code>public/data/school-db.json</code> บน GitHub โดยอัตโนมัติ และผู้เข้าชมทุกคนจะเห็นข้อมูลใหม่ทันที
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveGithubConfig(ghConfig);
                setGhModalOpen(false);
                notify('บันทึกการตั้งค่าการเชื่อมต่อฐานข้อมูล GitHub เรียบร้อยแล้ว');
              }}
            >
              <div className="form-grid" style={{ marginBottom: 12 }}>
                <div className="form-field">
                  <label className="form-label">GitHub Owner</label>
                  <input
                    className="form-input"
                    value={ghConfig.owner}
                    onChange={(e) => setGhConfig({ ...ghConfig, owner: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Repository</label>
                  <input
                    className="form-input"
                    value={ghConfig.repo}
                    onChange={(e) => setGhConfig({ ...ghConfig, repo: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Branch</label>
                  <input
                    className="form-input"
                    value={ghConfig.branch}
                    onChange={(e) => setGhConfig({ ...ghConfig, branch: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Database File Path</label>
                  <input
                    className="form-input"
                    value={ghConfig.path}
                    onChange={(e) => setGhConfig({ ...ghConfig, path: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label">GitHub Personal Access Token (เก็บเฉพาะในเครื่องผู้ดูแล)</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="github_pat_..."
                    value={ghConfig.token}
                    onChange={(e) => setGhConfig({ ...ghConfig, token: e.target.value })}
                  />
                </div>
              </div>

              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', marginBottom: 16 }}>
                <input
                  type="checkbox"
                  checked={ghConfig.autoSync}
                  onChange={(e) => setGhConfig({ ...ghConfig, autoSync: e.target.checked })}
                />
                บันทึกขึ้น GitHub อัตโนมัติทุกครั้งที่มีการแก้ไขในหน้า Admin
              </label>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-outline" onClick={() => setGhModalOpen(false)}>
                  ยกเลิก
                </button>
                <button type="submit" className="btn btn-blue">
                  <Save size={15} /> บันทึกการเชื่อมต่อ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
