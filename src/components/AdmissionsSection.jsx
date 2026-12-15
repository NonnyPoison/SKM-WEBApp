import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const PROGRAM_OPTIONS = [
  'ห้องเรียนพิเศษวิทยาศาสตร์ คณิตศาสตร์ และเทคโนโลยี (SMTE) — ม.1',
  'โครงการจัดการเรียนการสอนตามหลักสูตรภาษาอังกฤษ (English Program) — ม.1',
  'หลักสูตรแกนกลางมาตรฐาน — ม.1',
  'แผนการเรียนวิทยาศาสตร์ – คณิตศาสตร์ (เตรียมแพทย์และวิศวกรรม) — ม.4',
  'แผนการเรียนคณิตศาสตร์ – นวัตกรรมและธุรกิจดิจิทัล — ม.4',
  'แผนการเรียนศิลป์ – ภาษาและมนุษยศาสตร์ — ม.4',
];

export function AdmissionsSection({ preselectedProgram }) {
  const [mode, setMode] = useState('apply'); // 'apply' | 'tour'
  const [formData, setFormData] = useState({
    studentName: '',
    currentSchool: '',
    program: PROGRAM_OPTIONS[0],
    parentName: '',
    phone: '',
    tourDate: 'เสาร์ที่ 23 มกราคม 2570 (รอบเช้า 09:00 น.)',
    note: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (preselectedProgram) {
      const matched = PROGRAM_OPTIONS.find((opt) =>
        opt.includes(preselectedProgram.slice(0, 18))
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, program: matched }));
        setMode('apply');
      }
    }
  }, [preselectedProgram]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.studentName.trim()) {
      nextErrors.studentName = 'กรุณาระบุชื่อ-นามสกุลนักเรียน';
    }
    if (!formData.parentName.trim()) {
      nextErrors.parentName = 'กรุณาระบุชื่อ-นามสกุลผู้ปกครอง';
    }
    const cleanPhone = formData.phone.replace(/[-\s]/g, '');
    if (!/^0\d{8,9}$/.test(cleanPhone)) {
      nextErrors.phone = 'กรุณาระบุเบอร์โทรศัพท์ 9–10 หลัก (ขึ้นต้นด้วย 0)';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const prefix = mode === 'apply' ? 'WPP-2570' : 'TOUR-2570';
    setSubmittedRecord({
      code: `${prefix}-${randomDigits}`,
      mode,
      ...formData,
    });
  }

  return (
    <section id="admissions" className="section section-white">
      <div className="container">
        <div className="admissions-layout">
          <div>
            <h2 className="section-title">การรับสมัครนักเรียนและเยี่ยมชมโรงเรียน</h2>
            <p className="section-subtitle">
              ลงทะเบียนความจำนงสมัครสอบคัดเลือกประจำปีการศึกษา 2570 หรือจองรอบเข้าชมห้องปฏิบัติการ
              และรับคำปรึกษาจากครูแนะแนวโดยตรง
            </p>

            <div className="admissions-steps">
              <div className="step-row">
                <div className="step-num">1</div>
                <div>
                  <h3 className="step-title">ลงทะเบียนออนไลน์และรับรหัสอ้างอิง</h3>
                  <p className="step-desc">
                    กรอกข้อมูลนักเรียนและเลือกแผนการเรียนที่สนใจ เพื่อรับรหัสยืนยันทันที
                  </p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">2</div>
                <div>
                  <h3 className="step-title">ยื่นเอกสาร ปพ.1 และตรวจสิทธิ์สอบ</h3>
                  <p className="step-desc">
                    ส่งสำเนาใบรับรองผลการเรียน 5 ภาคเรียนและรูปถ่ายนักเรียนที่ฝ่ายทะเบียน
                  </p>
                </div>
              </div>
              <div className="step-row">
                <div className="step-num">3</div>
                <div>
                  <h3 className="step-title">เข้าสอบคัดเลือกและรายงานตัว</h3>
                  <p className="step-desc">
                    สอบวัดความสามารถทางวิชาการตามกำหนดการ และประกาศผลผ่านเว็บไซต์โรงเรียน
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="form-card">
            <div
              className="segmented-control"
              style={{ marginBottom: 22, width: '100%' }}
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'apply'}
                className={`segmented-btn ${mode === 'apply' ? 'is-active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => {
                  setMode('apply');
                  setSubmittedRecord(null);
                }}
              >
                ลงทะเบียนสมัครเรียน 2570
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'tour'}
                className={`segmented-btn ${mode === 'tour' ? 'is-active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => {
                  setMode('tour');
                  setSubmittedRecord(null);
                }}
              >
                จองรอบเยี่ยมชมโรงเรียน
              </button>
            </div>

            {submittedRecord ? (
              <div className="confirmation-box" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={24} color="#1b4d3e" />
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
                    {submittedRecord.mode === 'apply'
                      ? 'บันทึกข้อมูลการสมัครเรียบร้อยแล้ว'
                      : 'ยืนยันการจองรอบเยี่ยมชมโรงเรียนแล้ว'}
                  </h3>
                </div>
                <p style={{ margin: '10px 0 4px', fontSize: '0.92rem' }}>
                  รหัสอ้างอิงของคุณคือ:
                </p>
                <div className="confirmation-code">{submittedRecord.code}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                  <div>นักเรียน: {submittedRecord.studentName}</div>
                  <div>
                    {submittedRecord.mode === 'apply'
                      ? `แผนการเรียน: ${submittedRecord.program}`
                      : `รอบเข้าชม: ${submittedRecord.tourDate}`}
                  </div>
                  <div>
                    ผู้ปกครอง: {submittedRecord.parentName} ({submittedRecord.phone})
                  </div>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: 12 }}>
                  เจ้าหน้าที่ฝ่ายทะเบียนจะติดต่อยืนยันรายละเอียดและส่งเอกสารประกอบทางโทรศัพท์ภายใน
                  1 วันทำการ
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ marginTop: 8 }}
                  onClick={() => setSubmittedRecord(null)}
                >
                  ลงทะเบียนรายการใหม่
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="studentName" className="form-label">
                      ชื่อ-นามสกุลนักเรียน *
                    </label>
                    <input
                      id="studentName"
                      name="studentName"
                      type="text"
                      className="form-input"
                      placeholder="เช่น ด.ช. พชรพล ใจดี"
                      value={formData.studentName}
                      onChange={handleChange}
                    />
                    {errors.studentName && (
                      <span className="form-error">{errors.studentName}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="currentSchool" className="form-label">
                      โรงเรียนปัจจุบัน
                    </label>
                    <input
                      id="currentSchool"
                      name="currentSchool"
                      type="text"
                      className="form-input"
                      placeholder="ระบุชื่อโรงเรียนเดิม"
                      value={formData.currentSchool}
                      onChange={handleChange}
                    />
                  </div>

                  {mode === 'apply' ? (
                    <div className="form-field full-width">
                      <label htmlFor="program" className="form-label">
                        ระดับชั้นและแผนการเรียนที่ต้องการสมัคร
                      </label>
                      <select
                        id="program"
                        name="program"
                        className="form-select"
                        value={formData.program}
                        onChange={handleChange}
                      >
                        {PROGRAM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="form-field full-width">
                      <label htmlFor="tourDate" className="form-label">
                        เลือกรอบเยี่ยมชมโรงเรียน
                      </label>
                      <select
                        id="tourDate"
                        name="tourDate"
                        className="form-select"
                        value={formData.tourDate}
                        onChange={handleChange}
                      >
                        <option value="เสาร์ที่ 23 มกราคม 2570 (รอบเช้า 09:00 น.)">
                          เสาร์ที่ 23 มกราคม 2570 — งาน Open House (รอบเช้า 09:00 น.)
                        </option>
                        <option value="เสาร์ที่ 23 มกราคม 2570 (รอบบ่าย 13:00 น.)">
                          เสาร์ที่ 23 มกราคม 2570 — งาน Open House (รอบบ่าย 13:00 น.)
                        </option>
                        <option value="พุธที่ 3 กุมภาพันธ์ 2570 (เวลา 10:00 น.)">
                          พุธที่ 3 กุมภาพันธ์ 2570 — เยี่ยมชมบรรยากาศวันเรียนจริง (10:00 น.)
                        </option>
                      </select>
                    </div>
                  )}

                  <div className="form-field">
                    <label htmlFor="parentName" className="form-label">
                      ชื่อ-นามสกุลผู้ปกครอง *
                    </label>
                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      className="form-input"
                      placeholder="ชื่อผู้ติดต่อหลัก"
                      value={formData.parentName}
                      onChange={handleChange}
                    />
                    {errors.parentName && (
                      <span className="form-error">{errors.parentName}</span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="phone" className="form-label">
                      เบอร์โทรศัพท์ติดต่อ *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-input"
                      placeholder="081-234-5678"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-field full-width">
                    <label htmlFor="note" className="form-label">
                      คำถามหรือข้อมูลเพิ่มเติม (ถ้ามี)
                    </label>
                    <textarea
                      id="note"
                      name="note"
                      rows={2}
                      className="form-textarea"
                      placeholder="เช่น สอบถามเรื่องทุนการศึกษา หรือความต้องการดูแลเป็นพิเศษ"
                      value={formData.note}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div style={{ marginTop: 20 }}>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    {mode === 'apply'
                      ? 'ยืนยันการลงทะเบียนสมัครเรียน'
                      : 'ยืนยันการจองรอบเยี่ยมชมโรงเรียน'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
