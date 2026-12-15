import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FileText,
} from 'lucide-react';
import { CAMPUS_BUILDINGS } from '../data/schoolData';

const REQUEST_TYPES = [
  'ขอใบรับรองผลการเรียน (ปพ.1 / ปพ.7)',
  'แจ้งลาหยุดเรียน / ขออนุญาตออกนอกบริเวณ',
  'แจ้งซ่อมอุปกรณ์ / โสตทัศนูปกรณ์',
  'นัดพบครูแนะแนว / เยี่ยมชมโรงเรียน',
  'ร้องเรียน / แจ้งเบาะแสความโปร่งใส (ITA)',
  'คำขอใช้สิทธิ์ข้อมูลส่วนบุคคล (PDPA)',
];

const INITIAL_BOOKINGS = [
  { facility: 'หอประชุมใหญ่ วชิรปัญญา', date: '2027-01-23', slot: '09:00–12:00', by: 'งานวิชาการ (Open House)' },
  { facility: 'ศูนย์ปฏิบัติการวิทยาศาสตร์และหุ่นยนต์', date: '2027-01-15', slot: '13:00–16:00', by: 'ชุมนุมหุ่นยนต์' },
];

export function EServicesSection({
  activeTab,
  setActiveTab,
  preselectedFacility,
  petitions,
  onAddPetition,
}) {
  // Admissions state
  const [adm, setAdm] = useState({
    studentName: '',
    level: 'ม.1 ห้องเรียนพิเศษ SMTE',
    parentName: '',
    phone: '',
  });
  const [admResult, setAdmResult] = useState(null);

  // E-Service Request state
  const [req, setReq] = useState({
    type: REQUEST_TYPES[0],
    requester: '',
    phone: '',
    detail: '',
  });
  const [reqResult, setReqResult] = useState(null);

  // Facility Booking state
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [book, setBook] = useState({
    facility: CAMPUS_BUILDINGS[0].name,
    date: '2027-01-23',
    slot: '13:00–16:00',
    by: '',
  });
  const [bookMsg, setBookMsg] = useState(null);

  // Petition Tracker state
  const [trackCode, setTrackCode] = useState('REQ-2569-1024');

  useEffect(() => {
    if (preselectedFacility) {
      setBook((prev) => ({ ...prev, facility: preselectedFacility }));
      setActiveTab('booking');
    }
  }, [preselectedFacility, setActiveTab]);

  function submitAdmissions(e) {
    e.preventDefault();
    if (!adm.studentName.trim() || !adm.parentName.trim() || !adm.phone.trim()) return;
    const code = `WPP-2570-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      id: code,
      type: `สมัครเรียน ${adm.level}`,
      requester: adm.studentName,
      date: 'วันนี้',
      status: 'รับลงทะเบียนออนไลน์แล้ว รอตรวจเอกสาร ปพ.1',
      step: 1,
    };
    onAddPetition(record);
    setAdmResult(record);
    setTrackCode(code);
  }

  function submitRequest(e) {
    e.preventDefault();
    if (!req.requester.trim() || !req.phone.trim()) return;
    const code = `REQ-2569-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      id: code,
      type: req.type,
      requester: req.requester,
      date: 'วันนี้',
      status: 'ส่งคำร้องเข้าสู่ระบบฝ่ายทะเบียนเรียบร้อยแล้ว',
      step: 1,
    };
    onAddPetition(record);
    setReqResult(record);
    setTrackCode(code);
  }

  function submitBooking(e) {
    e.preventDefault();
    if (!book.by.trim()) return;
    const conflict = bookings.find(
      (b) => b.facility === book.facility && b.date === book.date && b.slot === book.slot
    );
    if (conflict) {
      setBookMsg({
        error: true,
        text: `ช่วงเวลานี้ถูกจองแล้วโดย "${conflict.by}" กรุณาเลือกวันหรือช่วงเวลาอื่น`,
      });
      return;
    }
    setBookings((prev) => [...prev, { ...book }]);
    setBookMsg({
      error: false,
      text: `จอง ${book.facility} วันที่ ${book.date} เวลา ${book.slot} สำเร็จ`,
    });
  }

  const foundPetition = petitions.find(
    (p) => p.id.toLowerCase() === trackCode.trim().toLowerCase()
  );

  return (
    <section id="eservices-hub" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">ONE-STOP E-SERVICES • บริการออนไลน์ครบวงจร</span>
            <h2 className="section-title">สมัครเรียน ยื่นคำร้อง จองห้อง และติดตามสถานะ</h2>
            <p className="section-subtitle">
              ยื่นเรื่อง → รับรหัสติดตามทันที → เจ้าหน้าที่อัปเดตสถานะ → ตรวจสอบผลได้ตลอด 24 ชั่วโมง
            </p>
          </div>
        </div>

        <div className="card eservices-hub">
          <div className="pill-row" role="tablist" style={{ marginBottom: 24 }}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'admissions'}
              className={`pill-btn ${activeTab === 'admissions' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('admissions')}
            >
              <ClipboardCheck size={14} style={{ marginRight: 6 }} />
              สมัครเรียน 2570
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'request'}
              className={`pill-btn ${activeTab === 'request' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('request')}
            >
              <FileText size={14} style={{ marginRight: 6 }} />
              ยื่นคำร้อง E-Service
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'booking'}
              className={`pill-btn ${activeTab === 'booking' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('booking')}
            >
              <Building2 size={14} style={{ marginRight: 6 }} />
              จองห้อง / สถานที่
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'track'}
              className={`pill-btn ${activeTab === 'track' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('track')}
            >
              <FileSearch size={14} style={{ marginRight: 6 }} />
              ติดตามคำร้อง ({petitions.length})
            </button>
          </div>

          {/* TAB 1: ADMISSIONS */}
          {activeTab === 'admissions' && (
            <form onSubmit={submitAdmissions}>
              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label" htmlFor="adm-student">ชื่อ-นามสกุลนักเรียน *</label>
                  <input
                    id="adm-student"
                    className="form-input"
                    required
                    placeholder="เช่น ด.ช. ภูมิพัฒน์ ใจดี"
                    value={adm.studentName}
                    onChange={(e) => setAdm({ ...adm, studentName: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="adm-level">ระดับชั้นและแผนการเรียน</label>
                  <select
                    id="adm-level"
                    className="form-select"
                    value={adm.level}
                    onChange={(e) => setAdm({ ...adm, level: e.target.value })}
                  >
                    <option>ม.1 ห้องเรียนพิเศษ SMTE</option>
                    <option>ม.1 โครงการภาษาอังกฤษ (EP)</option>
                    <option>ม.1 หลักสูตรแกนกลางมาตรฐาน</option>
                    <option>ม.4 วิทยาศาสตร์–คณิตศาสตร์</option>
                    <option>ม.4 คณิตศาสตร์–นวัตกรรมดิจิทัล</option>
                    <option>ม.4 ศิลป์–ภาษาและมนุษยศาสตร์</option>
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="adm-parent">ชื่อผู้ปกครอง *</label>
                  <input
                    id="adm-parent"
                    className="form-input"
                    required
                    placeholder="ชื่อ-นามสกุลผู้ติดต่อ"
                    value={adm.parentName}
                    onChange={(e) => setAdm({ ...adm, parentName: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="adm-phone">เบอร์โทรศัพท์ *</label>
                  <input
                    id="adm-phone"
                    className="form-input"
                    required
                    placeholder="089-123-4567"
                    value={adm.phone}
                    onChange={(e) => setAdm({ ...adm, phone: e.target.value })}
                  />
                </div>
              </div>
              <div style={{ marginTop: 18, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-blue">
                  ยืนยันลงทะเบียนสมัครเรียน
                </button>
                {admResult && (
                  <span className="status-banner" role="status">
                    <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    บันทึกสำเร็จ รหัสติดตาม: <strong>{admResult.id}</strong>
                  </span>
                )}
              </div>
            </form>
          )}

          {/* TAB 2: ONLINE REQUEST */}
          {activeTab === 'request' && (
            <form onSubmit={submitRequest}>
              <div className="form-grid">
                <div className="form-field full">
                  <label className="form-label" htmlFor="req-type">ประเภทคำร้อง / บริการ</label>
                  <select
                    id="req-type"
                    className="form-select"
                    value={req.type}
                    onChange={(e) => setReq({ ...req, type: e.target.value })}
                  >
                    {REQUEST_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="req-name">ชื่อผู้ยื่นคำร้อง *</label>
                  <input
                    id="req-name"
                    className="form-input"
                    required
                    placeholder="ชื่อนักเรียน / ผู้ปกครอง / ครู"
                    value={req.requester}
                    onChange={(e) => setReq({ ...req, requester: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="req-phone">เบอร์โทรศัพท์ติดต่อ *</label>
                  <input
                    id="req-phone"
                    className="form-input"
                    required
                    placeholder="08x-xxx-xxxx"
                    value={req.phone}
                    onChange={(e) => setReq({ ...req, phone: e.target.value })}
                  />
                </div>
                <div className="form-field full">
                  <label className="form-label" htmlFor="req-detail">รายละเอียดเพิ่มเติม</label>
                  <textarea
                    id="req-detail"
                    rows={2}
                    className="form-textarea"
                    placeholder="ระบุรายละเอียดเอกสาร ห้องที่ชำรุด หรือวันเวลาที่ต้องการนัดหมาย"
                    value={req.detail}
                    onChange={(e) => setReq({ ...req, detail: e.target.value })}
                  />
                </div>
              </div>
              <div style={{ marginTop: 18, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-blue">
                  ส่งคำร้องออนไลน์
                </button>
                {reqResult && (
                  <span className="status-banner" role="status">
                    <CheckCircle2 size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    ส่งคำร้องสำเร็จ รหัสติดตาม: <strong>{reqResult.id}</strong> (นำไปเช็กในแท็บ
                    “ติดตามคำร้อง” ได้ทันที)
                  </span>
                )}
              </div>
            </form>
          )}

          {/* TAB 3: FACILITY BOOKING WITH CONFLICT CHECK */}
          {activeTab === 'booking' && (
            <form onSubmit={submitBooking}>
              <div className="form-grid">
                <div className="form-field full">
                  <label className="form-label" htmlFor="book-facility">เลือกห้อง / สถานที่</label>
                  <select
                    id="book-facility"
                    className="form-select"
                    value={book.facility}
                    onChange={(e) => setBook({ ...book, facility: e.target.value })}
                  >
                    {CAMPUS_BUILDINGS.map((b) => (
                      <option key={b.id} value={b.name}>
                        {b.name} ({b.capacity})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="book-date">วันที่ใช้งาน</label>
                  <input
                    id="book-date"
                    type="date"
                    className="form-input"
                    value={book.date}
                    onChange={(e) => setBook({ ...book, date: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="book-slot">ช่วงเวลา (ระบบตรวจเวลาชนอัตโนมัติ)</label>
                  <select
                    id="book-slot"
                    className="form-select"
                    value={book.slot}
                    onChange={(e) => setBook({ ...book, slot: e.target.value })}
                  >
                    <option value="09:00–12:00">รอบเช้า 09:00–12:00 น.</option>
                    <option value="13:00–16:00">รอบบ่าย 13:00–16:00 น.</option>
                  </select>
                </div>
                <div className="form-field full">
                  <label className="form-label" htmlFor="book-by">หน่วยงาน / ชื่อผู้ขอใช้สถานที่ *</label>
                  <input
                    id="book-by"
                    className="form-input"
                    required
                    placeholder="เช่น กลุ่มสาระวิทยาศาสตร์ / สภานักเรียน"
                    value={book.by}
                    onChange={(e) => setBook({ ...book, by: e.target.value })}
                  />
                </div>
              </div>
              <div style={{ marginTop: 16 }}>
                <button type="submit" className="btn btn-blue">
                  ตรวจสอบคิวและยืนยันการจอง
                </button>
              </div>
              {bookMsg && (
                <div
                  role="status"
                  style={{
                    marginTop: 14,
                    padding: '12px 16px',
                    borderRadius: 8,
                    background: bookMsg.error ? '#fef2f2' : 'var(--emerald-soft)',
                    color: bookMsg.error ? '#991b1b' : 'inherit',
                    border: bookMsg.error ? '1px solid #fecaca' : '1px solid rgba(21,128,61,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  {bookMsg.error ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
                  <span>{bookMsg.text}</span>
                </div>
              )}
              <div style={{ marginTop: 18, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                <strong>รายการจองที่มีอยู่ในระบบ:</strong>{' '}
                {bookings.map((b, i) => (
                  <span key={i} style={{ display: 'inline-block', marginRight: 12 }}>
                    • {b.facility} ({b.date} {b.slot})
                  </span>
                ))}
              </div>
            </form>
          )}

          {/* TAB 4: PETITION TRACKER */}
          {activeTab === 'track' && (
            <div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ maxWidth: 320 }}
                  placeholder="กรอกรหัสติดตาม เช่น REQ-2569-1024"
                  value={trackCode}
                  onChange={(e) => setTrackCode(e.target.value)}
                />
                <div className="pill-row">
                  {petitions.slice(0, 3).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="pill-btn"
                      onClick={() => setTrackCode(p.id)}
                    >
                      {p.id}
                    </button>
                  ))}
                </div>
              </div>

              {foundPetition ? (
                <div className="status-banner">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <strong>รหัส: {foundPetition.id}</strong>
                    <span className="tag-badge">วันที่ยื่น: {foundPetition.date}</span>
                  </div>
                  <div style={{ marginTop: 8, fontWeight: 600 }}>{foundPetition.type}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    ผู้ยื่น: {foundPetition.requester}
                  </div>
                  <div style={{ marginTop: 10, fontSize: '0.9rem' }}>
                    สถานะปัจจุบัน: <strong>{foundPetition.status}</strong> (ขั้นตอน {foundPetition.step}/4)
                  </div>
                </div>
              ) : (
                <p style={{ color: 'var(--ink-muted)' }}>
                  ไม่พบรหัสคำร้อง “{trackCode}” กรุณาตรวจสอบรหัสหรือคลิกเลือกรหัสตัวอย่างด้านบน
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
